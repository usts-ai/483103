import React from 'react';
import { motion } from 'framer-motion';
import { MODULE_LABELS, ModuleId } from '../../data/formationMock';

const chips: { id: ModuleId; label: string }[] = [
  { id: 'all', label: 'Tous les modules' },
  { id: 'comportement', label: MODULE_LABELS.comportement },
  { id: 'socialisation', label: MODULE_LABELS.socialisation },
  { id: 'travail', label: MODULE_LABELS.travail },
];

type Props = {
  active: ModuleId;
  onChange: (id: ModuleId) => void;
};

export function ModuleFilter({ active, onChange }: Props) {
  return (
    <section id="modules" className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <motion.h2
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-xl font-extrabold text-[#0f172a] sm:text-2xl"
      >
        Filtrer par module
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-2 text-sm text-[#0f172a]/65"
      >
        Sélectionnez une thématique pour réorganiser la grille ci-dessous.
      </motion.p>
      <div className="mt-6 flex flex-wrap gap-2">
        {chips.map((c, i) => {
          const isOn = active === c.id;
          return (
            <motion.button
              key={c.id}
              type="button"
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onChange(c.id)}
              className={`relative overflow-hidden rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                isOn
                  ? 'text-[#0f172a]'
                  : 'border border-[#0f172a]/10 bg-white/60 text-[#0f172a]/70 backdrop-blur-md'
              }`}
            >
              {isOn && (
                <motion.span
                  layoutId="moduleChip"
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#87CEFA] via-white to-[#66BB6A] shadow-md"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{c.label}</span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
