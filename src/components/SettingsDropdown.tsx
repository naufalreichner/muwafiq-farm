import React, { useState, useRef, useEffect } from 'react';
import { Settings, Upload, Database, Trash2, FileSpreadsheet } from 'lucide-react';

interface SettingsDropdownProps {
  onGenerateDummy: () => void;
  onDeleteDummy: () => void;
  onDeleteAllData: () => void;
  onExportExcelData: () => void;
  onUploadExcelData: (file: File) => void;
}

const SettingsDropdown: React.FC<SettingsDropdownProps> = ({
  onGenerateDummy,
  onDeleteDummy,
  onDeleteAllData,
  onExportExcelData,
  onUploadExcelData
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const excelInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleExcelFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onUploadExcelData(file);
    }
    // Reset input value
    event.target.value = '';
  };

  const menuItems = [
    {
      icon: FileSpreadsheet,
      label: 'Download Excel',
      onClick: () => {
        onExportExcelData();
        setIsOpen(false);
      },
      className: 'text-emerald-700 hover:bg-emerald-50'
    },
    {
      icon: Upload,
      label: 'Upload Excel',
      onClick: () => {
        excelInputRef.current?.click();
        setIsOpen(false);
      },
      className: 'text-emerald-700 hover:bg-emerald-50'
    },
    {
      icon: Database,
      label: 'Generate Data Dummy',
      onClick: () => {
        onGenerateDummy();
        setIsOpen(false);
      },
      className: 'text-gray-700 hover:bg-gray-50'
    },
    {
      icon: Trash2,
      label: 'Hapus Data Dummy',
      onClick: () => {
        onDeleteDummy();
        setIsOpen(false);
      },
      className: 'text-red-600 hover:bg-red-50'
    },
    {
      icon: Trash2,
      label: 'Hapus Semua Data / Reset',
      onClick: () => {
        onDeleteAllData();
        setIsOpen(false);
      },
      className: 'text-red-600 hover:bg-red-50'
    }
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-1 sm:space-x-2 text-emerald-100 hover:text-white hover:bg-emerald-700/50 px-2 sm:px-4 py-2 rounded-lg transition-colors text-sm sm:text-base"
      >
        <Settings size={20} className="sm:w-5 sm:h-5" />
        <span className="hidden sm:inline">Pengaturan</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-48 sm:w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={item.onClick}
              className={`w-full flex items-center space-x-2 sm:space-x-3 px-3 sm:px-4 py-2.5 sm:py-3 text-left transition-colors text-sm sm:text-base ${item.className}`}
            >
              <item.icon size={16} className="sm:w-[18px] sm:h-[18px] flex-shrink-0" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Hidden file input for excel upload functionality */}
      <input
        ref={excelInputRef}
        type="file"
        accept=".xlsx,.xls"
        onChange={handleExcelFileChange}
        className="hidden"
      />
    </div>
  );
};

export default SettingsDropdown;