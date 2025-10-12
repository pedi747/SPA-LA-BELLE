import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';

const NAV_ITEMS = ['Início', 'Sobre', 'Serviços', 'Galeria', 'Depoimentos', 'Contato'];

const normalizeText = (text: string) => {
  const normalized = text.toLowerCase()
    .replace('ç', 'c')
    .replace('ô', 'o')
    .replace('ã', 'a')
    .replace('é', 'e');
  
  const mapping: { [key: string]: string } = {
    'sobre': 'sobre',
    'servicos': 'servicos',
    'galeria': 'gallery',
    'depoimentos': 'testimonials', 
    'contato': 'contact'
  };
  
  return mapping[normalized] || normalized;
};

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

const Hero = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <section id="hero" className="relative h-screen flex flex-col overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop")',
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Navigation Bar */}
      <div className="relative z-20 pt-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div>
                <h1 className="font-playfair text-lg sm:text-2xl md:text-3xl font-bold text-white">
                  La Vie Esbella
                </h1>
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
                  <p className="text-xs sm:text-sm text-white/90">
                    Spa & Wellness
                  </p>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {NAV_ITEMS.map((item, index) => {
                const sectionId = index === 0 ? 'hero' : normalizeText(item);
                return (
                  <a
                    key={item}
                    href={`#${sectionId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(sectionId);
                    }}
                    className="text-white hover:text-amber-200 transition-colors duration-200 font-medium"
                  >
                    {item}
                  </a>
                );
              })}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-white p-2"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden mt-4 bg-black/80 backdrop-blur-sm rounded-lg p-4">
              {NAV_ITEMS.map((item, index) => {
                const sectionId = index === 0 ? 'hero' : normalizeText(item);
                return (
                  <a
                    key={item}
                    href={`#${sectionId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(sectionId);
                      setIsMobileMenuOpen(false);
                    }}
                    className="block text-white hover:text-amber-200 transition-colors duration-200 font-medium py-3 border-b border-white/10 last:border-0"
                  >
                    {item}
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex items-start justify-center text-white px-4 pt-28">
        {/* Decorative dots - left/right */}
        <div className="absolute left-8 top-1/3">
          <div className="w-2 h-2 bg-white/70 rounded-full mb-6"></div>
        </div>
        <div className="absolute right-12 top-1/3">
          <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
        </div>

        <div className="text-center max-w-[1000px] mx-auto">
          {/* Main Logo and Title */}
          <div className="mb-3">
            <h1 className="font-playfair text-3xl sm:text-5xl md:text-7xl font-bold mb-0.5 drop-shadow-lg tracking-tight">
              La Vie Esbella
            </h1>
            <p className="text-base sm:text-lg md:text-2xl font-light tracking-wide drop-shadow-lg">
              Spa & Wellness
            </p>
          </div>

          {/* Slogan */}
          <div className="mb-6 max-w-3xl mx-auto">
            <h2 className="font-playfair text-lg sm:text-2xl md:text-4xl leading-tight drop-shadow-lg">
              Onde o Luxo Encontra o Bem-Estar
            </h2>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mt-4 relative">
            <button
              onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#7a3c22] text-white px-6 py-2.5 sm:px-10 sm:py-3 rounded-full text-sm sm:text-lg font-medium transition-colors duration-200 hover:bg-[#6b341e] shadow-lg min-w-[160px] sm:min-w-[200px]"
            >
              Fale Conosco
            </button>

            <button
              onClick={() => document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/90 text-gray-800 px-6 py-2.5 sm:px-10 sm:py-3 rounded-full text-sm sm:text-lg font-medium transition-colors duration-200 hover:bg-white border border-white/20 shadow-lg min-w-[160px] sm:min-w-[200px]"
            >
              Nossos Serviços
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
