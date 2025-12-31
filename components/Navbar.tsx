import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Youtube, Instagram, Facebook, Search } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'HEROES', href: '#' },
  { label: 'PLAYERS', href: '#' },
  { label: 'GAMES', href: '#' },
  { label: 'STATS', href: '#' },
  { label: 'STORY', href: '#' },
  { label: 'FANS', href: '#' },
  { label: 'TICKET', href: '#' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-white/10 ${
        isScrolled 
          ? 'bg-heroes-burgundy/95 backdrop-blur-md shadow-lg py-2' 
          : 'bg-gradient-to-b from-black/80 to-transparent py-4'
      }`}
    >
      {/* Top Utility Bar (Desktop) */}
      <div className="hidden lg:flex justify-end container mx-auto px-6 mb-2 text-xs text-white/80 space-x-4 items-center">
        <a href="#" className="hover:text-white transition-colors">로그인</a>
        <a href="#" className="hover:text-white transition-colors">회원가입</a>
        <a href="#" className="hover:text-white transition-colors">안내 및 Q&A</a>
        <div className="flex items-center space-x-1 border-l border-white/20 pl-4">
          <ShoppingBag size={14} />
          <span>SHOP</span>
        </div>
        <div className="flex items-center space-x-3 pl-2">
          <Youtube size={16} className="cursor-pointer hover:text-red-500 transition-colors" />
          <Instagram size={16} className="cursor-pointer hover:text-pink-500 transition-colors" />
          <Facebook size={16} className="cursor-pointer hover:text-blue-500 transition-colors" />
        </div>
        <div className="relative">
          <input 
            type="text" 
            placeholder="검색어를 입력하세요." 
            className="bg-white/10 border border-white/20 rounded-full px-3 py-1 text-white placeholder-white/50 focus:outline-none focus:border-white w-48"
          />
          <Search size={14} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/70" />
        </div>
      </div>

      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
            {/* Placeholder for Logo */}
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-heroes-burgundy font-black text-xs shadow-lg border-2 border-heroes-burgundy">
                HEROES
            </div>
            <span className={`text-2xl font-black italic tracking-tighter ${isScrolled ? 'text-white' : 'text-white'}`}>
                KIWOOM
            </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex space-x-8 items-center">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-white font-bold text-lg hover:text-heroes-gold transition-colors tracking-wide relative group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-heroes-gold transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-heroes-burgundy shadow-xl py-4 flex flex-col items-center space-y-4 animate-fadeIn">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-white font-bold text-xl hover:text-heroes-gold"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};