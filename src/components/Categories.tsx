import { Tent, Music, Palette, Coffee, Dumbbell, Plane } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const categories = [
  {
    icon: Tent,
    title: 'Kamp & Doğa',
    count: '2.5K Etkinlik',
    image: 'https://images.unsplash.com/photo-1663649466721-07bd75c96b1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwb3V0ZG9vciUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NjkyODAwMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: '#6C6FD9'
  },
  {
    icon: Music,
    title: 'Konser & Müzik',
    count: '1.8K Etkinlik',
    image: 'https://images.unsplash.com/photo-1656283384093-1e227e621fad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2QlMjBtdXNpY3xlbnwxfHx8fDE3NjkyNDQxNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: '#E4A9B2'
  },
  {
    icon: Palette,
    title: 'Sanat & Kültür',
    count: '1.2K Etkinlik',
    image: 'https://images.unsplash.com/photo-1749224254851-f2ea0943c249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBnYWxsZXJ5JTIwcGVvcGxlfGVufDF8fHx8MTc2OTI4MDAwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: '#6C6FD9'
  },
  {
    icon: Coffee,
    title: 'Sohbet & Buluşma',
    count: '3.1K Etkinlik',
    image: 'https://images.unsplash.com/photo-1764510383361-2acb3df1d1ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllbmRzJTIwZ3JvdXAlMjBldmVudHxlbnwxfHx8fDE3NjkyODAwMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: '#E4A9B2'
  },
  {
    icon: Dumbbell,
    title: 'Spor & Aktivite',
    count: '2.0K Etkinlik',
    image: 'https://images.unsplash.com/photo-1627007410492-f410bb5ae2d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBlb3BsZSUyMHRvZ2V0aGVyfGVufDF8fHx8MTc2OTI4MDAwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: '#6C6FD9'
  },
  {
    icon: Plane,
    title: 'Seyahat & Gezi',
    count: '1.5K Etkinlik',
    image: 'https://images.unsplash.com/photo-1663649466721-07bd75c96b1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwb3V0ZG9vciUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NjkyODAwMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: '#E4A9B2'
  }
];

export function Categories() {
  return (
    <section id="categories" className="py-20 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
            Popüler Kategoriler
          </h2>
          <p className="text-xl text-gray-600">
            İlgi alanlarına göre binlerce etkinlik seni bekliyor. Hemen keşfetmeye başla!
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-3xl cursor-pointer h-80"
            >
              <ImageWithFallback 
                src={category.image}
                alt={category.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-sm"
                  style={{ backgroundColor: category.color + '40' }}
                >
                  <category.icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="text-2xl text-white mb-2">
                  {category.title}
                </h3>
                
                <p className="text-sm text-white/80">
                  {category.count}
                </p>
              </div>
              
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(135deg, ${category.color}40, transparent)` }}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
