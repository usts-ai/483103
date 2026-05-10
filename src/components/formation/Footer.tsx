import React from 'react';
import { motion } from 'framer-motion';

const social = [
  { name: 'Instagram', href: '#' },
  { name: 'YouTube', href: '#' },
  { name: 'LinkedIn', href: '#' },
] as const;

function SocialGlyph({ name }: { name: (typeof social)[number]['name'] }) {
  const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  if (name === 'Instagram') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" {...stroke} />
        <circle cx="12" cy="12" r="4.2" {...stroke} />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === 'YouTube') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
        <path
          d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"
          {...stroke}
        />
        <path d="M9.75 15.02V8.98L15.5 12l-5.75 3.02z" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
      <path
        d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.1c.5-1 1.8-2.2 3.7-2.2 4 0 4.7 2.6 4.7 6.7V24h-4v-6.6c0-2-.04-4.6-2.8-4.6-2.8 0-3.2 2.2-3.2 4.4V24h-4V8z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-white/50 bg-gradient-to-br from-[#0f172a] via-[#0b1220] to-[#132337] text-white">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-[#87CEFA]/20 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[#66BB6A]/15 blur-3xl"
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <p className="text-lg font-extrabold tracking-tight">Canis Formation</p>
          <p className="text-sm leading-relaxed text-white/70">
            Plateforme privée réservée aux élèves accompagnés par la comportementaliste. Contenus
            hébergés de façon sécurisée, alignés sur votre parcours.
          </p>
          <div className="flex gap-3">
            {social.map((s) => (
              <motion.a
                key={s.name}
                href={s.href}
                whileHover={{ y: -4, scale: 1.08 }}
                whileTap={{ scale: 0.96 }}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/90 transition-colors hover:border-[#FFD700]/50 hover:bg-[#FFD700]/10"
                aria-label={s.name}
              >
                <SocialGlyph name={s.name} />
              </motion.a>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#FFD700]/90">
            Navigation
          </p>
          <ul className="space-y-2 text-sm text-white/75">
            {['Tableau de bord', 'Bibliothèque vidéo', 'Documents PDF', 'Assistance'].map(
              (item) => (
                <li key={item}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 6, color: '#ffffff' }}
                    className="inline-block border-b border-transparent transition-colors hover:border-[#66BB6A]"
                  >
                    {item}
                  </motion.a>
                </li>
              ),
            )}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#87CEFA]/90">
            Légal
          </p>
          <ul className="space-y-2 text-sm text-white/75">
            {['Mentions légales', 'Politique de confidentialité', 'Conditions d’utilisation'].map(
              (item) => (
                <li key={item}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 6 }}
                    className="inline-block border-b border-transparent transition-colors hover:border-[#87CEFA]"
                  >
                    {item}
                  </motion.a>
                </li>
              ),
            )}
          </ul>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
          <p className="text-sm font-bold text-white">Besoin d’aide ?</p>
          <p className="mt-2 text-sm text-white/65">
            Écrivez à l’équipe pour un accès, une ressource manquante ou une question pédagogique.
          </p>
          <motion.a
            href="#"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#66BB6A] to-[#87CEFA] px-4 py-2.5 text-sm font-bold text-[#0f172a] shadow-lg"
          >
            Contacter le support
          </motion.a>
        </div>
      </div>

      <div className="relative border-t border-white/10 py-6 text-center text-xs text-white/45">
        © {new Date().getFullYear()} Canis Formation — démonstration interface élève
      </div>
    </footer>
  );
}
