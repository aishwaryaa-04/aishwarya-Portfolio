import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/ocean/Navbar";
import { OceanBackground } from "@/components/ocean/OceanBackground";
import { Hero } from "@/components/ocean/Hero";
import { Skills } from "@/components/ocean/Skills";
import { Projects } from "@/components/ocean/Projects";
import { Journey } from "@/components/ocean/Journey";
import { Certifications } from "@/components/ocean/Certifications";
import { Contact } from "@/components/ocean/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aishwarya — Cloud & Full-Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Aishwarya — Computer Science student, Cloud Enthusiast, and Full Stack Developer crafting intelligent, scalable software.",
      },
      { property: "og:title", content: "Aishwarya — Cloud & Full-Stack Developer" },
      {
        property: "og:description",
        content:
          "Premium ocean-inspired portfolio showcasing cloud, full-stack, and applied ML projects.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen text-foreground">
      <OceanBackground />
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Journey />
      <Certifications />
      <Contact />
    </main>
  );
}
