import { supabase } from '../lib/supabase';
import { Sheep } from '../types';
import { DUMMY_DATA_CONFIG } from '../constants';
import { validateBackupData } from '../utils/validators';

export class SupabaseSheepService {
  /**
   * Transform database row to Sheep object
   */
  private static transformToSheep(row: Record<string, any>): Sheep {
    return {
      id: row.id,
      name: row.name,
      nomorKalung: row.nomor_kalung,
      bobot: row.bobot,
      kandang: row.kandang,
      harga: row.harga,
      jenisKelamin: row.jenis_kelamin,
      statusPembelian: row.status_pembelian,
      pembeli: row.pembeli || '',
      tanggalBeli: row.tanggal_beli,
      foto1: row.foto1,
      alamatPengiriman: row.alamat_pengiriman,
      nomorWhatsApp: row.nomor_whatsapp,
      statusPengiriman: row.status_pengiriman,
      tanggalPengiriman: row.tanggal_pengiriman,
      catatanPengiriman: row.catatan_pengiriman
    };
  }

  /**
   * Transform Sheep object to database row
   */
  private static transformToRow(sheep: Omit<Sheep, 'id'> | Sheep) {
    return {
      name: sheep.name,
      nomor_kalung: sheep.nomorKalung,
      bobot: sheep.bobot,
      kandang: sheep.kandang,
      harga: sheep.harga,
      jenis_kelamin: sheep.jenisKelamin,
      status_pembelian: sheep.statusPembelian,
      pembeli: sheep.pembeli || null,
      tanggal_beli: sheep.tanggalBeli,
      foto1: sheep.foto1 || null,
      alamat_pengiriman: sheep.alamatPengiriman || null,
      nomor_whatsapp: sheep.nomorWhatsApp || null,
      status_pengiriman: sheep.statusPengiriman || null,
      tanggal_pengiriman: sheep.tanggalPengiriman || null,
      catatan_pengiriman: sheep.catatanPengiriman || null,
      updated_at: new Date().toISOString()
    };
  }

