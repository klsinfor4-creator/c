
import React from 'react';
import { GALLERY_IMAGES } from '../constants';

const Gallery: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-800 mb-4 font-serif">Visual Sanctuary</h1>
          <p className="text-slate-500 max-w-xl mx-auto">Take a glimpse into the beauty and tranquility that awaits you at Hotel Beachpark.</p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_IMAGES.map((img, idx) => (
            <div key={idx} className="break-inside-avoid rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group">
              <img 
                src={img} 
                alt={`Gallery ${idx}`} 
                className="w-full object-cover group-hover:scale-105 transition-transform duration-700" 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
