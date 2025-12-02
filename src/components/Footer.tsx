import React from 'react';
import { Phone, Mail, Building2 } from 'lucide-react';

const Footer = () => (
  <footer className="bg-gray-900 text-white pt-16 pb-8">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Qetaat</h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            The leading e-commerce platform for the construction, industrial, and real estate sectors in Bahrain and the GCC.
          </p>
          <div className="flex space-x-4">
            <div className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center hover:bg-blue-600 transition cursor-pointer">f</div>
            <div className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center hover:bg-blue-400 transition cursor-pointer">t</div>
            <div className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center hover:bg-pink-600 transition cursor-pointer">in</div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><a href="/" className="hover:text-white transition">About Us</a></li>
            <li><a href="/" className="hover:text-white transition">Terms & Conditions</a></li>
            <li><a href="/" className="hover:text-white transition">Privacy Policy</a></li>
            <li><a href="/" className="hover:text-white transition">Return Policy</a></li>
            <li><a href="/" className="hover:text-white transition">Sell on Qetaat</a></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-lg font-semibold mb-6">Popular Categories</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><a href="/" className="hover:text-white transition">Building Materials</a></li>
            <li><a href="/" className="hover:text-white transition">Power Tools</a></li>
            <li><a href="/" className="hover:text-white transition">Real Estate</a></li>
            <li><a href="/" className="hover:text-white transition">Safety Equipment</a></li>
            <li><a href="/" className="hover:text-white transition">Engineering Services</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
          <ul className="space-y-4 text-sm text-gray-400">
            <li className="flex items-start">
              <span className="mr-3 mt-1 text-orange-500"><Phone size={16} /></span>
              <span>+973 13380333<br/><span className="text-xs text-gray-500">Sun - Thu, 8:00 AM - 5:00 PM</span></span>
            </li>
            <li className="flex items-center">
              <span className="mr-3 text-orange-500"><Mail size={16} /></span>
              <span>info@qetaat.com</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 mt-1 text-orange-500"><Building2 size={16} /></span>
              <span>Office 42, Jeera III, Seef District,<br/>Kingdom of Bahrain</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
        <p>&copy; 2024 Qetaat Platform. All rights reserved.</p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" alt="Visa" className="h-4 opacity-50" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" alt="Mastercard" className="h-4 opacity-50" />
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