  /**
   * Get all sheep data from Supabase
   */
  static async getAllSheep(): Promise<Sheep[]> {
    try {
      const { data, error } = await supabase
        .from('sheep')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw new Error(`Database error: ${error.message}`);
      }

      return data?.map(this.transformToSheep) || [];
    } catch (error) {
      console.error('Error loading sheep data:', error);
      throw new Error('Gagal memuat data domba dari server');
    }
  }

  /**
   * Add new sheep to Supabase
   */
  static async addSheep(newSheep: Omit<Sheep, 'id'>): Promise<Sheep> {
    try {
      const { data, error } = await supabase
        .from('sheep')
        .insert([this.transformToRow(newSheep)])
        .select()
        .single();

      if (error) {
        throw new Error(`Database error: ${error.message}`);
      }

      return this.transformToSheep(data);
    } catch (error) {
      console.error('Error adding sheep:', error);
      throw new Error('Gagal menambah data domba ke server');
    }
  }

  /**
   * Update existing sheep in Supabase
   */
  static async updateSheep(updatedSheep: Sheep): Promise<void> {
    try {
      const { error } = await supabase
        .from('sheep')
        .update(this.transformToRow(updatedSheep))
        .eq('id', updatedSheep.id);

      if (error) {
        throw new Error(`Database error: ${error.message}`);
      }
    } catch (error) {
      console.error('Error updating sheep:', error);
      throw new Error('Gagal mengupdate data domba di server');
    }
  }

  /**
   * Delete sheep by ID from Supabase
   */
  static async deleteSheep(id: number): Promise<void> {
    try {
      const { error } = await supabase
        .from('sheep')
        .delete()
        .eq('id', id);

      if (error) {
        throw new Error(`Database error: ${error.message}`);
      }
    } catch (error) {
      console.error('Error deleting sheep:', error);
      throw new Error('Gagal menghapus data domba dari server');
    }
  }

  /**
   * Update sheep sale status in Supabase
   */
  static async updateSaleStatus(
    id: number, 
    isSold: boolean, 
    pembeli?: string, 
    tanggalBeli?: string,
    alamatPengiriman?: string,
    nomorWhatsApp?: string
  ): Promise<void> {
    try {
      const updateData: any = {
        status_pembelian: isSold ? 'Sudah Terjual' : 'Belum Terjual',
        pembeli: isSold ? pembeli || null : null,
        tanggal_beli: isSold ? tanggalBeli || null : null,
        updated_at: new Date().toISOString()
      };

      if (isSold && alamatPengiriman !== undefined) {
        updateData.alamat_pengiriman = alamatPengiriman || null;
      }
      if (isSold && nomorWhatsApp !== undefined) {
        updateData.nomor_whatsapp = nomorWhatsApp || null;
      }

      const { error } = await supabase
        .from('sheep')
        .update(updateData)
        .eq('id', id);

      if (error) {
        throw new Error(`Database error: ${error.message}`);
      }
    } catch (error) {
      console.error('Error updating sale status:', error);
      throw new Error('Gagal mengupdate status penjualan di server');
    }
  }

  /**
   * Generate dummy data in Supabase
   */
  static async generateDummyData(): Promise<void> {
    try {
      const dummySheep = [];
      
      for (let i = 1; i <= DUMMY_DATA_CONFIG.COUNT; i++) {
        const isSold = Math.random() > 0.5;
        
        dummySheep.push({
          name: `Domba Dummy #${Date.now()}-${i}`,
          nomor_kalung: `${DUMMY_DATA_CONFIG.PREFIX}${String(Date.now()).slice(-6)}${String(i).padStart(2, '0')}`,
          bobot: Math.round((Math.random() * 30 + 25) * 10) / 10,
          kandang: Math.floor(Math.random() * 5) + 1,
          harga: Math.floor(Math.random() * 2000000) + 1500000,
          jenis_kelamin: Math.random() > 0.5 ? 'Betina' : 'Jantan',
          status_pembelian: isSold ? 'Sudah Terjual' : 'Belum Terjual',
          pembeli: isSold ? DUMMY_DATA_CONFIG.BUYER_NAMES[Math.floor(Math.random() * DUMMY_DATA_CONFIG.BUYER_NAMES.length)] : null,
          tanggal_beli: isSold ? new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] : null
        });
      }

      const { error } = await supabase
        .from('sheep')
        .insert(dummySheep);

      if (error) {
        throw new Error(`Database error: ${error.message}`);
      }
    } catch (error) {
      console.error('Error generating dummy data:', error);
      throw new Error('Gagal generate data dummy di server');
    }
  }

  /**
   * Delete all dummy data from Supabase
   */
  static async deleteDummyData(): Promise<number> {
    try {
      // First, get count of dummy data
      const { data: countData, error: countError } = await supabase
        .from('sheep')
        .select('id')
        .like('nomor_kalung', `${DUMMY_DATA_CONFIG.PREFIX}%`);

      if (countError) {
        throw new Error(`Database error: ${countError.message}`);
      }

      const dummyCount = countData?.length || 0;

      if (dummyCount === 0) {
        return 0;
      }

      // Delete dummy data
      const { error } = await supabase
        .from('sheep')
        .delete()
        .like('nomor_kalung', `${DUMMY_DATA_CONFIG.PREFIX}%`);

      if (error) {
        throw new Error(`Database error: ${error.message}`);
      }

      return dummyCount;
    } catch (error) {
      console.error('Error deleting dummy data:', error);
      throw new Error('Gagal menghapus data dummy dari server');
    }
  }

  /**
   * Delete all data from Supabase
   */
  static async deleteAllData(): Promise<void> {
    try {
      const { error } = await supabase
        .from('sheep')
        .delete()
        .neq('id', 0); // Delete all records

      if (error) {
        throw new Error(`Database error: ${error.message}`);
      }
    } catch (error) {
      console.error('Error deleting all data:', error);
      throw new Error('Gagal menghapus semua data dari server');
    }
  }

  /**
   * Export data for backup
   */
  static async exportData(): Promise<string> {
    try {
      const sheepData = await this.getAllSheep();
      return JSON.stringify(sheepData, null, 2);
    } catch (error) {
      console.error('Error exporting data:', error);
      throw new Error('Gagal export data dari server');
    }
  }

  /**
   * Import data from backup (replace all data)
   */
  static async importData(jsonData: string): Promise<void> {
    try {
      const data = JSON.parse(jsonData);
      
      if (!validateBackupData(data)) {
        throw new Error('Format file tidak valid');
      }

      // Delete all existing data
      const { error: deleteError } = await supabase
        .from('sheep')
        .delete()
        .neq('id', 0); // Delete all records

      if (deleteError) {
        throw new Error(`Database error: ${deleteError.message}`);
      }

      // Insert new data
      if (data.length > 0) {
        const transformedData = data.map((sheep: Sheep) => this.transformToRow(sheep));
        
        const { error: insertError } = await supabase
          .from('sheep')
          .insert(transformedData);

        if (insertError) {
          throw new Error(`Database error: ${insertError.message}`);
        }
      }
    } catch (error) {
      if (error instanceof SyntaxError) {
        throw new Error('File JSON tidak valid');
      }
      console.error('Error importing data:', error);
      throw error;
    }
  }

  /**
   * Import data from Excel (replace all data)
   */
  static async importExcelData(data: Omit<Sheep, 'id'>[]): Promise<void> {
    try {
      if (!Array.isArray(data)) {
        throw new Error('Format data tidak valid');
      }

      // Delete all existing data
      const { error: deleteError } = await supabase
        .from('sheep')
        .delete()
        .neq('id', 0); // Delete all records

      if (deleteError) {
        throw new Error(`Database error: ${deleteError.message}`);
      }

      // Insert new data
      if (data.length > 0) {
        const transformedData = data.map((sheep) => this.transformToRow(sheep));
        
        const { error: insertError } = await supabase
          .from('sheep')
          .insert(transformedData);

        if (insertError) {
          throw new Error(`Database error: ${insertError.message}`);
        }
      }
    } catch (error) {
      console.error('Error importing excel data:', error);
      throw error;
    }
  }

  /**
   * Calculate total revenue from Supabase
   */
  static async calculateTotalRevenue(): Promise<number> {
    try {
      const { data, error } = await supabase
        .from('sheep')
        .select('harga')
        .eq('status_pembelian', 'Sudah Terjual');

      if (error) {
        throw new Error(`Database error: ${error.message}`);
      }

      return data?.reduce((total: number, sheep: { harga: number }) => total + sheep.harga, 0) || 0;
    } catch (error) {
      console.error('Error calculating revenue:', error);
      throw new Error('Gagal menghitung total omset dari server');
    }
  }

  /**
   * Get statistics from Supabase
   */
  static async getStatistics() {
    try {
      const sheepData = await this.getAllSheep();
      const soldSheep = sheepData.filter(sheep => sheep.statusPembelian === 'Sudah Terjual');
      const availableSheep = sheepData.filter(sheep => sheep.statusPembelian === 'Belum Terjual');
      const totalRevenue = await this.calculateTotalRevenue();
      
      return {
        total: sheepData.length,
        sold: soldSheep.length,
        available: availableSheep.length,
        totalRevenue,
        averagePrice: soldSheep.length > 0 ? totalRevenue / soldSheep.length : 0,
        soldSheep,
        availableSheep
      };
    } catch (error) {
      console.error('Error getting statistics:', error);
      throw new Error('Gagal mendapatkan statistik dari server');
    }
  }
}