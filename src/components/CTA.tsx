import { ArrowRight, Apple } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function CTA() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #6C6FD9 0%, #E4A9B2 100%)' }}>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-6">
            <h2 className="text-4xl md:text-5xl">
              Hemen Başlayın, Ücretsiz!
            </h2>
            
            <p className="text-xl opacity-90 leading-relaxed">
              Milyonlarca kullanıcı zaten indirdi. Siz de bu deneyimi yaşamak için geç kalmayın.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                className="px-8 py-4 bg-black text-white rounded-xl flex items-center justify-center gap-3 hover:bg-gray-800 transition-all shadow-xl"
              >
                <Apple className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-xs opacity-75">Download on the</div>
                  <div className="text-sm -mt-1">App Store</div>
                </div>
              </button>
              <button 
                className="px-8 py-4 bg-white text-gray-900 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-100 transition-all shadow-xl"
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
            
            <div className="flex items-center gap-2 pt-6 text-sm opacity-75">
              <ArrowRight className="w-4 h-4" />
              <span>Kredi kartı gerekmez • Anında erişim</span>
            </div>
          </div>
          
          <div className="relative hidden md:block">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1508361727343-ca787442dcd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2OTI0MjMzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Technology"
              className="rounded-2xl shadow-2xl w-full opacity-90"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
