import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { WhatsappLogo, InstagramLogo, TiktokLogo, Envelope, ArrowRight, Check } from "@phosphor-icons/react";
import { useLocalState, softSpring } from "../lib/store.js";
import { SectionHead } from "./Collections.jsx";

const CHANNELS = [
  { icon: WhatsappLogo, label: "WhatsApp: +233 557 607 277", hint: "0557607277", href: "https://wa.me/233557607277" },
  { icon: TiktokLogo, label: "TikTok: @bigg_dremo", hint: "@bigg_dremo", href: "https://www.tiktok.com/@bigg_dremo" },
  { icon: InstagramLogo, label: "Instagram: @BIGGES_DREMO", hint: "@BIGGES_DREMO", href: "https://www.instagram.com/BIGGES_DREMO" },
  { icon: Envelope, label: "Email: finiselormignatus@gmail.com", hint: "finiselormignatus@gmail.com", href: "mailto:finiselormignatus@gmail.com" },
];

export default function Contact() {
  const reduce = useReducedMotion();
  const [subs, setSubs] = useLocalState("dremo-subscribers", []);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  const submit = (e) => {
    e.preventDefault();
    const value = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(value)) {
      setStatus("invalid");
      return;
    }
    if (!subs.includes(value)) setSubs([...subs, value]);
    setEmail("");
    setStatus("done");
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 md:py-24">
      <SectionHead eyebrow="Contact" title="Talk to us" />
      <div className="grid gap-6 md:grid-cols-2">
        <ul className="grid gap-3">
          {CHANNELS.map((c, i) => (
            <motion.li
              key={c.label}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 220, damping: 26, delay: i * 0.07 }}
            >
              <a href={c.href ?? "#contact"} {...(c.href ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center gap-4 rounded-2xl bg-paper p-5 shadow-soft transition-transform active:scale-[0.98] hover:-translate-y-0.5">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-canvas">
                  <c.icon size={22} />
                </span>
                <span>
                  <span className="block font-medium">{c.label}</span>
                  <span className="block text-sm text-muted">{c.hint}</span>
                </span>
              </a>
            </motion.li>
          ))}
        </ul>

        <div className="rounded-3xl bg-indigo p-7 text-white shadow-lift sm:p-9">
          <h3 className="font-display text-2xl font-bold tracking-tight">Get new arrivals first</h3>
          <p className="mt-2 text-white/80">A placeholder newsletter line. Edit it to match your launch offer.</p>

          <AnimatePresence mode="wait" initial={false}>
            {status === "done" ? (
              <motion.div
                key="done"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={softSpring}
                role="status"
                className="mt-6 flex items-center gap-3 rounded-2xl bg-white/10 p-4"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-pink text-ink">
                  <Check size={16} weight="bold" />
                </span>
                <span className="text-sm font-medium">You're on the list. We'll be in touch.</span>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate className="mt-6" exit={{ opacity: 0 }}>
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "invalid") setStatus("idle");
                    }}
                    placeholder="you@example.com"
                    aria-invalid={status === "invalid"}
                    aria-describedby={status === "invalid" ? "email-error" : undefined}
                    className="min-w-0 flex-1 rounded-full bg-white px-5 py-3.5 text-ink placeholder:text-faint focus:outline-none focus-visible:ring-2 focus-visible:ring-pink"
                  />
                  <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-pink px-6 py-3.5 font-medium text-ink transition-transform active:scale-[0.97]">
                    Subscribe
                    <ArrowRight size={16} weight="bold" />
                  </button>
                </div>
                {status === "invalid" && (
                  <p id="email-error" className="mt-3 text-sm text-pink">Enter a valid email address.</p>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
