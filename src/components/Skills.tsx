"use client";

import React, { useState } from "react";
import Skills3DSphere, { SkillItem } from "./Skills3DSphere";

export const ALL_SKILLS: SkillItem[] = [
  // Frontend & Core
  { name: "TypeScript", icon: "logos:typescript-icon", category: "Frontend Core", level: "Expert" },
  { name: "React.js", icon: "logos:react", category: "Frontend Core", level: "Expert" },
  { name: "Tailwind CSS", icon: "logos:tailwindcss-icon", category: "Frontend Core", level: "Expert" },
  { name: "JavaScript", icon: "logos:javascript", category: "Frontend Core", level: "Expert" },
  { name: "Next.js", icon: "logos:nextjs-icon", category: "Frameworks & 3D", level: "Expert" },
  { name: "Three.js / 3D", icon: "logos:threejs", category: "Frameworks & 3D", level: "Advanced" },
  { name: "Framer Motion", icon: "logos:framer", category: "Frameworks & 3D", level: "Advanced" },

  // Design & Tools
  { name: "Figma / UX", icon: "logos:figma", category: "Design & Tools", level: "Advanced" },
  { name: "Web Audio API", icon: "lucide:music", category: "Design & Tools", level: "Advanced" },
  { name: "Git / GitHub", icon: "logos:git-icon", category: "Design & Tools", level: "Expert" },
  { name: "REST / GraphQL", icon: "logos:graphql", category: "Backend & Cloud", level: "Advanced" },
  { name: "CSS Animations", icon: "logos:css-3", category: "Frontend Core", level: "Expert" },
  { name: "Vite", icon: "logos:vitejs", category: "Design & Tools", level: "Advanced" },

  // Backend & Cloud
  { name: "Node.js", icon: "logos:nodejs-icon", category: "Backend & Cloud", level: "Advanced" },
  { name: "FastAPI", icon: "devicon:fastapi", category: "Backend & Cloud", level: "Advanced" },
  { name: "MongoDB", icon: "logos:mongodb-icon", category: "Backend & Cloud", level: "Expert" },
  { name: "PostgreSQL", icon: "logos:postgresql", category: "Backend & Cloud", level: "Proficient" },
  { name: "Socket.IO", icon: "simple-icons:socketdotio", category: "Backend & Cloud", level: "Advanced" },
  { name: "Docker", icon: "logos:docker-icon", category: "Backend & Cloud", level: "Advanced" },
  { name: "AWS", icon: "logos:aws", category: "Backend & Cloud", level: "Proficient" },
];

const CATEGORIES = ["All", "Frontend Core", "Frameworks & 3D", "Design & Tools", "Backend & Cloud"];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <section id="skills" className="py-8 sm:py-12 scroll-mt-24">
      <div className="max-w-6xl mx-auto flex flex-col items-start">
        <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="block text-[12px] font-mono text-muted-foreground mb-2">
              02 / Toolkit
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.02em] leading-[1.15] text-foreground">
              Skills & technologies
            </h2>
          </div>

          {/* Category Filter */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-[10px] surface-raised">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`h-8 px-3 rounded-[6px] text-[13px] font-medium transition-[color,background-color] duration-150 ${
                    isActive
                      ? "bg-card text-foreground shadow-sm border border-foreground/[0.08]"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Skills Sphere Container */}
        <div className="w-full surface-panel p-2 sm:p-4">
          <Skills3DSphere
            skills={ALL_SKILLS}
            activeCategory={activeCategory}
            className="border-none shadow-none bg-transparent"
          />
        </div>
      </div>
    </section>
  );
};

export default Skills;
