import React from 'react';
import { Navbar } from './components/Navbar';
import { SplineHero } from './components/SplineHero';
import { PromoBanner } from './components/PromoBanner';
import { GameStatusBar } from './components/GameStatusBar';
import { QuickLinks } from './components/QuickLinks';
import { NewsSection } from './components/NewsSection';
import { VideoSection } from './components/VideoSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-heroes-burgundy selection:text-white">
      <Navbar />
      
      <main>
        {/* Section 1: The Interactive 3D Spline Experience */}
        <section className="relative z-0">
          <SplineHero />
        </section>

        {/* Section 2: The Character Promo Banner (As seen in design) */}
        <section className="relative z-10">
          <PromoBanner />
        </section>

        {/* Section 3: Game Info Bar (Sticky-ish or prominent) */}
        <section className="relative z-20 -mt-0">
          <GameStatusBar />
        </section>

        {/* Section 4: Quick Links Cards */}
        <section className="bg-white pb-10">
          <QuickLinks />
        </section>

        {/* Section 5: News Grid */}
        <NewsSection />

        {/* Section 6: Video Grid */}
        <VideoSection />
        
        {/* Section 7: Call to Action / Bottom Image */}
        <section className="relative h-64 md:h-80 overflow-hidden">
             <div className="absolute inset-0 bg-heroes-dark">
                <img 
                    src="https://picsum.photos/id/1053/1600/600" 
                    alt="Footer Promo" 
                    className="w-full h-full object-cover opacity-40 mix-blend-overlay"
                />
             </div>
             <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-gradient-to-r from-heroes-burgundy/80 to-blue-900/80">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">All about KIWOOM HEROES</h2>
                <p className="text-white/80 text-lg mb-8">히어로즈의 다양한 채널과 함께하세요.</p>
                <div className="flex space-x-4">
                    <button className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-xl transition-colors shadow-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
                    </button>
                    <button className="bg-pink-600 hover:bg-pink-700 text-white p-3 rounded-xl transition-colors shadow-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                    </button>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl transition-colors shadow-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                    </button>
                </div>
             </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;