
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="relative h-[60vh] flex items-center justify-center">
        <img src="https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&q=80&w=2000" alt="About" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-teal-900/40"></div>
        <h1 className="relative z-10 text-6xl font-bold text-white font-serif">Our Story</h1>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h2 className="text-3xl font-bold text-slate-800 mb-8">Where Luxury Meets the Horizon</h2>
        <div className="space-y-6 text-slate-600 leading-relaxed text-lg text-justify md:text-center">
          <p>
            Founded in 1995, Hotel Beachpark began as a small boutique family getaway. Over the decades, we have evolved into a premier destination for travelers seeking an authentic yet luxurious coastal experience. 
          </p>
          <p>
            Our philosophy is simple: we believe that true luxury is found in the harmony between human comfort and natural beauty. This is reflected in every architectural choice, from our open-air lobby to our ocean-facing villas that minimize environmental impact while maximizing your view of the sunset.
          </p>
          <p>
            Every guest at Beachpark is treated as family. Whether you're here for a romantic honeymoon, a productive corporate retreat, or a fun-filled family vacation, our team is dedicated to crafting memories that will last a lifetime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-24">
          <div className="space-y-4">
             <div className="text-4xl text-teal-600">🏖️</div>
             <h3 className="font-bold text-xl">Pristine Beach</h3>
             <p className="text-sm text-slate-500">Private access to 2km of white sand beaches reserved exclusively for our guests.</p>
          </div>
          <div className="space-y-4">
             <div className="text-4xl text-teal-600">🍽️</div>
             <h3 className="font-bold text-xl">Fine Dining</h3>
             <p className="text-sm text-slate-500">Three world-class restaurants serving the freshest locally-caught seafood.</p>
          </div>
          <div className="space-y-4">
             <div className="text-4xl text-teal-600">🧖‍♀️</div>
             <h3 className="font-bold text-xl">Wellness Spa</h3>
             <p className="text-sm text-slate-500">Traditional healing rituals and modern wellness therapies in a serene setting.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
