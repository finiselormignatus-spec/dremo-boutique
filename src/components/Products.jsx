import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Heart, X } from "@phosphor-icons/react";
import { PRODUCTS, softSpring, reduceSpring } from "../lib/store.js";
import { SectionHead } from "./Collections.jsx";

export default function Products({ saved, setSaved }) {
  const [active, setActive] = useState(null);
  const reduce = useReducedMotion();
  const product = PRODUCTS.find((p) => p.id === active);

  const toggle = (id) =>
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <section id="products" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 md:py-24">
      <SectionHead eyebrow="Featured" title="Pieces worth wearing">
        <p className="max-w-xs text-sm text-muted">Placeholder products. Swap in your own names, copy and photos.</p>
      </SectionHead>

      <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {PRODUCTS.map((p, i) => {
          const isSaved = saved.includes(p.id);
          return (
            <motion.li
              key={p.id}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ type: "spring", stiffness: 200, damping: 26, delay: (i % 4) * 0.07 }}
              className="group relative"
            >
              <button
                type="button"
                onClick={() => setActive(p.id)}
                aria-label={`View ${p.name}`}
                className="block w-full text-left"
              >
                <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-3xl bg-paper shadow-soft">
                  <motion.div
                    layoutId={`product-shape-${p.id}`}
                    transition={softSpring}
                    className={`h-[58%] w-[58%] ${p.shape} ${p.color} transition-transform duration-500 group-hover:scale-105`}
                  />
                </div>
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs text-muted">{p.category}</p>
                    <h3 className="truncate font-display text-base font-bold sm:text-lg">{p.name}</h3>
                    <p className="mt-0.5 text-sm font-medium text-primary">Price to be added</p>
                  </div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => toggle(p.id)}
                aria-pressed={isSaved}
                aria-label={isSaved ? `Remove ${p.name} from saved` : `Save ${p.name}`}
                className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-paper shadow-soft transition-transform active:scale-75"
              >
                <motion.span
                  key={String(isSaved)}
                  initial={reduce ? false : { scale: 0.6 }}
                  animate={{ scale: 1 }}
                  transition={reduceSpring}
                  className="grid place-items-center"
                >
                  <Heart size={18} weight={isSaved ? "fill" : "regular"} className={isSaved ? "text-pink" : "text-ink-2"} />
                </motion.span>
              </button>
            </motion.li>
          );
        })}
      </ul>

      <AnimatePresence>
        {product && (
          <Tray key="product-tray" onClose={() => setActive(null)} product={product} isSaved={saved.includes(product.id)} onToggle={() => toggle(product.id)} />
        )}
      </AnimatePresence>
    </section>
  );
}

function Tray({ product, isSaved, onToggle, onClose }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <motion.button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-ink/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="tray-title"
        initial={reduce ? { opacity: 0 } : { y: "100%" }}
        animate={{ y: 0, opacity: 1 }}
        exit={reduce ? { opacity: 0 } : { y: "100%" }}
        transition={softSpring}
        drag={reduce ? false : "y"}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.4 }}
        onDragEnd={(_, info) => info.offset.y > 120 && onClose()}
        className="relative w-full max-w-md rounded-t-[2rem] bg-paper p-6 shadow-lift sm:rounded-3xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-wider text-muted">{product.category}</p>
          <button type="button" onClick={onClose} aria-label="Close details" className="grid h-9 w-9 place-items-center rounded-full bg-canvas">
            <X size={16} />
          </button>
        </div>
        <div className="grid aspect-[4/3] place-items-center rounded-2xl bg-canvas">
          <motion.div layoutId={`product-shape-${product.id}`} transition={softSpring} className={`h-[46%] w-[46%] ${product.shape} ${product.color}`} />
        </div>
        <h3 id="tray-title" className="mt-6 font-display text-2xl font-bold tracking-tight">{product.name}</h3>
        <p className="mt-2 text-base leading-relaxed text-ink-2">{product.desc}</p>
        <p className="mt-4 text-sm font-medium text-primary">Price to be added</p>
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={isSaved}
          className={`mt-6 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-base font-medium transition-colors active:scale-[0.98] ${
            isSaved ? "bg-canvas text-ink" : "bg-primary text-white hover:bg-primary-active"
          }`}
        >
          <Heart size={18} weight={isSaved ? "fill" : "regular"} className={isSaved ? "text-pink" : ""} />
          {isSaved ? "Saved to your list" : "Save to your list"}
        </button>
      </motion.div>
    </motion.div>
  );
}
