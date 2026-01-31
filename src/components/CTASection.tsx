import { Apple, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function CTASection() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      <div 
        className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, #6C6FD9 0%, #ADA9FF 50%, #E4A9B2 100%)' }}
      ></div>
      
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl opacity-10"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl opacity-10"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-8 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm">Ücretsiz İndir • Hemen Başla</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight">
              Yeni Arkadaşlıklar ve Anılar Seni Bekliyor
            </h2>
            
            <p className="text-xl opacity-90 leading-relaxed">
              100.000+ kullanıcı zaten etkinliklere katılıyor ve yeni insanlarla tanışıyor. Sen de aramıza katıl!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="px-8 py-4 bg-black text-white rounded-xl flex items-center justify-center gap-3 hover:bg-gray-900 transition-all shadow-2xl">
                <Apple className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-xs opacity-75">Download on the</div>
                  <div className="text-sm -mt-1">App Store</div>
                </div>
              </button>
              <button className="px-8 py-4 bg-white text-gray-900 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-100 transition-all shadow-2xl">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z"/>
                </svg>
                <div className="text-left">
                  <div className="text-xs opacity-75">GET IT ON</div>
                  <div className="text-sm -mt-1">Google Play</div>
                </div>
              </button>
            </div>
            
            <div className="flex items-center gap-6 pt-6">
              <div className="flex -space-x-3">
                <div className="w-12 h-12 rounded-full bg-white border-2 border-[#6C6FD9]"></div>
                <div className="w-12 h-12 rounded-full bg-white border-2 border-[#6C6FD9]"></div>
                <div className="w-12 h-12 rounded-full bg-white border-2 border-[#6C6FD9]"></div>
                <div className="w-12 h-12 rounded-full bg-white border-2 border-[#6C6FD9] flex items-center justify-center text-[#6C6FD9] text-sm">
                  +99K
                </div>
              </div>
              <div>
                <div className="text-sm opacity-90">100.000+ mutlu kullanıcı</div>
              </div>
            </div>
          </div>
          
          <div className="relative order-1 lg:order-2">
            <div className="absolute -inset-4 bg-white/20 rounded-3xl blur-2xl"></div>
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1669311540088-8d44f4ab2cd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBzb2NpYWx8ZW58MXx8fHwxNzY5MjgwMDA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="PlanIn Mobil Uygulama"
              className="relative rounded-3xl shadow-2xl w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
