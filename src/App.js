import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
    return (_jsx(motion.span, { className: "pointer-events-none fixed inset-x-0 top-0 z-40 h-[3px] bg-gradient-to-r from-sharded-primary via-sharded-accent to-sharded-secondary", style: { scaleX: progress, transformOrigin: '0% 0%' } }));
};
export default function App() {
    return (_jsxs("div", { className: "relative min-h-screen bg-slate-950 text-white", children: [_jsx(ScrollProgress, {}), _jsx(OrbitalBackground, {}), _jsx(Navbar, {}), _jsxs("main", { className: "space-y-12", children: [_jsx(Hero, {}), _jsx(Experience, {}), _jsx(Philosophy, {}), _jsx(FAQ, {}), _jsx(Connect, {})] }), _jsx(Footer, {})] }));
}
