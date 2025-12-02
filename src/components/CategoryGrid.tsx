import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';

const CategoryGrid = () => (
  <section className="py-12 bg-gray-50">
    <div className="container mx-auto px-4">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Explore Sectors</h2>
          <p className="text-gray-500 mt-1">Browse products by industry sector</p>
        </div>
        <a href="/" className="text-blue-900 font-medium text-sm flex items-center hover:underline">
          View All <ArrowRight size={16} className="ml-1" />
        </a>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {CATEGORIES.map((cat) => (
          <div key={cat.id} className="group cursor-pointer">
            <div className={`h-24 w-full ${cat.color} bg-opacity-20 rounded-xl flex items-center justify-center mb-3 group-hover:scale-105 transition-transform duration-300 shadow-sm group-hover:shadow-md`}>
              <div className="p-3 bg-white rounded-full shadow-sm">
                {cat.icon}
              </div>
            </div>
            <h3 className="text-center text-sm font-medium text-gray-700 group-hover:text-blue-900">
              {cat.name}
            </h3>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default CategoryGrid;
