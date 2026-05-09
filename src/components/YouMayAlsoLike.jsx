import React from 'react';
import { MangaCard } from './MangaCard';  
import Manga1 from '../assets/Manga1.svg';
import Manga2 from '../assets/Manga2.svg';
import Manga3 from '../assets/Manga3.svg';
import Manga4 from '../assets/Manga4.svg';
import Manga5 from '../assets/Manga5.svg';

 
export function YouMayAlsoLike() {
   const mangaList = [
    { id: 1, title: "THE GREAT WINTER", creator: "CREATOR NAME", image: Manga5, color: "#FF4EB8" },
    { id: 2, title: "FLAME OF FIRE", creator: "CREATOR NAME", image: Manga4, color: "#FF4EB8" },
    { id: 3, title: "HAUNTED APARTMENT", creator: "CREATOR NAME", image: Manga3, color: "#FF4EB8" },
    { id: 4, title: "LOST", creator: "CREATOR NAME", image: Manga2, color: "#1BC6BD" },
    { id: 5, title: "SAMARKAND", creator: "CREATOR NAME", image: Manga1, color: "#FF4EB8" },
  ];

  return (
    <div className="  px-4 font-sans overflow-hidden mb-12" dir="ltr">
      
       <div className="relative w-full flex items-center justify-center mb-20">
        <div className="absolute w-full h-[1.2px]" style={{
            background: "linear-gradient(to right, transparent, #8DE3DE, #fff, #8DE3DE, transparent)",
            filter: "drop-shadow(0 0 5px #8DE3DE)"
          }}></div>
        <div className="relative z-10">
          <div style={{
              clipPath: "polygon(15px 0%, calc(100% - 15px) 0%, 100% 50%, calc(100% - 15px) 100%, 15px 100%, 0% 50%)",
              background: "#8DE3DE",
              padding: "2px",
              filter: "drop-shadow(0 0 12px rgba(141, 227, 222, 0.6))"
            }}>
            <div className="bg-black px-14 py-3.5" style={{
                clipPath: "polygon(14px 0%, calc(100% - 14px) 0%, 100% 50%, calc(100% - 14px) 100%, 14px 100%, 0% 50%)"
              }}>
              <h2 className="text-white text-lg font-[1000] italic uppercase tracking-[0.4em]">
                YOU MAY ALSO LIKE
              </h2>
            </div>
          </div>
        </div>
      </div>

       <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 px-4">
        {mangaList.map((manga) => (
          <MangaCard key={manga.id} manga={manga} />
        ))}
      </div>

    </div>
  );
}