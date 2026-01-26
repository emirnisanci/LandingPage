import { TrendingUp, Award, Globe, Sparkles } from 'lucide-react';

const stats = [
  {
    icon: TrendingUp,
    value: '500K+',
    label: 'Toplam İndirme',
    color: '#6C6FD9'
  },
  {
    icon: Award,
    value: '#1',
    label: 'Kategori Lideri',
    color: '#E4A9B2'
  },
  {
    icon: Globe,
    value: '150+',
    label: 'Ülkede Aktif',
    color: '#6C6FD9'
  },
  {
    icon: Sparkles,
    value: '99%',
    label: 'Memnuniyet Oranı',
    color: '#E4A9B2'
  }
];

export function Stats() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
            Rakamlarla Başarımız
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Dünya çapında milyonlarca kullanıcının güvendiği platform
          </p>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-100"
            >
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: stat.color + '20' }}
              >
                <stat.icon className="w-8 h-8" style={{ color: stat.color }} />
              </div>
              <div className="text-4xl mb-2" style={{ color: stat.color }}>
                {stat.value}
              </div>
              <div className="text-gray-600">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
