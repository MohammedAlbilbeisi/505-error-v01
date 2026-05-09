import React from 'react';
import { Heart, Facebook, Share2 } from 'lucide-react';
import banner from '../assets/banner.svg';
import poster from '../assets/poster.svg';
import arrow from '../assets/arrow.svg';
import hero1 from '../assets/hero1.svg';
import hero2 from '../assets/hero2.svg';

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export function HeroSection() {


  return (
    <section className="relative w-full  overflow-hidden">
      <div className="relative max-w-7xl mx-auto pt-6 px-4">

         <div

          className="absolute top-10 left-0 z-50 flex items-center gap-2 cursor-pointer group active:scale-95 transition-all"
        >
          <img
            src={arrow}
            alt="Back"
            className="w-10 h-10 transition-transform group-hover:-translate-x-1"
          />
          <span className="text-[#CB4699] font-black italic text-xs uppercase">Back</span>
        </div>

        {/* Main Banner */}
        <div className="gradient-border-card relative w-full rounded-3xl overflow-hidden shadow-[0_0_15px_#A8458B] bg-black aspect-[21/9] md:aspect-auto">
          <img src={banner} alt="Banner" className="w-full h-full object-cover md:h-auto block" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>

           <div className="absolute bottom-4 right-4 md:bottom-6 md:right-10 flex gap-2 md:gap-4 z-50">
            {[Heart, XIcon, Facebook, Share2].map((Icon, i) => (
              <div
                key={i}
                className="w-8 h-8 md:w-10 md:h-10 bg-[#1A1C20] rounded-full flex items-center justify-center border border-white/10 text-white transition-all duration-300 cursor-pointer 
                hover:bg-[#CB4699] hover:scale-115 hover:-translate-y-2 hover:shadow-[0_0_20px_#CB4699] active:scale-90"
              >
                {typeof Icon === 'function' ? <Icon /> : <Icon size={16} />}
              </div>
            ))}
          </div>
        </div>

        {/* Content Details Layer */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 mt-[-40px] md:mt-[-100px] relative z-40 px-4 md:px-6 items-center md:items-end">

           <div className="gradient-border-card relative w-40 md:w-60 flex-shrink-0 rounded-2xl overflow-hidden shadow-[0_0_20px_#A8458B] bg-[#111] mb-4 md:mb-7">
            <img src={poster} alt="Poster" className="w-full h-auto block" />
            <div className="absolute bottom-2 left-3">
              <span className="text-5xl md:text-7xl font-black italic text-white drop-shadow-[4px_4px_0px_#1BC6BD]">1</span>
            </div>
          </div>

           <div className="flex-1 flex flex-col gap-4 pb-4 w-full">

             <div className="relative w-full max-w-[216px] h-[45px] mt-2 md:mt-8 mb-2 mx-auto md:mx-0">
              <div className="absolute inset-0 bg-[#1D1D1D]/75 backdrop-blur-sm rounded-sm"></div>
              <h1 className="relative z-10 flex items-center justify-center md:justify-start h-full px-4 text-white italic uppercase text-[24px] md:text-[35px] font-[500]">
                The Title
              </h1>
            </div>

             <div className="flex flex-col lg:flex-row items-center gap-4 w-full mt-2 md:mt-4">
              <div className="w-full lg:flex-1 bg-[#1A1C20] border-r-2 border-b-2 border-[#1BC6BD] rounded-lg p-3 flex flex-col sm:flex-row items-center justify-between shadow-lg gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-white font-black italic uppercase text-sm md:text-[16px]">Creator Name</span>
                  <div className="flex gap-1.5 items-center">
                    <img src={hero2} alt="Badge" className="w-5 h-5 md:w-6 md:h-6 rounded-full border border-white/20" />
                    <img src={hero1} alt="Badge" className="w-5 h-5 md:w-6 md:h-6 rounded-full border border-white/20" />
                  </div>
                </div>
                <button className="text-gray-400 text-xs md:text-[15px] italic border-b border-gray-500 hover:text-white flex items-center gap-2 group transition-all">
                  Get to Know the Creator
                  <span className="text-xl md:text-[26px] group-hover:translate-x-1 transition-transform">»</span>
                </button>
              </div>

              <button className="w-full lg:w-auto bg-[#CB4699] text-white font-black italic uppercase py-3 px-6 rounded-lg shadow-[0_0_15px_#CB4699] hover:scale-105 transition-all text-xs md:text-sm whitespace-nowrap">
                Gift a Badge
              </button>
            </div>

            {/* Description */}
            <div className="flex flex-col gap-1 mb-2">
              <h3 className="text-[#1BC6BD] font-black italic uppercase tracking-widest text-sm">Description</h3>
              <p className="text-gray-300 text-xs md:text-sm leading-relaxed italic max-w-3xl">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry Lorem Ipsum has been the industrys standard dummy text ever Lorem Ipsum is simply dummy text of the printing and typesetting industry Lorem Ipsum has been the industrys standard dummy text ever Lorem Ipsum is simply dummy text of the printing and typesetting industry Lorem Ipsum has been the industrys standard dummy text ever Lorem Ipsum is simply dummy text of the printing and typesetting industry Lorem Ipsum has been the industrys standard dummy text ever...
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}