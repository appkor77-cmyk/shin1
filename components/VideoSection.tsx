import React from 'react';
import { Plus, Play } from 'lucide-react';
import { VideoItem } from '../types';

const videoItems: VideoItem[] = [
  {
    id: 1,
    title: '미션 : 힘을 모아 크리스마스 콘텐츠 만들기 🎅',
    thumbnailUrl: 'https://picsum.photos/id/452/600/350',
  },
  {
    id: 2,
    title: 'AI로 시작했다가 억지로 끝나는 밸런스 게임 🆚',
    thumbnailUrl: 'https://picsum.photos/id/534/600/350',
  },
  {
    id: 3,
    title: '[오석주의 책책책 📚] 책 안 읽고 쓴 독후감 "나 널 좋아했어...💗"',
    thumbnailUrl: 'https://picsum.photos/id/835/600/350',
  }
];

export const VideoSection: React.FC = () => {
  return (
    <div className="bg-gray-100 py-16">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 border-l-4 border-heroes-burgundy pl-4">
            히어로즈 영상
          </h2>
          <button className="flex items-center text-sm font-medium text-gray-500 hover:text-heroes-burgundy transition-colors">
            더보기 <Plus size={16} className="ml-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {videoItems.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg shadow-md aspect-video mb-4">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10 flex items-center justify-center">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Play fill="white" className="text-white ml-1" />
                    </div>
                </div>
                <img 
                  src={item.thumbnailUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h3 className="text-lg font-bold text-gray-800 leading-snug group-hover:text-heroes-burgundy transition-colors px-1">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};