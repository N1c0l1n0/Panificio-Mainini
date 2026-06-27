import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-bakery-bg font-sans selection:bg-bakery-accent selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Products />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
