import { Menu, X, Calendar } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-lg z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#6C6FD9] to-[#E4A9B2] flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl text-gray-900">EventHub</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-600 hover:text-[#6C6FD9] transition-colors">Özellikler</a>
            <a href="#how-it-works" className="text-gray-600 hover:text-[#6C6FD9] transition-colors">Nasıl Çalışır</a>
            <a href="#categories" className="text-gray-600 hover:text-[#6C6FD9] transition-colors">Kategoriler</a>
            <button className="px-6 py-2.5 bg-[#6C6FD9] text-white rounded-full hover:bg-opacity-90 transition-all">
              Hemen Başla
            </button>
          </div>
          
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-600"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-4 space-y-3">
            <a href="#features" className="block py-2 text-gray-600">Özellikler</a>
            <a href="#how-it-works" className="block py-2 text-gray-600">Nasıl Çalışır</a>
            <a href="#categories" className="block py-2 text-gray-600">Kategoriler</a>
            <button className="w-full px-6 py-2.5 bg-[#6C6FD9] text-white rounded-full">
              Hemen Başla
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
