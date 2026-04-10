import React from 'react';
import { X, ZoomOut } from 'lucide-react';

interface PhotoZoomModalProps {
  photoUrl: string;
  onClose: () => void;
}

const PhotoZoomModal: React.FC<PhotoZoomModalProps> = ({ photoUrl, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-[60] p-4">
      <div className="relative max-w-4xl max-h-full">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-black bg-opacity-50 text-white rounded-full p-2 hover:bg-opacity-70 transition-all z-10"
        >
          <X size={20} />
        </button>

        {/* Zoom Out Icon */}
        <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white rounded-full p-2 z-10">
          <ZoomOut size={20} />
        </div>

        {/* Image */}
        <img
          src={photoUrl}
          alt="Foto Domba Zoom"
          className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
          onClick={onClose}
        />

        {/* Click to close hint */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
          Klik untuk tutup
        </div>
      </div>
    </div>
  );
};

export default PhotoZoomModal;