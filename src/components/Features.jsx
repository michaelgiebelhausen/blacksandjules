import React from 'react';

const features = [
  {
    icon: "anchor",
    title: "HDPE Durability",
    desc: "Unmatched impact resistance and longevity. Our hulls are designed to withstand the harshest environments on Earth.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDI1VBL45r91r-h4RPGcfjdhqrgHv6R7GMVfrCc3M5aUrQo5BhbqxQtoyZzdcs_X273Rn2g0VjCGnNs8oeOI_52mVx8dwP55HATGjU885ll8aT77SXYt4VlninkXdKrAQ5otBVmg0x2ubxIRWDDK3_XphOCOgMJguyysYV83VQgvp5AdV5wYp3oY6Yohfw0vOLikgiLRMqvxYdoxZyI_LW-vO_rKhGexrOSzoyLgabsZMWenIiaLNbps_sEfeaQG4ebd6Od-7IWJkM",
    alt: "Durable material detail"
  },
  {
    icon: "settings_suggest",
    title: "3D Printed Precision",
    desc: "Eco-friendly materials and efficient manufacturing. Every vessel is a masterpiece of modern industrial design.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkr_OBV71OmOt5opYTXLMWXXoQAOknUccVODs5hgdtCLnOPk7kX0JQwgreiSakyckIicmtr5EIBXQclrnnOwwIx2-xabPgwWdAa6GClqJp6W4Z18oeOsEdmAj7PGEAYXPwXpNw2ou2hyA1EzpjMHMqBDYYqLl4gAFGzeamMyXcc0bo9AukeelSXDlIR1ZVjaJHXgTOMWZ_8P8tRHEx47d4ZuEXfh0d8MSW-kjzVrSHDz9ivrNsD11CoaYdITs4qjBeILizRT9RmrE",
    alt: "Robotic precision"
  },
  {
    icon: "directions_boat",
    title: "Sustainable Engineering",
    desc: "Tailored designs for specific needs. We build the tool you need for the adventure you crave, with zero waste.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOcuDBRfcKGm7D1nbmMgno5Fy3GtUttGDhxVmSIFCi_F7ZWcETQKGMJkkkWbhWOFI63O9jslPz3ZyjOXEtiohB0oof4LYaQlf1OvH7N45RnqnSG3mCJCDZdC9hdK33uoW1XCxC6rXB79WsqBIEHbJrQCQVuW-pAXMoU9K5DThWOzE8fFOY9EQKYlhjcVp0oPLyi2il6Dqq7AiE_1fXJWNBtKnULlrldmx_VdkefTM6tZ5vEbwrMeacSHntNq-C9eFuu2-FKOu7O28",
    alt: "Finished boat hull"
  }
];

export default function Features() {
  return (
    <section className="py-24 px-6 md:px-12 bg-background-light dark:bg-background-dark">
      <h2 className="font-display text-5xl font-bold uppercase mb-16 tracking-tight dark:text-white">How We Stand Apart</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div key={index} className="flex flex-col border border-slate-200 dark:border-white/10 group overflow-hidden">
            <div className="p-10 bg-card-light dark:bg-card-dark flex-1">
              <span className="material-icons text-4xl text-primary mb-6">{feature.icon}</span>
              <h4 className="font-display text-2xl font-bold uppercase mb-4 dark:text-white">{feature.title}</h4>
              <p className="text-slate-600 dark:text-slate-400">{feature.desc}</p>
            </div>
            <div className="h-48 overflow-hidden">
              <img
                alt={feature.alt}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                src={feature.image}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
