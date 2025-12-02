import { ReactNode } from 'react';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  vendor: string;
  rating: number;
}

export interface Category {
  id: number;
  name: string;
  icon: ReactNode;
  color: string;
}
