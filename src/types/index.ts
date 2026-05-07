export interface Sheep {
  id: number;
  name: string;
  nomorKalung: string;
  bobot: number;
  kandang: number;
  harga: number;
  jenisKelamin: 'Betina' | 'Jantan';
  statusPembelian: 'Belum Terjual' | 'Sudah Terjual';
  pembeli: string;
  tanggalBeli: string | null;
  foto1?: string;
  alamatPengiriman?: string;
  nomorWhatsApp?: string;
  statusPengiriman?: 'Belum Dikirim' | 'Dalam Perjalanan' | 'Sudah Diterima';
  tanggalPengiriman?: string | null;
  catatanPengiriman?: string;
}

export interface SheepFormData {
  nomorUrut: string;
  nomorKalung: string;
  nomorKandang: string;
  bobot: string;
  harga: string;
  jenisKelamin: string;
  statusPenjualan: string;
  tanggalPenjualan: string;
  namaPembeli: string;
  alamatPembeli: string;
  nomorWhatsApp: string;
}

export interface PhotoState {
  foto1: string | null;
}

export interface ConfirmAction {
  type: 'delete' | 'generate' | 'deleteDummy' | 'deleteAll';
  id?: number;
  title: string;
  message: string;
  confirmText: string;
  confirmColor: string;
  action: () => void;
}

export interface FilterState {
  searchTerm: string;
  buyerSearch: string;
  statusFilter: string;
  genderFilter: string;
  kandangFilter: string;
}

export type SheepGender = 'Betina' | 'Jantan';
export type SheepStatus = 'Belum Terjual' | 'Sudah Terjual';
export type PhotoKey = 'foto1';