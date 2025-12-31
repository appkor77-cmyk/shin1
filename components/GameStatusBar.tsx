import React from 'react';
import { ChevronLeft, ChevronRight, Trophy } from 'lucide-react';

export const GameStatusBar: React.FC = () => {
  return (
    <div className="w-full bg-heroes-dark text-white relative z-20 shadow-2xl">
      <div className="container mx-auto flex flex-col md:flex-row">
        
        {/* Ranking Section */}
        <div className="bg-gradient-to-b from-[#C4A060] to-[#8a6e3d] text-white p-6 md:w-64 flex flex-col items-center justify-center relative clip-path-ranking">
            <div className="absolute top-0 left-0 w-full h-1 bg-white/20"></div>
            <Trophy className="w-8 h-8 mb-1 text-heroes-burgundy" />
            <span className="text-5xl font-black leading-none drop-shadow-md">10</span>
            <span className="text-xs font-bold tracking-widest mt-1 uppercase">Ranking</span>
        </div>

        {/* Stats Section */}
        <div className="flex-1 bg-[#2a2a2a] p-6 flex items-center justify-center border-r border-white/5">
            <div className="text-center">
                <p className="text-2xl font-bold mb-1">47 승 93 패 4 무</p>
                <p className="text-sm text-gray-400">연속 5패 / 승률 0.336</p>
            </div>
        </div>

        {/* Scoreboard Section */}
        <div className="flex-[2] bg-heroes-dark p-4 flex items-center justify-between relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-500 to-transparent"></div>

            <button className="p-2 hover:bg-white/10 rounded-full transition-colors z-10">
                <ChevronLeft size={32} className="text-gray-400" />
            </button>

            <div className="flex items-center justify-center space-x-4 md:space-x-12 z-10 w-full">
                <div className="text-center">
                    <p className="text-xs text-gray-400 mb-1">선발 김건우</p>
                    <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-red-700 rounded-full flex items-center justify-center font-bold text-xs shadow-inner">SSG</div>
                        <span className="text-4xl md:text-5xl font-black">4</span>
                    </div>
                </div>

                <div className="flex flex-col items-center">
                    <span className="bg-white/10 px-3 py-1 rounded-full text-xs text-heroes-gold mb-2 border border-heroes-gold/30">09/30 (화) 고척 · 경기 종료</span>
                    <span className="text-2xl font-thin opacity-50">:</span>
                </div>

                <div className="text-center">
                    <p className="text-xs text-gray-400 mb-1">선발 알칸타라</p>
                    <div className="flex items-center space-x-3">
                        <span className="text-4xl md:text-5xl font-black text-heroes-red">3</span>
                        <div className="w-12 h-12 bg-heroes-burgundy rounded-full flex items-center justify-center font-bold text-xs shadow-inner border border-white/20">HEROES</div>
                    </div>
                </div>
            </div>

            <button className="p-2 hover:bg-white/10 rounded-full transition-colors z-10">
                <ChevronRight size={32} className="text-gray-400" />
            </button>
        </div>
      </div>
    </div>
  );
};