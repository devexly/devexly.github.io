import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

import { faqs } from '../content';
import { IconCaretDown } from '../components/Icons';

type FAQItemProps = {
  question: string;
  answer: string;
  index: number;
};

const FAQItem = ({ question, answer, index }: FAQItemProps) => {
  const [isOpen, setIsOpen] = useState(index === 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-5 text-left backdrop-blur-xl"
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-6 text-left text-white"
      >
        <span className="text-lg font-medium">{question}</span>
        <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="text-sharded-primary">
          <IconCaretDown className="h-5 w-5 stroke-[1.4]" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.p
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="mt-4 text-base leading-relaxed text-slate-200/75"
          >
            {answer}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export const FAQ = () => (
  <section id="faq" className="relative mx-auto max-w-5xl px-6 pb-24">
    <div className="mb-12 flex flex-col gap-4">
      <motion.h2
        initial={{ y: 24, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-semibold text-white sm:text-4xl"
      >
        Frequently asked by partners
      </motion.h2>
      <motion.p
        initial={{ y: 24, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-base text-slate-200/70"
      >
        Answers to the questions we hear before we start building together.
      </motion.p>
    </div>

    <div className="space-y-4">
      {faqs.map((item, index) => (
        <FAQItem key={item.question} index={index} {...item} />
      ))}
    </div>
  </section>
);
