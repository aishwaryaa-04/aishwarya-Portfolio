import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Cloud, Trophy } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const milestones = [
  {
    icon: GraduationCap,
    year: "2022 — Present",
    title: "B.Tech, Computer Science",
    org: "University · Honors track",
    body: "Specializing in cloud computing and intelligent systems. CGPA 9.1/10.",
  },
  {
    icon: Cloud,
    year: "2024",
    title: "AWS Cloud Practitioner Path",
    org: "Self-driven · 4 certifications",
    body: "Hands-on with Lambda, S3, API Gateway, IAM, and event-driven design.",
  },
  {
    icon: Briefcase,
    year: "Summer 2025",
    title: "Full Stack Engineering Intern",
    org: "Tech startup · Remote",
    body: "Shipped customer-facing dashboards used by 5k+ weekly active users.",
  },
  {
    icon: Trophy,
    year: "2025",
    title: "Smart India Hackathon — Finalist",
    org: "Railway Safety track",
    body: "Led a team of 4 building the Intelligent Train Braking System.",
  },
];

export function Journey() {
  return (
    <section id="route" className="relative px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow="Exploration Route"
          depth="Depth · 2,400m"
          title={
            <>
              A journey through <span className="text-gradient-aqua">milestones</span>.
            </>
          }
          description="A submarine path through education, cloud learning, internships, and recognition."
        />

        <div className="relative">
          <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-[oklch(0.82_0.16_220/0.4)] to-transparent md:left-1/2" />

          <div className="space-y-10">
            {milestones.map((m, i) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className={`relative grid grid-cols-[40px_1fr] gap-6 md:grid-cols-2 md:gap-12 ${
                  i % 2 === 0 ? "" : "md:[&>div:first-child]:order-2"
                }`}
              >
                <div className={`flex md:justify-end ${i % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <div className="glass relative grid h-10 w-10 place-items-center rounded-full text-[oklch(0.85_0.14_215)] md:absolute md:left-1/2 md:-translate-x-1/2">
                    <m.icon className="h-4 w-4" />
                    <span className="absolute inset-0 animate-ping rounded-full bg-[oklch(0.82_0.16_220/0.25)]" />
                  </div>
                </div>
                <div className={`glass rounded-2xl p-5 ${i % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
                  <div className="text-[10px] uppercase tracking-widest text-[oklch(0.85_0.14_215)]">
                    {m.year}
                  </div>
                  <h3 className="mt-1 text-lg font-semibold tracking-tight">{m.title}</h3>
                  <div className="text-sm text-muted-foreground">{m.org}</div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}