import React, { useState } from 'react';
import { Upload, Image as ImageIcon, Trash2, Loader2, CheckCircle } from 'lucide-react';
import { ImageCompression } from '../utils/imageCompression';
import { ImageStorageService } from '../services/imageStorageService';

interface PhotoUploadCardProps {
  photoKey: 'foto1';
  label: string;
  photo: string | null;
  onPhotoChange: (photoKey: 'foto1', photoUrl: string | null) => void;
  sheepId?: number;
}

export const PhotoUploadCard: React.FC<PhotoUploadCardProps> = ({
  photoKey,
  label,
  photo,
  onPhotoChange,
  sheepId
}) => {
  const [uploading, setUploading] = useState(false);
  const [compressionInfo, setCompressionInfo] = useState<{
    originalSize: string;
    compressedSize: string;
  } | null>(null);

  const handlePhotoUpload = async (file: File) => {
    try {
      setUploading(true);
      setCompressionInfo(null);

      // Validate file
      ImageCompression.validateImageFile(file);

      const originalSize = ImageCompression.formatFileSize(file.size);

      // Compress image
      const compressedDataUrl = await ImageCompression.compressImage(file);
      const compressedSize = ImageCompression.formatFileSize(
        ImageCompression['getBase64Size'](compressedDataUrl)
      );

      // Upload to server/storage
      const photoUrl = await ImageStorageService.uploadImage(
        compressedDataUrl,
        file.name,
        sheepId
      );

      // Update parent component
      onPhotoChange(photoKey, photoUrl);

      // Show compression info
      setCompressionInfo({
        originalSize,
        compressedSize
      });

      // Hide compression info after 3 seconds
      setTimeout(() => setCompressionInfo(null), 3000);

    } catch (error) {
      const message = error instanceof Error ? error.message : 'Gagal mengupload foto';
      alert(message);
    } finally {
      setUploading(false);
    }
  };

  const handlePhotoRemove = async () => {
    if (photo) {
      try {
        await ImageStorageService.deleteImage(photo);
      } catch (error) {
        console.warn('Failed to delete image from storage:', error);
      }
    }
    onPhotoChange(photoKey, null);
    setCompressionInfo(null);
  };

  return (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-emerald-400 transition-colors relative">
      {uploading && (
        <div className="absolute inset-0 bg-white bg-opacity-90 flex items-center justify-center rounded-lg z-10">
          <div className="text-center">
            <Loader2 className="animate-spin text-emerald-600 mx-auto mb-2" size={24} />
            <p className="text-sm text-emerald-600 font-medium">Mengompres & mengupload...</p>
          </div>
        </div>
      )}

      {photo ? (
        <div className="relative">
          <img 
            src={photo} 
            alt={label}
            className="w-full h-32 object-cover rounded-lg mb-2"
          />
          <button
            type="button"
            onClick={handlePhotoRemove}
            disabled={uploading}
            className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors disabled:opacity-50"
          >
            <Trash2 size={14} />
          </button>
          <p className="text-sm text-gray-600">{label}</p>
          
          {compressionInfo && (
            <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded text-xs">
              <div className="flex items-center justify-center mb-1">
                <CheckCircle className="text-green-600 mr-1" size={12} />
                <span className="text-green-700 font-medium">Berhasil dikompres!</span>
              </div>
              <div className="text-green-600">
                <div>{compressionInfo.originalSize} → {compressionInfo.compressedSize}</div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div>
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <ImageIcon className="text-gray-400" size={24} />
          </div>
          <p className="text-sm font-medium text-gray-700 mb-1">{label}</p>
          <p className="text-xs text-gray-500 mb-3">
            JPG, PNG, WebP<br />
            Auto kompres ke 500KB
          </p>
          <label className="cursor-pointer">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  handlePhotoUpload(file);
                }
                e.target.value = '';
              }}
              disabled={uploading}
              className="hidden"
            />
            <span className="inline-flex items-center space-x-1 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-lg text-sm hover:bg-emerald-100 transition-colors disabled:opacity-50">
              <Upload size={16} />
              <span>{uploading ? 'Uploading...' : 'Upload'}</span>
            </span>
          </label>
        </div>
      )}
    </div>
  );
};