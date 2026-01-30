import { Link } from 'react-router-dom';
import { Calendar, Mail, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

export function FooterSection() {
  return (
    <footer className="bg-gray-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#6C6FD9] to-[#E4A9B2] flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl">EventHub</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Ortak ilgi alanları etrafında sosyalleşin, etkinlik keşfedin ve yeni arkadaşlıklar kurun.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-11 h-11 rounded-xl bg-gray-800 hover:bg-[#6C6FD9] flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-11 h-11 rounded-xl bg-gray-800 hover:bg-[#6C6FD9] flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-11 h-11 rounded-xl bg-gray-800 hover:bg-[#6C6FD9] flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-11 h-11 rounded-xl bg-gray-800 hover:bg-[#6C6FD9] flex items-center justify-center transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-11 h-11 rounded-xl bg-gray-800 hover:bg-[#6C6FD9] flex items-center justify-center transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg mb-6">Ürün</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Özellikler</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kategoriler</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Nasıl Çalışır</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Fiyatlandırma</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Mobil Uygulama</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg mb-6">Şirket</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Hakkımızda</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kariyer</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Basın Kiti</a></li>
              <li><a href="#" className="hover:text-white transition-colors">İletişim</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg mb-6">Destek</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Yardım Merkezi</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Güvenlik</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Topluluk Kuralları</a></li>
              <li><a href="#" className="hover:text-white transition-colors">SSS</a></li>
              <li className="flex items-start gap-2 pt-3">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0 text-[#6C6FD9]" />
                <span>destek@eventhub.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2026 EventHub. Tüm hakları saklıdır.
            </p>
            <div className="flex flex-wrap gap-6 text-sm text-gray-400">
              <Link to="/privacy" className="hover:text-white transition-colors">Gizlilik Politikası</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Kullanım Koşulları</Link>
              <a href="#" className="hover:text-white transition-colors">Çerez Politikası</a>
              <a href="#" className="hover:text-white transition-colors">KVKK</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
