import React, { useState, useEffect } from 'react';

import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { StatsSection } from "../components/StatsSection";
import { ReviewsSection } from "../components/ReviewsSection";
import { Episodes } from "../components/Episodes";
import { YouMayAlsoLike } from "../components/YouMayAlsoLike";
import { Footer } from "../components/Footer";
import { Loader } from "../components/Loader";
import { ScrollToTop } from "../components/ScrollToTop";

export function Home() {
   const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
     const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

     return () => clearTimeout(timer);
  }, []);

   if (isLoading) {
    return (
      <div className="h-screen w-full bg-black flex items-center justify-center">
        <Loader />
      </div>
    );
  }

   return (
    <div 
      className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed" 
      style={{ backgroundImage: "url('./assets/background.svg')" }}
    > 
      <Navbar />
      <HeroSection />
      <StatsSection />
      <ReviewsSection />
      <Episodes />
      <YouMayAlsoLike />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

 