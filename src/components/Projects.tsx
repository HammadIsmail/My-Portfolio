"use client";

import React, { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useRouter } from "next/navigation";
import { usePortfolio } from "@/context/PortfolioContext";
import { Skeleton } from "@/components/ui/skeleton";
import { useProjectsQuery } from "@/hooks/usePortfolioQueries";
import OrbitingProjects3D from "@/components/OrbitingProjects3D";
import { LayoutGrid, Orbit } from "lucide-react";

const Projects = () => {
  const { ref, isVisible } = useScrollAnimation();
  const router = useRouter();
  const { openCaseStudy, isMobile } = usePortfolio();
  const { data: projects, isLoading } = useProjectsQuery();
  const [viewMode, setViewMode] = useState<"3d" | "grid">("3d");

  const projectList = (projects || []).map((p) => ({
    id: p.id,
    title: p.title,
    description: p.description,
    image: p.image,
    tags: p.tags || [],
    githubUrl: p.githubUrl,
    liveUrl: p.demoUrl,
  }));

  if (isLoading && !projects) {
    return (
      <section id="projects" className="py-8 sm:py-12">
        <div className="max-w-6xl mx-auto space-y-6">
          <Skeleton className="h-64 sm:h-80 w-full rounded-[16px]" />
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} id="projects" className="py-8 sm:py-12 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        {/* Header Title & Mode Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="block text-[12px] font-mono text-muted-foreground mb-2">
              03 / Selected work
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.02em] leading-[1.15] text-foreground">
              Featured projects
            </h2>
            <p className="text-[14px] text-muted-foreground mt-2 max-w-[36rem]">
              Scroll or drag cards in 3D orbit, or switch to grid view for full details.
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="inline-flex items-center gap-1 p-1 rounded-[10px] surface-raised self-start sm:self-auto">
            <button
              onClick={() => setViewMode("3d")}
              className={`h-8 flex items-center gap-1.5 px-3 rounded-[6px] text-[13px] font-medium transition-[color,background-color] duration-150 ${
                viewMode === "3d"
                  ? "bg-card text-foreground shadow-sm border border-foreground/[0.08]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Orbit className="w-4 h-4" strokeWidth={1.5} />
              <span>3D Orbit</span>
            </button>

            <button
              onClick={() => setViewMode("grid")}
              className={`h-8 flex items-center gap-1.5 px-3 rounded-[6px] text-[13px] font-medium transition-[color,background-color] duration-150 ${
                viewMode === "grid"
                  ? "bg-card text-foreground shadow-sm border border-foreground/[0.08]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <LayoutGrid className="w-4 h-4" strokeWidth={1.5} />
              <span>Grid</span>
            </button>
          </div>
        </div>

        {projectList.length === 0 ? (
          <div className="text-center py-12 text-[14px] text-muted-foreground">
            No projects posted yet.
          </div>
        ) : (
          <div
            className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
          >
            {viewMode === "3d" ? (
              <OrbitingProjects3D projects={projectList} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projectList.map((project) => (
                  <div
                    key={project.id}
                    className="surface-card p-5 flex flex-col justify-between transition-colors duration-150 hover:border-foreground/15"
                  >
                    <div>
                      <div className="w-full aspect-video rounded-[10px] overflow-hidden border border-foreground/[0.08] mb-4 bg-muted flex items-center justify-center p-2">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-contain rounded-[6px]"
                        />
                      </div>
                      <h3 className="text-[20px] font-medium tracking-[-0.01em] text-foreground mb-2">
                        {project.title}
                      </h3>
                      <p className="text-[14px] text-muted-foreground leading-[1.6] mb-4">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-[6px] text-[12px] font-mono surface-raised text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() =>
                          isMobile
                            ? router.push(`/project/${project.id}`)
                            : openCaseStudy(String(project.id))
                        }
                        className="flex-1 h-10 rounded-[8px] bg-primary text-primary-foreground font-medium text-[14px] hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] duration-150"
                      >
                        View case study
                      </button>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-10 px-4 inline-flex items-center justify-center rounded-[8px] surface-raised text-foreground font-medium text-[14px] hover:border-foreground/20 transition-colors duration-150"
                        >
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
