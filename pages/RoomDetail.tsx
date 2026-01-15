
import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ROOMS } from '../constants';

const RoomDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const room = ROOMS.find(r => r.id === id);

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Room Not Found</h1>
          <Link to="/rooms" className="text-teal-600">Back to Rooms</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20">
      <div className="relative h-[50vh]">
        <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute bottom-10 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4">
             <Link to="/rooms" className="text-white/80 hover:text-white mb-4 inline-block">← Back to listings</Link>
             <h1 className="text-5xl font-bold text-white mb-2">{room.name}</h1>
             <p className="text-teal-100 text-xl">{room.type}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-10">
            <section>
              <h2 className="text-2xl font-bold mb-4 text-slate-800">Description</h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                {room.description}
                <br/><br/>
                Escape to luxury in our meticulously designed space. Every corner of this room has been crafted to ensure you have the most relaxing stay possible. From the premium high-thread-count linens to the locally sourced bath amenities, we prioritize your comfort.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-6 text-slate-800">Room Facilities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {room.facilities.map(facility => (
                  <div key={facility} className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                    <div className="w-2 h-2 rounded-full bg-teal-500"></div>
                    <span className="text-slate-700 font-medium">{facility}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-teal-50 p-8 rounded-3xl border border-teal-100">
              <h2 className="text-2xl font-bold mb-4 text-teal-800">Guest Policies</h2>
              <ul className="space-y-3 text-slate-700">
                <li className="flex gap-2"><strong>Check-in:</strong> 14:00 PM</li>
                <li className="flex gap-2"><strong>Check-out:</strong> 12:00 PM</li>
                <li className="flex gap-2"><strong>Cancellation:</strong> Free up to 48 hours before arrival.</li>
                <li className="flex gap-2"><strong>No Pets:</strong> For the comfort of all guests, pets are not allowed.</li>
              </ul>
            </section>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
              <div className="mb-6 pb-6 border-b border-slate-100">
                <p className="text-slate-400 text-sm">Price per night</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-3xl font-bold text-teal-600">Rp {room.price.toLocaleString()}</h3>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Check In</label>
                  <input type="date" className="w-full bg-slate-50 border-slate-200 rounded-xl p-3 focus:ring-teal-500 focus:border-teal-500" defaultValue="2023-12-01" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Check Out</label>
                  <input type="date" className="w-full bg-slate-50 border-slate-200 rounded-xl p-3 focus:ring-teal-500 focus:border-teal-500" defaultValue="2023-12-05" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Total Guests</label>
                  <select className="w-full bg-slate-50 border-slate-200 rounded-xl p-3 focus:ring-teal-500 focus:border-teal-500">
                    <option>1 Adult</option>
                    <option selected>2 Adults</option>
                    <option>2 Adults, 1 Child</option>
                  </select>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl mb-6">
                <div className="flex justify-between text-sm text-slate-600 mb-2">
                  <span>Price x 4 nights</span>
                  <span>Rp {(room.price * 4).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-slate-600 mb-2">
                  <span>Service Fee (10%)</span>
                  <span>Rp {(room.price * 4 * 0.1).toLocaleString()}</span>
                </div>
                <div className="pt-2 mt-2 border-t border-slate-200 flex justify-between items-center font-bold text-slate-800">
                  <span>Total</span>
                  <span className="text-xl text-teal-700">Rp {(room.price * 4 * 1.1).toLocaleString()}</span>
                </div>
              </div>

              <button 
                onClick={() => navigate(`/reservation/${room.id}`)}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 rounded-2xl shadow-lg transition-all hover:scale-[1.02]"
              >
                Reserve Now
              </button>
              <p className="text-center text-xs text-slate-400 mt-4 italic">No payment required yet</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetail;
