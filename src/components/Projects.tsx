"use client";

import React from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useRouter } from "next/navigation";
import { usePortfolio } from "@/context/PortfolioContext";
import { Skeleton } from "@/components/ui/skeleton";
import { useProjectsQuery } from "@/hooks/usePortfolioQueries";
import { ArrowUpRight } from "lucide-react";
import { Icon } from "@iconify/react";

const Projects = () => {
  const { ref, isVisible } = useScrollAnimation();
  const router = useRouter();
  const { openCaseStudy, isMobile } = usePortfolio();
  const { data: projects, isLoading } = useProjectsQuery();

  const projectList = (projects || []).map((p) => ({
    id: p.id,
    title: p.title,
    description: p.description,
    image: p.image,
    tags: p.tags || [],
    githubUrl: p.githubUrl,
    liveUrl: p.demoUrl,
  }));

  const handleOpenCaseStudy = (id: string | number) => {
    if (isMobile) {
      router.push(`/project/${id}`);
    } else {
      openCaseStudy(String(id));
    }
  };

  if (isLoading && !projects) {
    return (
      <section id="projects" className="py-8 sm:py-12">
        <div className="max-w-6xl mx-auto space-y-6">
          <Skeleton className="h-72 w-full rounded-[16px]" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Skeleton className="h-64 w-full rounded-[16px]" />
            <Skeleton className="h-64 w-full rounded-[16px]" />
          </div>
        </div>
      </section>
    );
  }

  const [featuredProject, ...otherProjects] = projectList;

  return (
    <section ref={ref} id="projects" className="py-8 sm:py-12 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="block text-[12px] font-mono text-muted-foreground mb-2">
              03 / Selected work
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.02em] leading-[1.15] text-foreground">
              Featured projects
            </h2>
            <p className="text-[14px] sm:text-[15px] text-muted-foreground mt-2 max-w-[38rem]">
              Production systems and AI applications—click any project to read the full case study.
            </p>
          </div>
          {projectList.length > 0 && (
            <span className="text-[12px] font-mono text-muted-foreground">
              {String(projectList.length).padStart(2, "0")} case studies
            </span>
          )}
        </div>

        {projectList.length === 0 ? (
          <div className="text-center py-12 text-[14px] text-muted-foreground">
            No projects posted yet.
          </div>
        ) : (
          <div
            className={`space-y-6 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
          >
            {/* Lead Spotlight Project */}
            {featuredProject && (
              <article className="surface-panel p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center transition-colors duration-150 hover:border-foreground/15">
                <div
                  onClick={() => handleOpenCaseStudy(featuredProject.id)}
                  className="lg:col-span-6 aspect-[16/10] rounded-[12px] overflow-hidden border border-foreground/[0.08] bg-muted flex items-center justify-center p-2 cursor-pointer group"
                >
                  <img
                    src={featuredProject.image}
                    alt={featuredProject.title}
                    className="w-full h-full object-contain rounded-[8px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                  />
                </div>

                <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[12px] font-mono text-muted-foreground mb-3">
                      <span className="text-primary">01 / Featured</span>
                      <span>Case study</span>
                    </div>

                    <h3 className="text-[22px] sm:text-[26px] font-medium tracking-[-0.02em] leading-[1.2] text-foreground mb-3">
                      {featuredProject.title}
                    </h3>

                    <p className="text-[14px] sm:text-[15px] text-muted-foreground leading-[1.65] mb-5">
                      {featuredProject.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {featuredProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-[6px] text-[12px] font-mono surface-raised text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <button
                      onClick={() => handleOpenCaseStudy(featuredProject.id)}
                      className="h-10 px-5 rounded-[8px] bg-primary text-primary-foreground font-medium text-[14px] inline-flex items-center gap-1.5 hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] duration-150"
                    >
                      <span>View case study</span>
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                    </button>

                    {featuredProject.liveUrl && (
                      <a
                        href={featuredProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-10 px-4 rounded-[8px] surface-raised text-foreground font-medium text-[14px] hover:border-foreground/20 transition-colors duration-150 inline-flex items-center gap-1.5"
                      >
                        <span>Live demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                      </a>
                    )}

                    {featuredProject.githubUrl && (
                      <a
                        href={featuredProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-10 px-4 rounded-[8px] surface-raised text-foreground font-medium text-[14px] hover:border-foreground/20 transition-colors duration-150 inline-flex items-center gap-1.5"
                      >
                        <Icon icon="lucide:github" className="w-4 h-4 text-muted-foreground" />
                        <span>Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )}

            {/* Remaining Projects Grid */}
            {otherProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {otherProjects.map((project, idx) => (
                  <article
                    key={project.id}
                    className="surface-card p-5 sm:p-6 flex flex-col justify-between gap-5 transition-colors duration-150 hover:border-foreground/15"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[12px] font-mono text-muted-foreground mb-3">
                        <span>{String(idx + 2).padStart(2, "0")} / Project</span>
                        <span>Case study</span>
                      </div>

                      <div
                        onClick={() => handleOpenCaseStudy(project.id)}
                        className="w-full aspect-[16/10] rounded-[10px] overflow-hidden border border-foreground/[0.08] mb-4 bg-muted flex items-center justify-center p-2 cursor-pointer group"
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-contain rounded-[6px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                        />
                      </div>

                      <h3 className="text-[20px] font-medium tracking-[-0.01em] text-foreground mb-2">
                        {project.title}
                      </h3>

                      <p className="text-[14px] text-muted-foreground leading-[1.6] mb-4">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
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

                    <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-foreground/[0.08]">
                      <button
                        onClick={() => handleOpenCaseStudy(project.id)}
                        className="flex-1 h-10 px-4 rounded-[8px] bg-primary text-primary-foreground font-medium text-[14px] inline-flex items-center justify-center gap-1.5 hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] duration-150"
                      >
                        <span>View case study</span>
                        <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-10 px-3.5 rounded-[8px] surface-raised text-foreground font-medium text-[13px] hover:border-foreground/20 transition-colors duration-150 inline-flex items-center gap-1.5"
                        >
                          <span>Demo</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-10 px-3.5 rounded-[8px] surface-raised text-foreground font-medium text-[13px] hover:border-foreground/20 transition-colors duration-150 inline-flex items-center gap-1.5"
                          aria-label={`${project.title} GitHub repository`}
                        >
                          <Icon icon="lucide:github" className="w-4 h-4 text-muted-foreground" />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </article>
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
