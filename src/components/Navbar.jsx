import React, { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10 text-white py-4 px-6 md:px-12 flex items-center justify-between">
      <div className="flex items-center space-x-2">
        <span className="font-display text-2xl tracking-tighter font-bold uppercase">Black Sand Boats</span>
      </div>
      <div className="hidden md:flex space-x-8 font-display text-sm tracking-widest uppercase items-center">
        <a className="hover:text-primary transition-colors" href="#">Recreational</a>
        <a className="hover:text-primary transition-colors" href="#">Military</a>
        <a className="hover:text-primary transition-colors" href="#">The Tech</a>
        <a className="hover:text-primary transition-colors" href="#">About</a>
        <a className="border border-white/30 px-6 py-2 hover:bg-white hover:text-black transition-all" href="#">Contact</a>
      </div>
      <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
        <span className="material-icons">menu</span>
      </button>
      {/* Mobile Menu Dropdown (Implementation optional based on reference, but good for completeness) */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-black/95 border-b border-white/10 md:hidden flex flex-col items-center py-6 space-y-6 font-display uppercase tracking-widest">
            <a className="hover:text-primary transition-colors" href="#">Recreational</a>
            <a className="hover:text-primary transition-colors" href="#">Military</a>
            <a className="hover:text-primary transition-colors" href="#">The Tech</a>
            <a className="hover:text-primary transition-colors" href="#">About</a>
            <a className="hover:text-primary transition-colors" href="#">Contact</a>
        </div>
      )}
    </nav>
  );
}
