import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ModuleId } from '../data/formationMock';
import { EngagementChart } from '../components/formation/EngagementChart';
import { Footer } from '../components/formation/Footer';
import { Header } from '../components/formation/Header';
import { HeroParallax } from '../components/formation/HeroParallax';
import { ModuleFilter } from '../components/formation/ModuleFilter';
import { ResourceGrid } from '../components/formation/ResourceGrid';
import { StatsRow } from '../components/formation/StatsRow';

export default function FormationEleveDashboard() {
  const [module, setModule] = useState<ModuleId>('all');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-gradient-to-b from-[#e8f6ff] via-white to-[#f0fff4]"
    >
      <Header />
      <main>
        <HeroParallax />
        <StatsRow />
        <ModuleFilter active={module} onChange={setModule} />
        <ResourceGrid activeModule={module} />
        <EngagementChart />
      </main>
      <Footer />
    </motion.div>
  );
}
