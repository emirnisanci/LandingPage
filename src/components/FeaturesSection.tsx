import { Calendar, Users, MessageCircle, Shield, Bell, Heart } from 'lucide-react';

const features = [
  {
    icon: Calendar,
    title: 'Etkinlik Keşfi',
    description: 'Kamp, konser, sanat ve daha fazla kategoride binlerce etkinliği keşfedin. İlgi alanlarınıza göre öneriler alın.',
    color: '#6C6FD9'
  },
  {
    icon: Users,
    title: 'Topluluk Odaklı',
    description: 'Ortak ilgi alanlarına sahip insanlarla tanışın. Yeni arkadaşlıklar kurun ve sosyal çevrenizi genişletin.',
    color: '#E4A9B2'
  },
  {
    icon: MessageCircle,
    title: 'Anlık Mesajlaşma',
    description: 'Etkinlik katılımcılarıyla önceden iletişime geçin. Grup sohbetleri ve özel mesajlaşma desteği.',
    color: '#6C6FD9'
  },
  {
    icon: Shield,
    title: 'Güvenli Platform',
    description: 'Kimlik doğrulama ve profil onay sistemi. Topluluk kuralları ile güvenli bir ortam.',
    color: '#E4A9B2'
  },
  {
    icon: Bell,
    title: 'Akıllı Bildirimler',
    description: 'İlginizi çekebilecek etkinlikler, mesajlar ve güncellemeler için zamanında bildirim alın.',
    color: '#6C6FD9'
  },
  {
    icon: Heart,
    title: 'Favoriler & Takip',
    description: 'Beğendiğiniz etkinlikleri kaydedin, arkadaşlarınızı takip edin ve özel listeler oluşturun.',
    color: '#E4A9B2'
  }
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
            Neden Bizi Tercih Etmelisiniz?
          </h2>
          <p className="text-xl text-gray-600">
            Ortak ilgi alanları etrafında sosyalleşin, etkinlik keşfedin ve aktif bir topluluğun parçası olun.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative p-8 rounded-3xl bg-white hover:bg-gray-50 transition-all duration-300 border-2 border-gray-100 hover:border-gray-200"
            >
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: feature.color + '15' }}
              >
                <feature.icon className="w-8 h-8" style={{ color: feature.color }} />
              </div>
              
              <h3 className="text-xl mb-3 text-gray-900">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
              
              <div 
                className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{ backgroundColor: feature.color }}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
