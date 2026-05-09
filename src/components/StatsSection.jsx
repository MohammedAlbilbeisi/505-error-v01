 import React from 'react';
import { Star, Eye, Heart, UserPlus } from 'lucide-react';

export function StatsSection() {
  return (
    <div className="max-w-7xl mx-auto w-full mt-4 px-4">
      <div className="grid grid-cols-2 md:flex md:flex-nowrap items-center justify-between gap-3 w-full">
        
        <button className="col-span-2 md:flex-shrink-0 bg-[#CB4699] text-white text-[10px] md:text-[11px] font-black italic uppercase px-5 py-3 md:py-2.5 rounded-sm border border-white/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)] hover:brightness-110 transition-all active:scale-95">
          Subscribe to show your support
        </button>

        <div className="col-span-2 md:flex-1 bg-[#1A1C20]/80 border-b-2 border-r-2 border-[#1BC6BD] rounded-sm px-4 py-2 flex items-center justify-between shadow-lg min-w-[160px]">
          <div className="flex items-center gap-2">
            <Star className="text-yellow-400" size={14} fill="currentColor" />
            <span className="text-white text-[10px] md:text-[11px] font-black italic uppercase">
              <span className="text-[#1BC6BD] mr-1">Rate:</span> 5.00/5
            </span>
          </div>
          <button className="text-white text-[10px] underline cursor-pointer italic hover:text-[#1BC6BD]">
            Rate Now »
          </button>
        </div>

        <div className="bg-[#1A1C20]/80 border-b-2 border-r-2 border-[#1BC6BD] rounded-sm px-4 py-2 flex items-center justify-center gap-2 shadow-lg">
          <Eye className="text-[#1BC6BD]" size={14} />
          <span className="text-white text-[10px] md:text-[11px] font-black italic uppercase tracking-wider">33K Views</span>
        </div>

        <div className="bg-[#1A1C20]/80 border-b-2 border-r-2 border-[#CB4699] rounded-sm px-4 py-2 flex items-center justify-center gap-2 shadow-lg">
          <Heart className="text-[#CB4699]" size={14} fill="currentColor" />
          <span className="text-white text-[10px] md:text-[11px] font-black italic uppercase tracking-wider">10K Like</span>
        </div>

        <div className="col-span-2 md:flex-[1.5] bg-[#1A1C20]/80 border-b-2 border-r-2 border-[#1BC6BD] rounded-sm px-4 py-2 flex items-center justify-between shadow-lg min-w-[200px]">
          <div className="flex items-center gap-2">
            <UserPlus className="text-[#CB4699]" size={14} />
            <span className="text-white text-[10px] md:text-[11px] font-black italic uppercase">
              <span className="text-[#CB4699] mr-1">Followers</span> 5.0K
            </span>
          </div>
          <button className="text-white text-[10px] underline cursor-pointer italic hover:text-[#CB4699]">
            Follow Now »
          </button>
        </div>

      </div>
    </div>
  );
}