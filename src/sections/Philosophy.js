import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
export const Philosophy = () => (_jsx("section", { id: "philosophy", className: "relative mx-auto max-w-6xl px-6 pb-24", children: _jsxs(motion.div, { initial: { y: 24, opacity: 0 }, whileInView: { y: 0, opacity: 1 }, viewport: { once: true, margin: '-100px' }, transition: { duration: 0.6 }, className: "grid gap-12 rounded-[32px] border border-white/10 bg-gradient-to-br from-white/10 via-white/3 to-white/0 p-12 backdrop-blur-2xl shadow-glow-soft", children: [_jsxs("div", { className: "flex flex-col gap-4", children: [_jsx("span", { className: "text-sm uppercase tracking-[0.4em] text-sharded-primary/80", children: "Philosophy" }), _jsx("h2", { className: "text-3xl font-semibold text-white sm:text-4xl", children: "Shipping high quality outcomes today to buy velocity tomorrow." })] }), _jsxs("div", { className: "grid gap-8 text-base text-slate-200/75 sm:grid-cols-2 sm:text-lg", children: [_jsx("p", { children: "We design for longevity. High-quality code unlocks a compounding roadmap by reducing friction for future shipping lanes" }), _jsx("p", { children: "Each engagement blends strategic architecture with builder empathy. We obsess over stability so your protocol resonates with contributors, partners, and regulators alike" })] }), _jsx(motion.div, { className: "grid gap-6 sm:grid-cols-3", initial: "hidden", whileInView: "visible", viewport: { once: true, margin: '-120px' }, children: [
                    { title: 'Test', description: "If it isn't testable, it isn't real" },
                    { title: 'Docs', description: "If it isn't documented, no one knows about it" },
                    {
                        title: 'Review',
                        description: 'We always require review from both team members and partners',
                    },
                ].map((item, index) => (_jsxs(motion.div, { variants: {
                        hidden: { y: 32, opacity: 0 },
                        visible: { y: 0, opacity: 1, transition: { delay: index * 0.15, duration: 0.6 } },
                    }, className: "rounded-2xl border border-white/5 bg-white/5 p-6 text-slate-200/80 backdrop-blur-xl", children: [_jsx("h3", { className: "mb-3 text-lg font-semibold text-white", children: item.title }), _jsx("p", { children: item.description })] }, item.title))) })] }) }));
