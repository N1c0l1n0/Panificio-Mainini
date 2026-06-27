import React from 'react';

export default function About() {
  return (
    <section id="chi-siamo" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-square">
              <img 
                src="/images/baker.png" 
                alt="Il mastro panettiere" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Elemento decorativo */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-bakery-bg rounded-full -z-10 hidden md:block"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 border-4 border-bakery-accent/20 rounded-full -z-10 hidden md:block"></div>
          </div>
          
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-bakery-text mb-6">
              La nostra <span className="text-bakery-accent">Filosofia</span>
            </h2>
            <div className="space-y-6 text-gray-600 font-sans text-lg">
              <p>
                Crediamo nel tempo. Il tempo necessario affinché il lievito madre maturi, il tempo per far riposare l'impasto, il tempo per una cottura perfetta e croccante.
              </p>
              <p>
                Nel nostro laboratorio artigianale, ogni pagnotta viene lavorata a mano con passione e dedizione. Selezioniamo solo le migliori farine locali a chilometro zero, collaborando direttamente con i mulini del territorio per garantire una filiera corta e sostenibile.
              </p>
              <p className="font-medium text-bakery-text">
                Non usiamo scorciatoie, né additivi chimici. Solo farina, acqua, sale e tanta, tanta pazienza.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-8 border-t border-gray-100 pt-10">
              <div>
                <h4 className="text-3xl font-serif font-bold text-bakery-accent mb-2">100%</h4>
                <p className="text-gray-500 font-medium">Lievito Madre</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif font-bold text-bakery-accent mb-2">Km 0</h4>
                <p className="text-gray-500 font-medium">Farine Locali</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
