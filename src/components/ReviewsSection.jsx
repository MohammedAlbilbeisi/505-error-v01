 import { ReviewCard } from './ReviewCard';
import { ChevronDown } from 'lucide-react';
import like from '../assets/like.svg';

export function ReviewsSection() {
   const reviews = [
    { 
      id: 1, 
      name: "Client Name", 
      date: " 15  . Oct 2025", 
      likes: 48, 
      comment: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor  .", 
      avatar:  like 
    },
    { 
      id: 2, 
      name: "Client Name", 
      date: " 16  . Oct 2025", 
      likes: 48, 
      comment: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor  ", 
      avatar:  like 
    },
  ];

  const customBorder = {
    border: '1px solid transparent',
    backgroundImage: 'linear-gradient(#161616, #161616), linear-gradient(to right, #CB4699, #1BC6BD)',
    backgroundOrigin: 'border-box',
    backgroundClip: 'padding-box, border-box',
  };

  return (
    <section className="w-full py-6   bg-transparent">
      <div className="max-w-7xl mx-auto space-y-10">
        
         <div className="relative bg-[#161616] p-8 border border-white/5 shadow-2xl">
          <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#CB4699] shadow-[0_0_15px_#CB4699]" />

          <h2 className="text-[#1BC6BD] text-2xl font-black italic uppercase tracking-tighter mb-8">
            Reviews
          </h2>

          <div className="flex flex-col space-y-1">
            {reviews.map((r) => (
              <ReviewCard key={r.id} {...r} />
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center group cursor-pointer">
            <span className="text-white/50 text-[11px] font-bold italic uppercase underline tracking-widest group-hover:text-[#1BC6BD] transition-colors">
              Show More Comments
            </span>
            <ChevronDown size={18} className="text-[#1BC6BD] mt-1 animate-bounce" />
          </div>
        </div>

         <div className="flex flex-col gap-4">
          <h2 className="text-[#1BC6BD] text-xl font-black italic uppercase tracking-widest">
            Leave a Review!
          </h2>
          
          <div style={customBorder} className="rounded-lg overflow-hidden bg-[#161616]">
            <textarea 
              placeholder="Write Here........"
              className="w-full h-32 bg-transparent p-4 text-white text-sm italic outline-none resize-none placeholder:text-orange-500/50"
            />
          </div>

          <div className="flex justify-end">
            <button className="bg-[#CB4699] text-white font-black italic uppercase py-2.5 px-12 rounded-md shadow-[0_0_15px_#CB4699] hover:brightness-110 transition-all text-xs tracking-widest active:scale-95">
              Submit
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}