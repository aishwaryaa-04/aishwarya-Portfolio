import { motion } from "framer-motion";

export function SectionHeader({
  eyebrow,
  title,
  description,
  depth,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  depth: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 max-w-3xl"
    >
      <div className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        <span className="h-px w-8 bg-[oklch(0.82_0.16_220/0.6)]" />
        <span className="text-[oklch(0.85_0.14_215)]">{eyebrow}</span>
        <span className="text-muted-foreground/60">· {depth}</span>
      </div>
      <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>
      )}
    </motion.div>
  );
}