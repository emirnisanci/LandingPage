import { Calendar, Shield, Users, MessageCircle, Bell, Heart } from 'lucide-react';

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

export function Features() {
  return (
    <section className="py-20 md:py-32 bg-white">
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
              className="group p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div 
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                style={{ backgroundColor: feature.color + '20' }}
              >
                <feature.icon className="w-7 h-7" style={{ color: feature.color }} />
              </div>
              
              <h3 className="text-xl mb-3 text-gray-900">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
