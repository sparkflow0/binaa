import React from 'react';
import { ChevronRight } from 'lucide-react';

const Hero = () => (
  <div className="relative bg-gradient-to-r from-blue-900 to-blue-800 text-white overflow-hidden">
    <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
      <div className="max-w-2xl">
        <div className="inline-block px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full mb-4">
          #1 IN BAHRAIN
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          The First <span className="text-orange-400">Construction</span> & Industrial Platform
        </h1>
        <p className="text-lg text-blue-100 mb-8 max-w-lg">
          Connect with verified suppliers, contractors, and engineering firms. Get quotes, buy materials, and manage projects all in one place.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition shadow-lg flex items-center justify-center">
            Shop Now <ChevronRight size={18} className="ml-2" />
          </button>
          <button className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white/10 transition flex items-center justify-center">
            Request a Quote
          </button>
        </div>
      </div>
    </div>
    
    <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
        <path fill="#FFFFFF" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-4.9C93.5,9.3,82.2,22.9,71.2,34.6C60.2,46.3,49.5,56.1,37.3,64.2C25.1,72.3,11.4,78.7,-1.8,81.8C-15,84.9,-28.5,84.7,-40.4,78.2C-52.3,71.7,-62.6,58.9,-70.5,45C-78.4,31.1,-83.9,16.1,-82.9,1.7C-81.9,-12.7,-74.4,-26.5,-64.8,-38.3C-55.2,-50.1,-43.5,-59.9,-30.9,-67.9C-18.3,-75.9,-4.8,-82.1,4.3,-89.6L13.4,-97.1Z" transform="translate(100 100)" />
      </svg>
    </div>
  </div>
);

export default Hero;
