import React, { useState } from 'react';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import FeaturedSection from './components/FeaturedSection';
import BannerSection from './components/BannerSection';
import Features from './components/Features';
import Footer from './components/Footer';

const App = () => {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      <TopBar />
      <Navbar cartCount={cartCount} />
      <main>
        <Hero />
        <CategoryGrid />
        <FeaturedSection addToCart={handleAddToCart} />
        <BannerSection />
        <Features />
      </main>
      <Footer />
    </div>
  );
};

export default App;
