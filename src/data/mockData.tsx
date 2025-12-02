import React from 'react';
import { 
  Building2, 
  HardHat, 
  Home, 
  Truck, 
  Wrench, 
  Zap, 
  TreePine, 
  Factory 
} from 'lucide-react';
import { Category, Product } from '../types';

export const CATEGORIES: Category[] = [
  { id: 1, name: 'Construction', icon: <Building2 size={24} />, color: 'bg-blue-100 text-blue-700' },
  { id: 2, name: 'Engineering', icon: <HardHat size={24} />, color: 'bg-orange-100 text-orange-700' },
  { id: 3, name: 'Real Estate', icon: <Home size={24} />, color: 'bg-green-100 text-green-700' },
  { id: 4, name: 'Machinery', icon: <Truck size={24} />, color: 'bg-yellow-100 text-yellow-700' },
  { id: 5, name: 'Tools', icon: <Wrench size={24} />, color: 'bg-gray-100 text-gray-700' },
  { id: 6, name: 'Electrical', icon: <Zap size={24} />, color: 'bg-purple-100 text-purple-700' },
  { id: 7, name: 'Agriculture', icon: <TreePine size={24} />, color: 'bg-emerald-100 text-emerald-700' },
  { id: 8, name: 'Manufacturing', icon: <Factory size={24} />, color: 'bg-indigo-100 text-indigo-700' },
];

export const PRODUCTS: Product[] = [
  { 
    id: 1, 
    name: "Doosan Wheel Loader DL250A", 
    category: "Machinery", 
    price: "BHD 24,500.000", 
    image: "https://images.unsplash.com/photo-1579623871306-655f45df99e1?auto=format&fit=crop&q=80&w=400", 
    vendor: "Doosan Heavy Ind.", 
    rating: 5 
  },
  { 
    id: 2, 
    name: "UPVC Roofing Sheet (Heat Resistant)", 
    category: "Building Materials", 
    price: "BHD 4.500 / m²", 
    image: "https://images.unsplash.com/photo-1627546417772-df759e693153?auto=format&fit=crop&q=80&w=400", 
    vendor: "Ahmed Madan Est.", 
    rating: 4 
  },
  { 
    id: 3, 
    name: "Makita Cordless Impact Driver", 
    category: "Tools", 
    price: "BHD 65.000", 
    image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=400", 
    vendor: "Power Tools Center", 
    rating: 5 
  },
  { 
    id: 4, 
    name: "Portland Cement (50kg Bag)", 
    category: "Construction", 
    price: "BHD 1.800", 
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=400", 
    vendor: "Bahrain Blocks BSC", 
    rating: 4 
  },
  { 
    id: 5, 
    name: "Luxury Villa - Janabiya (360 SQM)", 
    category: "Real Estate", 
    price: "BHD 265,000", 
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=400", 
    vendor: "Taiba Real Estate", 
    rating: 5 
  },
  { 
    id: 6, 
    name: "Industrial Safety Helmet", 
    category: "Safety", 
    price: "BHD 3.200", 
    image: "https://images.unsplash.com/photo-1517260739837-6799d239ce83?auto=format&fit=crop&q=80&w=400", 
    vendor: "Kooheji Safety", 
    rating: 4 
  },
  { 
    id: 7, 
    name: "Interior Design Consultation", 
    category: "Engineering", 
    price: "BHD 55.000", 
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=400", 
    vendor: "Blue Zone Interiors", 
    rating: 5 
  },
  { 
    id: 8, 
    name: "Garden Landscaping Service", 
    category: "Agriculture", 
    price: "BHD 120.000", 
    image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&q=80&w=400", 
    vendor: "Al Rabia Garden", 
    rating: 4 
  },
];
