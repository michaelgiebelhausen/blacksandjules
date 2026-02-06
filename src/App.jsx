import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Innovation from './components/Innovation';
import Features from './components/Features';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300 min-h-screen">
      <Navbar />
      <Hero />
      <ProductGrid />
      <Innovation />
      <Features />
      <Footer />
    </div>
  );
}

export default App;
