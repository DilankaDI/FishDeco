
import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Vision from '../components/Vision';
import WhatWeDo from '../components/WhatWeDo';
import FeatureSection from '../components/FeatureSection';
import WhyFishDeco from "../components/WhyFishDeco";
import Stats from '../components/Stats';
import Partners from '../components/Partners';
import Footer from '../components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Vision />
        <WhatWeDo />
        <FeatureSection 
          id="technology"
          title="TECHNOLOGY BEHIND THE BEAUTY"
          description="Behind every beautiful aquarium is precise engineering. We design filtration systems based on tank volume, fish load, and biological balance. Our setups focus on stable cycling, clean water flow, and long-term livestock health."
          image="/images/Plants-preparing.png"
          imageAlt="Precision aquarium engineering"
          reverse={false}
        />

        <FeatureSection 
          title="ONGOING CARE & SUPPORT"
          description="An aquarium is a living system that needs consistent, professional care. Our technicians visit on a fixed schedule to clean, test water parameters, maintain plants, and inspect equipment. This proactive approach prevents problems before they appear."
          image="/images/Tank-maintence-5.png"
          imageAlt="Aquarium technician working"
          reverse={true}
        />

        <FeatureSection 
          title="DESIGN & AQUASCAPING"
          description="We study your space, lighting, and interior style to design aquascapes that feel natural and calming. Using carefully selected stone, wood, and live plants, we transform empty glass into a living centerpiece that blends seamlessly with your environment."
          image="/images/presentation-on-design7.png"
          imageAlt="Designer working on aquascape"
          reverse={false}
        />
        <WhyFishDeco />
        <Stats />
        <Partners />
      </main>
      <Footer />
    </div>
  );
};

export default App;
