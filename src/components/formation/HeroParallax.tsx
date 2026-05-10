import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const titleWords = ['Votre', 'espace', 'de', 'formation', 'canine', 'sécurisé'];

export function HeroParallax() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const yFloat = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0.15]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative isolate min-h-[78vh] overflow-hidden px-4 pb-16 pt-10 sm:px-6 lg:px-8"
    >
      <motion.div style={{ y: yBg }} className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 scale-110 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=2000&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#87CEFA]/92 via-white/80 to-[#66BB6A]/55" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,215,0,0.35),transparent_45%)]" />
      </motion.div>

      <motion.div style={{ opacity, y: yFloat }} className="relative mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0f172a]/70 backdrop-blur-md"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#66BB6A]" />
          Accès contrôlé — contenus synchronisés
        </motion.p>

        <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight text-[#0f172a] sm:text-5xl lg:text-6xl">
          {titleWords.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 36, rotateX: -25 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                delay: 0.15 + i * 0.06,
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mr-[0.35em] inline-block origin-left"
              style={{ perspective: 800 }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.55 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-[#0f172a]/75 sm:text-lg"
        >
          Visionnez des modules vidéo protégés et consultez vos fiches PDF depuis un tableau de
          bord pensé pour la clarté. Filtrage par thématique, progression lisible, expérience fluide
          sur mobile comme sur bureau.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => document.getElementById('ressources')?.scrollIntoView({ behavior: 'smooth' })}
            className="rounded-2xl bg-[#0f172a] px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#0f172a]/25"
          >
            Ouvrir les ressources
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => document.getElementById('engagement')?.scrollIntoView({ behavior: 'smooth' })}
            className="rounded-2xl border-2 border-[#0f172a]/15 bg-white/60 px-7 py-3.5 text-sm font-bold text-[#0f172a] backdrop-blur-md"
          >
            Voir mon engagement
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="mt-14 grid gap-4 sm:grid-cols-3"
        >
          {[
            { k: 'Lecture DRM', v: 'Flux sécurisé' },
            { k: 'Sources', v: 'Intégration Drive' },
            { k: 'Validation', v: 'Compte approuvé' },
          ].map((item, idx) => (
            <motion.div
              key={item.k}
              whileHover={{ y: -6, rotate: idx % 2 === 0 ? -0.8 : 0.8 }}
              className="rounded-2xl border border-white/70 bg-white/55 p-4 shadow-lg shadow-[#87CEFA]/15 backdrop-blur-xl"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#66BB6A]">{item.k}</p>
              <p className="mt-1 text-sm font-semibold text-[#0f172a]">{item.v}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
