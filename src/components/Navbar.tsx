import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

import { navLinks } from '../content';
import { IconGithub, IconList, IconX } from './Icons';
import { PrimaryButton } from './PrimaryButton';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -48, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isScrolled ? 'backdrop-blur-ultra bg-slate-950/65 shadow-glow-soft' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a href="#top" className="flex items-center gap-3 text-xl font-semibold tracking-tight text-white">
          <img src="/dx_circle.svg" alt="Devexly" className="h-10 w-10" />
          devexly
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-200/80 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative transition-colors duration-300 hover:text-white"
            >
              {link.label}
              <span className="pointer-events-none absolute -bottom-1 left-0 h-[1px] w-full scale-x-0 rounded-full bg-gradient-to-r from-sharded-primary to-sharded-secondary transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <PrimaryButton href="#connect">Schedule a build</PrimaryButton>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileOpen((prev) => !prev)}
          className="rounded-full border border-white/10 p-2 text-white transition-colors duration-300 hover:border-white/30 md:hidden"
        >
          {isMobileOpen ? (
            <IconX className="h-5 w-5 text-white" strokeWidth={1.5} />
          ) : (
            <IconList className="h-5 w-5 text-white" strokeWidth={1.5} />
          )}
        </button>
      </div>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden"
          >
            <div className="mx-6 mb-4 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 text-base text-slate-200/80 backdrop-blur-xl">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="transition-colors duration-300 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <PrimaryButton href="#connect" className="justify-center">
                Schedule a build
              </PrimaryButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
