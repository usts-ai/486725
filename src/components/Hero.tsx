import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { bakery, images } from '../data/mockData';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 180]);
  const bgY = useTransform(scrollY, [0, 600], [0, 80]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 600], [1, 1.15]);

  return (
    <section
      id="accueil"
      className="relative h-[100svh] min-h-[560px] overflow-hidden flex items-end sm:items-center"
    >
      <motion.div style={{ y: bgY, scale }} className="absolute inset-0">
        <img
          src={images.hero}
          alt="Intérieur de la boulangerie Maison Dorée"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-[#1C1C1C]/55 to-[#1C1C1C]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1C1C]/70 via-transparent to-transparent" />
      </motion.div>

      <motion.div
        style={{ opacity, y }}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-0 pt-28"
      >
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-[Outfit] text-[#FFDB58] text-xs sm:text-sm tracking-[0.35em] uppercase mb-4 sm:mb-6"
        >
          Paris · Depuis 1987
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-[Syne] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[#FAF3E0] leading-[0.95] max-w-4xl"
        >
          {bakery.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-5 sm:mt-6 font-[Outfit] text-base sm:text-xl text-[#FAF3E0]/80 max-w-md"
        >
          {bakery.tagline}. Pain chaud, viennoiseries dorées et douceurs du jour.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4"
        >
          <a
            href="#produits"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('produits')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex justify-center items-center px-7 py-3.5 bg-[#FFDB58] text-[#1C1C1C] font-[Outfit] font-semibold text-sm tracking-wide hover:bg-[#FAF3E0] transition-all duration-300 hover:scale-[1.02]"
          >
            Découvrir nos créations
          </a>
          <a
            href="#histoire"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('histoire')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex justify-center items-center px-7 py-3.5 border border-[#FAF3E0]/40 text-[#FAF3E0] font-[Outfit] text-sm tracking-wide hover:border-[#FFDB58] hover:text-[#FFDB58] transition-all duration-300"
          >
            Notre histoire
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#FAF3E0]/50 font-[Outfit]">
          Défiler
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="w-px h-10 bg-gradient-to-b from-[#FFDB58] to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
