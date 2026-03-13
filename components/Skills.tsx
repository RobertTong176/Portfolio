"use client";

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiGit,
  SiGithub,
  SiFigma,
  SiFirebase,
  SiVercel,
} from "react-icons/si";
import MotionSection from "./MotionSection";
import MotionCard from "./MotionCard";

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "HTML", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", icon: SiCss, color: "#1572B6" },
      { name: "TailwindCSS", icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "Github", icon: SiGithub, color: "#ffffff" },
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
      { name: "Vercel", icon: SiVercel, color: "#ffffff" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-dark/50">
      <div className="max-w-6xl mx-auto">
        <MotionSection className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Skills
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Technologies and tools I work with to build modern web applications.
          </p>
        </MotionSection>

        <div className="space-y-12">
          {skillCategories.map((category) => (
            <MotionSection key={category.title}>
              <h3 className="text-xl font-semibold text-white mb-6 text-center">
                {category.title}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {category.skills.map((skill, index) => (
                  <MotionCard
                    key={skill.name}
                    index={index}
                    className="flex flex-col items-center gap-3 p-4 bg-darker rounded-xl border border-gray-800 hover:border-primary/50 transition-colors"
                  >
                    <skill.icon size={32} style={{ color: skill.color }} />
                    <span className="text-sm text-gray-300">{skill.name}</span>
                  </MotionCard>
                ))}
              </div>
            </MotionSection>
          ))}
        </div>
      </div>
    </section>
  );
}
