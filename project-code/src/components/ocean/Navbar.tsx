import { motion } from "framer-motion";
import { Anchor } from "lucide-react";

const links = [
  { href: "#surface", label: "Surface" },
  { href: "#reef", label: "Skills" },
  { href: "#deep", label: "Projects" },
  { href: "#route", label: "Journey" },
  { href: "#treasure", label: "Certifications" },
  { href: "#abyss", label: "Contact" },
];

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-1/2 z-50 -translate-x-1/2"
    >
      <nav className="glass-strong flex items-center gap-1 rounded-full px-3 py-2 shadow-[var(--shadow-deep)]">
        <a href="#surface" className="flex items-center gap-2 px-3 py-1.5">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--gradient-aqua)] text-[oklch(0.12_0.05_240)]">
            <Anchor className="h-3.5 w-3.5" strokeWidth={2.5} />
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-foreground sm:inline">
            Aishwarya
          </span>
        </a>
        <div className="hidden items-center md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="#abyss"
          className="ml-1 rounded-full bg-[var(--gradient-aqua)] px-4 py-1.5 text-xs font-semibold text-[oklch(0.12_0.05_240)] shadow-[0_0_24px_oklch(0.82_0.16_220/0.4)] transition hover:scale-[1.03]"
        >
          Let's talk
        </a>
      </nav>
    </motion.header>
  );
}