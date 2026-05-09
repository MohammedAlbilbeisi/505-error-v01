 import React from 'react';
import { Heart, MessageCircle } from 'lucide-react';

export function EpisodeCard({ data, viewMode }) {
  const { name, date, likes, comments, image } = data;
  const isList = viewMode === 'list';

  return (
    <div className={`group cursor-pointer transition-all duration-300 
      ${isList ? 'flex flex-col sm:flex-row items-center gap-6 md:gap-12 bg-zinc-900/30 p-4 md:p-6 border border-white/5 rounded-lg w-full' : 'flex flex-col'}`}>
      
       <div className={`relative border-2 border-[#CB4699] rounded-sm overflow-hidden shadow-[0_0_15px_rgba(203,70,153,0.2)] group-hover:shadow-[0_0_30px_#CB4699] transition-all duration-500
        ${isList ? 'w-full sm:w-48 md:w-72 aspect-square flex-shrink-0' : 'w-full aspect-[3/4]'}`}>
        
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover" 
        />
        
        <div className="absolute top-3 right-3 bg-black/60 p-1.5 rounded-full border border-white/10">
          <Heart size={14} className="text-white" />
        </div>
      </div>

       <div className={`${isList ? 'flex-1' : 'mt-4 px-1'}`}>
        <h3 className={`text-white font-black italic uppercase leading-none tracking-tighter transition-colors group-hover:text-[#CB4699]
          ${isList ? 'text-5xl mb-6' : 'text-lg'}`}>
          {name}
        </h3>
        
        <div className={`flex items-center gap-8 font-bold italic text-gray-400 uppercase
          ${isList ? 'text-base' : 'text-[10px]'}`}>
          <span>{date}</span>
          
          <div className="flex items-center gap-2">
            <Heart size={isList ? 20 : 14} className="text-[#CB4699]" fill="#CB4699" />
            <span className="text-white">{likes}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <MessageCircle size={isList ? 20 : 14} className="text-[#1BC6BD]" fill="#1BC6BD" />
            <span className="text-white">{comments}</span>
          </div>
        </div>
      </div>
    </div>
  );
}