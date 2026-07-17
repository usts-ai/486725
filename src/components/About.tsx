import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { images, values } from '../data/mockData';

const About: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      id="histoire"
      ref={ref}
      className="relative bg-[#FAF3E0] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFDB58]/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#8B0000]/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative overflow-hidden aspect-[4/5] sm:aspect-[5/6]">
              <motion.img
                initial={{ scale: 1.2 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                src={images.about}
                alt="Pains artisanaux frais"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-[#1C1C1C]/10" />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="absolute -bottom-6 -right-2 sm:right-6 bg-[#1C1C1C] text-[#FAF3E0] px-6 py-5 sm:px-8 sm:py-6 max-w-[200px]"
            >
              <p className="font-[Syne] text-3xl sm:text-4xl font-bold text-[#FFDB58]">38</p>
              <p className="font-[Outfit] text-xs sm:text-sm mt-1 text-[#FAF3E0]/70">
                années de passion boulangère
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-[Outfit] text-[#8B0000] text-xs sm:text-sm tracking-[0.3em] uppercase mb-4">
              Notre histoire
            </p>
            <h2 className="font-[Syne] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1C1C] leading-tight">
              Une maison où le temps ralentit
            </h2>
            <p className="mt-6 font-[Outfit] text-[#1C1C1C]/75 text-base sm:text-lg leading-relaxed">
              Fondée en 1987 au cœur de Paris, Maison Dorée perpétue l&apos;art
              ancestral du pain. Chaque matin, nos artisans allument les fours
              avant l&apos;aube pour offrir des créations qui sentent le blé,
              le beurre et le feu de bois.
            </p>
            <p className="mt-4 font-[Outfit] text-[#1C1C1C]/65 text-sm sm:text-base leading-relaxed">
              Ici, pas de compromis : farines sélectionnées, fermentation lente
              et un geste précis transmis de maître à apprenti.
            </p>

            <div className="mt-10 grid gap-6">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.35 + i * 0.12, duration: 0.6 }}
                  className="group flex gap-4 items-start border-l-2 border-[#FFDB58] pl-5 hover:border-[#8B0000] transition-colors duration-300"
                >
                  <div>
                    <h3 className="font-[Syne] text-lg font-semibold text-[#1C1C1C] group-hover:text-[#8B0000] transition-colors">
                      {v.title}
                    </h3>
                    <p className="mt-1 font-[Outfit] text-sm text-[#1C1C1C]/65 leading-relaxed">
                      {v.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-20 sm:mt-28 relative overflow-hidden aspect-[21/9] min-h-[180px]"
        >
          <img
            src={images.ambiance}
            alt="Ambiance chaleureuse de la boulangerie"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#1C1C1C]/45 flex items-center justify-center px-4">
            <p className="font-[Syne] text-2xl sm:text-3xl md:text-4xl text-[#FAF3E0] text-center max-w-2xl italic font-medium">
              « Le pain n&apos;est pas un produit. C&apos;est une promesse. »
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
