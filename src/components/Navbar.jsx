 import React, { useState } from 'react';
import { Bell, ShoppingCart, Search, Menu, X } from 'lucide-react';
import logo from '../assets/logo.svg';
import user from '../assets/user.svg';

export function Navbar() {
  const [activeTab, setActiveTab] = useState('Categories');
  const [lang, setLang] = useState('EN'); 
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = ['Home', 'Categories', 'Creators', 'Shop', 'Subscription'];

  return (
    <nav className="w-full flex flex-col bg-[url('./assets/navbar-background.svg')] bg-cover bg-no-repeat pt-5 pb-3 relative z-[100]">

       <div className="flex items-center justify-between max-w-7xl mx-auto w-full px-4 gap-4">
         <div className="flex-shrink-0">
          <img src={logo} alt="Logo" className="h-8 md:h-12 w-auto" />
        </div>

         <div className="hidden lg:flex user-profile-trapezoid items-center justify-between px-12 py-2">
          <div className="flex items-center gap-3 relative z-10 mt-4">
            <div className="w-8 h-8 rounded-full bg-black overflow-hidden border border-cyan-400">
              <img src={user} alt="User" className="w-full h-full object-cover" />
            </div>
            <span className="text-white text-[12px] font-bold italic">USER NAME</span>
          </div>

          <div className="flex items-center gap-3 text-white relative z-10 mt-4">
            <Bell size={20} className="hover:text-cyan-400 transition-colors cursor-pointer" />
            <ShoppingCart size={20} className="hover:text-pink-400 transition-colors cursor-pointer" />
          </div>
        </div>

         <div className="flex items-center gap-3 lg:hidden">
           <div className="flex items-center gap-2 text-white">
            <Bell size={18} className="hover:text-cyan-400" />
            <ShoppingCart size={18} className="hover:text-pink-400" />
          </div>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-white p-1"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

         <div className="hidden sm:flex items-center gap-2 text-white">
          <button 
            onClick={() => setLang('AR')}
            className={`transition-all duration-300 px-3 py-1 rounded-md text-sm font-bold cursor-pointer ${
              lang === 'AR' 
                ? 'bg-black border border-white/20 font-black' 
                : 'hover:text-pink-400'
            }`}
          >
            ع
          </button>
          <button 
            onClick={() => setLang('EN')}
            className={`transition-all duration-300 px-3 py-1 rounded-md text-xs font-black border cursor-pointer ${
              lang === 'EN' 
                ? 'bg-black border-white/20' 
                : 'bg-transparent border-transparent hover:text-pink-400'
            }`}
          >
            EN
          </button>
        </div>
      </div>

       <div className="hidden lg:block bg-[#c84b91]/80 backdrop-blur-sm border-y border-white/30 w-full py-3 mt-4">
        <div className="max-w-7xl mx-auto flex items-center justify-end gap-10 xl:gap-23 px-4">
          <ul className="flex items-center gap-1 text-white font-black italic text-sm tracking-tighter uppercase nav-custom-text">
            {navItems.map((item) => (
              <li
                key={item}
                onClick={() => setActiveTab(item)}
                className={`px-4 py-1 border rounded-md cursor-pointer nav-custom-text transition-all duration-300 
                  ${activeTab === item 
                    ? 'bg-white text-[#c84b91] font-bold border-white' 
                    : 'bg-white/0 border-transparent text-white hover:bg-white/20 hover:border-white hover:text-white'
                  }`}
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="relative w-60">
            <input
              type="text"
              placeholder="SEARCH"
              className="w-full bg-white rounded-full py-1.5 px-10 text-xs font-bold text-gray-700 focus:outline-none"
            />
            <Search className="absolute left-3 top-1.5 text-gray-400" size={16} />
          </div>
        </div>
      </div>

       {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#c84b91] border-t border-white/20 shadow-2xl animate-in slide-in-from-top duration-300">
          <div className="p-4 flex flex-col gap-6">
            <ul className="flex flex-col gap-2">
              {navItems.map((item) => (
                <li
                  key={item}
                  onClick={() => {
                    setActiveTab(item);
                    setIsMenuOpen(false);
                  }}
                  className={`px-4 py-3 rounded-md font-black italic text-center uppercase tracking-wider border
                    ${activeTab === item 
                      ? 'bg-white text-[#c84b91] border-white' 
                      : 'text-white border-transparent bg-white/10'
                    }`}
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="relative">
              <input
                type="text"
                placeholder="SEARCH"
                className="w-full bg-white rounded-full py-3 px-12 text-sm font-bold text-gray-700"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            </div>
          </div>
        </div>
      )}

    </nav>
  );
}