import React from 'react';
import { ChevronRight } from 'lucide-react';
import { PRODUCTS } from '../data/mockData';
import ProductCard from './ProductCard';

interface FeaturedSectionProps {
  addToCart: () => void;
}

const FeaturedSection: React.FC<FeaturedSectionProps> = ({ addToCart }) => (
  <section className="py-12 bg-white">
    <div className="container mx-auto px-4">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
        <div className="flex gap-2">
          <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600">
            <ChevronRight className="rotate-180" size={20} />
          </button>
          <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={addToCart} />
        ))}
      </div>
    </div>
  </section>
);

export default FeaturedSection;
