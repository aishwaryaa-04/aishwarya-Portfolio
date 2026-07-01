import { motion } from "framer-motion";
import { Cloud, Code2, Database, Layers } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const groups = [
  {
    icon: Cloud,
    title: "Cloud",
    accent: "from-[oklch(0.82_0.16_220)] to-[oklch(0.55_0.13_215)]",
    skills: ["AWS", "S3", "Lambda", "API Gateway", "CloudFront", "IAM"],
  },
  {
    icon: Code2,
    title: "Programming",
    accent: "from-[oklch(0.78_0.16_210)] to-[oklch(0.5_0.14_220)]",
    skills: ["Java", "Python", "C++", "JavaScript", "TypeScript"],
  },
  {
    icon: Layers,
    title: "Web Development",
    accent: "from-[oklch(0.75_0.15_200)] to-[oklch(0.5_0.13_225)]",
    skills: ["React", "Node.js", "Tailwind CSS", "Next.js", "REST APIs"],
  },
  {
    icon: Database,
    title: "Data & Analytics",
    accent: "from-[oklch(0.72_0.16_215)] to-[oklch(0.45_0.13_230)]",
    skills: ["Power BI", "Machine Learning", "Data Analysis", "SQL", "Pandas"],
  },
];

export function Skills() {
  return (
    <section id="reef" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Coral Reef"
          depth="Depth · 200m"
          title={
            <>
              A reef of tools, <span className="text-gradient-aqua">precisely arranged</span>.
            </>
          }
          description="Layered capability across cloud-native architectures, modern web platforms, and data-driven systems."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {groups.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group glass relative overflow-hidden rounded-3xl p-6 transition hover:-translate-y-1 hover:shadow-[0_0_40px_oklch(0.82_0.16_220/0.25)]"
            >
              <div
                className={`absolute -top-20 -right-20 h-56 w-56 rounded-full bg-gradient-to-br ${g.accent} opacity-20 blur-3xl transition group-hover:opacity-40`}
              />
              <div className="relative">
                <div className="mb-5 inline-flex items-center gap-3">
                  <span className={`grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br ${g.accent} text-[oklch(0.12_0.05_240)] shadow-lg`}>
                    <g.icon className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <h3 className="text-xl font-semibold">{g.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-foreground/90 backdrop-blur transition hover:border-[oklch(0.82_0.16_220/0.5)] hover:bg-[oklch(0.82_0.16_220/0.1)] hover:text-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}