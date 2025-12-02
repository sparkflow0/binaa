import React from 'react';

const BannerSection = () => (
  <section className="py-8">
    <div className="container mx-auto px-4">
      <div className="bg-gray-900 rounded-2xl overflow-hidden flex flex-col md:flex-row relative">
        <div className="md:w-1/2 p-10 flex flex-col justify-center z-10">
          <span className="text-orange-500 font-bold tracking-wider mb-2">FOR CONTRACTORS</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Bulk Orders & <br/>Project Procurement</h2>
          <p className="text-gray-400 mb-8 max-w-md">
            Get exclusive B2B pricing, credit facilities, and dedicated account management for your construction projects.
          </p>
          <button className="bg-white text-gray-900 font-bold py-3 px-6 rounded-lg self-start hover:bg-gray-100 transition">
            Join as a Vendor
          </button>
        </div>
        <div className="md:w-1/2 relative h-64 md:h-auto">
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800" 
            alt="Construction Site" 
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-transparent md:via-transparent"></div>
        </div>
      </div>
    </div>
  </section>
);

export default BannerSection;
