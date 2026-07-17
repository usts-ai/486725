import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Products from '../components/Products';
import Hours from '../components/Hours';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#1C1C1C] overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <Hours />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
