import { Router, Request, Response } from 'express';
import { query } from '../db/connection.js';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { authMiddleware, adminOnly } from '../middleware/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = Router();

// In-memory set to track layers currently being batch-calculated
const runningBatchStatsLayers = new Set<number>();

const CLIP_SERVICE_URL = process.env.CLIP_SERVICE_URL || 'http://clip-service:3005';
const GEOJSON_DIR = process.env.GEOJSON_DIR || '/app/geojson';

// ============================================
// PUBLIC - Pre-calculated stats (used by Geoportail)
// ============================================

// GET /api/stats/country/:countryFile/layer/:layerId
// Public — no auth required, called from the map
router.get('/country/:countryFile/layer/:layerId', async (req: Request, res: Response): Promise<void> => {
  try {
    const { countryFile, layerId } = req.params;

    const result = await query(
      'SELECT * FROM country_stats WHERE country_file = $1 AND layer_id = $2',
      [countryFile, layerId]
    );

    if (result.rows.length === 0) {
      res.status(404).json({
        error: 'Statistiques non trouvées',
        message: 'Les statistiques pré-calculées pour cette région et cette couche ne sont pas encore disponibles.'
      });
      return;
    }

    const row = result.rows[0];
    res.json({
      layer_name: row.layer_name || null,
      country_file: row.country_file,
      total_area_km2: row.total_area_km2,
      pixel_size_m: row.pixel_size_m,
      classes: row.class_stats,
      computed_at: row.computed_at,
    });
  } catch (error: any) {
    console.error('[Country Stats] Erreur:', error);
    res.status(500).json({
      error: 'Échec de la récupération des statistiques',
      message: error.message
    });
  }
});

// ============================================
// ADMIN-ONLY - Batch stats management
// ============================================

// All remaining routes require admin auth
router.use(authMiddleware, adminOnly);

// ============================================
// BATCH STATS - Pre-calcul des statistiques
// ============================================

// Helper: Check if clip-service is healthy, with retries
async function waitForClipService(maxRetries = 5, delayMs = 3000): Promise<boolean> {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const resp = await fetch(`${CLIP_SERVICE_URL}/health`, { signal: AbortSignal.timeout(5000) });
      if (resp.ok) return true;
    } catch {
      // service not ready yet
    }
    if (i < maxRetries - 1) {
      console.log(`[Batch Stats] Clip-service non prêt, nouvel essai dans ${delayMs / 1000}s... (${i + 1}/${maxRetries})`);
      await new Promise(resolve => setTimeout(resolve, delayMs));
    }
  }
  return false;
}

// Helper: Read geojson files from disk
function getGeojsonFiles(): string[] {
  const geojsonDir = path.join(__dirname, '../../geojson');
  if (!fs.existsSync(geojsonDir)) return [];
  return fs.readdirSync(geojsonDir)
    .filter((file: string) => file.endsWith('.geojson'))
    .sort();
}

// GET /api/stats/batch-status
router.get('/batch-status', async (_req: Request, res: Response): Promise<void> => {
  try {
    const layersResult = await query(`
      SELECT id, geoserver_name, display_name, file_path, class_labels
      FROM layers
      WHERE file_path IS NOT NULL
        AND file_path != ''
        AND class_labels IS NOT NULL
        AND NOT geoserver_name LIKE 'clip_%'
      ORDER BY display_name ASC NULLS LAST, geoserver_name ASC
    `);

    const totalCountries = getGeojsonFiles().length;

    const layersWithProgress = await Promise.all(
      layersResult.rows.map(async (layer: any) => {
        const countResult = await query(
          'SELECT COUNT(*) as count FROM country_stats WHERE layer_id = $1',
          [layer.id]
        );
        const calculatedCount = parseInt(countResult.rows[0]?.count || '0');
        return {
          id: layer.id,
          geoserver_name: layer.geoserver_name,
          display_name: layer.display_name || layer.geoserver_name,
          file_path: layer.file_path,
          calculatedCountries: calculatedCount,
          totalCountries,
          fullyCalculated: calculatedCount >= totalCountries,
          isRunning: runningBatchStatsLayers.has(layer.id),
          canCalculate: !!layer.file_path && !!layer.class_labels,
        };
      })
    );

    res.json({
      layers: layersWithProgress,
      totalCountries,
    });
  } catch (error: any) {
    console.error('[Stats Batch Status] Erreur:', error);
    res.status(500).json({
      error: 'Échec de la récupération du statut',
      message: error.message
    });
  }
});

// GET /api/stats/layer/:layerId/calculated-countries
router.get('/layer/:layerId/calculated-countries', async (req: Request, res: Response): Promise<void> => {
  try {
    const { layerId } = req.params;

    const allCountries = getGeojsonFiles().map(f => f.replace('.geojson', ''));

    const calculatedResult = await query(
      'SELECT country_file FROM country_stats WHERE layer_id = $1',
      [layerId]
    );
    const calculatedFiles = new Set(calculatedResult.rows.map((r: any) => (r.country_file as string).replace('.geojson', '')));

    const calculated = allCountries.filter(c => calculatedFiles.has(c));
    const remaining = allCountries.filter(c => !calculatedFiles.has(c));

    res.json({
      total: allCountries.length,
      calculated,
      remaining,
    });
  } catch (error: any) {
    console.error('[Calculated Countries] Erreur:', error);
    res.status(500).json({
      error: 'Échec de la récupération des régions calculées',
      message: error.message
    });
  }
});

