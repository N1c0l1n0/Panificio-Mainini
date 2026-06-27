import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/bancone.jpg" 
          alt="Bancone con i nostri prodotti freschi" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center md:text-left pt-20">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight mb-6 drop-shadow-md">
            Il profumo della tradizione, ogni mattina.
          </h1>
          <p className="text-lg md:text-xl text-gray-100 mb-10 font-sans drop-shadow">
            Lievito madre, farine locali macinate a pietra e una passione che si tramanda di generazione in generazione. Il vero sapore del pane artigianale.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button 
              onClick={() => document.getElementById('prodotti').scrollIntoView({ behavior: 'smooth' })}
              className="bg-bakery-accent hover:bg-bakery-accent-hover text-white px-8 py-4 rounded-xl transition-all duration-300 font-medium flex items-center justify-center gap-2 shadow-lg"
            >
              Scopri i Prodotti
              <ArrowRight size={20} />
            </button>
            <button 
              onClick={() => document.getElementById('chi-siamo').scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-xl transition-all duration-300 font-medium shadow-lg"
            >
              La nostra Storia
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
