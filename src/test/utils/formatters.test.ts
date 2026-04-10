import { describe, it, expect } from 'vitest';
import { formatCurrency, formatDate, formatPriceInput, parsePriceFromInput } from '../../utils/formatters';

describe('formatters', () => {
  describe('formatCurrency', () => {
    it('should format number to Indonesian currency', () => {
      expect(formatCurrency(1000000)).toBe('Rp 1.000.000');
      expect(formatCurrency(0)).toBe('Rp 0');
    });
  });

  describe('formatDate', () => {
    it('should format date to Indonesian locale', () => {
      const result = formatDate('2024-01-15');
      expect(result).toContain('2024');
    });

    it('should return empty string for empty input', () => {
      expect(formatDate('')).toBe('');
    });
  });

  describe('formatPriceInput', () => {
    it('should format price with Rp prefix', () => {
      expect(formatPriceInput('1000000')).toBe('Rp 1.000.000');
      expect(formatPriceInput('')).toBe('Rp 0');
    });
  });

  describe('parsePriceFromInput', () => {
    it('should parse formatted price to number', () => {
      expect(parsePriceFromInput('Rp 1.000.000')).toBe(1000000);
      expect(parsePriceFromInput('Rp 0')).toBe(0);
    });
  });
});