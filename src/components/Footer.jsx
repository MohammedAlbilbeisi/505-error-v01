 import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, Youtube, Music2 } from 'lucide-react';
import logo from '../assets/logo-footer.svg';

export function Footer() {
  return (
    <footer className="relative bg-[#050505] pt-16 pb-8 px-4 overflow-hidden border-t border-white/5">
      
      {/* خلفية الفوتر - مطابقة لتدرج الألوان والشفافية 60% والبلور 50 في الصور */}
      <div 
        className="absolute inset-0 pointer-events-none" 
        style={{ opacity: 0.6 }} 
      >
        <div 
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to right, 
              #B8D8FF 0%, 
              #1BC6BD 33%, 
              #CC4699 66%, 
              #673E7D 100%)`,
            filter: "blur(50px)",
            transform: "scale(1.2)"
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 text-left">
          
          {/* 1. الشعار (Logo) */}
          <div className="flex-shrink-0">
            <img src={logo} alt="BXI Logo" className="w-24 h-auto" />
          </div>

          {/* 2. تحميل التطبيق (Download App) */}
          <div className="flex flex-col space-y-6">
            <h4 className="text-white text-sm font-black italic uppercase tracking-widest">
              Download App
            </h4>
            <div className="flex flex-col space-y-3">
              <a href="#" className="hover:opacity-80 transition-opacity">
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-9" />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-9" />
              </a>
            </div>
          </div>

          {/* 3. صفحات القائمة 1 - تم إزالة الخط السفلي */}
          <div className="flex flex-col space-y-6">
            <h4 className="text-white text-sm font-black italic uppercase tracking-widest">
              Menu Pages
            </h4>
            <ul className="text-white text-xs font-bold space-y-4 uppercase tracking-wider">
              <li><a href="#" className="hover:text-[#1BC6BD] transition-colors">About</a></li>
              <li><a href="#" className="hover:text-[#1BC6BD] transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-[#1BC6BD] transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* 4. صفحات القائمة 2 - تم إزالة الخط السفلي */}
          <div className="flex flex-col space-y-6">
            <h4 className="text-white text-sm font-black italic uppercase tracking-widest">
              Menu Pages
            </h4>
            <ul className="text-white text-xs font-bold space-y-4 uppercase tracking-wider">
              <li><a href="#" className="hover:text-[#CC4699] transition-colors">Subscription</a></li>
              <li><a href="#" className="hover:text-[#CC4699] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#CC4699] transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-[#CC4699] transition-colors">Refund Policy</a></li>
            </ul>
          </div>

          {/* 5. اتصل بنا (Contact Us) */}
          <div className="flex flex-col space-y-6">
            <h4 className="text-white text-sm font-black italic uppercase tracking-widest">
              Contact Us
            </h4>
            <div className="text-white text-xs font-bold space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-[#ffffff] scale-125">✆</span>
                <span>+974 50570808</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#ffffff] scale-125">@</span>
                <span className="lowercase">info@505errore.com</span>
              </div>
            </div>

            {/* الأيقونات الاجتماعية */}
            <div className="flex gap-2 mt-4">
              {[Facebook, Instagram, Twitter, Music2, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 flex items-center justify-center bg-white/5 border border-white/10 hover:border-white/40 transition-all rounded-md text-white">
                  <Icon size={14} strokeWidth={2.5} />
                </a>
              ))}
            </div>
          </div>
        </div>
 
      </div>
    </footer>
  );
}