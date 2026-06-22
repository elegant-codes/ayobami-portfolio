import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/ui/ProjectCard";

const projects = [
  {
    title: "Vantage API Developer Portal",
    role: "Frontend Lead",
    impact: "Enterprise-level API portal facilitating digital workflows between Vantage Tower and Vodafone, featuring Swagger testing and SDK generation.",
    stack: ["React", "Node.js", "Semantic UI", "AWS API Gateway"],
    link: "https://developer.api.vantagetowers.com"
  },
  {
    title: "Cecure Academy",
    role: "Lead Frontend Developer",
    impact: "Engineered a Next.js digital academy platform while concurrently mentoring and coordinating a junior engineering cohort.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    link: "https://cecureintel.com/cil-academy"
  },
  {
    title: "ZeroBDC",
    role: "Frontend Lead",
    impact: "Secure SaaS web application managing real-time exchange rates, reporting, and team workflows for Bureau De Change businesses.",
    stack: ["Next.js", "React", "AWS"],
    link: "https://app.zerobdc.com/ng"
  },
  {
    title: "PGRaters",
    role: "Lead Engineer",
    impact: "Cross-platform mobile and web application engineered utilizing React Native and Next.js for high-performance community interactions.",
    stack: ["React Native", "Next.js", "Context API"],
    link: "https://pgraters.com"
  }
];

export const FeaturedProjects = () => {
  return (
    <Section id="projects" animate={false}>
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tight">Featured Production Case Studies</h2>
        <p className="text-slate-400 max-w-2xl text-lg font-light">
          A selection of high-impact platforms engineered for scale, performance, and exceptional user experience.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((p, index) => (
          <ProjectCard key={p.title} {...p} index={index} />
        ))}
      </div>
    </Section>
  );
};
