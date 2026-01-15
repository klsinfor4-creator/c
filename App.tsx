
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import RoomDetail from './pages/RoomDetail';
import Reservation from './pages/Reservation';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';

const Footer: React.FC = () => (
  <footer className="bg-slate-900 text-slate-400 py-16 px-4">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="space-y-4">
        <h2 className="text-white text-2xl font-bold font-serif">BEACHPARK</h2>
        <p className="text-sm leading-relaxed">
          Where every sunset tells a different story. Experience the luxury of simplicity by the ocean.
        </p>
      </div>
      <div>
        <h4 className="text-white font-bold mb-6">Explore</h4>
        <ul className="space-y-3 text-sm">
          <li><a href="#/rooms" className="hover:text-teal-400 transition-colors">All Rooms</a></li>
          <li><a href="#/gallery" className="hover:text-teal-400 transition-colors">Our Gallery</a></li>
          <li><a href="#/about" className="hover:text-teal-400 transition-colors">Our Philosophy</a></li>
          <li><a href="#/contact" className="hover:text-teal-400 transition-colors">Contact Us</a></li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-bold mb-6">Resources</h4>
        <ul className="space-y-3 text-sm">
          <li><a href="#" className="hover:text-teal-400 transition-colors">Terms of Service</a></li>
          <li><a href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</a></li>
          <li><a href="#" className="hover:text-teal-400 transition-colors">FAQ</a></li>
          <li><a href="#" className="hover:text-teal-400 transition-colors">Career</a></li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-bold mb-6">Newsletter</h4>
        <p className="text-xs mb-4">Get exclusive offers directly in your inbox.</p>
        <div className="flex gap-2">
          <input type="email" placeholder="Email" className="bg-white/10 border-none rounded-lg p-3 text-xs flex-1 focus:ring-1 focus:ring-teal-500" />
          <button className="bg-teal-600 text-white px-4 py-2 rounded-lg text-xs font-bold">Join</button>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto border-t border-white/5 mt-16 pt-8 text-center text-[10px] uppercase tracking-widest font-bold">
      © 2024 Hotel Beachpark Luxury Resorts. All Rights Reserved.
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/room/:id" element={<RoomDetail />} />
            <Route path="/reservation/:id" element={<Reservation />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
