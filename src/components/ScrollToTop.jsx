import React, { useState, useEffect } from 'react';
import topIcon from '../assets/top.svg';

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

   useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="w-20 h-20 bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group shadow-2xl"
        >
          <img 
            src={topIcon} 
            alt="Scroll to top" 
            className="w-12 h-12 transition-transform group-hover:-translate-y-1"
          />
        </button>
      )}
    </div>
  );
}
