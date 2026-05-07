import React from 'react';
import { Plus, DollarSign } from 'lucide-react';
import SettingsDropdown from './SettingsDropdown';
import { APP_CONFIG } from '../constants';

interface AppHeaderProps {
  openRevenueModal: () => void;
  openAddModal: () => void;
  onGenerateDummy: () => void;
  onDeleteDummy: () => void;
  onDeleteAllData: () => void;
  onExportExcel: () => void;
  onUploadExcel: (file: File) => void;
}

const AppHeader: React.FC<AppHeaderProps> = ({
  openRevenueModal,
  openAddModal,
  onGenerateDummy,
  onDeleteDummy,
  onDeleteAllData,
  onExportExcel,
  onUploadExcel
}) => {
  return (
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
              onClick={openAddModal}
              className="hidden sm:flex items-center space-x-2 bg-white text-emerald-600 hover:bg-emerald-50 px-4 py-2 rounded-lg transition-colors shadow-sm font-medium"
            >
              <Plus size={20} className="w-5 h-5" />
              <span>Tambah Domba</span>
            </button>

            <SettingsDropdown
              onGenerateDummy={onGenerateDummy}
              onDeleteDummy={onDeleteDummy}
              onDeleteAllData={onDeleteAllData}
              onExportExcelData={onExportExcel}
              onUploadExcelData={onUploadExcel}
            />
          </div>

          {/* Mobile FAB (Floating Action Button) */}
          <button
            onClick={openAddModal}
            className="sm:hidden fixed bottom-6 right-6 w-14 h-14 bg-emerald-600 text-white rounded-full shadow-lg hover:bg-emerald-700 flex items-center justify-center z-50 focus:outline-none focus:ring-4 focus:ring-emerald-300 active:scale-95 transition-all"
            aria-label="Tambah Domba"
          >
            <Plus size={28} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
