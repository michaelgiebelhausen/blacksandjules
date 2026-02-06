import React from 'react';

const products = [
  {
    title: "Adventure Ready",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCMj3fxuuVJGWlAFEoHyzGSS2YcMIAOoEdzjwbsPXFqAis0qOJZn5zmmw_XbLfE1Rxue2MQ2qC8vXGI9mecM1c5NvypSg37FTDF-dE8Xz4no4b3yvdJ4V4hfsihiJYmPq51Ec0i82T8mVMqQhDZLToiFW6keTo0TzjZ0zt2nr5eMA1Ud_uNFXAMiuN22oNVvmrBwSwr-8pUPqg4VrJj6X3TAfhB9SHLOI8PRt6HGQ0YyKxM9zoEDXs83zy6vWGGKW9MwYf0pjEQ2EE",
    alt: "Woman on surfboard"
  },
  {
    title: "Expedition Inspired",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBOXmcbmeBtywwIiYqa1QI1od8E4DdqFSxMCbMDbTWfcJF94CN48cX9E0HikEFAsEQ_rZWbeUUz3O2Z6iPehydrOYiveOxtGbJALQqJNSrlwTS2rDZCeRT6y_ui_wUyvLjgyAPY-T7wpVqA0B_fiCUt2K9ceb3woxtmxVyhaUEkyJ63vXBiPRa22QSPEkCEc78sDz5qrXqipJHd1COiwEygBRH9HCn8aYE9sXmAA3Gl15JZ6Yl0ohrG6SJ6nFt45FawpUYjKnRwtYo",
    alt: "Black Land Rover Defender by beach"
  },
  {
    title: "Tactical Toughness",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOL2y3REDY3Bo_iHOs5MvypdTEV87TGEpLeEr6DLCL93QTKoLvF6VfAFRjy5i1BW9-BfeNz-wpv-opnksbT9VUeHzZpcxgd_5-GCL3cfLFw46J7yWVktwoLyvJR_JQB6Se6mVgsm-ojmaKDadSdF5HA61rrqnJa4PX23YZb7JiDMoGMv5KwQhKqqtgvrEDxmaHI_sm6J-dQp3O-eJvgtdlqlzVexllxP4KpFxgjXtCtjpf1E5VpDJFVsZPEh2hSwdH8dVFTiLnK7I",
    alt: "Man hitting boat hull with sledgehammer"
  }
];

export default function ProductGrid() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-1 bg-black">
      {products.map((product, index) => (
        <div key={index} className="relative group h-[500px] overflow-hidden cursor-pointer">
          <img
            alt={product.alt}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            src={product.image}
          />
          <div className="absolute inset-0 overlay-gradient"></div>
          <div className="absolute bottom-10 left-10 text-white">
            <h3 className="font-display text-4xl font-bold uppercase mb-2">{product.title}</h3>
            <p className="flex items-center font-display text-sm tracking-widest uppercase text-white/80 group-hover:text-primary transition-colors">
              Shop Now <span className="material-icons text-sm ml-2">add</span>
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
