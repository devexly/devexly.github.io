import { motion } from 'framer-motion';

import { PrimaryButton } from '../components/PrimaryButton';
import { IconPaperPlane, IconTelegram } from '../components/Icons';

export const Connect = () => (
  <section id="connect" className="relative mx-auto max-w-5xl px-6 pb-32">
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-br from-white/15 via-white/5 to-white/0 p-10 text-center text-white shadow-glow-soft backdrop-blur-2xl md:p-14"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(71,240,255,0.2),rgba(71,240,255,0))]" />
      <div className="relative z-10 flex flex-col items-center gap-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-sharded-accent">
          Ready to deploy
        </span>
        <h2 className="max-w-3xl text-3xl font-semibold sm:text-4xl">
          Let&apos;s build your next milestone together
        </h2>
        <p className="max-w-2xl text-base text-slate-200/75">
          
        </p>
        <div className="flex w-full flex-col items-center gap-7">
          <PrimaryButton href="mailto:contact@devexly.org">
            <IconPaperPlane className="h-4 w-4 stroke-[1.4]" />
            Start a project
          </PrimaryButton>
          <PrimaryButton href="https://t.me/devexly_bot" className="self-center px-2.5 py-1.5 text-xs">
            <IconTelegram className="h-4 w-4 stroke-[1.4]" />
            Telegram
          </PrimaryButton>
        </div>
      </div>
    </motion.div>
  </section>
);
