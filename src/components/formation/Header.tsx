import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const navLinkClass =
  'relative text-sm font-semibold text-[#0f172a]/80 transition-colors hover:text-[#0f172a] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:rounded-full after:bg-[#66BB6A] after:transition-all hover:after:w-full';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-white/40 bg-white/70 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => scrollTo('hero')}
          className="group flex items-center gap-2 text-left"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#87CEFA] to-[#66BB6A] text-lg font-extrabold text-white shadow-lg shadow-[#87CEFA]/40 transition-transform group-hover:scale-105">
            CF
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-xs font-medium uppercase tracking-widest text-[#0f172a]/50">
              Espace privé
            </span>
            <span className="text-sm font-bold text-[#0f172a]">Canis Formation</span>
          </span>
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          <button type="button" className={navLinkClass} onClick={() => scrollTo('stats')}>
            Indicateurs
          </button>
          <button type="button" className={navLinkClass} onClick={() => scrollTo('modules')}>
            Modules
          </button>
          <div
            className="relative"
            onMouseEnter={() => setResourcesOpen(true)}
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <button type="button" className={`${navLinkClass} inline-flex items-center gap-1`}>
              Ressources
              <motion.span animate={{ rotate: resourcesOpen ? 180 : 0 }} className="text-[10px]">
                ▾
              </motion.span>
            </button>
            <AnimatePresence>
              {resourcesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-1/2 top-full z-50 mt-3 w-48 -translate-x-1/2 overflow-hidden rounded-2xl border border-white/60 bg-white/95 p-2 shadow-xl shadow-[#87CEFA]/20 backdrop-blur-xl"
                >
                  <button
                    type="button"
                    onClick={() => scrollTo('ressources')}
                    className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-[#0f172a] transition-colors hover:bg-[#87CEFA]/25"
                  >
                    Vidéos sécurisées
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('ressources')}
                    className="block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-[#0f172a] transition-colors hover:bg-[#87CEFA]/25"
                  >
                    Documents PDF
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button type="button" className={navLinkClass} onClick={() => scrollTo('engagement')}>
            Engagement
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="hidden rounded-full border border-[#FFD700]/60 bg-[#FFD700]/25 px-3 py-1 text-xs font-bold text-[#854d0e] sm:block"
          >
            Session active
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 rounded-2xl border border-white/70 bg-white/80 px-2 py-1 pr-3 shadow-sm"
          >
            <img
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=96&q=80"
              alt="Avatar élève"
              className="h-9 w-9 rounded-xl object-cover"
            />
            <div className="hidden text-left leading-tight sm:block">
              <p className="text-xs font-bold text-[#0f172a]">Camille R.</p>
              <p className="text-[10px] text-[#0f172a]/55">Élève validée</p>
            </div>
          </motion.div>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0f172a]/10 bg-white/90 md:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menu"
          >
            <span className="text-lg">{menuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/50 bg-white/90 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              <button
                type="button"
                className="rounded-xl px-3 py-2 text-left text-sm font-semibold hover:bg-[#87CEFA]/20"
                onClick={() => scrollTo('stats')}
              >
                Indicateurs
              </button>
              <button
                type="button"
                className="rounded-xl px-3 py-2 text-left text-sm font-semibold hover:bg-[#87CEFA]/20"
                onClick={() => scrollTo('modules')}
              >
                Modules
              </button>
              <button
                type="button"
                className="rounded-xl px-3 py-2 text-left text-sm font-semibold hover:bg-[#87CEFA]/20"
                onClick={() => scrollTo('ressources')}
              >
                Ressources
              </button>
              <button
                type="button"
                className="rounded-xl px-3 py-2 text-left text-sm font-semibold hover:bg-[#87CEFA]/20"
                onClick={() => scrollTo('engagement')}
              >
                Engagement
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
