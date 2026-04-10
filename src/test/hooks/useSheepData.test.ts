import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useSheepData } from '../../hooks/useSheepData';

// Mock the SheepService
vi.mock('../../services/sheepService', () => ({
  SheepService: {
    getAllSheep: vi.fn(() => []),
    addSheep: vi.fn(),
    updateSheep: vi.fn(),
    deleteSheep: vi.fn(),
    updateSaleStatus: vi.fn(),
    generateDummyData: vi.fn(),
    deleteDummyData: vi.fn(() => 0),
    exportData: vi.fn(() => '[]'),
    importData: vi.fn(),
    getStatistics: vi.fn(() => ({
      total: 0,
      sold: 0,
      available: 0,
      totalRevenue: 0,
      averagePrice: 0,
      soldSheep: [],
      availableSheep: []
    }))
  }
}));

describe('useSheepData', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with empty data', () => {
    const { result } = renderHook(() => useSheepData());
    
    expect(result.current.sheepData).toEqual([]);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe(null);
  });

  it('should provide all necessary functions', () => {
    const { result } = renderHook(() => useSheepData());
    
    expect(typeof result.current.addSheep).toBe('function');
    expect(typeof result.current.updateSheep).toBe('function');
    expect(typeof result.current.deleteSheep).toBe('function');
    expect(typeof result.current.updateSaleStatus).toBe('function');
    expect(typeof result.current.generateDummyData).toBe('function');
    expect(typeof result.current.deleteDummyData).toBe('function');
    expect(typeof result.current.importData).toBe('function');
    expect(typeof result.current.exportData).toBe('function');
    expect(typeof result.current.getStatistics).toBe('function');
    expect(typeof result.current.clearError).toBe('function');
  });
});