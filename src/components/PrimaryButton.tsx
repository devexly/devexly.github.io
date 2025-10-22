import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

import { IconArrowNarrowRight } from './Icons';

type PrimaryButtonProps = {
  children: ReactNode;
  href: string;
  className?: string;
};

export const PrimaryButton = ({ children, href, className }: PrimaryButtonProps) => (
  <motion.a
    href={href}
    whileHover={{ scale: 1.02, boxShadow: '0 0 35px rgba(71, 240, 255, 0.45)' }}
    whileTap={{ scale: 0.98 }}
    className={twMerge(
      'group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-teal-300/30 bg-gradient-to-r from-sharded-primary/90 via-cyan-400/90 to-sharded-secondary/80 px-8 py-3 text-base font-semibold tracking-wide text-slate-950 transition-colors duration-300',
      className,
    )}
  >
    <span className="relative z-[2] flex items-center gap-2">
      {children}
      <IconArrowNarrowRight className="h-4 w-4 -translate-x-1 stroke-[1.5] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
    </span>
    <span className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.35)0%,rgba(255,255,255,0)55%)] transition-opacity duration-500 group-hover:opacity-80" />
  </motion.a>
);
