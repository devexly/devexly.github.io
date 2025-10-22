import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion, useTransform, useScroll } from 'framer-motion';
import { useMemo } from 'react';
const orbSpecs = [
    { size: 420, color: 'rgba(71, 240, 255, 0.18)', x: '-20%', y: '-10%' },
    { size: 360, color: 'rgba(117, 41, 255, 0.18)', x: '70%', y: '15%' },
    { size: 280, color: 'rgba(17, 249, 156, 0.16)', x: '40%', y: '65%' },
];
export const OrbitalBackground = () => {
    const { scrollYProgress } = useScroll();
    const rotations = useMemo(() => orbSpecs.map((_, index) => useTransform(scrollYProgress, [0, 1], [0, (index + 1) * 90])), [scrollYProgress]);
    return (_jsxs("div", { className: "pointer-events-none absolute inset-0 -z-10 overflow-hidden", children: [orbSpecs.map((orb, index) => (_jsx(motion.div, { className: "absolute rounded-full blur-3xl", style: {
                    width: orb.size,
                    height: orb.size,
                    background: `radial-gradient(circle, ${orb.color} 0%, rgba(10, 8, 23, 0) 70%)`,
                    top: orb.y,
                    left: orb.x,
                }, animate: { y: [0, 40, -20, 0], opacity: [0.6, 0.85, 0.65, 0.6] }, transition: {
                    duration: 12 + index * 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }, children: _jsx(motion.div, { className: "absolute inset-0 rounded-full", style: {
                        background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 65%)',
                        rotate: rotations[index],
                    } }) }, orb.size))), _jsx(motion.div, { className: "absolute inset-0", style: {
                    background: 'radial-gradient(circle at 30% 20%, rgba(71, 240, 255, 0.075), transparent 45%), radial-gradient(circle at 70% 60%, rgba(117, 41, 255, 0.08), transparent 55%)',
                }, animate: { opacity: [0.45, 0.6, 0.45] }, transition: { duration: 10, repeat: Infinity, ease: 'easeInOut' } })] }));
};
