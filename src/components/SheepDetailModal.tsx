import React, { useState } from 'react';
import { X, Calendar, User, Home, Tag, DollarSign, Image as ImageIcon, ZoomIn, Truck, Edit2, Trash2, ShoppingCart, ShoppingBag, Scale, FileText } from 'lucide-react';
import { Sheep } from '../types';
import PhotoZoomModal from './PhotoZoomModal';
import SaleModal from './SaleModal';
import { generateKuitansiPDF } from '../utils/exportUtils';

interface SheepDetailModalProps {
  sheep: Sheep;
  onEdit: (sheep: Sheep) => void;
  onDelete: (id: number) => void;
  onSaleStatus: (id: number, isSold: boolean, pembeli?: string, tanggalBeli?: string, alamatPengiriman?: string, nomorWhatsApp?: string) => void;
  onDirectUpdate?: (sheep: Sheep) => void;
  onClose: () => void;
}

const SheepDetailModal: React.FC<SheepDetailModalProps> = ({ sheep, onEdit, onDelete, onSaleStatus, onDirectUpdate, onClose }) => {
  const [zoomedPhoto, setZoomedPhoto] = useState<string | null>(null);
  const [isEditingShipping, setIsEditingShipping] = useState(false);
  const [showSaleModal, setShowSaleModal] = useState(false);

  // Existing state for shipping...
  const [shippingData, setShippingData] = React.useState({
    alamatPengiriman: sheep.alamatPengiriman || '',
    nomorWhatsApp: sheep.nomorWhatsApp || '',
    statusPengiriman: sheep.statusPengiriman || 'Belum Dikirim',
    tanggalPengiriman: sheep.tanggalPengiriman || '',
    catatanPengiriman: sheep.catatanPengiriman || ''
  });

  const getShippingStatusColor = (status: string) => {
    switch (status) {
      case 'Belum Dikirim':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Dalam Perjalanan':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Sudah Diterima':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  // Helper colors
  const getGenderStyle = (gender: string) => gender === 'Betina' ? 'text-pink-600 bg-pink-50 ring-pink-500/20' : 'text-blue-600 bg-blue-50 ring-blue-500/20';

  // Shipping save/cancel logic (same as before)
  const handleSaveShipping = () => {
    const updatedSheep = {
      ...sheep,
      alamatPengiriman: shippingData.alamatPengiriman,
      nomorWhatsApp: shippingData.nomorWhatsApp,
      statusPengiriman: shippingData.statusPengiriman as 'Belum Dikirim' | 'Dalam Perjalanan' | 'Sudah Diterima',
      tanggalPengiriman: shippingData.tanggalPengiriman || null,
      catatanPengiriman: shippingData.catatanPengiriman
    };
    if (onDirectUpdate) onDirectUpdate(updatedSheep);
    setIsEditingShipping(false);
  };

  const handleCancelEdit = () => {
    setShippingData({
      alamatPengiriman: sheep.alamatPengiriman || '',
      nomorWhatsApp: sheep.nomorWhatsApp || '',
      statusPengiriman: sheep.statusPengiriman || 'Belum Dikirim',
      tanggalPengiriman: sheep.tanggalPengiriman || '',
      catatanPengiriman: sheep.catatanPengiriman || ''
    });
    setIsEditingShipping(false);
  };

  const thumbnailSrc = sheep.foto1 ? sheep.foto1 : null;

  return (
    <>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 sm:p-4 p-0">
        <div className="bg-white sm:rounded-2xl shadow-2xl w-full max-w-2xl h-full sm:h-auto sm:max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">

          {/* Header / Hero Section */}
          <div className="relative h-48 sm:h-56 bg-gray-100 flex-shrink-0">
            {thumbnailSrc ? (
              <div className="w-full h-full relative group cursor-pointer" onClick={() => setZoomedPhoto(thumbnailSrc)}>
                <img
                  src={thumbnailSrc}
                  alt={sheep.nomorKalung}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-md" size={32} />
                </div>
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-emerald-50 text-emerald-200">
                <ImageIcon size={64} />
              </div>
            )}

            {/* Overlay Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-sm transition-all"
            >
              <X size={20} />
            </button>

            {/* Title Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
              <div className="flex justify-between items-end">
                <div>
                  <div className="text-sm opacity-90 mb-1 font-medium">{sheep.name || 'Tanpa Nama'}</div>
                  <h2 className="text-2xl sm:text-3xl font-bold leading-none">{sheep.nomorKalung}</h2>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold backdrop-blur-md ${sheep.statusPembelian === 'Sudah Terjual' ? 'bg-green-500/80 text-white' : 'bg-blue-500/80 text-white'
                  }`}>
                  {sheep.statusPembelian}
                </span>
              </div>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">

            {/* Key Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                <div className="text-xs text-gray-500 mb-1 flex items-center gap-1"><Scale size={12} /> Bobot</div>
                <div className="font-semibold text-gray-900">{sheep.bobot} kg</div>
              </div>
              <div className={`p-3 rounded-xl border ring-1 inset-0 ${getGenderStyle(sheep.jenisKelamin)} border-transparent`}>
                <div className="text-xs opacity-80 mb-1 flex items-center gap-1"><Tag size={12} /> Gender</div>
                <div className="font-semibold">{sheep.jenisKelamin}</div>
              </div>
              <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                <div className="text-xs text-gray-500 mb-1 flex items-center gap-1"><Home size={12} /> Kandang</div>
                <div className="font-semibold text-gray-900">{sheep.kandang}</div>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                <div className="text-xs text-emerald-600 mb-1 flex items-center gap-1"><DollarSign size={12} /> Harga</div>
                <div className="font-semibold text-emerald-700">{formatCurrency(sheep.harga)}</div>
              </div>
            </div>

            {/* Sales & Shipping Section */}
            {sheep.statusPembelian === 'Sudah Terjual' && (
              <div className="space-y-4 animate-in slide-in-from-bottom-4 fade-in duration-300">
                <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                  <div className="flex items-center gap-2">
                    <ShoppingBag size={18} className="text-gray-400" />
                    <h3 className="font-semibold text-gray-800">Informasi Penjualan</h3>
                  </div>
                  <button
                    onClick={() => generateKuitansiPDF(sheep)}
                    className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg transition-colors border border-emerald-200"
                  >
                    <FileText size={14} /> Kuitansi
                  </button>
                </div>

                <div className="bg-green-50/50 rounded-xl p-4 border border-green-100 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-green-100 rounded-lg text-green-600"><User size={18} /></div>
                    <div>
                      <div className="text-sm text-gray-500">Pembeli</div>
                      <div className="font-medium text-gray-900">{sheep.pembeli}</div>
                      {sheep.nomorWhatsApp && <div className="text-sm text-gray-600 mt-1"><span className="font-medium text-green-700">WA:</span> {sheep.nomorWhatsApp}</div>}
                    </div>
                  </div>
                  {sheep.tanggalBeli && (
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-green-100 rounded-lg text-green-600"><Calendar size={18} /></div>
                      <div>
                        <div className="text-sm text-gray-500">Tanggal Beli</div>
                        <div className="font-medium text-gray-900">{new Date(sheep.tanggalBeli).toLocaleDateString('id-ID')}</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Shipping Expansion */}
                <div className="rounded-xl border border-gray-200 overflow-hidden">
                  <div className="p-3 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
                    <div className="font-medium text-sm flex items-center gap-2 text-gray-700">
                      <Truck size={16} /> Data Pengiriman
                    </div>
                    <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${getShippingStatusColor(sheep.statusPengiriman || 'Belum Dikirim')}`}>
                      {sheep.statusPengiriman || 'Belum Dikirim'}
                    </span>
                  </div>

                  {!isEditingShipping ? (
                    <div className="p-4 space-y-3">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium text-gray-900 block mb-1">Alamat:</span>
                        {sheep.alamatPengiriman || '-'}
                      </p>
                      {sheep.catatanPengiriman && (
                        <div className="text-sm bg-yellow-50 p-3 rounded-lg border border-yellow-100 text-yellow-800">
                          <span className="font-medium block mb-0.5 text-yellow-900">Catatan:</span>
                          {sheep.catatanPengiriman}
                        </div>
                      )}
                      <button
                        onClick={() => setIsEditingShipping(true)}
                        className="w-full py-2 mt-2 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors font-medium border border-blue-200 border-dashed"
                      >
                        Edit Detail Pengiriman
                      </button>
                    </div>
                  ) : (
                    <div className="p-4 bg-gray-50 space-y-3">
                      {/* Edit Form Inputs from previous implementation but cleaner */}
                      <div>
                        <label className="text-xs font-semibold text-gray-500 uppercase">Alamat</label>
                        <textarea
                          value={shippingData.alamatPengiriman}
                          onChange={(e) => setShippingData({ ...shippingData, alamatPengiriman: e.target.value })}
                          className="w-full mt-1 p-2 text-sm border rounded-lg"
                          rows={2}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Status</label>
                          <select
                            value={shippingData.statusPengiriman}
                            onChange={(e) => setShippingData({ ...shippingData, statusPengiriman: e.target.value as 'Belum Dikirim' | 'Dalam Perjalanan' | 'Sudah Diterima' })}
                            className="w-full mt-1 p-2 text-sm border rounded-lg"
                          >                <option value="Belum Dikirim">Belum Dikirim</option>
                            <option value="Dalam Perjalanan">On The Way</option>
                            <option value="Sudah Diterima">Diterima</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase">Tgl Kirim</label>
                          <input
                            type="date"
                            value={shippingData.tanggalPengiriman}
                            onChange={(e) => setShippingData({ ...shippingData, tanggalPengiriman: e.target.value })}
                            className="w-full mt-1 p-2 text-sm border rounded-lg"
                          />
                        </div>
                      </div>
                      <div className="flex gap-2 pt-2">
                        <button onClick={handleCancelEdit} className="flex-1 py-2 text-sm text-gray-600 bg-white border rounded-lg hover:bg-gray-50">Batal</button>
                        <button onClick={handleSaveShipping} className="flex-1 py-2 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-sm">Simpan</button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sticky Bottom Action Bar */}
          <div className="p-4 bg-white border-t border-gray-100 flex gap-3 flex-shrink-0">
            <button
              onClick={() => {
                if (sheep.statusPembelian === 'Sudah Terjual') {
                  onSaleStatus(sheep.id, false);
                } else {
                  setShowSaleModal(true);
                }
              }}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-xl font-semibold transition-colors shadow-sm ${sheep.statusPembelian === 'Sudah Terjual'
                ? 'bg-red-50 text-red-600 border border-red-100 hover:bg-red-100'
                : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-200'
                }`}
            >
              <ShoppingCart size={18} />
              <span>{sheep.statusPembelian === 'Sudah Terjual' ? 'Batalkan Jual' : 'Jual Sekarang'}</span>
            </button>

            <button
              onClick={() => onEdit(sheep)}
              className="p-3 text-gray-600 hover:text-blue-600 bg-gray-50 hover:bg-blue-50 rounded-xl border border-gray-200 transition-colors"
              title="Edit Data"
            >
              <Edit2 size={20} />
            </button>

            <button
              onClick={() => onDelete(sheep.id)}
              className="p-3 text-gray-600 hover:text-red-600 bg-gray-50 hover:bg-red-50 rounded-xl border border-gray-200 transition-colors"
              title="Hapus Data"
            >
              <Trash2 size={20} />
            </button>
          </div>

        </div>
      </div>

      {/* Photo Zoom Modal */}
      {zoomedPhoto && (
        <PhotoZoomModal
          photoUrl={zoomedPhoto}
          onClose={() => setZoomedPhoto(null)}
        />
      )}

      {/* Sale Modal */}
      {showSaleModal && (
        <SaleModal
          sheep={sheep}
          onSave={(pembeli, tanggalBeli, alamatPengiriman, nomorWhatsApp) => {
            onSaleStatus(sheep.id, true, pembeli, tanggalBeli, alamatPengiriman, nomorWhatsApp);
            setShowSaleModal(false);
          }}
          onClose={() => setShowSaleModal(false)}
        />
      )}
    </>
  );
};

export default SheepDetailModal;