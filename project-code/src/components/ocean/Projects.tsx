import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Sparkles } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const projects = [
  {
    title: "Intelligent Train Braking & Railway Safety",
    tag: "AI · Embedded",
    impact: "Reduces obstacle-related incidents by an estimated 60%.",
    stack: ["Python", "OpenCV", "TensorFlow", "Arduino"],
    span: "md:col-span-2 md:row-span-2",
    accent: "from-[oklch(0.82_0.16_220)] to-[oklch(0.45_0.13_240)]",
    blurb:
      "AI-powered railway safety system combining computer vision and IoT sensors for real-time obstacle detection and intelligent braking control.",
  },
  {
    title: "EV Charging Station Placement Intelligence",
    tag: "Data · Cloud",
    impact: "Optimized rollout across 12 metro corridors.",
    stack: ["Python", "AWS", "Power BI"],
    span: "md:col-span-1",
    accent: "from-[oklch(0.75_0.15_205)] to-[oklch(0.5_0.13_225)]",
    blurb: "Data-driven platform identifying optimal EV charging locations using demand & traffic modeling.",
  },
  {
    title: "Java Voting System",
    tag: "Backend · Security",
    impact: "End-to-end encrypted ballot lifecycle.",
    stack: ["Java", "MySQL", "JWT"],
    span: "md:col-span-1",
    accent: "from-[oklch(0.72_0.16_215)] to-[oklch(0.42_0.14_235)]",
    blurb: "Secure authentication and voting management with role-based access and audit trails.",
  },
  {
    title: "E-Commerce Sales Dashboard",
    tag: "Analytics",
    impact: "Cut weekly reporting effort by 80%.",
    stack: ["Power BI", "DAX", "SQL"],
    span: "md:col-span-2",
    accent: "from-[oklch(0.78_0.16_212)] to-[oklch(0.5_0.13_220)]",
    blurb: "Interactive Power BI analytics dashboard surfacing real-time KPIs across categories and regions.",
  },
];

export function Projects() {
  return (
    <section id="deep" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Deep Ocean"
          depth="Depth · 1,200m"
          title={
            <>
              Projects, <span className="text-gradient-aqua">surfaced from depth</span>.
            </>
          }
          description="Selected work spanning AI safety systems, cloud-driven platforms, and analytics products."
        />

        <div className="grid auto-rows-[minmax(220px,auto)] gap-5 md:grid-cols-3">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={`group glass relative overflow-hidden rounded-3xl p-6 transition hover:-translate-y-1 ${p.span}`}
            >
              <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${p.accent} opacity-0 transition group-hover:opacity-20`} />
              <div className={`absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-gradient-to-br ${p.accent} opacity-25 blur-3xl transition group-hover:opacity-50`} />

              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] uppercase tracking-widest text-muted-foreground">
                      {p.tag}
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[oklch(0.85_0.14_215)]" />
                  </div>
                  <h3 className="text-2xl font-semibold leading-tight tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                    {p.blurb}
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center gap-2 text-xs text-[oklch(0.85_0.14_215)]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {p.impact}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md bg-white/[0.04] px-2 py-1 text-[10px] font-medium text-muted-foreground"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 border-t border-border/60 pt-3 text-xs">
                    <a href="#" className="inline-flex items-center gap-1 font-medium text-foreground hover:text-[oklch(0.85_0.14_215)]">
                      Live <ExternalLink className="h-3 w-3" />
                    </a>
                    <a href="#" className="text-muted-foreground hover:text-foreground">
                      Source
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}