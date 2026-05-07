import React from 'react';
import SheepCard from './SheepCard';
import { Sheep } from '../types';

interface SheepListProps {
  filteredSheep: Sheep[];
  onEdit: (sheep: Sheep) => void;
  onDirectUpdate: (sheep: Sheep) => void;
  onDeleteRequest: (id: number) => void;
  onSaleStatus: (id: number, status: string, details: any) => void;
}

const SheepList: React.FC<SheepListProps> = ({
  filteredSheep,
  onEdit,
  onDirectUpdate,
  onDeleteRequest,
  onSaleStatus
}) => {
  return (
    <div className="flex flex-col space-y-3">
      {filteredSheep.map(sheep => (
        <SheepCard
          key={sheep.id}
          sheep={sheep}
          onEdit={onEdit}
          onDirectUpdate={onDirectUpdate}
          onDelete={onDeleteRequest}
          onSaleStatus={onSaleStatus}
        />
      ))}

      {filteredSheep.length === 0 && (
        <div className="text-center py-8 sm:py-12">
          <div className="text-gray-400 text-6xl mb-4">🐑</div>
          <h3 className="text-lg sm:text-xl font-semibold text-gray-600 mb-2">Tidak ada domba ditemukan</h3>
          <p className="text-sm sm:text-base text-gray-500 px-4">Coba ubah filter pencarian atau tambah domba baru</p>
        </div>
      )}
    </div>
  );
};

export default SheepList;
