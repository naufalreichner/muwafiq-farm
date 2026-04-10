import React from 'react';
import { Search, Plus, DollarSign, Filter } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ErrorAlert } from './components/ErrorAlert';
import { LoadingScreen } from './components/LoadingSpinner';
import SheepCard from './components/SheepCard';
import SheepModal from './components/SheepModal';
import ConfirmModal from './components/ConfirmModal';
import TotalRevenueModal from './components/TotalRevenueModal';
import SettingsDropdown from './components/SettingsDropdown';
import { useSheepData } from './hooks/useSheepData';
import { useFilters } from './hooks/useFilters';
import { useModal } from './hooks/useModal';
import { FileService } from './services/fileService';
import { APP_CONFIG } from './constants';
import { Sheep, ConfirmAction } from './types';
import { exportToExcel } from './utils/exportUtils';

function App() {
  const {
    sheepData,
    loading,
    error,
    addSheep,
    updateSheep,
    deleteSheep,
    updateSaleStatus,
    generateDummyData,
    deleteDummyData,
    importData,
    exportData,
    getStatistics,
    clearError
  } = useSheepData();

  const { filters, filteredSheep, uniqueKandang, updateFilter } = useFilters(sheepData);

  const {
    isOpen: isModalOpen,
    open: openModal,
    close: closeModal
  } = useModal();

  const {
    isOpen: isRevenueModalOpen,
    open: openRevenueModal,
    close: closeRevenueModal
  } = useModal();

  const [editingSheep, setEditingSheep] = React.useState<Sheep | null>(null);
  const [confirmAction, setConfirmAction] = React.useState<ConfirmAction | null>(null);
  const [isFilterOpen, setIsFilterOpen] = React.useState(false);

  const handleAddSheep = async (newSheep: Omit<Sheep, 'id'>) => {
    try {
      await addSheep(newSheep);
      closeModal();
    } catch {
      // Error handled by hook
    }
  };

  const handleEditSheep = async (updatedSheep: Sheep) => {
    try {
      await updateSheep(updatedSheep);
      setEditingSheep(null);
      closeModal();
    } catch {
      // Error handled by hook
    }
  };

  const handleDirectUpdateSheep = async (updatedSheep: Sheep) => {
    try {
      await updateSheep(updatedSheep);
    } catch {
      // Error handled by hook
    }
  };
  const handleDeleteSheep = async (id: number) => {
    try {
      await deleteSheep(id);
      setConfirmAction(null);
    } catch {
      // Error handled by hook
    }
  };

  const handleBackupData = () => {
    try {
      exportData().then(data => {
        const filename = `muwafiq-farm-backup-${new Date().toISOString().split('T')[0]}.json`;
        FileService.downloadJSON(data, filename);
      }).catch(() => {
        // Error handled by hook
      });
    } catch {
      // Error handled by hook
    }
  };

  const handleRestoreData = async (file: File) => {
    try {
      const data = await FileService.readFileAsText(file);
      await importData(data);
      alert('Data berhasil dipulihkan!');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Error membaca file!');
    }
  };

  const handleExportExcel = () => {
    try {
      exportToExcel(sheepData);
    } catch (err) {
      console.error('Failed to export excel', err);
      alert('Gagal mengekspor data ke Excel.');
    }
  };

  const handleGenerateDummy = async () => {
    try {
      await generateDummyData();
      setConfirmAction(null);
    } catch {
      // Error handled by hook
    }
  };

  const handleDeleteDummy = async () => {
    try {
      const deletedCount = await deleteDummyData();
      if (deletedCount === 0) {
        alert('Tidak ada data dummy yang ditemukan!');
      } else {
        alert(`Berhasil menghapus ${deletedCount} data dummy!`);
      }
      setConfirmAction(null);
    } catch (err) {
      // Error handled by hook
      setConfirmAction(null);
    }
  };

  const handleConfirmAction = (type: 'generate' | 'deleteDummy') => {
    if (type === 'generate') {
      setConfirmAction({
        type: 'generate',
        title: 'Generate Data Dummy',
        message: 'Apakah Anda yakin ingin menambahkan 10 data domba dummy? Data ini akan ditambahkan ke data yang sudah ada.',
        confirmText: 'Generate',
        confirmColor: 'bg-blue-600 hover:bg-blue-700',
        action: handleGenerateDummy
      });
    } else if (type === 'deleteDummy') {
      const dummyCount = sheepData.filter(sheep => sheep.nomorKalung.startsWith('DUMMY')).length;
      if (dummyCount === 0) {
        alert('Tidak ada data dummy yang ditemukan!');
        return;
      }
      setConfirmAction({
        type: 'deleteDummy',
        title: 'Hapus Data Dummy',
        message: `Apakah Anda yakin ingin menghapus ${dummyCount} data dummy? Aksi ini tidak dapat dibatalkan.`,
        confirmText: 'Hapus',
        confirmColor: 'bg-red-600 hover:bg-red-700',
        action: handleDeleteDummy
      });
    }
  };

  const [statistics, setStatistics] = React.useState<{
    total: number;
    sold: number;
    available: number;
    totalRevenue: number;
    averagePrice: number;
    soldSheep: Sheep[];
    availableSheep: Sheep[];
  }>({
    total: 0,
    sold: 0,
    available: 0,
    totalRevenue: 0,
    averagePrice: 0,
    soldSheep: [],
    availableSheep: []
  });

  React.useEffect(() => {
    getStatistics().then(setStatistics);
  }, [sheepData, getStatistics]);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50">
        {/* Error Alert */}
        {error && (
          <ErrorAlert message={error} onClose={clearError} />
        )}

        {/* Header */}
        <header className="bg-emerald-600 text-white shadow-lg">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3 sm:py-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <h1 className="text-lg sm:text-2xl font-bold">{APP_CONFIG.NAME}</h1>
              </div>

              <div className="flex items-center space-x-1 sm:space-x-2">
                <button
                  onClick={openRevenueModal}
                  className="flex items-center space-x-1 sm:space-x-2 text-emerald-100 hover:text-white hover:bg-emerald-700/50 px-2 sm:px-4 py-2 rounded-lg transition-colors text-sm sm:text-base"
                >
                  <DollarSign size={20} className="sm:w-5 sm:h-5" />
                  <span className="hidden sm:inline">Total Omset</span>
                </button>

                {/* Desktop Add Button */}
                <button
                  onClick={() => {
                    setEditingSheep(null);
                    openModal();
                  }}
                  className="hidden sm:flex items-center space-x-2 bg-white text-emerald-600 hover:bg-emerald-50 px-4 py-2 rounded-lg transition-colors shadow-sm font-medium"
                >
                  <Plus size={20} className="w-5 h-5" />
                  <span>Tambah Domba</span>
                </button>

                <SettingsDropdown
                  onBackupData={handleBackupData}
                  onRestoreData={handleRestoreData}
                  onGenerateDummy={() => handleConfirmAction('generate')}
                  onDeleteDummy={() => handleConfirmAction('deleteDummy')}
                  onExportExcelData={handleExportExcel}
                />
              </div>

              {/* Mobile FAB (Floating Action Button) */}
              <button
                onClick={() => {
                  setEditingSheep(null);
                  openModal();
                }}
                className="sm:hidden fixed bottom-6 right-6 w-14 h-14 bg-emerald-600 text-white rounded-full shadow-lg hover:bg-emerald-700 flex items-center justify-center z-50 focus:outline-none focus:ring-4 focus:ring-emerald-300 active:scale-95 transition-all"
                aria-label="Tambah Domba"
              >
                <Plus size={28} />
              </button>
            </div>
          </div>
        </header>

        {/* Filters and Search */}
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6">
          <div className="bg-white rounded-lg shadow-md p-3 sm:p-6 mb-4 sm:mb-6">
            <div className="space-y-4">
              {/* Row 1: Smart Search & Toggle Filter */}
              <div className="flex gap-2 sm:gap-4">
                <div className="relative flex-grow">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    placeholder="Cari nomor kalung, nama, atau pembeli..."
                    value={filters.searchTerm}
                    onChange={(e) => updateFilter('searchTerm', e.target.value)}
                    className="w-full pl-10 pr-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>

                <button
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors ${isFilterOpen
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                    : 'border-gray-300 hover:bg-gray-50 text-gray-700'
                    }`}
                >
                  <Filter size={18} />
                  <span className="hidden sm:inline">Filter</span>
                </button>
              </div>

              {/* Collapsible Advanced Filters */}
              {isFilterOpen && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-4 border-t border-gray-100 animate-in slide-in-from-top-2">
                  <select
                    value={filters.statusFilter}
                    onChange={(e) => updateFilter('statusFilter', e.target.value)}
                    className="px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  >
                    <option value="">Semua Status</option>
                    <option value="Belum Terjual">Belum Terjual</option>
                    <option value="Sudah Terjual">Sudah Terjual</option>
                  </select>

                  <select
                    value={filters.genderFilter}
                    onChange={(e) => updateFilter('genderFilter', e.target.value)}
                    className="px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  >
                    <option value="">Semua Gender</option>
                    <option value="Betina">Betina</option>
                    <option value="Jantan">Jantan</option>
                  </select>

                  <select
                    value={filters.kandangFilter}
                    onChange={(e) => updateFilter('kandangFilter', e.target.value)}
                    className="px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  >
                    <option value="">Semua Kandang</option>
                    {uniqueKandang.map(kandang => (
                      <option key={kandang} value={kandang}>Kandang {kandang}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>

          {/* Sheep List */}
          <div className="flex flex-col space-y-3">
            {filteredSheep.map(sheep => (
              <SheepCard
                key={sheep.id}
                sheep={sheep}
                onEdit={(sheep) => {
                  setEditingSheep(sheep);
                  openModal();
                }}
                onDirectUpdate={handleDirectUpdateSheep}
                onDelete={(id) => setConfirmAction({
                  type: 'delete',
                  id,
                  title: 'Hapus Domba',
                  message: 'Apakah Anda yakin ingin menghapus data domba ini? Aksi ini tidak dapat dibatalkan.',
                  confirmText: 'Hapus',
                  confirmColor: 'bg-red-600 hover:bg-red-700',
                  action: () => handleDeleteSheep(id)
                })}
                onSaleStatus={updateSaleStatus}
              />
            ))}
          </div>

          {filteredSheep.length === 0 && (
            <div className="text-center py-8 sm:py-12">
              <div className="text-gray-400 text-6xl mb-4">🐑</div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-600 mb-2">Tidak ada domba ditemukan</h3>
              <p className="text-sm sm:text-base text-gray-500 px-4">Coba ubah filter pencarian atau tambah domba baru</p>
            </div>
          )}
        </div>

        {/* Modals */}
        {isModalOpen && (
          <SheepModal
            sheep={editingSheep}
            onSave={editingSheep ? handleEditSheep : handleAddSheep}
            onClose={() => {
              closeModal();
              setEditingSheep(null);
            }}
          />
        )}

        {confirmAction && (
          <ConfirmModal
            title={confirmAction.title}
            message={confirmAction.message}
            confirmText={confirmAction.confirmText}
            confirmColor={confirmAction.confirmColor}
            onConfirm={confirmAction.action}
            onCancel={() => setConfirmAction(null)}
          />
        )}

        {isRevenueModalOpen && (
          <TotalRevenueModal
            sheepData={sheepData}
            totalRevenue={statistics.totalRevenue}
            onClose={closeRevenueModal}
          />
        )}
      </div>
    </ErrorBoundary>
  );
}

export default App;