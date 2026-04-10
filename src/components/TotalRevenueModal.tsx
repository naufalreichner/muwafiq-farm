import React, { useState } from 'react';
import { X, DollarSign, Users, Package, Calendar } from 'lucide-react';
import { Sheep } from '../types/sheep';

interface TotalRevenueModalProps {
  sheepData: Sheep[];
  totalRevenue: number;
  onClose: () => void;
}

const TotalRevenueModal: React.FC<TotalRevenueModalProps> = ({ sheepData, totalRevenue, onClose }) => {
  const [timeFilter, setTimeFilter] = useState<'hari_ini' | 'pekan_ini' | 'bulan_ini' | 'pilih_bulan'>('bulan_ini');
  const [selectedMonth, setSelectedMonth] = useState<string>(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const isDateInRange = (dateString: string | null, filter: string) => {
    if (!dateString) return false;
    
    const date = new Date(dateString);
    const today = new Date();
    
    if (filter === 'hari_ini') {
      return date.getDate() === today.getDate() &&
             date.getMonth() === today.getMonth() &&
             date.getFullYear() === today.getFullYear();
    }
    
    if (filter === 'pekan_ini') {
      const now = new Date();
      const currentDay = now.getDay();
      const startOfWeek = new Date(now);
      startOfWeek.setDate(now.getDate() - currentDay);
      startOfWeek.setHours(0, 0, 0, 0);
      
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      endOfWeek.setHours(23, 59, 59, 999);
      
      return date >= startOfWeek && date <= endOfWeek;
    }
    
    if (filter === 'bulan_ini') {
      return date.getMonth() === today.getMonth() &&
             date.getFullYear() === today.getFullYear();
    }
    
    if (filter === 'pilih_bulan') {
      const [year, month] = selectedMonth.split('-');
      return date.getMonth() === parseInt(month) - 1 &&
             date.getFullYear() === parseInt(year);
    }
    
    return true;
  };

  const soldSheepList = sheepData.filter(s => 
    s.statusPembelian === 'Sudah Terjual' && isDateInRange(s.tanggalBeli, timeFilter)
  );

  const soldCount = soldSheepList.length;
  const availableCount = sheepData.filter(s => s.statusPembelian === 'Belum Terjual').length;
  const dynamicTotalRevenue = soldSheepList.reduce((sum, sheep) => sum + (sheep.harga || 0), 0);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center p-4 border-b border-gray-100 bg-gray-50/50">
          <h2 className="text-lg font-bold flex items-center text-gray-800">
            <DollarSign className="text-emerald-600 mr-2" size={20} />
            Total Omset
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-200 text-gray-400 hover:text-gray-600 transition-all"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          {/* Time Filter */}
          <div className="flex gap-1 mb-5 bg-gray-100 p-1 rounded-xl">
            {(['hari_ini', 'pekan_ini', 'bulan_ini', 'pilih_bulan'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setTimeFilter(filter)}
                className={`flex-1 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-all ${
                  timeFilter === filter 
                    ? 'bg-white shadow-sm text-emerald-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {filter === 'hari_ini' && 'Hari Ini'}
                {filter === 'pekan_ini' && 'Pekan Ini'}
                {filter === 'bulan_ini' && 'Bulan Ini'}
                {filter === 'pilih_bulan' && 'Pilih Bulan'}
              </button>
            ))}
          </div>

          {timeFilter === 'pilih_bulan' && (
            <div className="mb-5 flex justify-center">
              <input 
                type="month" 
                value={selectedMonth} 
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
          )}

          {/* Hero Revenue Card */}
          <div className="text-center mb-6 p-6 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl shadow-lg shadow-emerald-200 text-white transform hover:scale-[1.02] transition-transform">
            <p className="text-emerald-50 text-sm font-medium mb-1 opacity-90">
              {timeFilter === 'hari_ini' ? 'Penjualan Hari Ini' : 
               timeFilter === 'pekan_ini' ? 'Penjualan Pekan Ini' : 
               timeFilter === 'pilih_bulan' ? `Penjualan ${new Date(selectedMonth + '-01').toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}` :
               'Penjualan Bulan Ini'}
            </p>
            <div className="text-3xl font-extrabold tracking-tight">
              {formatCurrency(dynamicTotalRevenue)}
            </div>
            <div className="mt-2 text-xs bg-white/20 inline-block px-3 py-1 rounded-full backdrop-blur-sm">
              {soldCount} ekor terjual
            </div>
          </div>

          {/* Simple Stats Grid */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="text-xs text-gray-500 font-medium">Terjual</span>
              </div>
              <div className="text-xl font-bold text-gray-800">{soldCount} <span className="text-xs font-normal text-gray-400">ekor</span></div>
            </div>

            <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span className="text-xs text-gray-500 font-medium">Stok</span>
              </div>
              <div className="text-xl font-bold text-gray-800">{availableCount} <span className="text-xs font-normal text-gray-400">ekor</span></div>
            </div>
          </div>

          {soldSheepList.length > 0 && (
            <div className="border-t border-gray-100 pt-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-bold text-gray-700 flex items-center gap-1">
                  <Package size={14} className="text-gray-400" /> Riwayat Penjualan
                </h4>
                <span className="text-xs text-gray-400">{soldSheepList.length} transaksi</span>
              </div>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
                {soldSheepList.map(sheep => (
                  <div key={sheep.id} className="group p-3 bg-white border border-gray-100 hover:border-emerald-200 hover:shadow-sm rounded-xl transition-all">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-semibold text-sm text-gray-800">{sheep.name}</div>
                        <div className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                          <Users size={10} /> {sheep.pembeli || 'Tanpa Nama'}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-sm text-emerald-600">
                          {formatCurrency(sheep.harga)}
                        </div>
                        {sheep.tanggalBeli && (
                          <div className="text-[10px] text-gray-400 mt-0.5">
                            {new Date(sheep.tanggalBeli).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6">
            <button
              onClick={onClose}
              className="w-full py-3 bg-gray-50 hover:bg-gray-100 text-gray-700 font-medium rounded-xl transition-colors border border-gray-200"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TotalRevenueModal;