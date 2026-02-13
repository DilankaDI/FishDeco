
import React from 'react';

const Partners: React.FC = () => {
  const partners = [
    { name: 'QNET', industry: 'NETWORK MARKETING' },
    { name: 'Salescore', industry: 'CRM SOLUTIONS' },
    { name: 'Minglans', industry: 'AQUARIUM' },
    { name: 'Moet', industry: 'HOTEL' },
  ];

  return (
    <section className="bg-white py-24 px-6">
      <div className="container mx-auto">
        <div className="mb-20">
          <span className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase">Industry</span>
          <h2 className="text-3xl font-bold text-gray-900 mt-4">Our Partners</h2>
          <p className="text-gray-600 mt-6 max-w-lg font-light leading-relaxed">
            We work with trusted international and local partners to source high-quality aquariums, filtration systems, and aquatic plants.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center">
          {partners.map((p, i) => (
            <div key={i} className="flex flex-col items-center text-center space-y-4 grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer">
              <div className="h-16 flex items-center justify-center">
                <span className="text-2xl font-black text-gray-900 tracking-tighter">{p.name}</span>
              </div>
              <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">{p.industry}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
