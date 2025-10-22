import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useState } from 'react';

import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { OrbitalBackground } from './components/OrbitalBackground';
import { Connect } from './sections/Connect';
import { Experience } from './sections/Experience';
import { FAQ } from './sections/FAQ';
import { Hero } from './sections/Hero';
import { Philosophy } from './sections/Philosophy';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const [progress, setProgress] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (value) => setProgress(value));

  return (
    <motion.span
      className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[3px] bg-gradient-to-r from-sharded-primary via-sharded-accent to-sharded-secondary"
      style={{ scaleX: progress, transformOrigin: '0% 0%' }}
    />
  );
};

export default function App() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-white">
      <ScrollProgress />
      <OrbitalBackground />
      <Navbar />
      <main className="space-y-12">
        <Hero />
        <Experience />
        <Philosophy />
        <FAQ />
        <Connect />
      </main>
      <Footer />
    </div>
  );
}
