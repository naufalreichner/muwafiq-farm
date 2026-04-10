import React, { useState } from 'react';
import { User, ChevronRight, Scale, Banknote, Home } from 'lucide-react';
import { Sheep } from '../types';
import SheepDetailModal from './SheepDetailModal';

interface SheepCardProps {
  sheep: Sheep;
  onEdit: (sheep: Sheep) => void;
  onDelete: (id: number) => void;
  onSaleStatus: (id: number, isSold: boolean, pembeli?: string, tanggalBeli?: string, alamatPengiriman?: string, nomorWhatsApp?: string) => void;
  onDirectUpdate: (sheep: Sheep) => void;
}

const SheepCard: React.FC<SheepCardProps> = ({ sheep, onEdit, onDelete, onSaleStatus, onDirectUpdate }) => {
  const [showDetail, setShowDetail] = useState(false);
  const [imageError, setImageError] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getGenderBadge = (gender: string) => {
    const isMale = gender === 'Jantan';
    return (
      <span className={`px-2.5 py-0.5 text-xs rounded-full font-medium border ${isMale
        ? 'bg-blue-50 text-blue-700 border-blue-200'
        : 'bg-pink-50 text-pink-700 border-pink-200'
        }`}>
        {gender}
      </span>
    );
  };

  const getStatusBadge = () => {
    const isAvailable = sheep.statusPembelian === 'Belum Terjual';
    return (
      <span className={`px-2.5 py-0.5 text-xs rounded-full font-medium border ${isAvailable
        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
        : 'bg-gray-100 text-gray-600 border-gray-200'
        }`}>
        {sheep.statusPembelian}
      </span>
    );
  };

  // Thumbnail logic
  const thumbnailSrc = !imageError && sheep.foto1 ? sheep.foto1 : null;

  return (
    <>
      <div
        onClick={() => setShowDetail(true)}
        className="group bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all p-3 cursor-pointer hover:bg-gray-50 mb-3 flex items-center gap-4"
      >
        {/* Thumbnail Image */}
        <div className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-lg overflow-hidden border border-gray-100 relative">
          {thumbnailSrc ? (
            <img
              src={thumbnailSrc}
              alt={sheep.nomorKalung}
              className="w-full h-full object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-300">
              <User size={32} />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-grow min-w-0">
          {/* Header: Title & Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <h3 className="text-lg font-bold text-gray-900 leading-tight">{sheep.nomorKalung}</h3>
            <div className="flex gap-1.5">
              {getStatusBadge()}
              {getGenderBadge(sheep.jenisKelamin)}
            </div>
          </div>

          {/* Details Grid with Icons */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-600">
            <div className="flex items-center gap-1.5" title="Bobot">
              <Scale size={16} className="text-gray-400" />
              <span className="font-medium text-gray-900">{sheep.bobot} kg</span>
            </div>

            <div className="hidden sm:block w-px h-4 bg-gray-300"></div>

            <div className="flex items-center gap-1.5" title="Harga">
              <Banknote size={16} className="text-emerald-500" />
              <span className="font-medium text-emerald-700">{formatCurrency(sheep.harga)}</span>
            </div>

            <div className="hidden sm:block w-px h-4 bg-gray-300"></div>

            <div className="flex items-center gap-1.5" title="Kandang">
              <Home size={16} className="text-gray-400" />
              <span>{sheep.kandang}</span>
            </div>
          </div>
        </div>

        {/* Chevron Action */}
        <div className="flex-shrink-0 pr-2 opactiy-50 group-hover:opacity-100 transition-opacity">
          <ChevronRight size={20} className="text-gray-400" />
        </div>
      </div>

      {showDetail && (
        <SheepDetailModal
          sheep={sheep}
          onEdit={onEdit}
          onDelete={onDelete}
          onSaleStatus={onSaleStatus}
          onDirectUpdate={onDirectUpdate}
          onClose={() => setShowDetail(false)}
        />
      )}
    </>
  );
};

export default SheepCard;