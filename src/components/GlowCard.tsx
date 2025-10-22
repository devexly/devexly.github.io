import { motion } from 'framer-motion';
import { ReactNode } from 'react';

type GlowCardProps = {
  children: ReactNode;
  delay?: number;
};

export const GlowCard = ({ children, delay = 0 }: GlowCardProps) => (
  <motion.div
    initial={{ y: 32, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true, margin: '-100px' }}
    transition={{ duration: 0.6, delay }}
    className="relative overflow-hidden rounded-3xl border border-white/5 bg-white/3 px-8 py-10 backdrop-blur-xl before:absolute before:inset-[-1px] before:-z-10 before:rounded-[inherit] before:bg-[linear-gradient(120deg,rgba(71,240,255,0.18),rgba(17,249,156,0.12),rgba(117,41,255,0.16))] before:opacity-70 before:blur-xl before:content-['']"
  >
    <div className="pointer-events-none absolute inset-0 rounded-[inherit] border border-white/10" />
    <div className="relative z-10 text-slate-100">{children}</div>
  </motion.div>
);
