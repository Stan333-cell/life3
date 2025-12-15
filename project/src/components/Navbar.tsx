import { Phone } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#121212]/80 backdrop-blur-xl border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-[#e04a4a] to-[#900d0d] bg-clip-text text-transparent">
              Live Saving Detailing
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('services')}
              className="text-white/90 hover:text-white transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="text-white/90 hover:text-white transition-colors"
            >
              Pricing
            </button>
            <a
              href="tel:+13463721546"
              className="flex items-center space-x-2 text-white/90 hover:text-white transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>(346) 372-1546</span>
            </a>
            <button
              onClick={() => scrollToSection('final-cta')}
              className="bg-[#b81414] text-white px-6 py-3 rounded-lg border border-[#d62f2f] hover:bg-[#cf2e2e] transition-all duration-300"
            >
              Book Now
            </button>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <a
              href="tel:+13463721546"
              className="flex items-center justify-center w-12 h-12 bg-[#b81414] text-white rounded-lg border border-[#d62f2f] hover:bg-[#cf2e2e] transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => scrollToSection('final-cta')}
              className="bg-[#b81414] text-white px-4 py-3 rounded-lg border border-[#d62f2f] hover:bg-[#cf2e2e] transition-all duration-300 text-sm"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