// GET /api/stats/country/:countryFile/layer/:layerId
router.get('/country/:countryFile/layer/:layerId', async (req: Request, res: Response): Promise<void> => {
  try {
    const { countryFile, layerId } = req.params;

    const result = await query(
      'SELECT * FROM country_stats WHERE country_file = $1 AND layer_id = $2',
      [countryFile, layerId]
    );

    if (result.rows.length === 0) {
      res.status(404).json({
        error: 'Statistiques non trouvées',
        message: 'Les statistiques pré-calculées pour cette région et cette couche ne sont pas encore disponibles.'
      });
      return;
    }

    const row = result.rows[0];
    res.json({
      layer_name: row.layer_name || null,
      country_file: row.country_file,
      total_area_km2: row.total_area_km2,
      pixel_size_m: row.pixel_size_m,
      classes: row.class_stats,
      computed_at: row.computed_at,
    });
  } catch (error: any) {
    console.error('[Country Stats] Erreur:', error);
    res.status(500).json({
      error: 'Échec de la récupération des statistiques',
      message: error.message
    });
  }
});

// Helper: Calculate stats for a single country for a given layer
async function calculateStatsForCountry(
  countryFile: string,
  layerDbId: number,
  file_path: string,
  geoserver_name: string,
  classLabels: any
): Promise<{ success: boolean; countryFile: string; error?: string }> {
  const countryName = countryFile.replace('.geojson', '');

  try {
    console.log(`[Batch Stats] Calcul des stats pour ${countryName} sur ${geoserver_name}...`);

    const geojsonPath = path.join(GEOJSON_DIR, countryFile);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10 * 60 * 1000); // 10 min

    const response = await fetch(`${CLIP_SERVICE_URL}/stats`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        raster_path: file_path,
        geojson_path: geojsonPath,
      }),
      signal: controller.signal,
    }).finally(() => clearTimeout(timeoutId));

    if (!response.ok) {
      const errorData = await response.text();
      console.error(`[Batch Stats] Échec pour ${countryName}:`, errorData);
      return { success: false, countryFile, error: errorData || 'Erreur inconnue' };
    }

    const stats = await response.json();

    // Build class_stats array with names
    const classStats = stats.classes.map((cls: any) => ({
      class_id: cls.class_id,
      class_name: classLabels[String(cls.class_id)] || `Inconnu (${cls.class_id})`,
      pixels: cls.pixels,
      area_km2: cls.area_km2,
      percentage: stats.total_pixels > 0 ? Math.round((cls.pixels / stats.total_pixels) * 100 * 10) / 10 : 0,
    }));

    // Store in country_stats table
    await query(
      `INSERT INTO country_stats (layer_id, country_file, total_area_km2, pixel_size_m, class_stats)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (layer_id, country_file) DO UPDATE
       SET total_area_km2 = EXCLUDED.total_area_km2,
           pixel_size_m = EXCLUDED.pixel_size_m,
           class_stats = EXCLUDED.class_stats,
           computed_at = CURRENT_TIMESTAMP`,
      [layerDbId, countryFile, stats.total_area_km2, stats.pixel_size_m, JSON.stringify(classStats)]
    );

    console.log(`[Batch Stats] Succès: ${countryName} sur ${geoserver_name} (${stats.total_area_km2} km2)`);
    return { success: true, countryFile };
  } catch (error: any) {
    console.error(`[Batch Stats] Erreur pour ${countryName}:`, error.message);
    return { success: false, countryFile, error: error.message };
  }
}

