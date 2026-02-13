import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const WhyFishDeco: React.FC = () => {
  return (
    <section className="relative w-full h-[90vh] flex items-center overflow-hidden">
      {/* Background */}
        <div className="absolute inset-0 z-0">
        <Image
          src="/images/why-bg.png" 
          alt="Aquarium filtration system"
          fill
          priority={false}
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6">
        <div className="max-w-xl bg-black/85 backdrop-blur-xl rounded-3xl p-10 md:p-14 shadow-2xl text-white">
          <div className="flex items-start gap-4 mb-8">
            <span className="w-px h-14 bg-white/40 mt-1" />
            <span className="text-xs tracking-[0.3em] uppercase text-white/60">
              Why Fishdeco
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-semibold leading-tight mb-6">
            Because professional aquariums need professional care.
          </h2>

          <p className="text-white/70 leading-relaxed mb-10">
            Fishdeco is built around long term responsibility. We design aquarium
            systems correctly from the beginning, apply proven filtration and
            biological planning, and provide consistent ongoing care. We do not
            simply install aquariums. We take responsibility for their
            performance, health, and long term reliability.
          </p>

          <button className="group inline-flex items-center gap-3 border border-white/40 px-6 py-3 rounded-full hover:bg-white/10 transition">
            <span className="text-sm tracking-wider">Read More</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyFishDeco;
