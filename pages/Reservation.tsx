
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ROOMS } from '../constants';

const Reservation: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const room = ROOMS.find(r => r.id === id);
  const [submitted, setSubmitted] = useState(false);

  if (!room) return <div>Room not found</div>;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => navigate('/'), 3000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="bg-white p-12 rounded-3xl shadow-2xl text-center max-w-lg mx-4">
          <div className="w-20 h-20 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">✓</div>
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Booking Successful!</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Thank you for choosing Hotel Beachpark. A confirmation email has been sent to your address with all the details.
          </p>
          <p className="text-xs text-slate-400">Redirecting to home page...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-slate-800">Complete Your Reservation</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Guest Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center text-sm">1</span>
                Guest Information
              </h2>
              <form id="res-form" onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-600">Full Name</label>
                    <input required type="text" className="w-full border-slate-200 rounded-xl focus:ring-teal-500" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-600">Email Address</label>
                    <input required type="email" className="w-full border-slate-200 rounded-xl focus:ring-teal-500" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-600">Phone Number</label>
                    <input required type="tel" className="w-full border-slate-200 rounded-xl focus:ring-teal-500" placeholder="+62..." />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-600">ID Number (KTP/Passport)</label>
                    <input required type="text" className="w-full border-slate-200 rounded-xl focus:ring-teal-500" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600">Special Requests (Optional)</label>
                  <textarea className="w-full border-slate-200 rounded-xl focus:ring-teal-500" rows={3} placeholder="Any allergies, late check-in, etc."></textarea>
                </div>
                
                <hr className="border-slate-100" />
                
                <h2 className="text-xl font-bold mb-6 pt-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center text-sm">2</span>
                  Payment Method
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <label className="border-2 border-slate-100 p-4 rounded-xl cursor-pointer hover:border-teal-500 transition-all flex flex-col items-center gap-2">
                    <input type="radio" name="payment" className="hidden peer" defaultChecked />
                    <span className="text-sm font-bold text-slate-700">Credit Card</span>
                    <span className="text-[10px] text-slate-400 uppercase tracking-tighter">Visa / Master</span>
                  </label>
                  <label className="border-2 border-slate-100 p-4 rounded-xl cursor-pointer hover:border-teal-500 transition-all flex flex-col items-center gap-2">
                    <input type="radio" name="payment" className="hidden peer" />
                    <span className="text-sm font-bold text-slate-700">Bank Transfer</span>
                    <span className="text-[10px] text-slate-400 uppercase tracking-tighter">Virtual Account</span>
                  </label>
                  <label className="border-2 border-slate-100 p-4 rounded-xl cursor-pointer hover:border-teal-500 transition-all flex flex-col items-center gap-2">
                    <input type="radio" name="payment" className="hidden peer" />
                    <span className="text-sm font-bold text-slate-700">E-Wallet</span>
                    <span className="text-[10px] text-slate-400 uppercase tracking-tighter">GoPay / OVO / QRIS</span>
                  </label>
                </div>
              </form>
            </div>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
               <div className="h-32 relative">
                 <img src={room.image} className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <h3 className="text-white font-bold">{room.name}</h3>
                 </div>
               </div>
               <div className="p-6">
                 <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Date:</span>
                      <span className="text-slate-700 font-bold">1 Dec - 5 Dec (4 Nights)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Room Type:</span>
                      <span className="text-slate-700 font-bold">{room.type}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Guests:</span>
                      <span className="text-slate-700 font-bold">2 Adults</span>
                    </div>
                 </div>

                 <div className="bg-teal-50 p-4 rounded-2xl mb-6">
                    <div className="flex justify-between items-center font-bold">
                      <span className="text-slate-600">Total Price</span>
                      <span className="text-2xl text-teal-700">Rp {(room.price * 4 * 1.1).toLocaleString()}</span>
                    </div>
                    <p className="text-[10px] text-teal-600 mt-2 text-center uppercase tracking-widest font-bold italic">Include Taxes and Service</p>
                 </div>

                 <button 
                  type="submit" 
                  form="res-form"
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 rounded-2xl shadow-lg transition-all"
                 >
                   Confirm Reservation
                 </button>
                 <button 
                  onClick={() => navigate(-1)}
                  className="w-full mt-3 text-slate-400 text-sm font-medium hover:text-slate-600"
                 >
                   Modify Selection
                 </button>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reservation;
