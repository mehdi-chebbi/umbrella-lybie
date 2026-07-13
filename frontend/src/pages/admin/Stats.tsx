import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import api from '@/services/api';

interface LayerStatsStatus {
  id: number;
  geoserver_name: string;
  display_name: string;
  file_path: string;
  calculatedCountries: number;
  totalCountries: number;
  fullyCalculated: boolean;
  isRunning: boolean;
  canCalculate: boolean;
}

interface BatchStatusResponse {
  layers: LayerStatsStatus[];
  totalCountries: number;
}

interface CalculatedCountriesResponse {
  total: number;
  calculated: string[];
  remaining: string[];
}

export default function AdminStats() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [layers, setLayers] = useState<LayerStatsStatus[]>([]);
  const [totalCountries, setTotalCountries] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [calculatingLayerId, setCalculatingLayerId] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error' | 'info'>('info');

  // Delete states
  const [deletingLayerId, setDeletingLayerId] = useState<number | null>(null);
  const [confirmAction, setConfirmAction] = useState<{
    title: string;
    message: string;
    onConfirm: () => void;
  } | null>(null);

  // Country detail modal
  const [modalLayer, setModalLayer] = useState<LayerStatsStatus | null>(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalData, setModalData] = useState<CalculatedCountriesResponse | null>(null);
  const [countrySearch, setCountrySearch] = useState('');

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'admin')) {
      navigate('/admin/connexion');
      return;
    }
    if (!authLoading && user && user.role === 'admin') {
      fetchStatus();
    }
  }, [authLoading, user]);

  const fetchStatus = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/stats/batch-status');
      setLayers(data.layers);
      setTotalCountries(data.totalCountries);
    } catch (err: any) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Auto-refresh if any layer is running
  useEffect(() => {
    const anyRunning = layers.some(l => l.isRunning);
    if (!anyRunning) return;

    const interval = setInterval(() => {
      fetchStatus();
    }, 5000);

    return () => clearInterval(interval);
  }, [layers, fetchStatus]);

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToastMessage(message);
    setToastType(type);
    setTimeout(() => setToastMessage(''), 5000);
  };

  const handleStartCalculate = async (layer: LayerStatsStatus) => {
    if (!layer.canCalculate) {
      showToast('Cette couche nécessite file_path et class_labels', 'error');
      return;
    }
    if (layer.isRunning) {
      showToast('Un calcul est déjà en cours pour cette couche', 'info');
      return;
    }

    setCalculatingLayerId(layer.id);
    setError('');

    try {
      const { data } = await api.post('/stats/batch', { layerId: layer.id });
      showToast(`Calcul démarré pour ${layer.display_name} (${data.totalCountries} régions)`, 'success');
      fetchStatus();
    } catch (err: any) {
      const msg = err.response?.data?.message || err.response?.data?.error || err.message;
      setError(msg);
      showToast(msg, 'error');
    } finally {
      setCalculatingLayerId(null);
    }
  };

  const handleOpenCountryModal = async (layer: LayerStatsStatus) => {
    setModalLayer(layer);
    setModalData(null);
    setCountrySearch('');
    setModalLoading(true);

    try {
      const { data } = await api.get(`/stats/layer/${layer.id}/calculated-countries`);
      setModalData(data);
    } catch (err: any) {
      showToast(err.response?.data?.message || err.message, 'error');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDeleteAllForLayer = (layer: LayerStatsStatus) => {
    setConfirmAction({
      title: 'Supprimer les statistiques',
      message: `Voulez-vous vraiment supprimer les ${layer.calculatedCountries} statistiques de ${layer.display_name} ?`,
      onConfirm: async () => {
        setConfirmAction(null);
        setDeletingLayerId(layer.id);
        try {
          const { data } = await api.delete(`/stats/layer/${layer.id}`);
          showToast(`${data.total} statistiques supprimées pour ${layer.display_name}`, 'success');
          fetchStatus();
          if (modalLayer?.id === layer.id) handleCloseModal();
        } catch (err: any) {
          showToast(err.response?.data?.message || err.message, 'error');
        } finally {
          setDeletingLayerId(null);
        }
      },
    });
  };

  const handleCloseModal = () => {
    setModalLayer(null);
    setModalData(null);
    setCountrySearch('');
  };

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-umbrella-accent mx-auto" />
          <p className="mt-4 text-umbrella-text-secondary">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!user || user.role !== 'admin') return null;

  const fullyCalculatedCount = layers.filter(l => l.fullyCalculated).length;
  const partiallyCalculatedCount = layers.filter(l => l.calculatedCountries > 0 && !l.fullyCalculated).length;
  const notCalculatedCount = layers.filter(l => l.calculatedCountries === 0).length;
  const runningCount = layers.filter(l => l.isRunning).length;

  const getProgressPercentage = (layer: LayerStatsStatus) => {
    if (layer.totalCountries === 0) return 0;
    return Math.round((layer.calculatedCountries / layer.totalCountries) * 100);
  };

  const filteredCalculated = modalData?.calculated.filter(c =>
    c.toLowerCase().includes(countrySearch.toLowerCase())
  ) || [];
  const filteredRemaining = modalData?.remaining.filter(c =>
    c.toLowerCase().includes(countrySearch.toLowerCase())
  ) || [];

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-umbrella-text">Statistiques pré-calculées</h1>
          <p className="text-umbrella-text-secondary mt-1">Pré-calcul des statistiques par région pour chaque couche raster</p>
        </div>
        <button
          onClick={fetchStatus}
          className="px-4 py-2 bg-umbrella-bg-alt text-umbrella-text rounded-lg hover:bg-umbrella-border transition font-medium text-sm flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Actualiser
        </button>
      </div>

      {/* Toast */}
      {toastMessage && (
        <div className={`mb-6 px-4 py-3 rounded-lg flex items-center gap-2 ${
          toastType === 'success' ? 'bg-green-50 border border-green-200 text-green-800' :
          toastType === 'error' ? 'bg-red-50 border border-red-200 text-red-700' :
          'bg-blue-50 border border-blue-200 text-blue-800'
        }`}>
          {toastType === 'success' && (
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          )}
          {toastType === 'error' && (
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          )}
          {toastType === 'info' && (
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-5">
          <p className="text-umbrella-text-secondary text-xs">Couches raster</p>
          <p className="text-2xl font-bold text-umbrella-text">{layers.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5">
          <p className="text-umbrella-text-secondary text-xs">Complètes</p>
          <p className="text-2xl font-bold text-green-600">{fullyCalculatedCount}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5">
          <p className="text-umbrella-text-secondary text-xs">Partielles</p>
          <p className="text-2xl font-bold text-amber-600">{partiallyCalculatedCount}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5">
          <p className="text-umbrella-text-secondary text-xs">Non calculées</p>
          <p className="text-2xl font-bold text-red-600">{notCalculatedCount}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5 col-span-2 md:col-span-1">
          <p className="text-umbrella-text-secondary text-xs">En cours</p>
          <p className="text-2xl font-bold text-blue-600">{runningCount}</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-umbrella-border flex justify-between items-center">
          <h2 className="text-lg font-semibold text-umbrella-text">
            Couches raster
            <span className="text-sm font-normal text-umbrella-text-secondary ml-2">
              {totalCountries} régions / raster
            </span>
          </h2>
          {runningCount > 0 && (
            <div className="flex items-center gap-2 text-blue-600">
              <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span className="text-sm font-medium">Actualisation auto</span>
            </div>
          )}
        </div>

        {layers.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <svg className="w-12 h-12 text-umbrella-text-light mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-umbrella-text-secondary">Aucune couche calculable</p>
            <p className="text-umbrella-text-light text-sm mt-1">Les couches nécessitent file_path et class_labels</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-umbrella-bg-alt">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-umbrella-text-secondary uppercase tracking-wider">Couche</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-umbrella-text-secondary uppercase tracking-wider">Progression</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-umbrella-text-secondary uppercase tracking-wider">Statut</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-umbrella-text-secondary uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-umbrella-border">
                {layers.map((layer) => {
                  const progress = getProgressPercentage(layer);
                  return (
                    <tr key={layer.id} className={`hover:bg-umbrella-bg-alt/50 ${layer.isRunning ? 'bg-blue-50/50' : ''}`}>
                      {/* Layer Name */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-umbrella-text">{layer.display_name}</div>
                        <div className="text-xs text-umbrella-text-light">{layer.geoserver_name}</div>
                      </td>

                      {/* Progress - Clickable */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => handleOpenCountryModal(layer)}
                          className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition group"
                          title="Voir les détails"
                        >
                          <span className="text-sm font-medium text-umbrella-text min-w-[60px]">
                            {layer.calculatedCountries}/{layer.totalCountries}
                          </span>
                          <div className="w-32 bg-gray-200 rounded-full h-2 relative">
                            <div
                              className={`h-2 rounded-full transition-all duration-300 ${
                                layer.fullyCalculated ? 'bg-green-500' :
                                layer.calculatedCountries > 0 ? 'bg-amber-500' :
                                'bg-gray-300'
                              }`}
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                          <span className="text-xs text-umbrella-text-secondary">{progress}%</span>
                          <svg className="w-3.5 h-3.5 text-umbrella-text-light group-hover:text-umbrella-text transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </td>

                      {/* Status Badge */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        {layer.isRunning ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                            <svg className="w-3 h-3 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            Calcul en cours
                          </span>
                        ) : layer.fullyCalculated ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            Complète
                          </span>
                        ) : layer.calculatedCountries > 0 ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-full bg-amber-100 text-amber-800">
                            Partielle
                          </span>
                        ) : !layer.canCalculate ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-full bg-gray-100 text-umbrella-text-secondary">
                            Sans labels
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
                            Non calculée
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        {layer.isRunning ? (
                          <span className="text-sm text-blue-600 font-medium flex items-center gap-1">
                            <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                            Traitement...
                          </span>
                        ) : layer.fullyCalculated ? (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-green-600 font-medium">À jour</span>
                            <button
                              onClick={() => handleDeleteAllForLayer(layer)}
                              disabled={deletingLayerId === layer.id || layer.isRunning}
                              className={`px-3 py-1.5 text-sm font-medium rounded-lg transition flex items-center gap-1.5 ${
                                deletingLayerId === layer.id
                                  ? 'opacity-50 cursor-not-allowed'
                                  : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'
                              }`}
                              title={`Supprimer ${layer.calculatedCountries} statistiques`}
                            >
                              {deletingLayerId === layer.id ? (
                                <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                              ) : (
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              )}
                              <span className="hidden sm:inline">Supprimer</span>
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleStartCalculate(layer)}
                            disabled={calculatingLayerId === layer.id || !layer.canCalculate}
                            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition flex items-center gap-1.5 ${
                              !layer.canCalculate
                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                : 'bg-umbrella-accent text-white hover:bg-umbrella-accent/90'
                            } ${calculatingLayerId === layer.id ? 'opacity-50' : ''}`}
                            title={!layer.canCalculate ? 'Ajoutez file_path et class_labels à cette couche' : `Calculer ${layer.totalCountries - layer.calculatedCountries} régions restantes`}
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                            {layer.calculatedCountries > 0 ? 'Continuer' : 'Tout calculer'}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Info Box */}
      <div className="mt-6 bg-umbrella-bg-alt border border-umbrella-border rounded-xl p-4">
        <h3 className="text-sm font-semibold text-umbrella-text mb-2">Comment ça marche</h3>
        <ul className="text-sm text-umbrella-text-secondary space-y-1">
          <li>- Cliquez sur la barre de progression pour voir les détails par région</li>
          <li>- « Tout calculer » lance le calcul pour les {totalCountries} régions</li>
          <li>- « Continuer » ne calcule que les régions manquantes</li>
          <li>- Les statistiques sont servies instantanément depuis la base de données</li>
          <li>- L'actualisation automatique s'active pendant un calcul en cours</li>
        </ul>
      </div>

      {/* Country Detail Modal */}
      {modalLayer && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={handleCloseModal}>
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[85vh] flex flex-col" onClick={e => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-umbrella-border flex justify-between items-center shrink-0">
              <div>
                <h3 className="text-lg font-semibold text-umbrella-text">{modalLayer.display_name}</h3>
                <p className="text-sm text-umbrella-text-secondary mt-0.5">
                  {modalLayer.calculatedCountries}/{modalLayer.totalCountries} régions calculées
                </p>
              </div>
              <button onClick={handleCloseModal} className="p-1.5 hover:bg-umbrella-bg-alt rounded-lg transition">
                <svg className="w-5 h-5 text-umbrella-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1">
              {modalLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-umbrella-accent" />
                </div>
              ) : modalData ? (
                <>
                  {/* Progress bar */}
                  <div className="mb-5">
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full transition-all duration-500 ${
                          modalLayer.fullyCalculated ? 'bg-green-500' :
                          modalLayer.calculatedCountries > 0 ? 'bg-amber-500' :
                          'bg-gray-300'
                        }`}
                        style={{ width: `${getProgressPercentage(modalLayer)}%` }}
                      />
                    </div>
                    <div className="flex justify-between mt-1.5 text-xs text-umbrella-text-secondary">
                      <span>{getProgressPercentage(modalLayer)}% terminé</span>
                      <span>{modalData.total - modalLayer.calculatedCountries} restantes</span>
                    </div>
                  </div>

                  {/* Search */}
                  <div className="mb-4">
                    <div className="relative">
                      <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-umbrella-text-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <input
                        type="text"
                        value={countrySearch}
                        onChange={(e) => setCountrySearch(e.target.value)}
                        placeholder="Rechercher une région..."
                        className="w-full pl-9 pr-3 py-2 border border-umbrella-border rounded-lg text-sm focus:ring-2 focus:ring-umbrella-accent focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Calculated */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-green-700 mb-2 flex items-center gap-1.5">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Calculées ({countrySearch ? filteredCalculated.length : modalData.calculated.length})
                    </h4>
                    <div className="max-h-48 overflow-y-auto border border-green-200 rounded-lg bg-green-50/50">
                      {filteredCalculated.length === 0 ? (
                        <p className="text-sm text-umbrella-text-light py-3 px-3">Aucun résultat</p>
                      ) : (
                        <div className="flex flex-wrap gap-1.5 p-2">
                          {filteredCalculated.map(country => (
                            <span key={country} className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-800 rounded-md text-xs font-medium">
                              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              {country}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Remaining */}
                  {filteredRemaining.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold text-umbrella-text-secondary mb-2 flex items-center gap-1.5">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Restantes ({countrySearch ? filteredRemaining.length : modalData.remaining.length})
                      </h4>
                      <div className="max-h-48 overflow-y-auto border border-umbrella-border rounded-lg bg-umbrella-bg-alt/50">
                        <div className="flex flex-wrap gap-1.5 p-2">
                          {filteredRemaining.map(country => (
                            <span key={country} className="inline-flex items-center px-2 py-0.5 bg-gray-100 text-umbrella-text-secondary rounded-md text-xs font-medium">
                              {country}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <p className="text-umbrella-text-secondary text-sm text-center py-8">Impossible de charger les détails</p>
              )}
            </div>

            {/* Delete button in modal footer */}
            {modalLayer.calculatedCountries > 0 && !modalLayer.isRunning && (
              <div className="px-6 py-3 border-t border-umbrella-border flex justify-end">
                <button
                  onClick={() => handleDeleteAllForLayer(modalLayer)}
                  disabled={deletingLayerId === modalLayer.id}
                  className={`px-3 py-1.5 text-sm font-medium rounded-lg transition flex items-center gap-1.5 ${
                    deletingLayerId === modalLayer.id
                      ? 'opacity-50 cursor-not-allowed'
                      : 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'
                  }`}
                >
                  {deletingLayerId === modalLayer.id ? (
                    <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  )}
                  {deletingLayerId === modalLayer.id ? 'Suppression...' : 'Tout supprimer'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Confirm Delete Dialog */}
      {confirmAction && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4" onClick={() => setConfirmAction(null)}>
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full" onClick={e => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-umbrella-text">{confirmAction.title}</h3>
              </div>
              <p className="text-sm text-umbrella-text-secondary mb-6">{confirmAction.message}</p>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setConfirmAction(null)}
                  className="px-4 py-2 text-sm font-medium text-umbrella-text bg-umbrella-bg-alt rounded-lg hover:bg-umbrella-border transition"
                >
                  Annuler
                </button>
                <button
                  onClick={confirmAction.onConfirm}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition"
                >
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}