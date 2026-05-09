import React from 'react';

export function MangaCard({ manga }) {
  return (
    <div className="group cursor-pointer flex flex-col w-full max-w-[220px]" dir="ltr">

      <div
        className="relative aspect-[3/4] overflow-hidden rounded-[4px] transition-transform duration-300 group-hover:scale-[1.02]"
        style={{
          border: `1.5px solid ${manga.color}cc`,
          boxShadow: `0 0 15px ${manga.color}44`,
        }}
      >
        <img
          src={manga.image}
          alt={manga.title}
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100"
        />

        <div className="absolute bottom-0 left-0 w-full h-1/4 bg-gradient-to-t from-black/80 to-transparent pointer-events-none"></div>

        <div className="absolute top-2.5 right-2.5 w-7 h-7 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10">
          <span className="text-white text-[10px] opacity-80">♡</span>
        </div>

        <div className="absolute bottom-2 left-2 flex items-center bg-black/70 backdrop-blur-md px-3 py-1 rounded-[2px] border border-white/5 space-x-3">
          <div className="flex items-center gap-1.5">
            <span className="text-[#8DE3DE] text-[10px] opacity-80">👁</span>
            <span className="text-white text-[10px] font-bold">33K</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[#FF4EB8] text-[10px]">❤️</span>
            <span className="text-white text-[10px] font-bold">10K</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[#1BC6BD] text-[10px] transform -rotate-45 font-bold">➔</span>
            <span className="text-white text-[10px] font-bold">888</span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col relative text-left">
        <h3 className="text-white font-black text-sm uppercase tracking-tight leading-none group-hover:text-[#8DE3DE] transition-colors">
          {manga.title}
        </h3>

        <p className="text-[#FF4EB8] text-[9px] font-black uppercase tracking-tighter mt-1.5 italic">
          {manga.creator}
        </p>

        <div className="absolute bottom-0 right-0">
          <span className="text-[#1BC6BD] text-[11px] font-[1000] italic tracking-widest uppercase opacity-90">
            MANGA
          </span>
        </div>
      </div>

    </div>
  );
}