import React from 'react';
import { Search, Filter } from 'lucide-react';

interface SheepFiltersProps {
  filters: {
    searchTerm: string;
    statusFilter: string;
    genderFilter: string;
    kandangFilter: string;
  };
  uniqueKandang: string[];
  updateFilter: (key: string, value: string) => void;
  isFilterOpen: boolean;
  setIsFilterOpen: (isOpen: boolean) => void;
}

const SheepFilters: React.FC<SheepFiltersProps> = ({
  filters,
  uniqueKandang,
  updateFilter,
  isFilterOpen,
  setIsFilterOpen
}) => {
  return (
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
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors ${
              isFilterOpen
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
  );
};

export default SheepFilters;
