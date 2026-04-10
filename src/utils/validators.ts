import { VALIDATION_RULES } from '../constants';

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

/**
 * Validate image file
 */
export const validateImageFile = (file: File): void => {
  if (!(VALIDATION_RULES.ALLOWED_IMAGE_TYPES as readonly string[]).includes(file.type)) {
    throw new ValidationError('File harus berupa gambar (JPG, PNG)!');
  }

  if (file.size > VALIDATION_RULES.MAX_FILE_SIZE) {
    throw new ValidationError('Ukuran file maksimal 5MB!');
  }
};

/**
 * Validate sheep form data
 */
export const validateSheepForm = (data: {
  nomorKalung: string;
  bobot: string;
  kandang: string;
  harga: string;
  jenisKelamin: string;
  statusPenjualan: string;
  namaPembeli?: string;
  tanggalPenjualan?: string;
}): void => {
  if (!data.nomorKalung.trim()) {
    throw new ValidationError('Nomor kalung harus diisi');
  }

  const bobot = parseFloat(data.bobot);
  if (isNaN(bobot) || bobot <= VALIDATION_RULES.MIN_WEIGHT) {
    throw new ValidationError('Bobot harus berupa angka positif');
  }

  const kandang = parseInt(data.kandang);
  if (isNaN(kandang) || kandang < VALIDATION_RULES.MIN_CAGE_NUMBER) {
    throw new ValidationError('Nomor kandang harus berupa angka positif');
  }

  const harga = parseInt(data.harga.replace(/[^\d]/g, ''));
  if (isNaN(harga) || harga <= VALIDATION_RULES.MIN_PRICE) {
    throw new ValidationError('Harga harus berupa angka positif');
  }

  if (data.jenisKelamin === 'Pilih Jenis Kelamin') {
    throw new ValidationError('Jenis kelamin harus dipilih');
  }

  if (data.statusPenjualan === 'Sudah Terjual') {
    if (!data.namaPembeli?.trim()) {
      throw new ValidationError('Nama pembeli harus diisi untuk domba yang sudah terjual');
    }
    if (!data.tanggalPenjualan) {
      throw new ValidationError('Tanggal penjualan harus diisi untuk domba yang sudah terjual');
    }
  }
};

/**
 * Validate backup data format
 */
export const validateBackupData = (data: unknown): boolean => {
  return Array.isArray(data) && data.every(item => 
    typeof item === 'object' && 
    'id' in item && 
    'name' in item && 
    'nomorKalung' in item &&
    'bobot' in item &&
    'kandang' in item &&
    'harga' in item
  );
};