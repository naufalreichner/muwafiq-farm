export interface Database {
  public: {
    Tables: {
      sheep: {
        Row: {
          id: number;
          name: string;
          nomor_kalung: string;
          bobot: number;
          kandang: number;
          harga_beli: number;
          harga_jual: number;
          jenis_kelamin: 'Betina' | 'Jantan';
          status_pembelian: 'Belum Terjual' | 'Sudah Terjual';
          pembeli: string | null;
          tanggal_beli: string | null;
          foto1: string | null;
          alamat_pengiriman: string | null;
          nomor_whatsapp: string | null;
          status_pengiriman: 'Belum Dikirim' | 'Dalam Perjalanan' | 'Sudah Diterima' | null;
          tanggal_pengiriman: string | null;
          catatan_pengiriman: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: number;
          name: string;
          nomor_kalung: string;
          bobot: number;
          kandang: number;
          harga_beli: number;
          harga_jual: number;
          jenis_kelamin: 'Betina' | 'Jantan';
          status_pembelian: 'Belum Terjual' | 'Sudah Terjual';
          pembeli?: string | null;
          tanggal_beli?: string | null;
          foto1?: string | null;
          alamat_pengiriman?: string | null;
          nomor_whatsapp?: string | null;
          status_pengiriman?: 'Belum Dikirim' | 'Dalam Perjalanan' | 'Sudah Diterima' | null;
          tanggal_pengiriman?: string | null;
          catatan_pengiriman?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: number;
          name?: string;
          nomor_kalung?: string;
          bobot?: number;
          kandang?: number;
          harga_beli?: number;
          harga_jual?: number;
          jenis_kelamin?: 'Betina' | 'Jantan';
          status_pembelian?: 'Belum Terjual' | 'Sudah Terjual';
          pembeli?: string | null;
          tanggal_beli?: string | null;
          foto1?: string | null;
          alamat_pengiriman?: string | null;
          nomor_whatsapp?: string | null;
          status_pengiriman?: 'Belum Dikirim' | 'Dalam Perjalanan' | 'Sudah Diterima' | null;
          tanggal_pengiriman?: string | null;
          catatan_pengiriman?: string | null;
          updated_at?: string;
        };
      };
    };
  };
}