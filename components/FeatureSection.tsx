import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface FeatureSectionProps {
  id?: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
}

const FeatureSection: React.FC<FeatureSectionProps> = ({
  id,
  title,
  description,
  image,
  imageAlt,
  reverse = false,
}) => {
  return (
    <section id={id} className="py-24 px-6 bg-white overflow-hidden">
      <div className="container mx-auto">
        <div
          className={`flex flex-col ${
            reverse ? "md:flex-row-reverse" : "md:flex-row"
          } items-center gap-16`}
        >
          <div className="w-full md:w-1/2 space-y-8">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight leading-tight">
              {title}
            </h3>

            <p className="text-lg text-gray-600 font-light leading-relaxed">
              {description}
            </p>

            <button className="flex items-center space-x-3 text-black font-bold group">
              <span className="border-b-2 border-black pb-1">Read More</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
            </button>
          </div>

          <div className="w-full md:w-1/2">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl group">
              <Image
                src={image}
                alt={imageAlt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
