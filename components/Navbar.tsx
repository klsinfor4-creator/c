
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.hash === path || (location.hash === '' && path === '#/');

  const linkClass = (path: string) => 
    `px-3 py-2 text-sm font-medium transition-colors ${
      isActive(path) ? 'text-teal-600 border-b-2 border-teal-600' : 'text-slate-600 hover:text-teal-500'
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-teal-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tighter text-teal-700 font-serif">BEACHPARK</span>
          </Link>
          
          <div className="hidden md:flex space-x-8">
            <Link to="/" className={linkClass('#/')}>Home</Link>
            <Link to="/rooms" className={linkClass('#/rooms')}>Rooms</Link>
            <Link to="/gallery" className={linkClass('#/gallery')}>Gallery</Link>
            <Link to="/about" className={linkClass('#/about')}>About</Link>
            <Link to="/contact" className={linkClass('#/contact')}>Contact</Link>
          </div>

          <div className="md:hidden">
            {/* Mobile menu would go here */}
            <button className="text-teal-700">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
