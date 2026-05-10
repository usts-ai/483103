import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Parcours complété', value: '64%', accent: 'from-[#87CEFA] to-[#40a8e8]' },
  { label: 'Temps visionné (7 j.)', value: '3 h 20', accent: 'from-[#66BB6A] to-[#4ade80]' },
  { label: 'PDF consultés', value: '8 / 12', accent: 'from-[#FFD700] to-[#f59e0b]' },
];

export function StatsRow() {
  return (
    <section id="stats" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#0f172a] sm:text-3xl">
            Indicateurs personnalisés
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[#0f172a]/65 sm:text-base">
            Aperçu fictif de votre progression : les valeurs servent uniquement à illustrer
            l’interface.
          </p>
        </div>
        <span className="rounded-full bg-[#66BB6A]/15 px-3 py-1 text-xs font-bold text-[#166534]">
          Mise à jour instantanée (démo)
        </span>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="group relative overflow-hidden rounded-3xl border border-white/80 bg-white/70 p-6 shadow-xl shadow-[#87CEFA]/10 backdrop-blur-xl"
          >
            <div
              className={`absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br ${s.accent} opacity-40 blur-2xl transition-opacity group-hover:opacity-70`}
            />
            <p className="text-xs font-bold uppercase tracking-wider text-[#0f172a]/50">
              {s.label}
            </p>
            <p className="mt-3 text-3xl font-black tabular-nums text-[#0f172a]">{s.value}</p>
            <motion.div
              className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#0f172a]/10"
              initial={false}
            >
              <motion.div
                className={`h-full rounded-full bg-gradient-to-r ${s.accent}`}
                initial={{ width: 0 }}
                whileInView={{ width: `${60 + i * 12}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
