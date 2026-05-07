import { useState, useEffect, useCallback } from 'react';
import { Sheep } from '../types';
import { SupabaseSheepService } from '../services/supabaseSheepService';

export const useSheepData = () => {
  const [sheepData, setSheepData] = useState<Sheep[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load initial data
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await SupabaseSheepService.getAllSheep();
        setSheepData(data);
      } catch (err) {
        setError('Gagal memuat data domba dari server');
        console.error('Error loading sheep data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Add sheep
  const addSheep = useCallback(async (newSheep: Omit<Sheep, 'id'>) => {
    try {
      const sheep = await SupabaseSheepService.addSheep(newSheep);
      setSheepData(prev => [sheep, ...prev]);
      return sheep;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menambah domba';
      setError(message);
      throw new Error(message);
    }
  }, []);

  // Update sheep
  const updateSheep = useCallback(async (updatedSheep: Sheep) => {
    try {
      await SupabaseSheepService.updateSheep(updatedSheep);
      setSheepData(prev => prev.map(sheep => 
        sheep.id === updatedSheep.id ? updatedSheep : sheep
      ));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal mengupdate domba';
      setError(message);
      throw new Error(message);
    }
  }, []);

  // Delete sheep
  const deleteSheep = useCallback(async (id: number) => {
    try {
      await SupabaseSheepService.deleteSheep(id);
      setSheepData(prev => prev.filter(sheep => sheep.id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menghapus domba';
      setError(message);
      throw new Error(message);
    }
  }, []);

  // Update sale status
  const updateSaleStatus = useCallback(async (
    id: number, 
    isSold: boolean, 
    pembeli?: string, 
    tanggalBeli?: string,
    alamatPengiriman?: string,
    nomorWhatsApp?: string
  ) => {
    try {
      await SupabaseSheepService.updateSaleStatus(id, isSold, pembeli, tanggalBeli, alamatPengiriman, nomorWhatsApp);
      setSheepData(prev => prev.map(sheep => 
        sheep.id === id ? {
          ...sheep,
          statusPembelian: isSold ? 'Sudah Terjual' : 'Belum Terjual',
          pembeli: isSold ? pembeli || '' : '',
          tanggalBeli: isSold ? tanggalBeli || null : null,
          alamatPengiriman: isSold && alamatPengiriman !== undefined ? alamatPengiriman : sheep.alamatPengiriman,
          nomorWhatsApp: isSold && nomorWhatsApp !== undefined ? nomorWhatsApp : sheep.nomorWhatsApp
        } : sheep
      ));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal mengupdate status penjualan';
      setError(message);
      throw new Error(message);
    }
  }, []);

  // Generate dummy data
  const generateDummyData = useCallback(async () => {
    try {
      await SupabaseSheepService.generateDummyData();
      const newData = await SupabaseSheepService.getAllSheep();
      setSheepData(newData);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal generate data dummy';
      setError(message);
      throw new Error(message);
    }
  }, []);

  // Delete dummy data
  const deleteDummyData = useCallback(async () => {
    try {
      const deletedCount = await SupabaseSheepService.deleteDummyData();
      const newData = await SupabaseSheepService.getAllSheep();
      setSheepData(newData);
      return deletedCount;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menghapus data dummy';
      setError(message);
      throw new Error(message);
    }
  }, []);

  // Delete all data
  const deleteAllData = useCallback(async () => {
    try {
      await SupabaseSheepService.deleteAllData();
      setSheepData([]);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menghapus semua data';
      setError(message);
      throw new Error(message);
    }
  }, []);

  // Import data
  const importData = useCallback(async (jsonData: string) => {
    try {
      await SupabaseSheepService.importData(jsonData);
      const newData = await SupabaseSheepService.getAllSheep();
      setSheepData(newData);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal import data';
      setError(message);
      throw new Error(message);
    }
  }, []);

  // Import Excel data
  const importExcelData = useCallback(async (data: Omit<Sheep, 'id'>[]) => {
    try {
      await SupabaseSheepService.importExcelData(data);
      const newData = await SupabaseSheepService.getAllSheep();
      setSheepData(newData);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal import data Excel';
      setError(message);
      throw new Error(message);
    }
  }, []);

  // Export data
  const exportData = useCallback(async () => {
    try {
      return await SupabaseSheepService.exportData();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal export data';
      setError(message);
      throw new Error(message);
    }
  }, []);

  // Get statistics
  const getStatistics = useCallback(async () => {
    try {
      return await SupabaseSheepService.getStatistics();
    } catch (err) {
      console.error('Error getting statistics:', err);
      return {
        total: sheepData.length,
        sold: sheepData.filter(s => s.statusPembelian === 'Sudah Terjual').length,
        available: sheepData.filter(s => s.statusPembelian === 'Belum Terjual').length,
        totalRevenue: 0,
        averagePrice: 0,
        soldSheep: [],
        availableSheep: []
      };
    }
  }, [sheepData]);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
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
    importData,
    importExcelData,
    exportData,
    getStatistics,
    clearError
  };
};