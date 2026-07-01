import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

export function Contact() {
  return (
    <section id="abyss" className="relative px-6 pt-32 pb-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Ocean Horizon"
          depth="Surfacing · 0m"
          title={
            <>
              Let's build something <span className="text-gradient-aqua">memorable</span>.
            </>
          }
          description="Open to internships, full-time roles, and meaningful collaborations in cloud, full-stack, and applied ML."
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={(e) => e.preventDefault()}
            className="glass-strong rounded-3xl p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" placeholder="Your name" />
              <Field label="Email" placeholder="you@company.com" type="email" />
            </div>
            <div className="mt-4">
              <Field label="Subject" placeholder="Internship / collaboration / role" />
            </div>
            <div className="mt-4">
              <label className="mb-2 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
                Message
              </label>
              <textarea
                rows={5}
                placeholder="Tell me a little about what you're building…"
                className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition focus:border-[oklch(0.82_0.16_220/0.6)] focus:bg-white/[0.06]"
              />
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--gradient-aqua)] px-6 py-3 text-sm font-semibold text-[oklch(0.12_0.05_240)] shadow-[0_0_30px_oklch(0.82_0.16_220/0.5)] transition hover:scale-[1.03]"
            >
              <Send className="h-4 w-4" />
              Send message
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            <InfoCard icon={Mail} label="Email" value="aishwarya@example.com" />
            <InfoCard icon={MapPin} label="Based in" value="India · Open to remote / relocation" />
            <div className="glass relative flex-1 overflow-hidden rounded-3xl p-6">
              <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[oklch(0.82_0.16_220/0.25)] blur-3xl" />
              <div className="relative">
                <div className="text-[10px] uppercase tracking-widest text-[oklch(0.85_0.14_215)]">
                  Closing thought
                </div>
                <p className="mt-3 text-xl font-medium leading-snug tracking-tight text-foreground">
                  "Every great innovation begins with the courage to{" "}
                  <span className="text-gradient-aqua">explore deeper</span>."
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <footer className="mt-20 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-8 text-xs text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} Aishwarya. Crafted with ocean depth & care.</span>
          <span className="font-mono">Resurfacing…</span>
        </footer>
      </div>
    </section>
  );
}

function Field({
  label,
  ...rest
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="mb-2 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        {...rest}
        className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition focus:border-[oklch(0.82_0.16_220/0.6)] focus:bg-white/[0.06]"
      />
    </div>
  );
}

function InfoCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="glass flex items-center gap-4 rounded-2xl p-5">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--gradient-aqua)] text-[oklch(0.12_0.05_240)]">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
        <div className="text-sm font-medium text-foreground">{value}</div>
      </div>
    </div>
  );
}