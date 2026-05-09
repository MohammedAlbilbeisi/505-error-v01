 import React from 'react';
import { ThumbsUp } from 'lucide-react';
import Angela from '../assets/Angela-Mayer.svg';

export function ReviewCard({ name, date, comment, likes, avatar }) {
  return (
    <div className="relative group mb-3">
       <div className="absolute -inset-[1px] bg-gradient-to-r from-[#CB4699] to-[#1BC6BD] rounded-sm opacity-40 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative bg-[#121212] p-4 flex gap-4 items-start">
         <div className="w-14 h-14 shrink-0 rounded-full border-2 border-[#1BC6BD] overflow-hidden shadow-[0_0_8px_rgba(27,198,189,0.4)]">
          <img 
            src={Angela} 
            alt="avatar" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="text-white font-bold italic text-sm uppercase leading-tight">{name}</h4>
              <p className="text-[#666] text-[9px] italic">Arab Creation Fan 24-10-2024</p>
            </div>
            <span className="text-white text-[10px] font-bold italic">{date}</span>
          </div>

          <p className="text-gray-300 text-[11px] leading-relaxed my-3 font-medium">
            {comment}
          </p>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1.5 text-white">
              <ThumbsUp size={12} className="fill-current" />
              <span className="text-[11px] font-bold italic">{likes}</span>
            </div>

            <div className="flex gap-4 text-[10px] italic text-white underline decoration-[#1BC6BD]/50 hover:decoration-[#1BC6BD]">
              <button className="hover:text-[#1BC6BD] transition-colors">Like</button>
              <button className="hover:text-[#CB4699] transition-colors">Report</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}