import React, { useState } from 'react';
import { X, User, Calendar } from 'lucide-react';
import { Sheep } from '../types';

interface SaleModalProps {
  sheep: Sheep;
  onSave: (pembeli: string, tanggalBeli: string, alamatPengiriman: string, nomorWhatsApp: string) => void;
  onClose: () => void;
}

const SaleModal: React.FC<SaleModalProps> = ({ sheep, onSave, onClose }) => {
  const [pembeli, setPembeli] = useState('');
  const [alamat, setAlamat] = useState('');
  const [noWA, setNoWA] = useState('');
  const [tanggalBeli, setTanggalBeli] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pembeli.trim() && alamat.trim() && noWA.trim()) {
      onSave(pembeli.trim(), tanggalBeli, alamat.trim(), noWA.trim());
    } else {
      alert("Nama pembeli, alamat, dan No WA wajib diisi.");
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold">Jual Domba</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          {/* Sheep Info */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-gray-800 mb-2">{sheep.name}</h3>
            <div className="text-sm text-gray-600 space-y-1">
              <div>Nomor Kalung: <span className="font-medium">{sheep.nomorKalung}</span></div>
              <div>Bobot: <span className="font-medium">{sheep.bobot} kg</span></div>
              <div className="text-emerald-600 font-semibold">
                Harga: {formatCurrency(sheep.harga)}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <User size={16} className="inline mr-1" />
                Nama Pembeli
              </label>
              <input
                type="text"
                value={pembeli}
                onChange={(e) => setPembeli(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                placeholder="Masukkan nama pembeli"
                autoFocus
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                No. WhatsApp
              </label>
              <input
                type="tel"
                value={noWA}
                onChange={(e) => setNoWA(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                placeholder="Contoh: 081234567890"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Alamat Pembeli / Pengiriman
              </label>
              <textarea
                value={alamat}
                onChange={(e) => setAlamat(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                placeholder="Masukkan alamat lengkap..."
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <Calendar size={16} className="inline mr-1" />
                Tanggal Pembelian
              </label>
              <input
                type="date"
                value={tanggalBeli}
                onChange={(e) => setTanggalBeli(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Batal
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
              >
                Jual Domba
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SaleModal;