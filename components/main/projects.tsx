"use client";

import { ProjectCard } from "@/components/sub/project-card";
import { useContent } from "@/context/content-context";

export const Projects = () => {
  const { content } = useContent();
  const { projects } = content;

  return (
    <section
      id="projects"
      className="flex flex-col items-center justify-center py-20 z-[20] relative"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10 text-center">
        {projects.titlePrefix || "My"}{" "}
        <span className="text-white">{projects.titleGradient || "Projects"}</span>
        {projects.titleSuffix ? ` ${projects.titleSuffix}` : ""}
      </h1>

      <div className="h-full w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 md:px-14 max-w-7xl">
        {projects.items.map((project, idx) => (
          <ProjectCard
            key={project.id || idx}
            src={project.image}
            title={project.title}
            description={project.description}
            link={project.link}
            githubLink={project.githubLink}
            tags={project.tags}
          />
        ))}
      </div>
    </section>
  );
};
