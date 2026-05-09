 import React from 'react';

export function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-10 space-y-4">
       <div className="relative">
         <div className="w-12 h-12 border-4 border-[#8DE3DE]/20 border-t-[#8DE3DE] rounded-full animate-spin shadow-[0_0_15px_rgba(141,227,222,0.5)]"></div>
        
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-[#CB4699] rounded-full shadow-[0_0_10px_#CB4699]"></div>
      </div>

       <div className="flex items-center gap-2">
        <span className="text-[#8DE3DE] font-black italic uppercase tracking-[0.3em] text-xs animate-pulse">
          Loading
        </span>
         <span className="flex gap-1">
          <span className="w-1 h-1 bg-[#CB4699] rounded-full animate-bounce [animation-delay:-0.3s]"></span>
          <span className="w-1 h-1 bg-[#CB4699] rounded-full animate-bounce [animation-delay:-0.15s]"></span>
          <span className="w-1 h-1 bg-[#CB4699] rounded-full animate-bounce"></span>
        </span>
      </div>
    </div>
  );
}