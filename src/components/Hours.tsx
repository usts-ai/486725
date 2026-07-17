import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { hours, bakery } from '../data/mockData';

const Hours: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <section
      id="horaires"
      ref={ref}
      className="relative bg-[#FAF3E0] py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="font-[Outfit] text-[#8B0000] text-xs sm:text-sm tracking-[0.3em] uppercase mb-4">
              Horaires & lieu
            </p>
            <h2 className="font-[Syne] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1C1C1C] leading-tight">
              Venez nous retrouver
            </h2>
            <p className="mt-5 font-[Outfit] text-[#1C1C1C]/65 text-base leading-relaxed max-w-md">
              Notre boutique vous accueille sept jours sur sept. Le pain sort
              du four dès l&apos;ouverture.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 flex-shrink-0 bg-[#1C1C1C] flex items-center justify-center group-hover:bg-[#8B0000] transition-colors duration-300">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFDB58" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <p className="font-[Syne] font-semibold text-[#1C1C1C]">Adresse</p>
                  <p className="font-[Outfit] text-sm text-[#1C1C1C]/65 mt-0.5">{bakery.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 flex-shrink-0 bg-[#1C1C1C] flex items-center justify-center group-hover:bg-[#8B0000] transition-colors duration-300">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFDB58" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <div>
                  <p className="font-[Syne] font-semibold text-[#1C1C1C]">Téléphone</p>
                  <p className="font-[Outfit] text-sm text-[#1C1C1C]/65 mt-0.5">{bakery.phone}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="bg-[#1C1C1C] p-6 sm:p-8 lg:p-10"
          >
            <h3 className="font-[Syne] text-xl sm:text-2xl font-bold text-[#FAF3E0] mb-6">
              Ouverture
            </h3>
            <ul className="space-y-0">
              {hours.map((h, i) => (
                <motion.li
                  key={h.day}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.4 }}
                  className={`flex justify-between items-center py-3.5 border-b border-[#FAF3E0]/10 last:border-0 group hover:bg-[#FAF3E0]/5 px-2 -mx-2 transition-colors duration-300 ${
                    h.day === 'Dimanche' ? 'text-[#FFDB58]' : ''
                  }`}
                >
                  <span className="font-[Outfit] text-sm sm:text-base text-[#FAF3E0]/90 group-hover:text-[#FFDB58] transition-colors">
                    {h.day}
                  </span>
                  <span className="font-[Outfit] text-sm sm:text-base font-medium text-[#FAF3E0]/70 group-hover:text-[#FFDB58] transition-colors">
                    {h.time}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hours;
