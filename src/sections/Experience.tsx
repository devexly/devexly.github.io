import { motion } from 'framer-motion';

import { experienceHighlights } from '../content';
import { GlowCard } from '../components/GlowCard';

export const Experience = () => (
  <section id="experience" className="relative mx-auto max-w-6xl px-6 pb-24">
    <div className="mb-12 flex flex-col gap-4">
      <motion.h2
        initial={{ y: 24, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-semibold text-white sm:text-4xl"
      >
        Ecosystem-grade experience: our cases
      </motion.h2>
      <motion.p
        initial={{ y: 24, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="max-w-3xl text-base text-slate-200/75 sm:text-lg"
      >
        Practical track record across protocol integrations, developer products, and core contributions
      </motion.p>
    </div>

    <div className="grid gap-6 md:grid-cols-2">
      {experienceHighlights.map((item, index) => (
        <GlowCard delay={0.1 * index} key={item.title}>
          <div className="flex flex-col gap-3">
            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
            <p className="text-base text-slate-200/75">{item.description}</p>
          </div>
        </GlowCard>
      ))}
    </div>
  </section>
);
