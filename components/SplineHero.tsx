import React from 'react';

export const SplineHero: React.FC = () => {
  return (
    <div className="relative w-full h-[80vh] md:h-[90vh] bg-black overflow-hidden">
      {/* 3D Content */}
      <iframe 
        src='https://my.spline.design/webdiagram-jIy8lJkKoTC4lsYc71pJ9J0b/' 
        frameBorder='0' 
        width='100%' 
        height='100%'
        className="w-full h-full"
        title="Interactive Network"
      />

      {/* Overlay Content */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-end pb-32 items-center bg-gradient-to-t from-black/80 via-transparent to-transparent">
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-4 text-center drop-shadow-2xl opacity-90">
            DIGITAL HEROES
        </h1>
        <p className="text-white/70 text-lg md:text-xl font-light tracking-widest uppercase">
            Beyond the Game
        </p>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce pointer-events-none">
        <span className="text-white/50 text-xs mb-2 tracking-widest uppercase">Scroll</span>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </div>
    </div>
  );
};