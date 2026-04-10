export const APP_CONFIG = {
  NAME: 'Muwafiq Farm',
  DESCRIPTION: 'Aplikasi CRUD Peternakan Domba',
  VERSION: '1.0.0'
} as const;

export const VALIDATION_RULES = {
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/jpg'],
  MIN_WEIGHT: 0,
  MIN_PRICE: 0,
  MIN_CAGE_NUMBER: 1
} as const;

export const DUMMY_DATA_CONFIG = {
  COUNT: 10,
  PREFIX: 'DUMMY',
  BUYER_NAMES: ['Ahmad', 'Budi', 'Citra', 'Dewi', 'Eko', 'Fitri', 'Gunawan', 'Hani', 'Indra', 'Joko']
} as const;

export const STORAGE_KEYS = {
  SHEEP_DATA: 'muwafiq_farm_sheep_data'
} as const;