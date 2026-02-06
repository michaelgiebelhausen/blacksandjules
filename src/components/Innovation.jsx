import React from 'react';

export default function Innovation() {
  return (
    <section className="relative h-[70vh] w-full overflow-hidden flex items-center justify-end px-6 md:px-24">
      <img
        alt="Robotic arm 3D printing boat hull"
        className="absolute inset-0 w-full h-full object-cover"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnZtzJv8IVYetQWcbxEFBJzrA6Jb2b-TKHYy0HEKLygnwnQun6tE6Qr6N2raJEAy3fj7UgKmR3gaSjEpqsKJzL94n4iBk2Ui0DBEofkNKZ9jZbGmC6ciUJeh651phIsCcaz99CReQF8dIrhdGOvsZtbX_mMIzqqPwqvE0Yq0vivQsapBt_3rQUQ7fPIXpNiWN9N28ut3dD_NgDex_ER8XGj6zS_HSg91tzUY1c_CzlJazv_JE_pJ3h9FflSi9RFNHds9FhR6taivs"
      />
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-10 max-w-xl text-white">
        <h2 className="font-display text-5xl md:text-6xl font-bold uppercase leading-tight mb-6">Built by Innovation</h2>
        <p className="text-xl text-white/90 mb-8 font-light leading-relaxed">
          Step 1: Precision Engineering. Our robotic 3D printing process ensures unmatched structural integrity and tailored design for any mission.
        </p>
        <button className="bg-primary hover:bg-primary/90 text-black font-display font-bold px-10 py-4 text-lg tracking-wider transition-all uppercase">
          Explore The Tech
        </button>
      </div>
    </section>
  );
}
