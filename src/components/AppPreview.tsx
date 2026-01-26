import { ImageWithFallback } from './figma/ImageWithFallback';
import { Check } from 'lucide-react';

const benefits = [
  'Kullanıcı dostu arayüz tasarımı',
  'Offline çalışma özelliği',
  'Gerçek zamanlı bildirimler',
  'Kişiselleştirilebilir tema seçenekleri',
  'Düşük pil tüketimi',
  'Çoklu dil desteği'
];

export function AppPreview() {
  return (
    <section className="py-20 md:py-32 bg-[#ADA9FF] bg-opacity-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1605108222700-0d605d9ebafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY5MjA5NTYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="App Interface"
              className="rounded-2xl shadow-2xl w-full"
            />
          </div>
          
          <div className="order-1 md:order-2 space-y-6">
            <h2 className="text-4xl md:text-5xl text-gray-900">
              Modern & Şık Tasarım
            </h2>
            
            <p className="text-xl text-gray-600 leading-relaxed">
              Her detayı düşünülmüş, kullanıcı deneyimini ön planda tutan bir tasarım felsefesi.
            </p>
            
            <div className="space-y-4 pt-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#6C6FD9] flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
            
            <button 
              className="mt-8 px-8 py-4 bg-[#6C6FD9] text-white rounded-full hover:bg-opacity-90 transition-all shadow-lg"
            >
              Özellikleri Keşfet
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
