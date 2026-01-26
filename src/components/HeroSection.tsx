import { Apple, Sparkles, MapPin, Users as UsersIcon } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#6C6FD9]/5 via-[#ADA9FF]/5 to-[#E4A9B2]/5"></div>
      
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#6C6FD9] rounded-full blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#E4A9B2] rounded-full blur-3xl opacity-10 animate-pulse"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-100">
              <Sparkles className="w-4 h-4 text-[#6C6FD9]" />
              <span className="text-sm text-gray-600">Türkiye'nin En Aktif Sosyal Platformu</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl text-gray-900 leading-tight">
              İlgi Alanlarınla
              <span className="block bg-gradient-to-r from-[#6C6FD9] to-[#E4A9B2] bg-clip-text text-transparent">
                Tanış, Keşfet
              </span>
              Etkinlik Oluştur
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
              Kamp, konser, sanat ve daha fazla kategoride binlerce etkinlik. Ortak ilgi alanlarına sahip insanlarla tanış, yeni arkadaşlıklar kur.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="px-8 py-4 bg-black text-white rounded-xl flex items-center justify-center gap-3 hover:bg-gray-800 transition-all shadow-lg group">
                <Apple className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-xs opacity-75">Download on the</div>
                  <div className="text-sm -mt-1">App Store</div>
                </div>
              </button>
              <button className="px-8 py-4 bg-white text-gray-900 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-all shadow-lg border border-gray-200 group">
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
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6C6FD9] to-[#E4A9B2] border-2 border-white"></div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E4A9B2] to-[#6C6FD9] border-2 border-white"></div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ADA9FF] to-[#6C6FD9] border-2 border-white"></div>
                </div>
                <div className="text-left">
                  <div className="text-sm text-gray-900">100K+</div>
                  <div className="text-xs text-gray-500">Aktif Kullanıcı</div>
                </div>
              </div>
              
              <div className="h-10 w-px bg-gray-200"></div>
              
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#6C6FD9]" />
                <div className="text-left">
                  <div className="text-sm text-gray-900">50K+</div>
                  <div className="text-xs text-gray-500">Etkinlik</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#6C6FD9] to-[#E4A9B2] rounded-3xl blur-2xl opacity-20"></div>
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1627007410492-f410bb5ae2d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBlb3BsZSUyMHRvZ2V0aGVyfGVufDF8fHx8MTc2OTI4MDAwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="People enjoying events together"
              className="relative rounded-3xl shadow-2xl w-full"
            />
            
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6C6FD9] to-[#E4A9B2] flex items-center justify-center">
                  <UsersIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Bu Hafta</div>
                  <div className="text-xl text-gray-900">2.5K+ Katılım</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
