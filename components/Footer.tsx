import React from 'react';
import { Youtube, Instagram, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer>
      {/* Brand Stripe */}
      <div className="w-full bg-gradient-to-r from-heroes-burgundy to-[#2a020a] h-2"></div>
      
      {/* Partner Logos */}
      <div className="bg-white py-8 border-b border-gray-200">
        <div className="container mx-auto px-6 overflow-x-auto">
          <div className="flex items-center justify-between min-w-max space-x-12 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Using text placeholders for logos as I don't have the assets */}
             <span className="font-bold text-blue-600 text-xl">키움증권</span>
             <span className="font-bold text-black text-xl">메이커스커피</span>
             <span className="font-bold text-green-600 text-xl">Herbalife</span>
             <span className="font-bold text-red-600 text-xl">동광제약</span>
             <span className="font-bold text-black text-xl">JimBeam</span>
             <span className="font-bold text-blue-800 text-xl">Panasonic</span>
             <span className="font-bold text-black text-xl">flex</span>
             <span className="font-bold text-blue-400 text-xl">하이트진로</span>
             <span className="font-bold text-green-500 text-xl">NAVER</span>
          </div>
        </div>
      </div>

      {/* Main Footer Info */}
      <div className="bg-black text-white/60 py-12 text-xs">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-start">
            <div className="space-y-4 mb-8 md:mb-0">
                <div className="flex space-x-6 text-white/80 font-bold">
                    <a href="#" className="hover:text-heroes-gold">개인정보처리방침</a>
                    <a href="#" className="hover:text-heroes-gold">이용약관</a>
                    <a href="#" className="hover:text-heroes-gold">이메일무단수집거부</a>
                    <a href="#" className="hover:text-heroes-gold">안내 및 Q&A</a>
                    <a href="#" className="hover:text-heroes-gold">사이트맵</a>
                </div>
                <p className="leading-relaxed">
                    서울특별시 구로구 경인로 430(고척동, 고척스카이돔구장내) <br/>
                    T.02-3660-1000 F.02-3660-1099 <br/>
                    Copyright (C) Heroes, All Rights Reserved.
                </p>
            </div>

            <div className="flex flex-col items-end">
                <div className="flex space-x-4 mb-4">
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-heroes-burgundy transition-colors cursor-pointer">
                        <Youtube size={20} className="text-white" />
                    </div>
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-heroes-burgundy transition-colors cursor-pointer">
                        <Instagram size={20} className="text-white" />
                    </div>
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-heroes-burgundy transition-colors cursor-pointer">
                        <Facebook size={20} className="text-white" />
                    </div>
                </div>
                <div className="text-right">
                    <h3 className="text-white font-bold text-lg tracking-widest">KIWOOM HEROES</h3>
                    <p className="text-[10px] tracking-widest uppercase opacity-50">Baseball Club</p>
                </div>
            </div>
        </div>
      </div>
    </footer>
  );
};