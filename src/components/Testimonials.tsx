import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Ayşe Yılmaz',
    role: 'Kamp Tutkunusu',
    rating: 5,
    text: 'EventHub sayesinde benimle aynı hobiye sahip harika insanlarla tanıştım. Her hafta sonu yeni bir maceraya atılıyoruz!',
    avatar: 'AY'
  },
  {
    name: 'Mehmet Kaya',
    role: 'Müzik Aşığı',
    rating: 5,
    text: 'Konserlere artık yalnız gitmiyorum. Uygulama sayesinde müzik zevkimi paylaşan arkadaşlar buldum. Harika bir deneyim!',
    avatar: 'MK'
  },
  {
    name: 'Zeynep Demir',
    role: 'Sanat Severler',
    rating: 5,
    text: 'Sanat etkinliklerini takip etmek ve katılmak hiç bu kadar kolay olmamıştı. Topluluk çok sıcak ve samimi.',
    avatar: 'ZD'
  }
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
            Kullanıcılarımız Ne Diyor?
          </h2>
          <p className="text-xl text-gray-600">
            Binlerce mutlu kullanıcımızın deneyimlerinden birkaçı.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="relative bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl border-2 border-gray-100 hover:border-[#6C6FD9]/30 transition-all duration-300"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-[#E4A9B2] opacity-20" />
              
              <div className="flex items-center gap-4 mb-6">
                <div 
                  className="w-14 h-14 rounded-full bg-gradient-to-br from-[#6C6FD9] to-[#E4A9B2] flex items-center justify-center text-white text-lg"
                >
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#E4A9B2] text-[#E4A9B2]" />
                ))}
              </div>
              
              <p className="text-gray-600 leading-relaxed relative z-10">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
