import React from 'react';
import { Phone, Mail, Globe } from 'lucide-react';

const TopBar = () => (
  <div className="bg-gray-100 text-gray-600 text-xs py-2 px-4 border-b border-gray-200 hidden md:block">
    <div className="container mx-auto flex justify-between items-center">
      <div className="flex items-center space-x-6">
        <span className="flex items-center hover:text-blue-600 cursor-pointer transition">
          <Phone size={14} className="mr-1" /> +973 13380333
        </span>
        <span className="flex items-center hover:text-blue-600 cursor-pointer transition">
          <Mail size={14} className="mr-1" /> info@qetaat.com
        </span>
      </div>
      <div className="flex items-center space-x-6">
        <a href="/" className="hover:text-blue-600 transition">Sell on Qetaat</a>
        <a href="/" className="hover:text-blue-600 transition">Quotes Center</a>
        <a href="/" className="hover:text-blue-600 transition">Track Order</a>
        <span className="flex items-center font-semibold text-blue-800 cursor-pointer">
          <Globe size={14} className="mr-1" /> EN
        </span>
      </div>
    </div>
  </div>
);

export default TopBar;
