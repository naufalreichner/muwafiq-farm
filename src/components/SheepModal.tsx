import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Sheep } from '../types';
import { PhotoUploadCard } from './PhotoUploadCard';

interface SheepModalProps {
  sheep?: Sheep | null;
  onSave: (sheep: Omit<Sheep, 'id'> | Sheep) => void;
  onClose: () => void;
}

const SheepModal: React.FC<SheepModalProps> = ({ sheep, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    nomorUrut: '',
    nomorKalung: '',
    nomorKandang: '',
    bobot: '',
    harga: '',
    jenisKelamin: 'Pilih Jenis Kelamin',
    statusPenjualan: 'Belum Terjual',
    tanggalPenjualan: '',
    namaPembeli: '',
    alamatPembeli: '',
    nomorWhatsApp: ''
  });

  const [photos, setPhotos] = useState<{
    foto1: string | null;
  }>({
    foto1: null
  });

  const [nextNomorUrut] = useState(21);

  useEffect(() => {
    if (sheep) {
      setFormData({
        nomorUrut: sheep.id.toString(),
        nomorKalung: sheep.nomorKalung,
        nomorKandang: sheep.kandang.toString(),
        bobot: sheep.bobot.toString(),
        harga: sheep.harga.toString(),
        jenisKelamin: sheep.jenisKelamin,
        statusPenjualan: sheep.statusPembelian,
        tanggalPenjualan: sheep.tanggalBeli || '',
        namaPembeli: sheep.pembeli,
        alamatPembeli: '',
        nomorWhatsApp: ''
      });
      setPhotos({
        foto1: sheep.foto1 || null
      });
    } else {
      setFormData(prev => ({
        ...prev,
        nomorUrut: nextNomorUrut.toString()
      }));
      setPhotos({
        foto1: null
      });
    }
  }, [sheep, nextNomorUrut]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.jenisKelamin === 'Pilih Jenis Kelamin') {
      alert('Mohon pilih Jenis Kelamin (Jantan / Betina) terlebih dahulu!');
      return;
    }

    const sheepData = {
      name: `Domba #${formData.nomorUrut}`,
      nomorKalung: formData.nomorKalung,
      bobot: parseFloat(formData.bobot),
      kandang: parseInt(formData.nomorKandang),
      harga: parseInt(formData.harga.replace(/[^\d]/g, '')),
      jenisKelamin: formData.jenisKelamin as 'Betina' | 'Jantan',
      statusPembelian: formData.statusPenjualan as 'Belum Terjual' | 'Sudah Terjual',
      pembeli: formData.namaPembeli,
      tanggalBeli: formData.tanggalPenjualan || null,
      foto1: photos.foto1 || undefined
    };

    if (sheep) {
      onSave({ ...sheepData, id: sheep.id });
    } else {
      onSave(sheepData);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    if (name === 'harga') {
      // Format currency input
      const numericValue = value.replace(/[^\d]/g, '');
      const formattedValue = numericValue ? `Rp ${parseInt(numericValue).toLocaleString('id-ID')}` : 'Rp 0';
      setFormData(prev => ({ ...prev, [name]: formattedValue }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handlePhotoChange = (photoKey: 'foto1', photoUrl: string | null) => {
    setPhotos(prev => ({
      ...prev,
      [photoKey]: photoUrl
    }));
  };



  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50/50">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              {sheep ? 'Edit Data Domba' : 'Tambah Domba Baru'}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {sheep ? `Domba #${sheep.id}` : `Domba Baru #${nextNomorUrut}`}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-200 text-gray-400 hover:text-gray-600 transition-all"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-8">

          {/* Section 1: Data Domba */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 border-b pb-2 flex items-center gap-2">
              <div className="w-1 h-4 bg-emerald-500 rounded-full"></div>
              Data Domba
            </h3>
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Nomor Kalung <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="nomorKalung"
                    value={formData.nomorKalung}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    placeholder="Contoh: A001"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Jenis Kelamin <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, jenisKelamin: 'Jantan' })}
                      className={`py-2.5 px-3 rounded-xl border text-sm font-medium transition-all flex items-center justify-center gap-2 ${formData.jenisKelamin === 'Jantan'
                        ? 'bg-blue-50 border-blue-500 text-blue-700 ring-2 ring-blue-500/20'
                        : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
                        }`}
                    >
                      <span className="text-lg">🐏</span> Jantan
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, jenisKelamin: 'Betina' })}
                      className={`py-2.5 px-3 rounded-xl border text-sm font-medium transition-all flex items-center justify-center gap-2 ${formData.jenisKelamin === 'Betina'
                        ? 'bg-pink-50 border-pink-500 text-pink-700 ring-2 ring-pink-500/20'
                        : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
                        }`}
                    >
                      <span className="text-lg">🐑</span> Betina
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Bobot (kg) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      name="bobot"
                      value={formData.bobot}
                      onChange={handleChange}
                      required
                      step="0.1"
                      min="0"
                      className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all pl-4 pr-12"
                      placeholder="0.0"
                    />
                    <span className="absolute right-4 top-2.5 text-gray-400 text-sm font-medium">kg</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Nomor Kandang <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="nomorKandang"
                    value={formData.nomorKandang}
                    onChange={handleChange}
                    required
                    min="1"
                    className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    placeholder="Nomor..."
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Harga Jual <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="harga"
                  value={formData.harga}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 text-sm bg-emerald-50 border border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-bold text-emerald-800"
                  placeholder="Rp 0"
                />
              </div>
            </div>
          </div>

          {/* Upload Foto Section */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 border-b pb-2 flex items-center gap-2">
              <div className="w-1 h-4 bg-gray-500 rounded-full"></div>
              Foto
            </h3>
            <div className="flex justify-center bg-gray-50 rounded-2xl border border-dashed border-gray-300 p-6">
              <PhotoUploadCard
                photoKey="foto1"
                label={photos.foto1 ? "Ganti Foto" : "Upload Foto Domba"}
                photo={photos.foto1}
                onPhotoChange={handlePhotoChange}
                sheepId={sheep?.id}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 text-sm font-bold text-white bg-emerald-600 rounded-xl hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-all transform hover:-translate-y-0.5"
            >
              {sheep ? 'Update Data' : 'Simpan Data Domba'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SheepModal;