import { Star, Apple } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #6C6FD9 0%, #ADA9FF 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-6">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#E4A9B2] text-[#E4A9B2]" />
                ))}
              </div>
              <span className="text-sm opacity-90">4.9/5 • 50K+ İndirme</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl">
              Hayatınızı Kolaylaştıran Uygulama
            </h1>
            
            <p className="text-lg opacity-90 leading-relaxed">
              Her gün milyonlarca kullanıcının güvendiği, mobil deneyiminizi yeniden tanımlayan uygulama ile tanışın.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                className="px-8 py-4 bg-black text-white rounded-xl flex items-center justify-center gap-3 hover:bg-gray-800 transition-all shadow-lg"
              >
                <Apple className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-xs opacity-75">Download on the</div>
                  <div className="text-sm -mt-1">App Store</div>
                </div>
              </button>
              <button 
                className="px-8 py-4 bg-white text-gray-900 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-100 transition-all shadow-lg"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z"/>
                </svg>
                <div className="text-left">
                  <div className="text-xs opacity-75">GET IT ON</div>
                  <div className="text-sm -mt-1">Google Play</div>
                </div>
              </button>
            </div>
            
            <div className="flex items-center gap-8 pt-8">
              <div>
                <div className="text-3xl">50K+</div>
                <div className="text-sm opacity-75">Aktif Kullanıcı</div>
              </div>
              <div>
                <div className="text-3xl">4.9</div>
                <div className="text-sm opacity-75">Ortalama Puan</div>
              </div>
              <div>
                <div className="text-3xl">100+</div>
                <div className="text-sm opacity-75">Ülke</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-[#E4A9B2] rounded-full blur-3xl opacity-30 animate-pulse"></div>
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1691256676376-357c3aa66c89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9ja3VwJTIwaGFuZHxlbnwxfHx8fDE3NjkyNTYwNjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Mobile App Preview"
              className="relative z-10 rounded-2xl shadow-2xl w-full"
            />
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
