import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { products, categories } from '../data/mockData';

const Products: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [active, setActive] = useState('Tous');

  const filtered =
    active === 'Tous'
      ? products
      : products.filter((p) => p.category === active);

  return (
    <section
      id="produits"
      ref={ref}
      className="relative bg-[#1C1C1C] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: 'radial-gradient(#FFDB58 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-[Outfit] text-[#FFDB58] text-xs sm:text-sm tracking-[0.3em] uppercase mb-4">
            Catalogue
          </p>
          <h2 className="font-[Syne] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FAF3E0]">
            Nos créations du jour
          </h2>
          <p className="mt-4 font-[Outfit] text-[#FAF3E0]/60 text-sm sm:text-base">
            Sélection artisanale, cuite chaque matin avec passion.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-10 sm:mt-12 flex flex-wrap justify-center gap-2 sm:gap-3"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`px-4 sm:px-5 py-2 text-xs sm:text-sm font-[Outfit] tracking-wide transition-all duration-300 ${
                active === cat
                  ? 'bg-[#FFDB58] text-[#1C1C1C] font-semibold'
                  : 'bg-transparent text-[#FAF3E0]/70 border border-[#FAF3E0]/20 hover:border-[#FFDB58] hover:text-[#FFDB58]'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <motion.div
          layout
          className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="group relative overflow-hidden bg-[#2a2a2a] cursor-pointer"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-[#1C1C1C]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />
                  <span className="absolute top-3 left-3 text-[10px] tracking-widest uppercase bg-[#8B0000] text-[#FAF3E0] px-2.5 py-1 font-[Outfit]">
                    {product.category}
                  </span>
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 sm:translate-y-2 sm:group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-[Syne] text-lg sm:text-xl font-semibold text-[#FAF3E0]">
                      {product.name}
                    </h3>
                    <p className="mt-1 font-[Outfit] text-xs sm:text-sm text-[#FAF3E0]/60 line-clamp-2 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                      {product.description}
                    </p>
                    <p className="mt-3 font-[Outfit] text-[#FFDB58] font-semibold text-base">
                      {product.price}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
