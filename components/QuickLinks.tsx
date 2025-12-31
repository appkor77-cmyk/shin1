import React from 'react';
import { Ticket, Instagram, MapPin, ArrowRight } from 'lucide-react';
import { QuickLink } from '../types';

const links: QuickLink[] = [
  {
    title: '티켓 예매',
    description: '바로가기',
    iconType: 'ticket',
    bgGradient: 'from-gray-800 to-gray-900',
  },
  {
    title: '인스타그램',
    description: '바로가기',
    iconType: 'instagram',
    bgGradient: 'from-purple-600 to-pink-600',
  },
  {
    title: '구장 찾아오시는길',
    description: '바로가기',
    iconType: 'map',
    bgGradient: 'from-green-700 to-emerald-600',
  },
];

export const QuickLinks: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-16 -mt-8 relative z-30">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-800">히어로즈 바로가기</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {links.map((link, index) => (
          <div 
            key={index}
            className={`
              relative overflow-hidden rounded-2xl shadow-xl h-48 group cursor-pointer
              transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl
              bg-gradient-to-br ${link.bgGradient}
            `}
          >
            {/* Background Icon Opacity */}
            <div className="absolute -right-4 -bottom-4 opacity-20 text-white transform rotate-12 group-hover:scale-110 transition-transform duration-500">
               {link.iconType === 'ticket' && <Ticket size={140} />}
               {link.iconType === 'instagram' && <Instagram size={140} />}
               {link.iconType === 'map' && <MapPin size={140} />}
            </div>

            <div className="p-8 h-full flex flex-col justify-between relative z-10">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{link.title}</h3>
                <p className="text-white/70 flex items-center text-sm font-medium">
                  {link.description} <ArrowRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </p>
              </div>
              
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-white group-hover:text-heroes-burgundy transition-all duration-300">
                {link.iconType === 'ticket' && <Ticket size={24} />}
                {link.iconType === 'instagram' && <Instagram size={24} />}
                {link.iconType === 'map' && <MapPin size={24} />}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};