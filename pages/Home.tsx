
import React from 'react';
import { Link } from 'react-router-dom';
import { ROOMS } from '../constants';
import RoomCard from '../components/RoomCard';

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1506953244844-97369d413255?auto=format&fit=crop&q=80&w=2000" 
          alt="Beach Background" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            Experience Coastal <br/><span className="italic text-teal-300">Serenity</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light">
            Located on the pristine shores of the island, Hotel Beachpark offers a perfect blend of modern luxury and natural beauty.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/rooms" className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg hover:shadow-teal-500/20">
              Book Your Stay
            </Link>
            <Link to="/gallery" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold transition-all">
              Explore Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Search Placeholder */}
      <section className="max-w-6xl mx-auto -mt-16 relative z-20 px-4">
        <div className="bg-white p-6 rounded-3xl shadow-2xl border border-teal-50 grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Check In</label>
            <input type="date" className="w-full bg-slate-50 border-none rounded-xl p-3 text-slate-700 focus:ring-2 focus:ring-teal-500" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Check Out</label>
            <input type="date" className="w-full bg-slate-50 border-none rounded-xl p-3 text-slate-700 focus:ring-2 focus:ring-teal-500" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Guests</label>
            <select className="w-full bg-slate-50 border-none rounded-xl p-3 text-slate-700 focus:ring-2 focus:ring-teal-500">
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>4 Guests</option>
            </select>
          </div>
          <Link to="/rooms" className="bg-teal-600 text-white p-3 rounded-xl font-bold text-center hover:bg-teal-700 transition-colors shadow-lg">
            Search Rooms
          </Link>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Our Luxury Suites</h2>
          <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-slate-500 max-w-xl mx-auto">
            Choose from our selection of premium rooms, each designed to provide maximum comfort and stunning ocean views.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ROOMS.slice(0, 3).map(room => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link to="/rooms" className="inline-flex items-center text-teal-600 font-bold hover:gap-2 transition-all">
            See All Rooms <span className="ml-2">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
