import React, { useState } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import { EpisodeCard } from './EpisodeCard';

import ep1 from '../assets/episodes1.svg';
import ep2 from '../assets/episodes2.svg';

const EPISODES_DATA = [
  { id: 1, name: "The Awakening", date: "Sat 15th . Oct", likes: "12K", comments: "45", image: ep1 },
  { id: 2, name: "Shadow Realm", date: "Sun 16th . Oct", likes: "8K", comments: "22", image: ep2 },
  { id: 3, name: "Final Stand", date: "Mon 17th . Oct", likes: "15K", comments: "60", image: ep2 },
  { id: 4, name: "New Dawn", date: "Tue 18th . Oct", likes: "10K", comments: "10", image: ep1 },
  { id: 5, name: "The Lost Key", date: "Wed 19th . Oct", likes: "20K", comments: "95", image: ep2 },
];

export const Episodes = () => {
  const [viewMode, setViewMode] = useState('grid');
  const isGrid = viewMode === 'grid';

  return (
    <section className="min-h-screen   text-white py-6 px-4">

      <div className="relative w-full flex items-center justify-center mb-2">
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
                EPISODES
              </h2>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex justify-end gap-6 mb-12 px-4">
        <button
          onClick={() => setViewMode('grid')}
          className={`p-2 transition-all ${isGrid ? 'text-[#CB4699] scale-110' : 'text-zinc-500 hover:text-white'}`}
        >
          <LayoutGrid size={24} fill={isGrid ? "currentColor" : "none"} />
        </button>
        <button
          onClick={() => setViewMode('list')}
          className={`p-2 transition-all ${!isGrid ? 'text-[#CB4699] scale-110' : 'text-zinc-500 hover:text-white'}`}
        >
          <List size={28} />
        </button>
      </div>

      <div className={
        isGrid
          ? "max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10"
          : "flex flex-col gap-14 items-center w-full"
      }>
        {EPISODES_DATA.map((item) => (
          <div
            key={item.id}
            className={!isGrid ? "w-full max-w-3xl px-4 transition-all duration-500" : "w-full"}
          >
            <EpisodeCard
              data={item}
              viewMode={viewMode}
            />
          </div>
        ))}
      </div>

      <div className="mt-24 flex justify-center">
        <button className="bg-[#CB4699] text-white font-black italic py-3 px-14 text-sm uppercase tracking-[0.2em] border border-white/10 hover:shadow-[0_0_20px_rgba(203,70,153,0.3)] active:scale-95 transition-all">
          Load More
        </button>
      </div>
    </section>
  );
};