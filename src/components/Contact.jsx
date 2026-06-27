import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      const hour = now.getHours();
      const minute = now.getMinutes();
      const time = hour + minute / 60;
      const day = now.getDay(); // 0 is Sunday
      
      let isOpenNow = false;
      
      if (day === 0) { // Domenica
        isOpenNow = false;
      } else if (day === 1) { // Lunedì
        isOpenNow = time >= 6.75 && time < 12.5;
      } else if (day >= 2 && day <= 5) { // Martedì - Venerdì
        isOpenNow = (time >= 6.75 && time < 12.5) || (time >= 16 && time < 19);
      } else if (day === 6) { // Sabato
        isOpenNow = (time >= 6.75 && time < 12.5) || (time >= 16 && time < 18.5);
      }
      
      setIsOpen(isOpenNow);
    };
    
    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="contatti" className="py-24 bg-bakery-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-bakery-text mb-4">Vieni a Trovarci</h2>
          <p className="text-gray-600 max-w-2xl mx-auto font-sans">
            Siamo aperti dal lunedì al sabato, pronti a deliziarti con i nostri prodotti freschi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100">
          
          {/* Informazioni Contatto */}
          <div className="p-8 md:p-12">
            <div className="flex items-center gap-4 mb-8">
              <h3 className="text-2xl font-serif font-bold text-bakery-text">Orari di Apertura</h3>
              <div className={`px-4 py-1.5 rounded-full text-sm font-semibold flex items-center gap-2 ${isOpen ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                <span className={`w-2 h-2 rounded-full ${isOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></span>
                {isOpen ? 'Aperto Ora' : 'Chiuso'}
              </div>
            </div>

            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <Clock className="text-bakery-accent flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-bakery-text">Lunedì</p>
                  <p className="text-gray-500">06:45 - 12:30</p>
                  <p className="font-semibold text-bakery-text mt-2">Martedì - Venerdì</p>
                  <p className="text-gray-500">06:45 - 12:30 / 16:00 - 19:00</p>
                  <p className="font-semibold text-bakery-text mt-2">Sabato</p>
                  <p className="text-gray-500">06:45 - 12:30 / 16:00 - 18:30</p>
                  <p className="font-semibold text-bakery-text mt-2">Domenica</p>
                  <p className="text-gray-500">Chiuso</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <MapPin className="text-bakery-accent flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-bakery-text">Indirizzo</p>
                  <p className="text-gray-500">Via Cavalier Ambrogio Colombo, 13<br/>21012 Cassano Magnago (VA)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="text-bakery-accent flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-bakery-text">Telefono</p>
                  <p className="text-gray-500">0331 205102</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="text-bakery-accent flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-bakery-text">Email</p>
                  <p className="text-gray-500">ceseranicarla@teletu.it</p>
                </div>
              </div>
            </div>
            
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Panificio+Mainini,+Cassano+Magnago" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-bakery-accent hover:bg-bakery-accent-hover text-white px-8 py-3 rounded-xl transition-all duration-300 font-medium shadow-md w-full md:w-auto text-center"
            >
              Indicazioni Stradali
            </a>
          </div>

          {/* Mappa */}
          <div className="h-96 lg:h-auto min-h-[400px] relative">
            <iframe 
              src="https://maps.google.com/maps?q=Via+Cavalier+Ambrogio+Colombo,+13,+Cassano+Magnago&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
              title="Mappa Posizione Forno"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
