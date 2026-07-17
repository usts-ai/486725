import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { bakery, navLinks } from '../data/mockData';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#1C1C1C]/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <button
          type="button"
          onClick={() => scrollTo('accueil')}
          className="group flex flex-col items-start"
        >
          <span className="font-[Syne] text-xl sm:text-2xl font-bold tracking-tight text-[#FAF3E0] group-hover:text-[#FFDB58] transition-colors duration-300">
            {bakery.name}
          </span>
          <span className="text-[10px] sm:text-xs tracking-[0.25em] uppercase text-[#FFDB58]/80">
            Boulangerie artisanale
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollTo(link.id)}
              className="relative font-[Outfit] text-sm text-[#FAF3E0]/85 hover:text-[#FFDB58] transition-colors duration-300 py-1 group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#FFDB58] group-hover:w-full transition-all duration-300" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="ml-2 px-5 py-2.5 bg-[#8B0000] text-[#FAF3E0] text-sm font-medium rounded-sm hover:bg-[#FFDB58] hover:text-[#1C1C1C] transition-all duration-300"
          >
            Nous écrire
          </button>
        </nav>

        <button
          type="button"
          aria-label="Menu"
          onClick={() => setOpen(!open)}
          className="lg:hidden flex flex-col gap-1.5 p-2"
        >
          <motion.span
            animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-[#FAF3E0]"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="block w-6 h-0.5 bg-[#FAF3E0]"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-[#FAF3E0]"
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:hidden overflow-hidden bg-[#1C1C1C]/98 border-t border-[#FAF3E0]/10"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.id}
                  type="button"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => scrollTo(link.id)}
                  className="text-left font-[Syne] text-lg text-[#FAF3E0] hover:text-[#FFDB58] transition-colors"
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
