import { TopIntro } from "@/components/main/top-intro";
import { Hero } from "@/components/main/hero";
import { Skills } from "@/components/main/skills";
import { Certifications } from "@/components/main/certifications";
import { Encryption } from "@/components/main/encryption";
import { Projects } from "@/components/main/projects";

export default function Home() {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-20">
        {/* Top Personal Introduction & Portrait Card */}
        <TopIntro />

        {/* Providing the Best Experience (3D Space Hero Banner) */}
        <Hero />

        {/* Skills & Technologies */}
        <Skills />

        {/* Licenses & Certifications */}
        <Certifications />

        {/* Performance & Security */}
        <Encryption />

        {/* Projects Showcase */}
        <Projects />
      </div>
    </main>
  );
}
