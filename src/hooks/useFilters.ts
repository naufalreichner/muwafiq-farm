import { useState, useMemo } from 'react';
import { Sheep, FilterState } from '../types';

export const useFilters = (sheepData: Sheep[]) => {
  const [filters, setFilters] = useState<FilterState>({
    searchTerm: '',
    buyerSearch: '',
    statusFilter: '',
    genderFilter: '',
    kandangFilter: ''
  });

  const filteredSheep = useMemo(() => {
    return sheepData.filter(sheep => {
      // Unified Search (Smart Search)
      const searchLower = filters.searchTerm.toLowerCase();
      const matchesSearch = !filters.searchTerm ||
        sheep.nomorKalung.toLowerCase().includes(searchLower) ||
        sheep.name.toLowerCase().includes(searchLower) ||
        sheep.pembeli.toLowerCase().includes(searchLower);

      // We ignore buyerSearch since it's merged into searchTerm now, but keep legacy support if needed
      // const matchesBuyer = ... 

      const matchesStatus = !filters.statusFilter || sheep.statusPembelian === filters.statusFilter;
      const matchesGender = !filters.genderFilter || sheep.jenisKelamin === filters.genderFilter;
      const matchesKandang = !filters.kandangFilter || sheep.kandang.toString() === filters.kandangFilter;

      return matchesSearch && matchesStatus && matchesGender && matchesKandang;
    });
  }, [sheepData, filters]);

  const uniqueKandang = useMemo(() => {
    return [...new Set(sheepData.map(sheep => sheep.kandang))].sort();
  }, [sheepData]);

  const updateFilter = (key: keyof FilterState, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      searchTerm: '',
      buyerSearch: '',
      statusFilter: '',
      genderFilter: '',
      kandangFilter: ''
    });
  };

  return {
    filters,
    filteredSheep,
    uniqueKandang,
    updateFilter,
    clearFilters
  };
};