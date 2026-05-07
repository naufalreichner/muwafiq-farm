import React from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ErrorAlert } from './components/ErrorAlert';
import { LoadingScreen } from './components/LoadingSpinner';
import SheepModal from './components/SheepModal';
import ConfirmModal from './components/ConfirmModal';
import TotalRevenueModal from './components/TotalRevenueModal';
import AppHeader from './components/AppHeader';
import SheepFilters from './components/SheepFilters';
import SheepList from './components/SheepList';
import { useSheepData } from './hooks/useSheepData';
import { useFilters } from './hooks/useFilters';
import { useModal } from './hooks/useModal';
import { Sheep, ConfirmAction } from './types';
import { exportToExcel, parseExcelData } from './utils/exportUtils';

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
    deleteAllData,
    importExcelData,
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

  const handleUploadExcelData = async (file: File) => {
    try {
      const parsedData = await parseExcelData(file);
      await importExcelData(parsedData);
      alert('Data Excel berhasil diunggah dan menggantikan data sebelumnya!');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Error membaca file Excel!');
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

  const handleDeleteAllData = async () => {
    try {
      await deleteAllData();
      alert('Berhasil menghapus semua data!');
      setConfirmAction(null);
    } catch (err) {
      setConfirmAction(null);
    }
  };

  const handleConfirmAction = (type: 'generate' | 'deleteDummy' | 'deleteAll') => {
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
    } else if (type === 'deleteAll') {
      if (sheepData.length === 0) {
        alert('Tidak ada data untuk dihapus!');
        return;
      }
      setConfirmAction({
        type: 'deleteAll',
        title: 'Hapus Semua Data',
        message: 'Apakah Anda yakin ingin menghapus SEMUA data? Aksi ini akan mengosongkan seluruh database dan tidak dapat dibatalkan.',
        confirmText: 'Hapus Semua',
        confirmColor: 'bg-red-600 hover:bg-red-700',
        action: handleDeleteAllData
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
        <AppHeader
          openRevenueModal={openRevenueModal}
          openAddModal={() => {
            setEditingSheep(null);
            openModal();
          }}
          onGenerateDummy={() => handleConfirmAction('generate')}
          onDeleteDummy={() => handleConfirmAction('deleteDummy')}
          onDeleteAllData={() => handleConfirmAction('deleteAll')}
          onExportExcel={handleExportExcel}
          onUploadExcel={handleUploadExcelData}
        />

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6">
          <SheepFilters
            filters={filters}
            uniqueKandang={uniqueKandang}
            updateFilter={updateFilter}
            isFilterOpen={isFilterOpen}
            setIsFilterOpen={setIsFilterOpen}
          />

          <SheepList
            filteredSheep={filteredSheep}
            onEdit={(sheep) => {
              setEditingSheep(sheep);
              openModal();
            }}
            onDirectUpdate={handleDirectUpdateSheep}
            onDeleteRequest={(id) => setConfirmAction({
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