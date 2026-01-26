import { UserPlus, Search, CalendarCheck, Users } from 'lucide-react';

const steps = [
  {
    icon: UserPlus,
    number: '01',
    title: 'Hesap Oluştur',
    description: 'Ücretsiz hesap oluştur, ilgi alanlarını seç ve profilini tamamla.',
    color: '#6C6FD9'
  },
  {
    icon: Search,
    number: '02',
    title: 'Etkinlik Keşfet',
    description: 'İlgi alanlarına uygun binlerce etkinliği keşfet ve filtrele.',
    color: '#E4A9B2'
  },
  {
    icon: CalendarCheck,
    number: '03',
    title: 'Katılım Sağla',
    description: 'Beğendiğin etkinliklere tek tıkla katıl, takvimini oluştur.',
    color: '#6C6FD9'
  },
  {
    icon: Users,
    number: '04',
    title: 'Tanış ve Eğlen',
    description: 'Etkinlikte yeni insanlarla tanış, deneyimlerini paylaş.',
    color: '#E4A9B2'
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-gradient-to-br from-[#6C6FD9]/5 to-[#E4A9B2]/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#6C6FD9] rounded-full blur-3xl opacity-5"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#E4A9B2] rounded-full blur-3xl opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
            Nasıl Çalışır?
          </h2>
          <p className="text-xl text-gray-600">
            Sadece 4 adımda yeni insanlarla tanış, etkinliklere katıl ve eğlenceli anılar biriktir.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="relative bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                <div 
                  className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl flex items-center justify-center text-2xl text-white shadow-lg"
                  style={{ backgroundColor: step.color }}
                >
                  {step.number}
                </div>
                
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: step.color + '15' }}
                >
                  <step.icon className="w-8 h-8" style={{ color: step.color }} />
                </div>
                
                <h3 className="text-xl mb-3 text-gray-900">
                  {step.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-[#6C6FD9] to-[#E4A9B2] opacity-30"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
