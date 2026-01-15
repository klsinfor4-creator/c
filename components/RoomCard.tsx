
import React from 'react';
import { Room } from '../types';
import { Link } from 'react-router-dom';

interface RoomCardProps {
  room: Room;
}

const RoomCard: React.FC<RoomCardProps> = ({ room }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={room.image} 
          alt={room.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-teal-800">
          {room.type}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-slate-800">{room.name}</h3>
        <p className="text-slate-500 text-sm mb-4 line-clamp-2">{room.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {room.facilities.slice(0, 3).map(f => (
            <span key={f} className="text-[10px] uppercase tracking-wider bg-slate-100 px-2 py-1 rounded text-slate-600 font-medium">
              {f}
            </span>
          ))}
          {room.facilities.length > 3 && <span className="text-[10px] text-slate-400">+{room.facilities.length - 3} more</span>}
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div>
            <p className="text-xs text-slate-400">Start from</p>
            <p className="text-teal-600 font-bold text-lg">Rp {room.price.toLocaleString()}<span className="text-xs font-normal text-slate-500"> /night</span></p>
          </div>
          <Link 
            to={`/room/${room.id}`}
            className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