// POST /api/stats/batch
router.post('/batch', async (req: Request, res: Response): Promise<void> => {
  try {
    const { layerId } = req.body;

    if (!layerId) {
      res.status(400).json({ error: 'layerId est requis' });
      return;
    }

    // Check if already running
    if (runningBatchStatsLayers.has(layerId)) {
      res.status(409).json({
        error: 'Calcul en cours',
        message: 'Ce calque est déjà en cours de calcul. Veuillez attendre la fin.'
      });
      return;
    }

    // Get layer info
    const layerResult = await query(
      'SELECT id, file_path, geoserver_name, class_labels FROM layers WHERE id = $1',
      [layerId]
    );

    if (!layerResult.rows[0]) {
      res.status(404).json({ error: 'Couche non trouvée' });
      return;
    }

    const layer = layerResult.rows[0];

    if (!layer.file_path || !layer.class_labels) {
      res.status(400).json({
        error: 'Couche non configurée pour les stats',
        message: 'Cette couche nécessite file_path et class_labels.'
      });
      return;
    }

    // Mark as running
    runningBatchStatsLayers.add(layerId);

    // Get all geojson files
    const geojsonFiles = getGeojsonFiles();

    console.log(`[Batch Stats] Démarrage du batch pour ${layer.geoserver_name} (${geojsonFiles.length} régions)`);

    // Fire-and-forget: respond immediately
    res.json({
      status: 'started',
      message: `Calcul batch démarré pour ${layer.display_name || layer.geoserver_name}`,
      totalCountries: geojsonFiles.length,
    });

    // Run the batch loop asynchronously with sliding-window concurrency
    (async () => {
      let successCount = 0;
      let skipCount = 0;
      let failCount = 0;
      let abortBatch = false;
      const failures: { countryFile: string; error: string }[] = [];

      const MAX_CONCURRENT = parseInt(process.env.MAX_CONCURRENT_STATS || '3', 10);

      // Pre-check which countries are already calculated
      const calculatedResult = await query(
        'SELECT country_file FROM country_stats WHERE layer_id = $1',
        [layer.id]
      );
      const calculatedFiles = new Set(calculatedResult.rows.map((r: any) => r.country_file as string));
      const countriesToProcess = geojsonFiles.filter(f => !calculatedFiles.has(f));
      skipCount = geojsonFiles.length - countriesToProcess.length;

      if (skipCount > 0) {
        console.log(`[Batch Stats] ${skipCount} régions déjà calculées ignorées`);
      }

      console.log(`[Batch Stats] Traitement de ${countriesToProcess.length} régions avec concurrence ${MAX_CONCURRENT}`);

      // Sliding window
      let nextIndex = 0;

      async function processWorker() {
        while (nextIndex < countriesToProcess.length && !abortBatch) {
          const idx = nextIndex++;
          const countryFile = countriesToProcess[idx];
          const countryName = countryFile.replace('.geojson', '');

          // Double-check cache
          const cacheCheck = await query(
            'SELECT 1 FROM country_stats WHERE country_file = $1 AND layer_id = $2',
            [countryFile, layer.id]
          );
          if (cacheCheck.rows.length > 0) {
            skipCount++;
            console.log(`[Batch Stats] ${countryName} ignoré (déjà calculé)`);
            continue;
          }

          const result = await calculateStatsForCountry(
            countryFile, layer.id, layer.file_path,
            layer.geoserver_name, layer.class_labels
          );

          if (result.success) {
            successCount++;
          } else {
            failCount++;
            failures.push({ countryFile: result.countryFile, error: result.error || 'Inconnue' });

            console.log(`[Batch Stats] Vérification de l'état du clip-service après échec...`);
            const isAlive = await waitForClipService(3, 5000);
            if (!isAlive) {
              console.error('[Batch Stats] Clip-service indisponible, abandon du batch');
              abortBatch = true;
            } else {
              console.log('[Batch Stats] Clip-service rétabli, continuation...');
            }
          }
        }
      }

      const workerCount = Math.min(MAX_CONCURRENT, countriesToProcess.length);
      const workers = Array.from({ length: workerCount }, () => processWorker());
      await Promise.all(workers);

      runningBatchStatsLayers.delete(layerId);

      console.log(`[Batch Stats] Terminé pour ${layer.geoserver_name}: ${successCount} calculées, ${skipCount} ignorées, ${failCount} échouées`);
      if (failures.length > 0) {
        console.error(`[Batch Stats] Échecs:`, failures);
      }
    })();

  } catch (error: any) {
    runningBatchStatsLayers.delete(parseInt(req.body.layerId));
    console.error('[Batch Stats] Erreur au démarrage:', error);
    res.status(500).json({
      error: 'Échec du démarrage du calcul batch',
      message: error.message
    });
  }
});

// DELETE /api/stats/layer/:layerId
router.delete('/layer/:layerId', async (req: Request, res: Response): Promise<void> => {
  try {
    const layerId = parseInt(req.params.layerId as string);

    if (isNaN(layerId)) {
      res.status(400).json({ error: 'layerId doit être un nombre' });
      return;
    }

    if (runningBatchStatsLayers.has(layerId)) {
      res.status(409).json({
        error: 'Calcul en cours',
        message: 'Impossible de supprimer pendant le calcul batch pour cette couche.'
      });
      return;
    }

    const countResult = await query(
      'SELECT COUNT(*) as total FROM country_stats WHERE layer_id = $1',
      [layerId]
    );

    const totalCount = parseInt(countResult.rows[0].total);
    if (totalCount === 0) {
      res.status(404).json({ error: 'Aucune statistique trouvée pour cette couche' });
      return;
    }

    const layerResult = await query(
      'SELECT display_name FROM layers WHERE id = $1',
      [layerId]
    );
    const layerName = layerResult.rows[0]?.display_name || `Couche ${layerId}`;

    await query('DELETE FROM country_stats WHERE layer_id = $1', [layerId]);

    console.log(`[Delete Stats] ${totalCount} stats supprimées pour ${layerName} (couche ${layerId})`);

    res.json({
      status: 'success',
      message: `${totalCount} statistiques supprimées avec succès pour ${layerName}`,
      total: totalCount,
      layerId,
    });
  } catch (error: any) {
    console.error('[Delete Stats] Erreur:', error);
    res.status(500).json({
      error: 'Échec de la suppression des statistiques',
      message: error.message
    });
  }
});

export default router;