import React from 'react';

export const PromoBanner: React.FC = () => {
  return (
    <div className="relative w-full bg-[#FFDAE0] overflow-hidden py-24 md:py-32 flex items-center justify-center">
      {/* Decorative Background Elements (Paw prints and base patterns) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-10 left-10 w-16 h-16 bg-heroes-pink rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-heroes-red rounded-full blur-2xl"></div>
        {/* Simple SVG Pattern for Paws */}
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(#ffb6c1 20%, transparent 20%)', backgroundSize: '60px 60px' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        {/* Simulating the Sticker Tag */}
        <div className="inline-block bg-[#E85C75] text-white px-6 py-2 rounded-full font-bold text-lg mb-6 shadow-md transform -rotate-2">
            키움히어로즈 X 춘배와 친구들
        </div>

        {/* Main Headline */}
        <h2 className="text-4xl md:text-6xl font-black text-[#570514] leading-tight mb-8">
            <span className="text-[#E85C75]">춘배와 친구들</span> 온라인 판매 OPEN
        </h2>
        
        <p className="text-[#570514]/70 font-medium mb-10 text-lg">
            귀여운 히어로즈 유니폼을 입은 춘배를 만나보세요!
        </p>

        {/* Dots Indicator */}
        <div className="flex justify-center space-x-3">
            <div className="w-3 h-3 bg-white rounded-full shadow-sm"></div>
            <div className="w-3 h-3 bg-white/50 rounded-full"></div>
            <div className="w-3 h-3 bg-white/50 rounded-full"></div>
            <div className="w-3 h-3 bg-white/50 rounded-full"></div>
        </div>
      </div>

      {/* Floating Elements (Usually images, using colored circles as placeholder for the character art) */}
      <div className="absolute -bottom-10 left-10 w-24 h-24 rounded-full bg-white/30 backdrop-blur-md hidden md:block animate-pulse"></div>
      <div className="absolute top-10 right-10 w-32 h-32 rounded-full bg-white/20 backdrop-blur-md hidden md:block"></div>
    </div>
  );
};