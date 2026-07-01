import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, Sparkles } from "lucide-react";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.07 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.6.23 2.78.11 3.07.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.4-5.25 5.69.41.35.78 1.05.78 2.11v3.13c0 .31.21.68.8.56C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z"/>
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>
  </svg>
);

export function Hero() {
  return (
    <section
      id="surface"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-32 pb-20"
    >
      {/* Surface wave SVG */}
      <svg
        className="pointer-events-none absolute inset-x-0 top-20 h-40 w-full opacity-30"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="waveg" x1="0" x2="1">
            <stop offset="0%" stopColor="oklch(0.82 0.16 220)" stopOpacity="0" />
            <stop offset="50%" stopColor="oklch(0.82 0.16 220)" stopOpacity="1" />
            <stop offset="100%" stopColor="oklch(0.82 0.16 220)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,100 C240,40 480,160 720,100 C960,40 1200,160 1440,100"
          stroke="url(#waveg)"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M0,140 C240,80 480,200 720,140 C960,80 1200,200 1440,140"
          stroke="url(#waveg)"
          strokeWidth="1"
          fill="none"
          opacity="0.5"
        />
      </svg>

      <div className="relative grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[oklch(0.82_0.16_220)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[oklch(0.82_0.16_220)]" />
            </span>
            Available for opportunities · 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Hi, I'm{" "}
            <span className="text-gradient-aqua">Aishwarya</span>
            <br />
            <span className="text-foreground/90">
              navigating the depths
              <br />
              of <span className="text-gradient-aqua">cloud & code</span>.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Computer Science student · Cloud Enthusiast · Full Stack Developer.
            Building intelligent, scalable solutions where engineering rigor meets
            cinematic product design.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--gradient-aqua)] px-5 py-3 text-sm font-semibold text-[oklch(0.12_0.05_240)] shadow-[0_0_30px_oklch(0.82_0.16_220/0.45)] transition hover:scale-[1.03]"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <a
              href="#abyss"
              className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-white/10"
            >
              <Mail className="h-4 w-4" />
              Get in touch
            </a>

            <div className="ml-2 flex items-center gap-1">
              {[
                { href: "https://github.com", icon: GithubIcon },
                { href: "https://linkedin.com", icon: LinkedinIcon },
                { href: "mailto:aishwarya@example.com", icon: Mail },
              ].map(({ href, icon: Icon }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="glass grid h-10 w-10 place-items-center rounded-full text-muted-foreground transition hover:scale-110 hover:text-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-10 flex items-center gap-6 text-xs text-muted-foreground"
          >
            <div>
              <div className="text-2xl font-semibold text-foreground">15+</div>
              Projects shipped
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <div className="text-2xl font-semibold text-foreground">4</div>
              Cloud certifications
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <div className="text-2xl font-semibold text-foreground">3+ yrs</div>
              Building software
            </div>
          </motion.div>
        </div>

        {/* Floating glass profile card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute inset-0 -z-10 rounded-[2rem] bg-[var(--gradient-aqua)] opacity-30 blur-3xl" />
          <div className="glass-strong relative animate-wave-float rounded-[2rem] p-6 shadow-[var(--shadow-deep)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-[oklch(0.82_0.16_220/0.2)] text-[oklch(0.85_0.14_215)]">
                  <Sparkles className="h-3 w-3" />
                </span>
                Now exploring
              </div>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                v3.0
              </span>
            </div>

            <div className="mt-5 flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 animate-ping rounded-full bg-[oklch(0.82_0.16_220/0.3)]" />
                <div className="relative grid h-16 w-16 place-items-center rounded-full bg-[var(--gradient-aqua)] text-2xl font-bold text-[oklch(0.12_0.05_240)]">
                  A
                </div>
              </div>
              <div>
                <div className="text-base font-semibold text-foreground">Aishwarya</div>
                <div className="text-xs text-muted-foreground">Cloud · Full-Stack · ML</div>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {[
                { k: "Currently building", v: "AI-powered safety systems" },
                { k: "Cloud of choice", v: "AWS — Lambda · S3 · APIGW" },
                { k: "Open to", v: "SDE / Cloud Internships" },
              ].map((row) => (
                <div
                  key={row.k}
                  className="flex items-center justify-between rounded-xl bg-white/[0.03] px-3 py-2 text-xs"
                >
                  <span className="text-muted-foreground">{row.k}</span>
                  <span className="font-medium text-foreground">{row.v}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4">
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                Depth · 0m
              </span>
              <span className="flex items-center gap-1 text-[10px] text-[oklch(0.85_0.14_215)]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[oklch(0.85_0.14_215)]" />
                Surface layer
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#reef"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1, duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs text-muted-foreground"
      >
        <span className="flex flex-col items-center gap-2">
          Dive deeper
          <ArrowDown className="h-4 w-4" />
        </span>
      </motion.a>
    </section>
  );
}