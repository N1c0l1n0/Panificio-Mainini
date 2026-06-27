import React, { useState } from 'react';

const productsData = [
  {
    id: 1,
    name: "Pane a Lievito Madre",
    category: "Pane",
    ingredients: "Farina Tipo 1, Acqua, Lievito Madre, Sale Marino.",
    badge: "Lievito Madre",
    image: "/images/hero.png"
  },
  {
    id: 2,
    name: "Pizzette",
    category: "Salato",
    ingredients: "Impasto soffice, pomodoro, mozzarella e tanto sapore.",
    badge: "Sempre calde",
    image: "/images/pizzette.jpg"
  },
  {
    id: 3,
    name: "Brioches",
    category: "Pasticceria",
    ingredients: "Farina, burro, uova, zucchero. Morbidissime.",
    badge: "Produzione propria",
    image: "/images/brioches.jpg"
  },
  {
    id: 4,
    name: "Torta alle Mele",
    category: "Pasticceria",
    ingredients: "Mele fresche, Farina, Burro, Cannella.",
    badge: "Fresco di giornata",
    image: "/images/pastry.png"
  },
  {
    id: 5,
    name: "Espresso Artigianale",
    category: "Caffetteria",
    ingredients: "Miscela 100% Arabica tostata localmente.",
    badge: "Novità",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 6,
    name: "Cappuccino Perfetto",
    category: "Caffetteria",
    ingredients: "Espresso, Latte fresco intero montato a crema.",
    badge: "Il più amato",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=600&auto=format&fit=crop"
  }
];

export default function Products() {
  const [activeTab, setActiveTab] = useState('Pane');
  
  const categories = ['Pane', 'Pasticceria', 'Salato', 'Caffetteria'];
  const filteredProducts = productsData.filter(p => p.category === activeTab);

  return (
    <section id="prodotti" className="py-24 bg-bakery-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-bakery-text mb-4">I Nostri Prodotti</h2>
          <p className="text-gray-600 max-w-2xl mx-auto font-sans">
            Scorpi la nostra selezione di prodotti artigianali, preparati ogni giorno con ingredienti di primissima qualità e tanta passione.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center space-x-2 md:space-x-4 mb-12 flex-wrap gap-y-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeTab === category 
                  ? 'bg-bakery-accent text-white shadow-md' 
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer border border-gray-100">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-bakery-accent shadow-sm">
                  {product.badge}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-bakery-text mb-2 group-hover:text-bakery-accent transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-500 text-sm font-sans line-clamp-2">
                  {product.ingredients}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
