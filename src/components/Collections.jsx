import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react";
import { CATEGORIES } from "../lib/store.js";

export default function Collections() {
  const reduce = useReducedMotion();
  return (
    <section id="collections" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 md:py-24">
      <SectionHead eyebrow="Collections" title="Shop by category" />
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        {CATEGORIES.map((c, i) => (
          <motion.li
            key={c.id}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ type: "spring", stiffness: 220, damping: 26, delay: i * 0.06 }}
            className={i === 0 ? "col-span-2 lg:col-span-1" : ""}
          >
            <a
              href="#products"
              className="group flex h-full min-h-40 flex-col justify-between rounded-3xl bg-paper p-5 shadow-soft transition-transform duration-300 hover:-translate-y-1 active:scale-[0.98]"
            >
              <span className={`h-10 w-10 rounded-full ${c.tone}`} aria-hidden="true" />
              <span>
                <span className="block font-display text-lg font-bold leading-tight">{c.name}</span>
                <span className="mt-1 flex items-center gap-1 text-sm text-muted">
                  {c.note}
                  <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </span>
            </a>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

export function SectionHead({ eyebrow, title, children }) {
  return (
    <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-primary">{eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl">{title}</h2>
      </div>
      {children}
    </div>
  );
}
