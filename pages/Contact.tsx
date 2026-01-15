
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <div className="space-y-12">
            <div>
              <h1 className="text-5xl font-bold text-slate-800 mb-6 font-serif">Get in Touch</h1>
              <p className="text-slate-500 leading-relaxed max-w-md">
                Have questions about your stay? Reach out to us through any of the channels below or fill out the form.
              </p>
            </div>

            <div className="space-y-8">
               <div className="flex gap-6 items-center">
                  <div className="w-14 h-14 bg-teal-100 rounded-2xl flex items-center justify-center text-2xl">📍</div>
                  <div>
                    <h3 className="font-bold text-slate-800">Our Location</h3>
                    <p className="text-slate-500">Jalan Pantai Indah No. 88, Bali, Indonesia</p>
                  </div>
               </div>

               <div className="flex gap-6 items-center">
                  <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-2xl">💬</div>
                  <div>
                    <h3 className="font-bold text-slate-800">WhatsApp</h3>
                    <a href="https://wa.me/6281234567890" target="_blank" className="text-teal-600 font-bold hover:underline">+62 812-3456-7890</a>
                  </div>
               </div>

               <div className="flex gap-6 items-center">
                  <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-2xl">📧</div>
                  <div>
                    <h3 className="font-bold text-slate-800">Email Us</h3>
                    <p className="text-slate-500">hello@beachparkhotel.com</p>
                  </div>
               </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white h-80 grayscale hover:grayscale-0 transition-all duration-700">
               {/* Simplified Map Placeholder */}
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15777.63223164966!2d115.1576778!3d-8.6594833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd23fb3645b0a33%3A0xc4864c06f1f45607!2sKuta%20Beach!5e0!3m2!1sen!2sid!4v1634567890123!5m2!1sen!2sid" 
                className="w-full h-full border-0"
                allowFullScreen={true}
                loading="lazy"
               ></iframe>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-teal-50">
            <h2 className="text-2xl font-bold mb-8">Send a Message</h2>
            <form className="space-y-6">
               <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600">Name</label>
                  <input type="text" className="w-full bg-slate-50 border-slate-100 rounded-2xl p-4 focus:ring-teal-500" placeholder="Your name" />
               </div>
               <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600">Email</label>
                  <input type="email" className="w-full bg-slate-50 border-slate-100 rounded-2xl p-4 focus:ring-teal-500" placeholder="your@email.com" />
               </div>
               <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600">Inquiry Subject</label>
                  <select className="w-full bg-slate-50 border-slate-100 rounded-2xl p-4 focus:ring-teal-500">
                    <option>General Inquiry</option>
                    <option>Group Booking</option>
                    <option>Wedding & Events</option>
                    <option>Career</option>
                  </select>
               </div>
               <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-600">Message</label>
                  <textarea rows={5} className="w-full bg-slate-50 border-slate-100 rounded-2xl p-4 focus:ring-teal-500" placeholder="How can we help you?"></textarea>
               </div>
               <button className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl shadow-xl hover:bg-teal-700 transition-all">
                  Send Message
               </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
