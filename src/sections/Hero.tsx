import { motion } from 'framer-motion';

import { PrimaryButton } from '../components/PrimaryButton';
import { IconArrowBend } from '../components/Icons';

export const Hero = () => (
  <section id="top" className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 pb-32 pt-36">
    <motion.div
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="flex flex-col gap-12"
    >
      <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-slate-200/80 backdrop-blur-xl">
        <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-sharded-accent shadow-glow-soft" />
        Empowering blockchain ecosystems
      </div>

      <div className="flex flex-col gap-6">
        <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
          Software that makes protocols usable
        </h1>
        <p className="max-w-2xl text-lg text-slate-200/80">
          Devexly connects users, developers, and organizations by building exactly what ecosystems needs:
          from core integrations to docs that convert curiosity into committed builders
        </p>
      </div>

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
        <PrimaryButton href="#connect">Launch a mandate</PrimaryButton>
      </div>
    </motion.div>
  </section>
);
