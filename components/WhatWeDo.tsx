
import React from 'react';

const WhatWeDo: React.FC = () => {
  return (
    <section className="bg-white py-24 px-6 border-b border-gray-100 text-center">
      <div className="container mx-auto">
        <div className="mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase">What we do</span>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mt-6 leading-tight ">
            Professional aquarium systems delivered as a complete, turnkey solution.
          </h2>
        </div>
        
        <div className=" text-gray-600 leading-relaxed text-lg font-light">
          <p>
            We design, install, and maintain professional freshwater aquariums across Cambodia. Every project is delivered as a complete, turnkey system from tank and equipment to aquascape and ongoing care; so you enjoy the impact without adding work to your team.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
