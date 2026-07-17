import React from 'react';
import { motion } from 'framer-motion';
import { bakery, navLinks, socials } from '../data/mockData';

const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative bg-[#141414] text-[#FAF3E0] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFDB58]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="sm:col-span-2 lg:col-span-1"
          >
            <p className="font-[Syne] text-2xl font-bold text-[#FFDB58]">{bakery.name}</p>
            <p className="mt-3 font-[Outfit] text-sm text-[#FAF3E0]/55 leading-relaxed max-w-xs">
              Boulangerie artisanale parisienne. Pain, viennoiseries et
              pâtisseries cuits avec amour chaque jour.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="font-[Syne] text-sm font-semibold tracking-wider uppercase text-[#FFDB58] mb-4">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="font-[Outfit] text-sm text-[#FAF3E0]/60 hover:text-[#FFDB58] hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="font-[Syne] text-sm font-semibold tracking-wider uppercase text-[#FFDB58] mb-4">
              Contact
            </p>
            <ul className="space-y-2.5 font-[Outfit] text-sm text-[#FAF3E0]/60">
              <li className="hover:text-[#FFDB58] transition-colors duration-300 cursor-default">
                {bakery.address}
              </li>
              <li className="hover:text-[#FFDB58] transition-colors duration-300 cursor-default">
                {bakery.phone}
              </li>
              <li className="hover:text-[#FFDB58] transition-colors duration-300 cursor-default">
                {bakery.email}
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="font-[Syne] text-sm font-semibold tracking-wider uppercase text-[#FFDB58] mb-4">
              Réseaux
            </p>
            <div className="flex flex-wrap gap-3">
              {socials.map((s) => (
                <button
                  key={s.name}
                  type="button"
                  className="group relative px-4 py-2 border border-[#FAF3E0]/15 font-[Outfit] text-xs tracking-wide text-[#FAF3E0]/70 hover:border-[#FFDB58] hover:text-[#FFDB58] hover:bg-[#FFDB58]/5 transition-all duration-300"
                >
                  {s.name}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#FAF3E0]/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-[Outfit] text-xs text-[#FAF3E0]/40">
            © {new Date().getFullYear()} {bakery.name}. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            {['Mentions légales', 'Confidentialité', 'Cookies'].map((item) => (
              <button
                key={item}
                type="button"
                className="font-[Outfit] text-xs text-[#FAF3E0]/40 hover:text-[#FFDB58] transition-colors duration-300"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
