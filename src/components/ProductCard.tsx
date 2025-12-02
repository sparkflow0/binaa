import React from 'react';
import { ShoppingCart, Star } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAdd: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd }) => (
  <div className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col h-full group">
    <div className="relative h-48 overflow-hidden bg-gray-100">
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded text-xs font-bold text-gray-600 shadow-sm">
        {product.category}
      </div>
    </div>
    <div className="p-4 flex flex-col flex-grow">
      <div className="text-xs text-gray-500 mb-1">{product.vendor}</div>
      <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 min-h-[3rem]">
        {product.name}
      </h3>
      <div className="flex items-center mb-4">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            size={12} 
            className={`${i < product.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
          />
        ))}
        <span className="text-xs text-gray-400 ml-1">({product.rating * 12})</span>
      </div>
      <div className="mt-auto flex items-center justify-between">
        <span className="font-bold text-blue-900 text-lg">{product.price}</span>
        <button 
          onClick={onAdd}
          className="bg-gray-100 hover:bg-blue-900 hover:text-white text-gray-700 p-2 rounded-lg transition-colors"
          title="Add to Cart"
        >
          <ShoppingCart size={18} />
        </button>
      </div>
    </div>
  </div>
);

export default ProductCard;
