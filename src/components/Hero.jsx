import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import { BRAND } from "../lib/store.js";

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { type: "spring", stiffness: 200, damping: 26, delay },
  });

  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-10 sm:px-8 md:grid-cols-2 md:pb-24 md:pt-20">
      <div>
        <motion.p {...rise(0)} className="mb-5 inline-flex items-center gap-2 rounded-full bg-paper px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary shadow-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-pink" aria-hidden="true" />
          New collection
        </motion.p>
        <motion.h1 {...rise(0.05)} className="font-display text-5xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
          {BRAND}
        </motion.h1>
        <motion.p {...rise(0.12)} className="mt-6 max-w-md text-lg leading-relaxed text-ink-2">
          Stylish everyday fashion, chosen to feel good from morning errands to late dinners. Add your own tagline here.
        </motion.p>
        <motion.div {...rise(0.2)} className="mt-9 flex flex-wrap gap-3">
          <a
            href="#products"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-medium text-white transition-colors hover:bg-primary-active active:scale-[0.97]"
          >
            Shop the collection
            <ArrowRight size={18} weight="bold" />
          </a>
          <a
            href="#collections"
            className="inline-flex items-center rounded-full bg-paper px-6 py-3.5 text-base font-medium shadow-soft transition-transform active:scale-[0.97]"
          >
            Browse categories
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 160, damping: 24, delay: 0.1 }}
        className="relative"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-lilac shadow-lift">
          <img
            src="/images/hero-boutique.jpg"
            alt="Folded garments in neutral tones beside a pink swing tag"
            className="h-full w-full object-cover"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
        </div>
        <motion.div
          initial={reduce ? false : { rotate: -4, y: 12 }}
          animate={{ rotate: -4, y: 0 }}
          transition={{ type: "spring", stiffness: 140, damping: 12, delay: 0.45 }}
          className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl bg-indigo px-5 py-4 text-white shadow-lift sm:-left-8"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-pink" aria-hidden="true" />
          <span className="text-sm font-medium">Your tagline goes here</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
