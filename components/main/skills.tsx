"use client";

import { SkillDataProvider } from "@/components/sub/skill-data-provider";
import { SkillText } from "@/components/sub/skill-text";
import { useContent } from "@/context/content-context";

export const Skills = () => {
  const { content } = useContent();
  const allSkills = content.skills.items;

  // Group skills by category
  const mainSkills = allSkills.filter((s) => s.category === "main");
  const frontendSkills = allSkills.filter((s) => s.category === "frontend");
  const backendSkills = allSkills.filter((s) => s.category === "backend");
  const fullstackSkills = allSkills.filter((s) => s.category === "fullstack");
  const otherSkills = allSkills.filter((s) => s.category === "other");

  return (
    <section
      id="skills"
      style={{ transform: "scale(0.9)" }}
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden py-20"
    >
      <SkillText />

      {/* Main skills group */}
      {mainSkills.length > 0 && (
        <div className="flex flex-row justify-around flex-wrap mt-4 gap-5 items-center max-w-[1200px]">
          {mainSkills.map((skill, i) => (
            <SkillDataProvider
              key={skill.id || skill.skill_name}
              src={skill.image}
              name={skill.skill_name}
              width={skill.width}
              height={skill.height}
              index={i}
            />
          ))}
        </div>
      )}

      {/* Frontend skills group */}
      {frontendSkills.length > 0 && (
        <div className="flex flex-row justify-around flex-wrap mt-4 gap-5 items-center max-w-[1200px]">
          {frontendSkills.map((skill, i) => (
            <SkillDataProvider
              key={skill.id || skill.skill_name}
              src={skill.image}
              name={skill.skill_name}
              width={skill.width}
              height={skill.height}
              index={i}
            />
          ))}
        </div>
      )}

      {/* Backend skills group */}
      {backendSkills.length > 0 && (
        <div className="flex flex-row justify-around flex-wrap mt-4 gap-5 items-center max-w-[1200px]">
          {backendSkills.map((skill, i) => (
            <SkillDataProvider
              key={skill.id || skill.skill_name}
              src={skill.image}
              name={skill.skill_name}
              width={skill.width}
              height={skill.height}
              index={i}
            />
          ))}
        </div>
      )}

      {/* Fullstack skills group */}
      {fullstackSkills.length > 0 && (
        <div className="flex flex-row justify-around flex-wrap mt-4 gap-5 items-center max-w-[1200px]">
          {fullstackSkills.map((skill, i) => (
            <SkillDataProvider
              key={skill.id || skill.skill_name}
              src={skill.image}
              name={skill.skill_name}
              width={skill.width}
              height={skill.height}
              index={i}
            />
          ))}
        </div>
      )}

      {/* Other skills group */}
      {otherSkills.length > 0 && (
        <div className="flex flex-row justify-around flex-wrap mt-4 gap-5 items-center max-w-[1200px]">
          {otherSkills.map((skill, i) => (
            <SkillDataProvider
              key={skill.id || skill.skill_name}
              src={skill.image}
              name={skill.skill_name}
              width={skill.width}
              height={skill.height}
              index={i}
            />
          ))}
        </div>
      )}

      {/* Skills Background Video */}
      <div className="w-full h-full absolute">
        <div className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover">
          <video
            className="w-full h-auto"
            preload="false"
            playsInline
            loop
            muted
            autoPlay
          >
            <source
              src={content.skills.backgroundVideo || "/videos/skills-bg.webm"}
              type="video/webm"
            />
          </video>
        </div>
      </div>
    </section>
  );
};
