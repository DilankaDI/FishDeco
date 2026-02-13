import React from "react";
import Image from "next/image";

const Vision: React.FC = () => {
  return (
    <section className="bg-black text-white py-24 md:py-32 px-6">
      <div className="container mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1 space-y-8">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-white/50 uppercase">
              Vision
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mt-4 leading-tight">
              We’re redefining how aquariums are experienced in Cambodia.
            </h2>
          </div>

          <p className="text-lg text-white/70 leading-relaxed font-light">
            At Fishdeco, we believe aquariums are not decoration they are living
            systems that influence mood, focus, and atmosphere. Our vision is to
            raise industry standards by delivering calm, reliable, and beautifully
            maintained freshwater aquariums that work quietly in the background,
            without stress for our clients.
          </p>

          <div className="flex items-center space-x-4 group cursor-pointer">
            <span className="h-[2px] w-12 bg-white transition-all group-hover:w-20"></span>
            <span className="text-sm font-bold uppercase tracking-widest">
              Our Methodology
            </span>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/20">
            <Image
              src="/images/Fish-and-image.png"
              alt="Conceptual aquarium technology"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />

            <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;
