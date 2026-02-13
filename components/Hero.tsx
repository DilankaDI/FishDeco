import React from "react";
import Image from "next/image";

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/aquarium-looking.png"
          alt="Massive aquarium"
          fill
          priority
          className="object-cover scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl animate-fadeIn">
        <h1 className="text-4xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          THE FUTURE OF AQUARIUMS IS HERE
        </h1>

        <p className="text-lg md:text-2xl text-white/90 font-light mb-10 tracking-wide max-w-2xl mx-auto">
          Transform your space with professionally designed and maintained freshwater aquariums that bring calm and life to your environment.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="px-10 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors tracking-wider">
            GET STARTED
          </button>

          <button className="px-10 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-colors tracking-wider">
            LEARN MORE
          </button>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent"></div>
    </section>
  );
};

export default Hero;
