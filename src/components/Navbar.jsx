import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-bakery-bg/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span className={`font-serif text-2xl font-bold transition-colors ${isScrolled ? 'text-bakery-text' : 'text-white md:text-white'}`}>Panificio Mainini</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollTo('chi-siamo')} className={`transition-colors font-medium ${isScrolled ? 'text-bakery-text hover:text-bakery-accent' : 'text-white hover:text-gray-200'}`}>Chi Siamo</button>
            <button onClick={() => scrollTo('prodotti')} className={`transition-colors font-medium ${isScrolled ? 'text-bakery-text hover:text-bakery-accent' : 'text-white hover:text-gray-200'}`}>Prodotti</button>
            <button onClick={() => scrollTo('contatti')} className={`transition-colors font-medium ${isScrolled ? 'text-bakery-text hover:text-bakery-accent' : 'text-white hover:text-gray-200'}`}>Contatti</button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className={isScrolled ? 'text-bakery-text' : 'text-white'}>
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-bakery-bg shadow-lg border-t border-gray-100">
          <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col">
            <button onClick={() => scrollTo('chi-siamo')} className="text-left py-2 font-medium text-bakery-text">Chi Siamo</button>
            <button onClick={() => scrollTo('prodotti')} className="text-left py-2 font-medium text-bakery-text">Prodotti</button>
            <button onClick={() => scrollTo('contatti')} className="text-left py-2 font-medium text-bakery-text">Contatti</button>
          </div>
        </div>
      )}
    </nav>
  );
}
