import React from 'react';

export default function Hero() {
  return (
    <header className="relative h-[80vh] w-full overflow-hidden flex items-center justify-center text-center">
      <img
        alt="Cinematic black boat on water"
        className="absolute inset-0 w-full h-full object-cover"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTSDG-IYpTv2JXRwYcEd_PYNSb8q-DDf3GXVNMBtEnWaK8vvuXrzYAJ_Aq2VxKswe4tFiJcDXop_J2OhnVJp33LPxvLxrRkVwpRXeLT7mHkJs9zEfvuGuJ65E_cDxhFmv98me21wLpXlrAii2H5jIYEuriMQusde509TjzEFLYYZehkKpFMWU_Aqq5z1SVHXqzKrlLWfmk6ttg2dLZnBuwfgzRo1Dv8CSzuXGsaozoDMxXOosWwUi4REp2kA3dzDTdLA8k7K193jI"
      />
      <div className="absolute inset-0 hero-gradient"></div>
      <div className="relative z-10 px-4 max-w-4xl">
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white uppercase tracking-tight mb-8 drop-shadow-2xl">
          3D Printed <br />Adventure Boats
        </h1>
        <button className="bg-primary hover:bg-primary/90 text-black font-display font-bold px-10 py-4 text-xl tracking-wider transition-transform hover:scale-105 uppercase">
          Customize Yours
        </button>
      </div>
    </header>
  );
}
