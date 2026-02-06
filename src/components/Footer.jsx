import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-20 px-6 md:px-12 border-t border-white/10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-2">
          <span className="font-display text-3xl font-bold uppercase tracking-tighter mb-6 block">Black Sand Boats</span>
          <p className="text-white/50 max-w-md text-lg leading-relaxed">
            Forged in the fires of innovation and tested in the wildest waters. We are redefining what's possible in marine engineering.
          </p>
        </div>
        <div>
          <h5 className="font-display font-bold uppercase mb-6 tracking-widest text-primary">Explore</h5>
          <ul className="space-y-4 text-white/70">
            <li><a className="hover:text-white transition-colors" href="#">The Fleet</a></li>
            <li><a className="hover:text-white transition-colors" href="#">Configurator</a></li>
            <li><a className="hover:text-white transition-colors" href="#">Technology</a></li>
            <li><a className="hover:text-white transition-colors" href="#">Sustainability</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-display font-bold uppercase mb-6 tracking-widest text-primary">Company</h5>
          <ul className="space-y-4 text-white/70">
            <li><a className="hover:text-white transition-colors" href="#">Our Story</a></li>
            <li><a className="hover:text-white transition-colors" href="#">Contact</a></li>
            <li><a className="hover:text-white transition-colors" href="#">Careers</a></li>
            <li><a className="hover:text-white transition-colors" href="#">Press</a></li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/10 text-white/30 text-sm">
        <p>© 2024 Black Sand Boats. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a className="hover:text-white transition-colors" href="#">Privacy Policy</a>
          <a className="hover:text-white transition-colors" href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
