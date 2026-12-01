"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SkillItem {
  name: string;
  icon: string;
  category: string;
  level?: string;
}

export const ALL_SKILLS: SkillItem[] = [
  // Frontend & Core
  { name: "TypeScript", icon: "logos:typescript-icon", category: "Frontend Core", level: "Expert" },
  { name: "React.js", icon: "logos:react", category: "Frontend Core", level: "Expert" },
  { name: "Tailwind CSS", icon: "logos:tailwindcss-icon", category: "Frontend Core", level: "Expert" },
  { name: "JavaScript", icon: "logos:javascript", category: "Frontend Core", level: "Expert" },
  { name: "CSS Animations", icon: "logos:css-3", category: "Frontend Core", level: "Expert" },

  // Frameworks & 3D
  { name: "Next.js", icon: "logos:nextjs-icon", category: "Frameworks & 3D", level: "Expert" },
  { name: "Three.js / 3D", icon: "logos:threejs", category: "Frameworks & 3D", level: "Advanced" },
  { name: "Framer Motion", icon: "logos:framer", category: "Frameworks & 3D", level: "Advanced" },

  // Backend & Cloud
  { name: "Node.js", icon: "logos:nodejs-icon", category: "Backend & Cloud", level: "Advanced" },
  { name: "FastAPI", icon: "devicon:fastapi", category: "Backend & Cloud", level: "Advanced" },
  { name: "MongoDB", icon: "logos:mongodb-icon", category: "Backend & Cloud", level: "Expert" },
  { name: "PostgreSQL", icon: "logos:postgresql", category: "Backend & Cloud", level: "Proficient" },
  { name: "REST / GraphQL", icon: "logos:graphql", category: "Backend & Cloud", level: "Advanced" },
  { name: "Socket.IO", icon: "simple-icons:socketdotio", category: "Backend & Cloud", level: "Advanced" },
  { name: "Docker", icon: "logos:docker-icon", category: "Backend & Cloud", level: "Advanced" },
  { name: "AWS", icon: "logos:aws", category: "Backend & Cloud", level: "Proficient" },

  // Design & Tools
  { name: "Figma / UX", icon: "logos:figma", category: "Design & Tools", level: "Advanced" },
  { name: "Git / GitHub", icon: "logos:git-icon", category: "Design & Tools", level: "Expert" },
  { name: "Vite", icon: "logos:vitejs", category: "Design & Tools", level: "Advanced" },
  { name: "Web Audio API", icon: "lucide:music", category: "Design & Tools", level: "Advanced" },
];

const SKILL_GROUPS = [
  "Frontend Core",
  "Frameworks & 3D",
  "Backend & Cloud",
  "Design & Tools",
] as const;

const CATEGORIES = ["All", ...SKILL_GROUPS];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openGroupIndex, setOpenGroupIndex] = useState<number>(0);

  const visibleGroups =
    activeCategory === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group === activeCategory);

  return (
    <section id="skills" className="py-8 sm:py-12 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 md:mb-8">
          <div>
            <span className="block text-[12px] font-mono text-muted-foreground mb-2">
              02 / Toolkit
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.02em] leading-[1.15] text-foreground">
              Skills & technologies
            </h2>
            <p className="mt-2 text-[14px] sm:text-[15px] text-muted-foreground max-w-[36rem]">
              Core languages, frameworks, and infrastructure grouped by stack layer.
            </p>
          </div>

          {/* Desktop Category Filter */}
          <div
            className="hidden lg:block overflow-x-auto scrollbar-none"
            role="tablist"
            aria-label="Filter skills by category"
          >
            <div className="inline-flex items-center gap-1 p-1 rounded-[10px] surface-raised min-w-max">
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "h-8 px-3 rounded-[6px] text-[13px] font-medium whitespace-nowrap transition-[color,background-color] duration-150",
                      isActive
                        ? "bg-card text-foreground shadow-sm border border-foreground/[0.08]"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile: In-place Accordion (matching Services layout) */}
        <div className="lg:hidden space-y-2.5">
          {SKILL_GROUPS.map((groupName, idx) => {
            const isOpen = idx === openGroupIndex;
            const items = ALL_SKILLS.filter((s) => s.category === groupName);

            return (
              <div
                key={groupName}
                className={cn(
                  "surface-card overflow-hidden transition-colors duration-150",
                  isOpen ? "border-foreground/[0.14]" : ""
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenGroupIndex(isOpen ? -1 : idx)}
                  className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={cn(
                        "text-[12px] font-mono shrink-0",
                        isOpen ? "text-primary" : "text-muted-foreground"
                      )}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[14px] font-medium text-foreground truncate">
                      {groupName}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="text-[11px] font-mono text-muted-foreground">
                      {items.length} tools
                    </span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-muted-foreground transition-transform duration-200",
                        isOpen ? "rotate-180 text-primary" : ""
                      )}
                      strokeWidth={1.5}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-3 border-t border-foreground/[0.08]">
                    <div className="grid grid-cols-2 gap-2">
                      {items.map((skill) => (
                        <div
                          key={skill.name}
                          className="surface-raised rounded-[10px] px-2.5 py-2 flex items-center gap-2 min-w-0"
                        >
                          <div className="w-4 h-4 flex items-center justify-center shrink-0">
                            <Icon icon={skill.icon} className="w-full h-full" />
                          </div>
                          <span className="text-[13px] font-medium text-foreground truncate">
                            {skill.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop: 2D Categorized Stack Grid */}
        <div
          className={cn(
            "hidden lg:grid gap-4",
            activeCategory === "All" ? "grid-cols-2" : "grid-cols-1"
          )}
        >
          {visibleGroups.map((groupName, groupIdx) => {
            const items = ALL_SKILLS.filter((s) => s.category === groupName);
            const indexNum = SKILL_GROUPS.indexOf(groupName) + 1;

            return (
              <div
                key={groupName}
                className="surface-card p-6 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-foreground/[0.08]">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[12px] font-mono text-primary">
                      {String(indexNum || groupIdx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-[17px] font-medium tracking-[-0.01em] text-foreground">
                      {groupName}
                    </h3>
                  </div>
                  <span className="text-[12px] font-mono text-muted-foreground">
                    {items.length} tools
                  </span>
                </div>

                <div
                  className={cn(
                    "grid gap-2",
                    activeCategory === "All" ? "grid-cols-2" : "grid-cols-3"
                  )}
                >
                  {items.map((skill) => (
                    <div
                      key={skill.name}
                      className="surface-raised rounded-[10px] px-3 py-2.5 flex items-center justify-between gap-2 transition-colors duration-150 hover:border-foreground/20"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-5 h-5 flex items-center justify-center shrink-0">
                          <Icon icon={skill.icon} className="w-full h-full" />
                        </div>
                        <span className="text-[14px] font-medium text-foreground truncate">
                          {skill.name}
                        </span>
                      </div>

                      {skill.level && (
                        <span className="text-[11px] font-mono text-muted-foreground shrink-0">
                          {skill.level}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
