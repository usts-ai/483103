import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MODULE_LABELS, MOCK_RESOURCES, ModuleId, ResourceItem } from '../../data/formationMock';

function filterResources(module: ModuleId): ResourceItem[] {
  if (module === 'all') return MOCK_RESOURCES;
  return MOCK_RESOURCES.filter((r) => r.module === module);
}

type Props = {
  activeModule: ModuleId;
};

export function ResourceGrid({ activeModule }: Props) {
  const items = filterResources(activeModule);

  return (
    <section id="ressources" className="mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0f172a] sm:text-3xl">
            Vidéos et documents
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#0f172a]/65">
            Lecteur sécurisé simulé : les actions sont purement visuelles. Les vignettes proviennent
            de banques libres de droits.
          </p>
        </div>
      </div>

      <motion.ul layout className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <motion.li
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -10 }}
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              className="group relative overflow-hidden rounded-3xl border border-white/80 bg-white/75 shadow-xl shadow-[#87CEFA]/10 backdrop-blur-xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <motion.img
                  src={item.thumb}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/75 via-transparent to-transparent opacity-90" />
                <div className="absolute left-3 top-3 flex gap-2">
                  <span className="rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur-md">
                    {item.type === 'video' ? 'Vidéo' : 'PDF'}
                  </span>
                  <span className="rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-bold text-[#0f172a]">
                    {MODULE_LABELS[item.module]}
                  </span>
                </div>
                {item.type === 'video' && (
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={false}
                  >
                    <motion.div
                      whileHover={{ scale: 1.08 }}
                      className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-white/25 text-xl text-white backdrop-blur-md"
                    >
                      ▶
                    </motion.div>
                  </motion.div>
                )}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-semibold text-white/90">
                  <span>{item.type === 'video' ? item.duration : `${item.pages} pages`}</span>
                  <span className="rounded-full bg-[#FFD700]/90 px-2 py-0.5 text-[10px] font-bold text-[#713f12]">
                    {item.progress}% vu
                  </span>
                </div>
              </div>
              <div className="space-y-3 p-4">
                <h3 className="text-base font-bold leading-snug text-[#0f172a]">{item.title}</h3>
                <div className="h-1.5 overflow-hidden rounded-full bg-[#0f172a]/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#66BB6A] to-[#87CEFA]"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full rounded-2xl border border-[#0f172a]/10 bg-[#0f172a]/[0.03] py-2.5 text-sm font-bold text-[#0f172a] transition-colors hover:bg-[#0f172a] hover:text-white"
                >
                  {item.type === 'video' ? 'Lancer la lecture protégée' : 'Ouvrir le PDF'}
                </motion.button>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
