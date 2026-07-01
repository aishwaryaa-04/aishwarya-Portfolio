import { motion } from "framer-motion";
import { Award, BadgeCheck, ExternalLink } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const certs = [
  { name: "AWS Cloud Practitioner", issuer: "Amazon Web Services", year: "2025", id: "AWS-CP-XXX" },
  { name: "AWS Solutions Architect — Associate", issuer: "Amazon Web Services", year: "2025", id: "AWS-SAA-XXX" },
  { name: "Google Data Analytics", issuer: "Google · Coursera", year: "2024", id: "GDA-XXX" },
  { name: "Microsoft Azure Fundamentals", issuer: "Microsoft", year: "2024", id: "AZ-900-XXX" },
  { name: "Machine Learning Specialization", issuer: "DeepLearning.AI", year: "2024", id: "MLS-XXX" },
  { name: "Power BI Data Analyst", issuer: "Microsoft", year: "2025", id: "PL-300-XXX" },
];

export function Certifications() {
  return (
    <section id="treasure" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Treasure Vault"
          depth="Depth · 3,800m"
          title={
            <>
              Credentials, <span className="text-gradient-aqua">earned & verified</span>.
            </>
          }
          description="A vault of certifications validating cloud, data, and engineering fluency."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certs.map((c, i) => (
            <motion.a
              key={c.name}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group glass relative overflow-hidden rounded-2xl p-5 transition hover:-translate-y-1 hover:shadow-[0_0_40px_oklch(0.82_0.16_220/0.25)]"
            >
              <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[oklch(0.82_0.16_220/0.18)] blur-3xl transition group-hover:bg-[oklch(0.82_0.16_220/0.35)]" />
              <div className="relative flex items-start justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--gradient-aqua)] text-[oklch(0.12_0.05_240)]">
                  <Award className="h-5 w-5" />
                </span>
                <BadgeCheck className="h-5 w-5 text-[oklch(0.85_0.14_215)]" />
              </div>
              <h3 className="relative mt-4 text-base font-semibold leading-snug">{c.name}</h3>
              <div className="relative mt-1 text-xs text-muted-foreground">
                {c.issuer} · {c.year}
              </div>
              <div className="relative mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-[11px]">
                <span className="font-mono text-muted-foreground">{c.id}</span>
                <span className="inline-flex items-center gap-1 text-foreground/80 group-hover:text-[oklch(0.85_0.14_215)]">
                  Verify <ExternalLink className="h-3 w-3" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}