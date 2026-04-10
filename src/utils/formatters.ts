/**
 * Format currency to Indonesian Rupiah
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
};

/**
 * Format date to Indonesian locale
 */
export const formatDate = (dateString: string): string => {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  return date.toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

/**
 * Format date for input field
 */
export const formatDateForInput = (dateString: string): string => {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).replace(/\//g, '/');
};

/**
 * Format price input with Rupiah prefix
 */
export const formatPriceInput = (value: string): string => {
  const numericValue = value.replace(/[^\d]/g, '');
  return numericValue ? `Rp ${parseInt(numericValue).toLocaleString('id-ID')}` : 'Rp 0';
};

/**
 * Parse price from formatted string to number
 */
export const parsePriceFromInput = (formattedPrice: string): number => {
  return parseInt(formattedPrice.replace(/[^\d]/g, '')) || 0;
};