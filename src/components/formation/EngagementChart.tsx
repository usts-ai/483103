import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { WEEKLY_ENGAGEMENT } from '../../data/formationMock';

const maxVal = Math.max(...WEEKLY_ENGAGEMENT.map((d) => d.value));

export function EngagementChart() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="engagement"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-8"
      >
        <h2 className="text-2xl font-extrabold text-[#0f172a] sm:text-3xl">
          Engagement hebdomadaire
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[#0f172a]/65">
          Graphique interactif de démonstration : survolez les barres pour accentuer la lecture.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="rounded-[2rem] border border-white/80 bg-white/70 p-6 shadow-2xl shadow-[#87CEFA]/15 backdrop-blur-xl sm:p-8"
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-1 items-end justify-between gap-2 sm:gap-3">
            {WEEKLY_ENGAGEMENT.map((d, i) => {
              const h = (d.value / maxVal) * 100;
              const active = hovered === i;
              return (
                <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
                  <motion.div
                    className="relative flex w-full max-w-[52px] flex-col justify-end sm:max-w-none"
                    style={{ height: 160 }}
                    onMouseEnter={() => setHovered(i)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    <motion.span
                      layout
                      className="absolute -top-8 left-1/2 z-10 -translate-x-1/2 rounded-lg bg-[#0f172a] px-2 py-1 text-[10px] font-bold text-white shadow-lg"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{
                        opacity: active ? 1 : 0,
                        y: active ? 0 : 6,
                      }}
                    >
                      {d.value}%
                    </motion.span>
                    <motion.div
                      className="w-full rounded-t-2xl bg-gradient-to-t from-[#66BB6A] via-[#87CEFA] to-[#FFD700] shadow-inner"
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      viewport={{ once: true }}
                      animate={{
                        scaleY: active ? 1.06 : 1,
                        filter: active ? 'brightness(1.08)' : 'brightness(1)',
                      }}
                      transition={{
                        height: { delay: 0.05 * i, duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                        scaleY: { type: 'spring', stiffness: 320, damping: 22 },
                      }}
                      style={{ originY: 1 }}
                    />
                  </motion.div>
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[#0f172a]/45">
                    {d.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="lg:w-72">
            <div className="rounded-2xl border border-[#0f172a]/10 bg-[#0f172a]/[0.03] p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#66BB6A]">
                Synthèse
              </p>
              <p className="mt-3 text-3xl font-black text-[#0f172a]">+18 %</p>
              <p className="mt-1 text-sm text-[#0f172a]/60">
                Progression fictive par rapport à la semaine précédente.
              </p>
              <div className="mt-4 flex gap-2">
                {['Vue 7 j.', 'Vue 30 j.'].map((label, idx) => (
                  <motion.span
                    key={label}
                    whileHover={{ scale: 1.04 }}
                    className={`cursor-default rounded-full px-3 py-1 text-[11px] font-bold ${
                      idx === 0
                        ? 'bg-[#0f172a] text-white'
                        : 'border border-[#0f172a]/15 bg-white/70 text-[#0f172a]/65'
                    }`}
                  >
                    {label}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
