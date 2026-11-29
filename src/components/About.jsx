import { motion, useReducedMotion } from "framer-motion";
import { SectionHead } from "./Collections.jsx";

const PILLARS = [
  { title: "Considered pieces", body: "Placeholder: explain how you choose what goes on the rail." },
  { title: "Everyday comfort", body: "Placeholder: describe fit, fabric or care you care about." },
  { title: "Made to be styled", body: "Placeholder: say how customers can mix and match." },
];

export default function About() {
  const reduce = useReducedMotion();
  return (
    <section id="about" className="scroll-mt-20 bg-paper">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24">
        <div>
          <SectionHead eyebrow="About" title="A small boutique with a point of view" />
          <p className="text-lg leading-relaxed text-ink-2">
            Placeholder paragraph. Tell your story here: where the idea started, what you love to wear, and who the
            collection is made for. Keep it short and personal, in your own voice.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            A second placeholder sentence about craft, sourcing or the team behind the label.
          </p>
        </div>
        <ul className="grid gap-3 self-center">
          {PILLARS.map((p, i) => (
            <motion.li
              key={p.title}
              initial={reduce ? false : { opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 220, damping: 26, delay: i * 0.08 }}
              className="flex gap-4 rounded-2xl bg-canvas p-5"
            >
              <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-indigo font-display text-sm font-bold text-white">
                {i + 1}
              </span>
              <span>
                <span className="block font-display text-lg font-bold">{p.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{p.body}</span>
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
