import { BRAND } from "../lib/store.js";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/BIGGES_DREMO" },
  { label: "TikTok", href: "https://www.tiktok.com/@bigg_dremo" },
  { label: "WhatsApp", href: "https://wa.me/233557607277" },
  { label: "Email", href: "mailto:finiselormignatus@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-xl font-bold">{BRAND}</p>
          <p className="mt-1 text-sm text-muted">Placeholder tagline for the footer.</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Social links">
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-ink-2 transition-colors hover:text-primary">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-10 text-xs text-faint sm:px-8">
        © {new Date().getFullYear()} {BRAND}. All rights reserved.
      </p>
    </footer>
  );
}
