
// import React from 'react';

// const Stats: React.FC = () => {
//   const stats = [
//     { label: 'EMPLOYEES', value: '36' },
//     { label: 'CORE TEAMS', value: '5' },
//     { label: 'CAPITAL', value: '2M$' },
//     { label: 'PARTNERS', value: '12' },
//   ];

//   return (
//     <section className="bg-black text-white py-24 px-6">
//       <div className="container mx-auto">
//         <div className="mb-20 text-center">
//           <h2 className="text-3xl font-bold tracking-widest italic opacity-80">fishdeco In Numbers</h2>
//         </div>
//         <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 max-w-6xl mx-auto">
//           {stats.map((stat, idx) => (
//             <div key={idx} className="flex flex-col items-start lg:items-center space-y-4">
//               <span className="text-5xl md:text-7xl font-bold tracking-tighter">{stat.value}</span>
//               <span className="text-xs md:text-sm font-bold tracking-[0.3em] text-white/50 uppercase">{stat.label}</span>
//               <div className="h-px w-full bg-white/10 hidden lg:block"></div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Stats;
import React from 'react';
import Image from 'next/image';

const Stats: React.FC = () => {
  const stats = [
    { label: 'EMPLOYEES', value: '36' },
    { label: 'CORE TEAMS', value: '5' },
    { label: 'CAPITAL', value: '2M$' },
    { label: 'PARTNERS', value: '12' },
  ];

  return (
    <section className="bg-white py-24 px-6">
      <div className="container mx-auto flex flex-col lg:flex-row items-center lg:items-start gap-16 max-w-6xl">
        {/* Left Image */}
        <div className="flex-1">
          <Image
            src="/images/robotic-arm.png" 
            alt="Robotic Arm"
            width={900}
            height={900}
            className="object-contain"
          />
        </div>

        {/* Right Stats */}
        <div className="flex-1 grid grid-cols-2 gap-y-12 gap-x-16 lg:gap-x-24">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-start">
              <span className="text-5xl lg:text-6xl font-light">{stat.value}</span>
              <span className="mt-2 text-sm tracking-widest text-gray-500 uppercase">{stat.label}</span>
              <div className="mt-2 h-[2px] w-12 bg-gray-900"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
