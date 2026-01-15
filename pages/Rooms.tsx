
import React, { useState, useMemo } from 'react';
import { ROOMS } from '../constants';
import RoomCard from '../components/RoomCard';
import { RoomType } from '../types';

const Rooms: React.FC = () => {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(5000000);

  const filteredRooms = useMemo(() => {
    return ROOMS.filter(room => {
      const matchesSearch = room.name.toLowerCase().includes(search.toLowerCase());
      const matchesType = filterType === 'all' || room.type === filterType;
      const matchesPrice = room.price <= maxPrice;
      return matchesSearch && matchesType && matchesPrice;
    });
  }, [search, filterType, maxPrice]);

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-teal-700 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Discover Your Perfect Escape</h1>
          <p className="text-teal-100 font-light">Browse through our collection of premium beachfront accommodations</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-10">
        <div className="bg-white p-8 rounded-2xl shadow-xl flex flex-col lg:flex-row gap-8 items-center lg:items-end">
          <div className="w-full lg:flex-1 space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Search</label>
            <input 
              type="text" 
              placeholder="e.g. Deluxe, Ocean..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border-slate-200 rounded-xl focus:ring-teal-500 focus:border-teal-500"
            />
          </div>

          <div className="w-full lg:w-48 space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Room Type</label>
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full border-slate-200 rounded-xl focus:ring-teal-500 focus:border-teal-500"
            >
              <option value="all">All Types</option>
              {Object.values(RoomType).map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="w-full lg:w-64 space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Max Price</label>
              <span className="text-xs font-semibold text-teal-600">Rp {maxPrice.toLocaleString()}</span>
            </div>
            <input 
              type="range" 
              min="500000" 
              max="5000000" 
              step="100000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-teal-600"
            />
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.length > 0 ? (
            filteredRooms.map(room => (
              <RoomCard key={room.id} room={room} />
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <div className="text-6xl mb-4">🏝️</div>
              <h3 className="text-2xl font-bold text-slate-800">No rooms found</h3>
              <p className="text-slate-500 mt-2">Try adjusting your filters or search term.</p>
              <button 
                onClick={() => {setSearch(''); setFilterType('all'); setMaxPrice(5000000)}}
                className="mt-6 text-teal-600 font-bold underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Rooms;
