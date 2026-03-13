"use client";

import { FiExternalLink, FiGithub } from "react-icons/fi";
import MotionSection from "./MotionSection";
import MotionCard from "./MotionCard";

const projects = [
  {
    title: "E-commerce Website",
    description:
      "A full-featured e-commerce platform with product listing, shopping cart, and checkout system.",
    tech: ["Next.js", "TailwindCSS", "Stripe"],
    demo: "#",
    github: "#",
  },
  {
    title: "Task Management App",
    description:
      "A collaborative task management tool with real-time updates and team workspaces.",
    tech: ["React", "TypeScript", "Firebase"],
    demo: "#",
    github: "#",
  },
  {
    title: "Portfolio Template",
    description:
      "A modern, responsive portfolio template built with Next.js and Framer Motion animations.",
    tech: ["Next.js", "Framer Motion", "TailwindCSS"],
    demo: "#",
    github: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <MotionSection className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Projects
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Here are some of my recent projects. Each one was built to solve
            real problems and showcase different technical skills.
          </p>
        </MotionSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <MotionCard
              key={project.title}
              index={index}
              className="bg-dark rounded-xl border border-gray-800 p-6 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">
                  {project.title}
                </h3>
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    aria-label="View source code"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <FiGithub size={20} />
                  </a>
                  <a
                    href={project.demo}
                    aria-label="View demo"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <FiExternalLink size={20} />
                  </a>
                </div>
              </div>

              <p className="text-gray-400 text-sm mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
