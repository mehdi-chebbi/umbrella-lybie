import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronDown, ChevronRight, Map, Satellite, X, BarChart3, Loader2, Globe2, Download, FileDown, Image as ImageIcon } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-side-by-side';
import leafletImage from 'leaflet-image';
import Navbar from '@/components/Navbar';
import api from '@/services/api';

/* ─── Types ─── */

interface LegendItem {
  class?: string | { en: string; fr: string };
  label?: string;
  color: string;
}

interface LayerDef {
  id: number;
  name: string;
  geoserver_name: string;
  layerName: string;
  wmsUrl: string;
  hasStats: boolean;
  group_id: number | null;
  group_name: string | null;
  group_legend: LegendItem[] | null;
  legend: LegendItem[] | null;
}

interface LayerGroup {
  id: number;
  name: string;
  description: string | null;
  legend: LegendItem[] | null;
  parent_id: number | null;
  children: LayerGroup[];
  layers: LayerDef[];
}

interface StatClass {
  class_id: number;
  class_name: string;
  area_km2: number;
  percentage: number;
}

interface StatsResult {
  layer_name: string;
  total_area_km2: number;
  pixel_size_m: number;
  classes: StatClass[];
}

interface ClipInfo {
  country: string;
  clippedLayerName: string;
  bbox: [number, number, number, number] | null; // [west, south, east, north]
  downloadUrl?: string; // path to clipped .tif file, e.g. /files/{layer}/{id}.tif
}

const WMS_BASE = '/api/clip/wms';

type BaseMap = 'satellite' | 'osm';

const BASE_MAPS: Record<BaseMap, { url: string; opts: L.TileLayerOptions }> = {
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    opts: { maxZoom: 19, attribution: '&copy; Esri', crossOrigin: 'anonymous' },
  },
  osm: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    opts: { maxZoom: 19, attribution: '&copy; OpenStreetMap', crossOrigin: 'anonymous' },
  },
};

/* ─── Component ─── */

