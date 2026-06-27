import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-bakery-text text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          <div className="lg:col-span-1">
            <h3 className="font-serif text-2xl font-bold text-white mb-6">Panificio Mainini</h3>
            <p className="text-gray-400 font-sans mb-6">
              Portiamo sulle vostre tavole il sapore autentico della tradizione artigianale, ogni singolo giorno.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/panificiomainini?locale=it_IT" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-bakery-accent transition-colors duration-300">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xl font-bold text-white mb-6">Link Rapidi</h4>
            <ul className="space-y-3 font-sans text-gray-400">
              <li><a href="#chi-siamo" className="hover:text-bakery-accent transition-colors">Chi Siamo</a></li>
              <li><a href="#prodotti" className="hover:text-bakery-accent transition-colors">I Nostri Prodotti</a></li>
              <li><a href="#contatti" className="hover:text-bakery-accent transition-colors">Contatti e Orari</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl font-bold text-white mb-6">Legal</h4>
            <ul className="space-y-3 font-sans text-gray-400">
              <li><a href="#" className="hover:text-bakery-accent transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-bakery-accent transition-colors">Termini di Servizio</a></li>
              <li><a href="#" className="hover:text-bakery-accent transition-colors">Cookie Policy</a></li>
            </ul>
          </div>



        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm font-sans">
          <p>&copy; {new Date().getFullYear()} Panificio Mainini. Tutti i diritti riservati.</p>
          <p>Fatto con <span className="text-bakery-accent">♥</span> per il buon pane.</p>
        </div>
      </div>
    </footer>
  );
}
