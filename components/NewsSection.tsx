import React from 'react';
import { Plus } from 'lucide-react';
import { NewsItem } from '../types';

const newsItems: NewsItem[] = [
  {
    id: 1,
    title: '키움히어로즈 출신 변상권 결혼',
    date: '2025-12-19',
    imageUrl: 'https://picsum.photos/id/102/400/300',
    category: 'NEWS'
  },
  {
    id: 2,
    title: '2026시즌 외국인 선수 구성 완료',
    date: '2025-12-16',
    imageUrl: 'https://picsum.photos/id/1058/400/300',
    category: 'TEAM'
  },
  {
    id: 3,
    title: '송성문 키움증권 발행어음 기간형 1호 가입',
    date: '2025-12-16',
    imageUrl: 'https://picsum.photos/id/1077/400/300',
    category: 'BIZ'
  },
  {
    id: 4,
    title: '투수 양지율 결혼',
    date: '2025-12-11',
    imageUrl: 'https://picsum.photos/id/342/400/300',
    category: 'NEWS'
  }
];

export const NewsSection: React.FC = () => {
  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 border-l-4 border-heroes-burgundy pl-4">
            히어로즈 구단 소식
          </h2>
          <button className="flex items-center text-sm font-medium text-gray-500 hover:text-heroes-burgundy transition-colors">
            더보기 <Plus size={16} className="ml-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {newsItems.map((item) => (
            <div 
              key={item.id} 
              className="bg-white group cursor-pointer hover:shadow-xl transition-shadow duration-300 border border-gray-100 overflow-hidden"
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-0 left-0 bg-heroes-burgundy text-white text-xs font-bold px-3 py-1">
                    {item.category || 'NOTICE'}
                </div>
              </div>
              <div className="p-6 h-40 flex flex-col justify-between">
                <h3 className="text-lg font-bold text-gray-800 line-clamp-2 leading-snug group-hover:text-heroes-red transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-400 font-medium">
                  {item.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};