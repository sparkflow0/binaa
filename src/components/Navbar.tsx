import React from 'react';
import { Menu, Search, User, ShoppingCart } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount }) => (
  <header className="sticky top-0 z-50 bg-white shadow-md">
    <div className="container mx-auto px-4 py-4">
      <div className="flex items-center justify-between gap-6">
        {/* Logo Area */}
        <div className="flex items-center flex-shrink-0">
          <Menu className="md:hidden mr-4 cursor-pointer text-gray-600" size={24} />
          <div className="flex items-center cursor-pointer">
            <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center mr-2">
              <span className="text-white font-bold text-xl">Q</span>
            </div>
            <div className="hidden md:block">
              <h1 className="text-2xl font-bold text-blue-900 leading-none">Qetaat</h1>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">Platform</p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl hidden md:flex">
          <div className="relative w-full">
            <input 
              type="text" 
              placeholder="Search for construction materials, tools, services..." 
              className="w-full pl-4 pr-12 py-2.5 border-2 border-gray-200 rounded-l-lg focus:outline-none focus:border-blue-900 transition-colors"
            />
            <button className="absolute right-0 top-0 h-full px-6 bg-blue-900 text-white rounded-r-md hover:bg-blue-800 transition">
              <Search size={18} />
            </button>
          </div>
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-6">
          <div className="flex flex-col items-center cursor-pointer group">
            <User size={24} className="text-gray-600 group-hover:text-blue-900 transition" />
            <span className="text-xs text-gray-500 mt-1 hidden lg:block">Account</span>
          </div>
          <div className="flex flex-col items-center cursor-pointer group relative">
            <ShoppingCart size={24} className="text-gray-600 group-hover:text-blue-900 transition" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
            <span className="text-xs text-gray-500 mt-1 hidden lg:block">Cart</span>
          </div>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="mt-4 md:hidden">
        <div className="relative w-full">
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none"
          />
          <Search className="absolute right-3 top-2.5 text-gray-400" size={18} />
        </div>
      </div>
    </div>
  </header>
);

export default Navbar;