export default function Geoportail() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const baseLayerRef = useRef<L.TileLayer | null>(null);
  const activeWmsRef = useRef<L.TileLayer.WMS | null>(null);
  const activeLayerRef = useRef<LayerDef | null>(null);
  const selectedClipRef = useRef<string | null>(null);
  const selectedCityRef = useRef<string | null>(null); // city name, persists across layer switches
  const libyaBorderRef = useRef<L.GeoJSON | null>(null);
  const cityBorderRef = useRef<L.GeoJSON | null>(null);
  const compareLeftLayerRef = useRef<L.TileLayer.WMS | null>(null);
  const compareRightLayerRef = useRef<L.TileLayer.WMS | null>(null);
  const compareControlRef = useRef<L.Control.SideBySide | null>(null);

  const [baseMap, setBaseMap] = useState<BaseMap>('satellite');
  const [activeLayerId, setActiveLayerId] = useState<number | null>(null);

  const [openGroups, setOpenGroups] = useState<Record<number, boolean>>({});
  const [groups, setGroups] = useState<LayerGroup[]>([]);
  const [ungroupedLayers, setUngroupedLayers] = useState<LayerDef[]>([]);
  const [layersLoading, setLayersLoading] = useState(true);

  const [statsResult, setStatsResult] = useState<StatsResult | null>(null);
  const [statsLoading, setStatsLoading] = useState(false);
  const [statsError, setStatsError] = useState('');

  // Clips (per-city clipped layers) for the active source layer
  const [clips, setClips] = useState<ClipInfo[]>([]);
  const [clipsLoading, setClipsLoading] = useState(false);
  const [selectedClip, setSelectedClip] = useState<string | null>(null); // null = full extent
  // Sidebar is always visible (floating, non-collapsible)

  // Compare mode state
  const [isCompareMode, setIsCompareMode] = useState(false);
  const [showComparePicker, setShowComparePicker] = useState(false);
  const [leftLayerId, setLeftLayerId] = useState<number | null>(null);
  const [rightLayerId, setRightLayerId] = useState<number | null>(null);
  const [compareClips, setCompareClips] = useState<{ country: string; leftClippedName: string | null; rightClippedName: string | null; bbox: [number, number, number, number] | null }[]>([]);
  const [compareSelectedCountry, setCompareSelectedCountry] = useState<string | null>(null);

  // Export state
  const [isExporting, setIsExporting] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const exportMenuRef = useRef<HTMLDivElement>(null);

  const activeLayer = activeLayerId
    ? [...ungroupedLayers, ...getAllLayers(groups)].find(l => l.id === activeLayerId) || null
    : null;

  const activeLegend = activeLayer?.legend || activeLayer?.group_legend || null;

  // TIFF download URL for the currently selected clip (if any)
  const activeClipDownloadUrl = selectedClip
    ? clips.find(c => c.clippedLayerName === selectedClip)?.downloadUrl ?? null
    : null;

  const allLayersFlat = [...ungroupedLayers, ...getAllLayers(groups)];
  const leftLayer = leftLayerId ? allLayersFlat.find(l => l.id === leftLayerId) || null : null;
  const rightLayer = rightLayerId ? allLayersFlat.find(l => l.id === rightLayerId) || null : null;
  const leftLegend = leftLayer?.legend || leftLayer?.group_legend || null;
  const rightLegend = rightLayer?.legend || rightLayer?.group_legend || null;

  // Keep selectedClipRef in sync with selectedClip state
  useEffect(() => {
    selectedClipRef.current = selectedClip;
  }, [selectedClip]);

  /* Helper: flatten all layers from nested groups */
  function getAllLayers(groups: LayerGroup[]): LayerDef[] {
    const result: LayerDef[] = [];
    for (const g of groups) {
      result.push(...g.layers);
      if (g.children.length > 0) result.push(...getAllLayers(g.children));
    }
    return result;
  }

  /* Helper: flatten layers with their group path for the compare picker */
  function flattenLayersWithPath(groupList: LayerGroup[], ungrouped: LayerDef[]): { layer: LayerDef; path: string }[] {
    const result: { layer: LayerDef; path: string }[] = [];
    const walk = (gl: LayerGroup[], parentPath = '') => {
      for (const g of gl) {
        const currentPath = parentPath ? `${parentPath} › ${g.name}` : g.name;
        for (const l of g.layers) result.push({ layer: l, path: currentPath });
        if (g.children.length > 0) walk(g.children, currentPath);
      }
    };
    walk(groupList);
    for (const l of ungrouped) result.push({ layer: l, path: 'Others' });
    return result;
  }

  /* Helper: get legend label from item */
  function getLegendLabel(item: LegendItem): string {
    if (item.label) return item.label;
    if (item.class) {
      if (typeof item.class === 'object') return item.class.en || item.class.fr;
      return item.class;
    }
    return '';
  }

  /* Load layers from API */
  useEffect(() => {
    const fetchLayers = async () => {
      try {
        const response = await api.get('/clip/layers');
        setGroups(response.data.groups || []);
        setUngroupedLayers(response.data.ungroupedLayers || []);
      } catch {
        // Silently fail — map still works without layers
      } finally {
        setLayersLoading(false);
      }
    };
    fetchLayers();
  }, []);

  /* Initialize map */
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [26.3, 17.2],
      zoom: 5,
      zoomControl: false,
    });

    L.control.zoom({ position: 'topright' }).addTo(map);

    baseLayerRef.current = L.tileLayer(
      BASE_MAPS.satellite.url,
      BASE_MAPS.satellite.opts
    ).addTo(map);

    mapRef.current = map;

    // Load Libya border by default
    api.get('/clip/geojson/Libya.geojson')
      .then(res => {
        const border = L.geoJSON(res.data, {
          style: { color: '#3B82F6', weight: 3, fillOpacity: 0 },
        }).addTo(map);
        libyaBorderRef.current = border;
      })
      .catch(() => {});

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  /* Switch base map */
  useEffect(() => {
    if (!mapRef.current || !baseLayerRef.current) return;
    mapRef.current.removeLayer(baseLayerRef.current);
    baseLayerRef.current = L.tileLayer(
      BASE_MAPS[baseMap].url,
      BASE_MAPS[baseMap].opts
    ).addTo(mapRef.current);
    baseLayerRef.current.bringToBack();
  }, [baseMap]);



  /* Exit compare mode */
  const exitCompare = useCallback(() => {
    if (!mapRef.current) return;
    if (compareControlRef.current) {
      compareControlRef.current.remove();
      compareControlRef.current = null;
    }
    if (compareLeftLayerRef.current) {
      mapRef.current.removeLayer(compareLeftLayerRef.current);
      compareLeftLayerRef.current = null;
    }
    if (compareRightLayerRef.current) {
      mapRef.current.removeLayer(compareRightLayerRef.current);
      compareRightLayerRef.current = null;
    }
    setIsCompareMode(false);
    setLeftLayerId(null);
    setRightLayerId(null);
    setCompareClips([]);
    setCompareSelectedCountry(null);
  }, []);

  /* Select a city in compare mode — zoom + swap both WMS to clipped */
  const handleCompareClipSelect = useCallback((country: string | null) => {
    const map = mapRef.current;
    if (!map) return;

    const leftL = [...ungroupedLayers, ...getAllLayers(groups)].find(l => l.id === leftLayerId);
    const rightL = [...ungroupedLayers, ...getAllLayers(groups)].find(l => l.id === rightLayerId);
    if (!leftL || !rightL) return;

    // Destroy side-by-side
    if (compareControlRef.current) { compareControlRef.current.remove(); compareControlRef.current = null; }
    if (compareLeftLayerRef.current) { map.removeLayer(compareLeftLayerRef.current); compareLeftLayerRef.current = null; }
    if (compareRightLayerRef.current) { map.removeLayer(compareRightLayerRef.current); compareRightLayerRef.current = null; }

    // Remove borders
    if (cityBorderRef.current) { map.removeLayer(cityBorderRef.current); cityBorderRef.current = null; }
    if (libyaBorderRef.current) { map.removeLayer(libyaBorderRef.current); libyaBorderRef.current = null; }

    if (country) {
      const clip = compareClips.find(c => c.country === country);
      if (clip) {
        // Use clipped name if available, fall back to full layer name
        const leftName = clip.leftClippedName ?? leftL.layerName;
        const rightName = clip.rightClippedName ?? rightL.layerName;
        const leftWMS = L.tileLayer.wms(leftL.wmsUrl, { layers: leftName, format: 'image/png', transparent: true, crossOrigin: 'anonymous' }).addTo(map);
        const rightWMS = L.tileLayer.wms(rightL.wmsUrl, { layers: rightName, format: 'image/png', transparent: true, crossOrigin: 'anonymous' }).addTo(map);
        compareLeftLayerRef.current = leftWMS;
        compareRightLayerRef.current = rightWMS;
        compareControlRef.current = L.control.sideBySide(leftWMS, rightWMS).addTo(map);

        if (clip.bbox) {
          const [west, south, east, north] = clip.bbox;
          map.fitBounds([[south, west], [north, east]], { padding: [30, 30] });
        }

        api.get(`/clip/geojson/${country}.geojson`)
          .then(res => {
            const border = L.geoJSON(res.data, { style: { color: '#3B82F6', weight: 2.5, fillOpacity: 0 } }).addTo(map);
            cityBorderRef.current = border;
          })
          .catch(() => {});
      }
    } else {
      // Back to full Libya
      const leftWMS = L.tileLayer.wms(leftL.wmsUrl, { layers: leftL.layerName, format: 'image/png', transparent: true, crossOrigin: 'anonymous' }).addTo(map);
      const rightWMS = L.tileLayer.wms(rightL.wmsUrl, { layers: rightL.layerName, format: 'image/png', transparent: true, crossOrigin: 'anonymous' }).addTo(map);
      compareLeftLayerRef.current = leftWMS;
      compareRightLayerRef.current = rightWMS;
      compareControlRef.current = L.control.sideBySide(leftWMS, rightWMS).addTo(map);

      api.get('/clip/geojson/Libya.geojson')
        .then(res => {
          const border = L.geoJSON(res.data, { style: { color: '#3B82F6', weight: 3, fillOpacity: 0 } }).addTo(map);
          libyaBorderRef.current = border;
        })
        .catch(() => {});
    }

    setCompareSelectedCountry(country);
  }, [leftLayerId, rightLayerId, compareClips, groups, ungroupedLayers]);

  /* Start compare mode with two layers side by side */
  const startCompare = useCallback(() => {
    const leftL = [...ungroupedLayers, ...getAllLayers(groups)].find(l => l.id === leftLayerId);
    const rightL = [...ungroupedLayers, ...getAllLayers(groups)].find(l => l.id === rightLayerId);
    if (!leftL || !rightL || !mapRef.current) return;
    if (leftL.id === rightL.id) return;

    // Remove active single-layer WMS if any
    if (activeWmsRef.current) {
      mapRef.current.removeLayer(activeWmsRef.current);
      activeWmsRef.current = null;
    }
    activeLayerRef.current = null;
    setActiveLayerId(null);
    setSelectedClip(null);
    setStatsResult(null);
    setStatsError('');

    // Remove any existing compare layers
    if (compareLeftLayerRef.current) mapRef.current.removeLayer(compareLeftLayerRef.current);
    if (compareRightLayerRef.current) mapRef.current.removeLayer(compareRightLayerRef.current);
    if (compareControlRef.current) compareControlRef.current.remove();

    const leftWMS = L.tileLayer.wms(leftL.wmsUrl, {
      layers: leftL.layerName,
      format: 'image/png',
      transparent: true,
      crossOrigin: 'anonymous',
    }).addTo(mapRef.current);

    const rightWMS = L.tileLayer.wms(rightL.wmsUrl, {
      layers: rightL.layerName,
      format: 'image/png',
      transparent: true,
      crossOrigin: 'anonymous',
    }).addTo(mapRef.current);

    compareLeftLayerRef.current = leftWMS;
    compareRightLayerRef.current = rightWMS;
    compareControlRef.current = L.control.sideBySide(leftWMS, rightWMS).addTo(mapRef.current);

    setIsCompareMode(true);
    setShowComparePicker(false);
    setCompareClips([]);
    setCompareSelectedCountry(null);
  }, [leftLayerId, rightLayerId, groups, ungroupedLayers]);

  /* Fetch compare clips when compare mode activates */
  useEffect(() => {
    if (!isCompareMode || !leftLayerId || !rightLayerId) return;
    let cancelled = false;
    setCompareClips([]);
    setCompareSelectedCountry(null);

    Promise.all([
      api.get(`/clip/layer/${leftLayerId}/clips`).catch(() => null),
      api.get(`/clip/layer/${rightLayerId}/clips`).catch(() => null),
    ]).then(([leftRes, rightRes]) => {
      if (cancelled) return;
      const leftClips: ClipInfo[] = leftRes?.data?.clips || [];
      const rightClips: ClipInfo[] = rightRes?.data?.clips || [];

      const union: { country: string; leftClippedName: string | null; rightClippedName: string | null; bbox: [number, number, number, number] | null }[] = [];
      for (const lc of leftClips) {
        const rc = rightClips.find(r => r.country === lc.country);
        union.push({ country: lc.country, leftClippedName: lc.clippedLayerName, rightClippedName: rc ? rc.clippedLayerName : null, bbox: lc.bbox });
      }
      for (const rc of rightClips) {
        if (!union.find(u => u.country === rc.country)) {
          union.push({ country: rc.country, leftClippedName: null, rightClippedName: rc.clippedLayerName, bbox: rc.bbox });
        }
      }
      setCompareClips(union);
    });

    return () => { cancelled = true; };
  }, [isCompareMode, leftLayerId, rightLayerId]);

  /* Select a layer */
  const selectLayer = useCallback((layer: LayerDef) => {
    // Exit compare mode if active
    if (isCompareMode) exitCompare();

    if (activeLayerRef.current?.id === layer.id) {
      // Toggle off
      if (activeWmsRef.current && mapRef.current) {
        mapRef.current.removeLayer(activeWmsRef.current);
      }
      activeWmsRef.current = null;
      activeLayerRef.current = null;
      setActiveLayerId(null);
      // Clear clips state when no layer is active
      setClips([]);
      setSelectedClip(null);
      return;
    }

    if (activeWmsRef.current && mapRef.current) {
      mapRef.current.removeLayer(activeWmsRef.current);
    }

    // Remember which city was selected so we can auto-clip for the new layer
    const currentClip = clips.find(c => c.clippedLayerName === selectedClip);
    selectedCityRef.current = currentClip?.country ?? null;

    setSelectedClip(null);

    // If a city was selected, skip creating the full WMS here —
    // the auto-clip useEffect will create the clipped WMS once clips load.
    // This avoids a flash of the full Libya layer.
    if (!selectedCityRef.current) {
      const wms = L.tileLayer.wms(layer.wmsUrl, {
        layers: layer.layerName,
        format: 'image/png',
        transparent: true,
        crossOrigin: 'anonymous',
      });
      if (mapRef.current) wms.addTo(mapRef.current);
      activeWmsRef.current = wms;
    } else {
      activeWmsRef.current = null; // will be set by auto-clip
    }
    activeLayerRef.current = layer;
    setActiveLayerId(layer.id);
  }, [isCompareMode, exitCompare, clips, selectedClip]);

  /* Fetch clipped layers for the active source layer */
  useEffect(() => {
    if (!activeLayerId) {
      setClips([]);
      setSelectedClip(null);
      return;
    }
    let cancelled = false;
    setClipsLoading(true);
    api.get(`/clip/layer/${activeLayerId}/clips`)
      .then(res => {
        if (cancelled) return;
        const newClips = res.data.clips || [];
        setClips(newClips);

        // Auto-clip: if a city was selected for the previous layer,
        // try to apply the same city for the new layer (without zooming)
        if (selectedCityRef.current && mapRef.current && activeLayerRef.current) {
          const match = newClips.find(c => c.country === selectedCityRef.current);
          if (match) {
            const layer = activeLayerRef.current;
            const map = mapRef.current;

            // Swap WMS to clipped version
            if (activeWmsRef.current) map.removeLayer(activeWmsRef.current);
            const wms = L.tileLayer.wms(layer.wmsUrl, {
              layers: match.clippedLayerName,
              format: 'image/png',
              transparent: true,
              crossOrigin: 'anonymous',
            });
            wms.addTo(map);
            activeWmsRef.current = wms;
            setSelectedClip(match.clippedLayerName);
            selectedClipRef.current = match.clippedLayerName;

            // Show city border
            if (cityBorderRef.current) { map.removeLayer(cityBorderRef.current); cityBorderRef.current = null; }
            if (libyaBorderRef.current) { map.removeLayer(libyaBorderRef.current); libyaBorderRef.current = null; }
            api.get(`/clip/geojson/${match.country}.geojson`)
              .then(r => {
                if (cancelled) return;
                const border = L.geoJSON(r.data, { style: { color: '#3B82F6', weight: 2.5, fillOpacity: 0 } }).addTo(map);
                cityBorderRef.current = border;
              })
              .catch(() => {});

            // Fetch stats for new layer + same city
            if (layer.hasStats) {
              setStatsLoading(true);
              setStatsError('');
              setStatsResult(null);
              api.get(`/stats/country/${match.country}.geojson/layer/${layer.id}`)
                .then(r => setStatsResult(r.data))
                .catch((err: any) => {
                  if (err.response?.status === 404) { setStatsResult(null); setStatsError(''); }
                  else { setStatsError(err.response?.data?.error || 'Erreur'); }
                })
                .finally(() => setStatsLoading(false));
            }
          }
        }
      })
      .catch(() => {
        if (cancelled) return;
        setClips([]);
      })
      .finally(() => {
        if (!cancelled) setClipsLoading(false);
      });
    return () => { cancelled = true; };
  }, [activeLayerId]);

  /* Select a clipped city (or null for full extent) */
  const handleSelectClip = useCallback((clipName: string | null) => {
    const layer = activeLayerRef.current;
    const map = mapRef.current;
    if (!layer || !map) return;

    // Remove current WMS layer
    if (activeWmsRef.current) {
      map.removeLayer(activeWmsRef.current);
    }

    // Determine which WMS layer name to use
    const wmsLayerName = clipName ?? layer.layerName;

    const wms = L.tileLayer.wms(layer.wmsUrl, {
      layers: wmsLayerName,
      format: 'image/png',
      transparent: true,
      crossOrigin: 'anonymous',
    });
    wms.addTo(map);
    activeWmsRef.current = wms;
    setSelectedClip(clipName);

    // Update city ref: track for auto-clip on layer switch, clear if full extent
    if (clipName) {
      const clip = clips.find(c => c.clippedLayerName === clipName);
      selectedCityRef.current = clip?.country ?? null;
    } else {
      selectedCityRef.current = null;
    }

    // Remove previous borders
    if (cityBorderRef.current) {
      map.removeLayer(cityBorderRef.current);
      cityBorderRef.current = null;
    }
    if (libyaBorderRef.current) {
      map.removeLayer(libyaBorderRef.current);
      libyaBorderRef.current = null;
    }

    if (clipName) {
      // Show city border
      const clip = clips.find(c => c.clippedLayerName === clipName);
      if (clip?.bbox) {
        const [west, south, east, north] = clip.bbox;
        map.fitBounds([[south, west], [north, east]], { padding: [30, 30] });
      }
      if (clip) {
        api.get(`/clip/geojson/${clip.country}.geojson`)
          .then(res => {
            const border = L.geoJSON(res.data, {
              style: { color: '#3B82F6', weight: 2.5, fillOpacity: 0 },
            }).addTo(map);
            cityBorderRef.current = border;
          })
          .catch(() => {});
      }
    } else {
      // Show Libya border
      api.get('/clip/geojson/Libya.geojson')
        .then(res => {
          const border = L.geoJSON(res.data, {
            style: { color: '#3B82F6', weight: 3, fillOpacity: 0 },
          }).addTo(map);
          libyaBorderRef.current = border;
        })
        .catch(() => {});
    }

    // Clear previous stats
    setStatsResult(null);
    setStatsError('');
  }, [clips]);

  /* Fetch pre-calculated stats from DB when layer + extent are selected */
  const computeAutoStats = useCallback(async (layer: LayerDef, clipName: string | null) => {
    if (!layer.hasStats) return;

    const geojsonFile = clipName
      ? clips.find(c => c.clippedLayerName === clipName)?.country
      : 'Libya';
    if (!geojsonFile) return;

    setStatsLoading(true);
    setStatsError('');
    setStatsResult(null);

    try {
      const response = await api.get(`/stats/country/${geojsonFile}.geojson/layer/${layer.id}`);
      setStatsResult(response.data);
    } catch (err: any) {
      // 404 = stats not pre-calculated yet, silently hide
      if (err.response?.status === 404) {
        setStatsResult(null);
        setStatsError('');
      } else {
        setStatsError(err.response?.data?.error || 'Erreur lors du chargement des statistiques');
      }
    } finally {
      setStatsLoading(false);
    }
  }, [clips]);

  // Trigger auto-stats when active layer or clip changes
  useEffect(() => {
    const layer = activeLayerRef.current;
    if (!layer) {
      setStatsResult(null);
      setStatsError('');
      return;
    }
    // Use a small delay to let clips load before computing for "Libya (total)"
    const timer = setTimeout(() => {
      computeAutoStats(layer, selectedClipRef.current);
    }, selectedClipRef.current ? 0 : 300);
    return () => clearTimeout(timer);
  }, [activeLayerId, selectedClip, computeAutoStats]);

  /* Toggle group accordion */
  const toggleGroup = (groupId: number) => {
    setOpenGroups(prev => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  /* Close export menu on outside click */
  useEffect(() => {
    if (!showExportMenu) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target as Node)) {
        setShowExportMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showExportMenu]);

  /* Export current map view as JPEG using leaflet-image */
  const handleExportJPEG = useCallback(() => {
    if (!mapRef.current) return;
    setShowExportMenu(false);
    setIsExporting(true);
    leafletImage(mapRef.current, (err, canvas) => {
      if (err) {
        console.error('Export failed:', err);
        setIsExporting(false);
        return;
      }
      const link = document.createElement('a');
      const ts = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
      link.download = `geoportail-export-${ts}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.92);
      link.click();
      setIsExporting(false);
    });
  }, []);

  /* ─── Render groups recursively ─── */
  const renderGroup = (group: LayerGroup, depth = 0) => (
    <div key={group.id}>
      <button
        onClick={() => toggleGroup(group.id)}
        className="flex items-center gap-2 w-full py-2.5 px-2 rounded hover:bg-white/5 transition-colors text-left"
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
      >
        <span className="text-[11px] font-semibold text-white/80 uppercase tracking-[0.12em]">
          {group.name}
        </span>
        {openGroups[group.id] ? (
          <ChevronDown size={13} className="text-white/30 ml-auto" />
        ) : (
          <ChevronRight size={13} className="text-white/30 ml-auto" />
        )}
      </button>

      {openGroups[group.id] && (
        <div style={{ paddingLeft: `${depth * 8}px` }}>
          {/* Sub-groups */}
          {group.children.map(child => renderGroup(child, depth + 1))}
          {/* Layers in this group */}
          {group.layers.map(layer => renderLayerItem(layer))}
        </div>
      )}
    </div>
  );

  const renderLayerItem = (layer: LayerDef) => (
    <div
      key={layer.id}
      className={`rounded px-3 py-2 transition-colors cursor-pointer ${
        activeLayerId === layer.id
          ? 'bg-umbrella-accent/20 border border-umbrella-accent/40'
          : 'hover:bg-white/5'
      }`}
      onClick={() => selectLayer(layer)}
    >
      <div className="flex items-center justify-between">
        <span className={`text-[11px] font-medium transition-colors ${activeLayerId === layer.id ? 'text-umbrella-accent-light' : 'text-white/50'}`}>
          {layer.name}
        </span>
        <div className="flex items-center gap-1.5">
          {layer.hasStats && <BarChart3 size={10} className="text-umbrella-accent/50" />}
          <span className={`w-3 h-3 rounded-full border-2 flex items-center justify-center transition-all ${activeLayerId === layer.id ? 'border-umbrella-accent' : 'border-white/20'}`}>
            {activeLayerId === layer.id && <span className="w-1.5 h-1.5 rounded-full bg-umbrella-accent" />}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-white text-black font-sans antialiased">
      <Navbar variant="solid" />

      <div className="relative w-full h-screen overflow-hidden pt-16">
        {/* Map */}
        <div ref={mapContainerRef} className="absolute inset-0 z-0" />

        {/* Legend overlay — bottom right */}
        {activeLegend && activeLegend.length > 0 && (
          <div className="absolute bottom-6 right-6 z-[998] bg-ink rounded-lg shadow-xl p-3 min-w-[160px]">
            <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-white/40 mb-2">Legend</p>
            <div className="space-y-1">
              {activeLegend.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-sm shrink-0 border border-white/10" style={{ backgroundColor: item.color }} />
                  <span className="text-[10px] text-white/70 leading-none">{getLegendLabel(item)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── Extent panel (per-city clipped view) ───
            Floating to the right of the sidebar. Only shown when a layer is active
            and either loading clips or has at least one clip available. */}
        {activeLayerId && (clipsLoading || clips.length > 0) && (
          <div className="absolute top-20 left-80 z-[997]">
            <div className="bg-ink rounded-2xl shadow-2xl border border-white/10 overflow-hidden">
              <div className="px-4 py-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Globe2 size={13} className="text-umbrella-accent" />
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40">Extent</p>
                </div>
              </div>
              <div className="p-3">
                {clipsLoading ? (
                  <div className="flex items-center gap-2 py-1.5">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-umbrella-accent" />
                    <span className="text-[11px] text-white/50">Loading…</span>
                  </div>
                ) : (
                  <select
                    value={selectedClip ?? ''}
                    onChange={e => handleSelectClip(e.target.value === '' ? null : e.target.value)}
                    className="w-full bg-white/5 text-white text-[12px] font-medium rounded-lg px-3 py-2 border border-white/10 focus:outline-none focus:ring-2 focus:ring-umbrella-accent/40 focus:border-transparent cursor-pointer appearance-none"
                    style={{
                      backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23ffffff80' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 0.6rem center',
                      backgroundSize: '0.9rem',
                      paddingRight: '2rem',
                    }}
                  >
                    <option value="" className="bg-ink text-white">Libya (total)</option>
                    {clips.map(clip => (
                      <option key={clip.clippedLayerName} value={clip.clippedLayerName} className="bg-ink text-white">
                        {clip.country}
                      </option>
                    ))}
                  </select>
                )}
                {selectedClip && (
                  <p className="mt-2 text-[10px] text-white/35 leading-snug">
                    City view · auto-zoom
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ─── Stats Panel ─── */}
        {(statsLoading || statsResult || statsError) && (
          <div className="absolute top-20 right-4 z-[998] bg-white rounded-xl shadow-2xl border border-umbrella-border max-w-sm w-full overflow-hidden">
            <div className="px-4 py-3 border-b border-umbrella-border flex items-center justify-between bg-umbrella-bg-alt">
              <h3 className="text-sm font-semibold text-umbrella-text flex items-center gap-2">
                <BarChart3 size={16} className="text-umbrella-accent" /> Statistics
              </h3>
              <button onClick={() => { setStatsResult(null); setStatsError(''); }} className="p-1 hover:bg-gray-200 rounded transition">
                <X size={14} className="text-umbrella-text-secondary" />
              </button>
            </div>

            {statsLoading && (
              <div className="p-6 flex items-center justify-center gap-3">
                <Loader2 className="w-5 h-5 animate-spin text-umbrella-accent" />
                <span className="text-sm text-umbrella-text-secondary">Calculating…</span>
              </div>
            )}

            {statsError && (
              <div className="p-4 text-sm text-red-600 bg-red-50">{statsError}</div>
            )}

            {statsResult && (
              <div className="p-4 space-y-3 max-h-80 overflow-y-auto">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-umbrella-text-secondary">Total area</span>
                  <span className="font-semibold text-umbrella-text">{statsResult.total_area_km2.toFixed(1)} km²</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-umbrella-text-secondary">Pixel resolution</span>
                  <span className="font-semibold text-umbrella-text">{statsResult.pixel_size_m} m</span>
                </div>

                {/* Class breakdown */}
                <div className="space-y-2 pt-2 border-t border-umbrella-border">
                  {statsResult.classes
                    .filter(c => c.percentage > 0)
                    .sort((a, b) => b.percentage - a.percentage)
                    .map(cls => (
                      <div key={cls.class_id} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-umbrella-text font-medium">{cls.class_name}</span>
                          <span className="text-umbrella-text-secondary">{cls.percentage}% · {cls.area_km2.toFixed(1)} km²</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div className="bg-umbrella-accent h-1.5 rounded-full transition-all" style={{ width: `${Math.min(cls.percentage, 100)}%` }} />
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ─── Compare + Export buttons (top center, hidden in compare mode) ─── */}
        {!isCompareMode && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-[997] flex items-center gap-2">
          <button
            onClick={() => setShowComparePicker(true)}
            className="bg-ink hover:bg-ink/90 text-white text-sm font-medium px-4 py-2 rounded-xl shadow-2xl border border-white/10 flex items-center gap-2 transition"
          >
            <span className="text-lg leading-none">⇔</span>
            Compare
          </button>

          {/* Export dropdown */}
          <div className="relative" ref={exportMenuRef}>
            <button
              onClick={() => setShowExportMenu(!showExportMenu)}
              disabled={isExporting}
              className="bg-ink hover:bg-ink/90 text-white text-sm font-medium px-4 py-2 rounded-xl shadow-2xl border border-white/10 flex items-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isExporting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download size={15} />
              )}
              {isExporting ? 'Export…' : 'Export'}
              <ChevronDown size={13} className={`transition-transform ${showExportMenu ? 'rotate-180' : ''}`} />
            </button>
            {showExportMenu && (
              <div className="absolute top-full right-0 mt-1 w-48 bg-ink rounded-xl shadow-2xl border border-white/10 overflow-hidden">
                <button
                  onClick={handleExportJPEG}
                  disabled={isExporting}
                  className="w-full text-left px-4 py-2.5 text-sm text-white/80 hover:bg-white/5 flex items-center gap-2.5 transition disabled:opacity-50"
                >
                  <ImageIcon size={15} className="text-white/50" />
                  JPEG (map)
                </button>
                <button
                  onClick={() => {
                    setShowExportMenu(false);
                    if (activeClipDownloadUrl) {
                      window.open(activeClipDownloadUrl, '_blank');
                    }
                  }}
                  disabled={!activeClipDownloadUrl}
                  className={`w-full text-left px-4 py-2.5 text-sm flex items-center gap-2.5 border-t border-white/5 transition ${
                    activeClipDownloadUrl
                      ? 'text-white/80 hover:bg-white/5 cursor-pointer'
                      : 'text-white/25 cursor-not-allowed'
                  }`}
                  title={!activeClipDownloadUrl ? 'Select a clipped city to download the .tif raster' : 'Download the .tif raster for the displayed area'}
                >
                  <FileDown size={15} className={activeClipDownloadUrl ? 'text-white/50' : 'text-white/20'} />
                  TIFF (raster)
                  {!activeClipDownloadUrl && <span className="ml-auto text-[10px] opacity-60">🔒</span>}
                </button>
              </div>
            )}
          </div>
        </div>
        )}

        {isCompareMode && (
          <div className="absolute top-32 left-1/2 -translate-x-1/2 z-[1000] flex flex-col items-center gap-2">
            {/* Layer names bar */}
            <div className="bg-ink text-white text-sm font-medium px-4 py-2 rounded-xl shadow-2xl border border-white/10 flex items-center gap-4 max-w-[90vw]">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-white/40 text-xs shrink-0">L:</span>
                <span className="break-words truncate">{leftLayer?.name || '—'}</span>
              </div>
              <span className="text-white/20 shrink-0">|</span>
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-white/40 text-xs shrink-0">R:</span>
                <span className="break-words truncate">{rightLayer?.name || '—'}</span>
              </div>
              <button onClick={exitCompare} className="bg-white/10 text-white px-2 py-0.5 rounded text-xs font-semibold hover:bg-white/20 transition shrink-0 ml-2">
                Exit
              </button>
            </div>

            {/* Extent selector */}
            <select
                value={compareSelectedCountry ?? ''}
                onChange={e => handleCompareClipSelect(e.target.value === '' ? null : e.target.value)}
                className="bg-ink text-white text-[12px] font-medium rounded-lg px-3 py-1.5 border border-white/10 shadow-xl focus:outline-none focus:ring-2 focus:ring-umbrella-accent/40 cursor-pointer appearance-none"
                style={{
                  backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23ffffff80' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 0.6rem center',
                  backgroundSize: '0.9rem',
                  paddingRight: '2rem',
                }}
              >
                <option value="" className="bg-ink text-white">Libya (total)</option>
                {compareClips.map(clip => (
                  <option key={clip.country} value={clip.country} className="bg-ink text-white">{clip.country}</option>
                ))}
              </select>
          </div>
        )}

        {/* Compare legends */}
        {isCompareMode && leftLegend && leftLegend.length > 0 && (
          <div className="absolute bottom-6 left-4 z-[998] bg-ink rounded-lg shadow-xl p-3 min-w-[160px]">
            <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-white/40 mb-2">Legend L</p>
            <div className="space-y-1">
              {leftLegend.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-sm shrink-0 border border-white/10" style={{ backgroundColor: item.color }} />
                  <span className="text-[10px] text-white/70 leading-none">{getLegendLabel(item)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {isCompareMode && rightLegend && rightLegend.length > 0 && (
          <div className="absolute bottom-6 right-6 z-[998] bg-ink rounded-lg shadow-xl p-3 min-w-[160px]">
            <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-white/40 mb-2">Legend R</p>
            <div className="space-y-1">
              {rightLegend.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-sm shrink-0 border border-white/10" style={{ backgroundColor: item.color }} />
                  <span className="text-[10px] text-white/70 leading-none">{getLegendLabel(item)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Compare picker modal */}
        {showComparePicker && (
          <div className="absolute inset-0 z-[2000] flex items-center justify-center bg-black/50" onClick={() => setShowComparePicker(false)}>
            <div className="bg-ink rounded-2xl shadow-2xl border border-white/10 p-6 w-full max-w-md mx-4" onClick={e => e.stopPropagation()}>
              <h3 className="text-lg font-serif text-white mb-6">Compare two layers</h3>
              <div className="mb-5">
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mb-2">Left layer</label>
                <select
                  value={leftLayerId ?? ''}
                  onChange={e => setLeftLayerId(e.target.value ? Number(e.target.value) : null)}
                  className="w-full bg-white/5 text-white text-sm rounded-lg px-3 py-2 border border-white/10 focus:outline-none focus:ring-2 focus:ring-umbrella-accent/40 cursor-pointer appearance-none"
                >
                  <option value="" className="bg-ink text-white">Choose…</option>
                  {flattenLayersWithPath(groups, ungroupedLayers).map(({ layer, path }) => (
                    <option key={layer.id} value={layer.id} className="bg-ink text-white">{path} › {layer.name}</option>
                  ))}
                </select>
              </div>
              <div className="mb-5">
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mb-2">Right layer</label>
                <select
                  value={rightLayerId ?? ''}
                  onChange={e => setRightLayerId(e.target.value ? Number(e.target.value) : null)}
                  className="w-full bg-white/5 text-white text-sm rounded-lg px-3 py-2 border border-white/10 focus:outline-none focus:ring-2 focus:ring-umbrella-accent/40 cursor-pointer appearance-none"
                >
                  <option value="" className="bg-ink text-white">Choose…</option>
                  {flattenLayersWithPath(groups, ungroupedLayers).map(({ layer, path }) => (
                    <option key={layer.id} value={layer.id} className="bg-ink text-white">{path} › {layer.name}</option>
                  ))}
                </select>
              </div>
              {leftLayerId && rightLayerId && leftLayerId === rightLayerId && (
                <p className="text-sm text-red-400 mb-4">Please choose two different layers</p>
              )}
              <div className="flex gap-3">
                <button
                  onClick={startCompare}
                  disabled={!leftLayerId || !rightLayerId || leftLayerId === rightLayerId}
                  className="flex-1 bg-umbrella-accent text-white text-sm font-medium py-2.5 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  Compare
                </button>
                <button
                  onClick={() => { setShowComparePicker(false); setLeftLayerId(null); setRightLayerId(null); }}
                  className="flex-1 bg-white/5 hover:bg-white/10 text-white text-sm font-medium py-2.5 rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ─── Floating Sidebar (hidden in compare mode) ─── */}
        {!isCompareMode && (
        <div className="absolute top-20 left-4 z-[999]">
          <div className="h-[calc(100vh-6rem)] w-72 bg-ink rounded-2xl shadow-2xl border border-white/10 flex flex-col overflow-hidden transition-all duration-300">
            {/* Header */}
            <div className="px-5 py-5 border-b border-white/10">
              <h2 className="font-serif text-lg text-white tracking-tight">Geoportal</h2>
              <p className="text-[10px] text-white/40 mt-0.5 uppercase tracking-[0.2em] font-semibold">Map layers</p>
            </div>

            {/* Base map selector */}
            <div className="px-5 py-4 border-b border-white/10">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/30 mb-3">Base map</p>
              <div className="flex gap-2">
                {([
                  { key: 'satellite' as BaseMap, label: 'Satellite', icon: <Satellite size={13} /> },
                  { key: 'osm' as BaseMap, label: 'OSM', icon: <Map size={13} /> },
                ]).map((bm) => (
                  <button key={bm.key} onClick={() => setBaseMap(bm.key)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-[11px] font-semibold uppercase tracking-wider transition-all ${baseMap === bm.key ? 'bg-umbrella-accent text-white shadow-md' : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/70'}`}>
                    {bm.icon}{bm.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Layer groups */}
            <div className="flex-1 overflow-y-auto px-4 py-3 geo-sidebar-scroll">
              {layersLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-5 h-5 animate-spin text-umbrella-accent" />
                </div>
              ) : (
                <>
                  {/* Groups */}
                  {groups.map(group => renderGroup(group))}

                  {/* Ungrouped layers */}
                  {ungroupedLayers.length > 0 && (
                    <div className="mt-2">
                      {groups.length > 0 && (
                        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/30 mb-2 px-2">Ungrouped</p>
                      )}
                      {ungroupedLayers.map(layer => renderLayerItem(layer))}
                    </div>
                  )}

                  {groups.length === 0 && ungroupedLayers.length === 0 && (
                    <div className="text-center py-8">
                      <p className="text-[11px] text-white/40">No layers available</p>
                      <p className="text-[10px] text-white/25 mt-1">Sync from admin</p>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer info */}
            <div className="px-5 py-3 border-t border-white/10">
              <p className="text-[9px] text-white/25 leading-relaxed">
                Data © UMBRELLA Libya / Environmental monitoring project<br />
                FEM/UNEP funding
              </p>
            </div>
          </div>
        </div>
        )}

      </div>
    </div>
  );
}
