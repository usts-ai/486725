import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { bakery, images } from '../data/mockData';

const Contact: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [sent, setSent] = useState(false);

  return (
    <section
      id="contact"
      ref={ref}
      className="relative bg-[#1C1C1C] py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-0 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative hidden lg:block min-h-[520px]"
          >
            <img
              src={images.contact}
              alt="Pâtisserie artisanale"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#1C1C1C]/40" />
            <div className="absolute bottom-8 left-8 right-8">
              <p className="font-[Syne] text-2xl text-[#FAF3E0] font-semibold">
                Une question ? Une commande spéciale ?
              </p>
              <p className="mt-2 font-[Outfit] text-sm text-[#FAF3E0]/70">
                Écrivez-nous, nous vous répondons sous 24 h.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="bg-[#FAF3E0] p-6 sm:p-10 lg:p-12"
          >
            <p className="font-[Outfit] text-[#8B0000] text-xs sm:text-sm tracking-[0.3em] uppercase mb-3">
              Contact
            </p>
            <h2 className="font-[Syne] text-3xl sm:text-4xl font-bold text-[#1C1C1C]">
              Parlons pain
            </h2>
            <p className="mt-3 font-[Outfit] text-sm text-[#1C1C1C]/60 mb-8">
              {bakery.email} · {bakery.phone}
            </p>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-16 text-center"
              >
                <div className="w-16 h-16 mx-auto bg-[#FFDB58] flex items-center justify-center mb-4">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1C1C1C" strokeWidth="2.5">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <p className="font-[Syne] text-xl font-semibold text-[#1C1C1C]">
                  Message envoyé
                </p>
                <p className="mt-2 font-[Outfit] text-sm text-[#1C1C1C]/60">
                  Merci ! Nous vous répondrons très bientôt.
                </p>
              </motion.div>
            ) : (
              <form
                className="space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="nom" className="block font-[Outfit] text-xs tracking-wide uppercase text-[#1C1C1C]/50 mb-2">
                      Nom
                    </label>
                    <input
                      id="nom"
                      type="text"
                      placeholder="Votre nom"
                      className="w-full bg-transparent border-b-2 border-[#1C1C1C]/20 focus:border-[#8B0000] outline-none py-2.5 font-[Outfit] text-[#1C1C1C] placeholder:text-[#1C1C1C]/35 transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block font-[Outfit] text-xs tracking-wide uppercase text-[#1C1C1C]/50 mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="vous@exemple.fr"
                      className="w-full bg-transparent border-b-2 border-[#1C1C1C]/20 focus:border-[#8B0000] outline-none py-2.5 font-[Outfit] text-[#1C1C1C] placeholder:text-[#1C1C1C]/35 transition-colors duration-300"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="sujet" className="block font-[Outfit] text-xs tracking-wide uppercase text-[#1C1C1C]/50 mb-2">
                    Sujet
                  </label>
                  <input
                    id="sujet"
                    type="text"
                    placeholder="Commande, renseignement..."
                    className="w-full bg-transparent border-b-2 border-[#1C1C1C]/20 focus:border-[#8B0000] outline-none py-2.5 font-[Outfit] text-[#1C1C1C] placeholder:text-[#1C1C1C]/35 transition-colors duration-300"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block font-[Outfit] text-xs tracking-wide uppercase text-[#1C1C1C]/50 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Votre message..."
                    className="w-full bg-transparent border-b-2 border-[#1C1C1C]/20 focus:border-[#8B0000] outline-none py-2.5 font-[Outfit] text-[#1C1C1C] placeholder:text-[#1C1C1C]/35 transition-colors duration-300 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto mt-2 px-8 py-3.5 bg-[#8B0000] text-[#FAF3E0] font-[Outfit] font-semibold text-sm tracking-wide hover:bg-[#1C1C1C] hover:scale-[1.02] transition-all duration-300"
                >
                  Envoyer le message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
