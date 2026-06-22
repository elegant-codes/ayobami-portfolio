import { Hero } from "@/components/sections/Hero";
import { SkillsMatrix } from "@/components/sections/SkillsMatrix";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Leadership } from "@/components/sections/Leadership";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <SkillsMatrix />
      <FeaturedProjects />
      <Leadership />
      <Footer />
    </main>
  );
}
