import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { List, X, Handbag } from "@phosphor-icons/react";
import { BRAND, softSpring } from "../lib/store.js";

const LINKS = [
  { href: "#collections", label: "Collections" },
  { href: "#products", label: "Shop" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Header({ bagCount }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-display text-xl font-bold tracking-tight">
          {BRAND}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-ink-2 transition-colors hover:text-primary">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#products"
            aria-label={`Bag, ${bagCount} saved`}
            className="relative grid h-10 w-10 place-items-center rounded-full bg-paper shadow-soft transition-transform active:scale-90"
          >
            <Handbag size={20} weight="regular" />
            {bagCount > 0 && (
              <motion.span
                key={bagCount}
                initial={reduce ? false : { scale: 0.4 }}
                animate={{ scale: 1 }}
                transition={softSpring}
                className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-bold text-white"
              >
                {bagCount}
              </motion.span>
            )}
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-full bg-paper shadow-soft md:hidden"
          >
            {open ? <X size={18} /> : <List size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={reduce ? { duration: 0.15 } : softSpring}
            className="overflow-hidden border-t border-hairline bg-paper md:hidden"
          >
            <div className="flex flex-col px-5 py-3">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-hairline py-3.5 text-base font-medium last:border-0"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
