"use client";

import { MapPin, Calendar } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Skeleton } from "@/components/ui/skeleton";
import { useExperiencesQuery } from "@/hooks/usePortfolioQueries";

const Experience = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { data: experiences, isLoading } = useExperiencesQuery();
  const experienceList = experiences || [];

  return (
    <section ref={ref} id="experience" className="py-8 sm:py-12 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <span className="block text-[12px] font-mono text-muted-foreground mb-2">
            06 / Experience
          </span>
          <h2 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.02em] leading-[1.15] text-foreground">
            Work history
          </h2>
        </div>

        {isLoading && !experiences ? (
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <Skeleton key={i} className="h-44 w-full rounded-[16px]" />
            ))}
          </div>
        ) : experienceList.length === 0 ? (
          <div className="text-center py-12 text-[14px] text-muted-foreground">
            No experiences available to display.
          </div>
        ) : (
          <div className="space-y-4">
            {experienceList.map((exp, index) => (
              <div
                key={exp.id || index}
                className={`surface-card p-6 sm:p-8 transition-[opacity,transform,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-foreground/15 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                }`}
              >
                <div className="flex flex-col gap-1.5 mb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-[20px] font-medium tracking-[-0.01em] text-foreground">
                      {exp.role}
                    </h3>
                    <span className="px-2.5 py-1 rounded-[6px] surface-raised text-[12px] font-mono text-muted-foreground">
                      {exp.workType}
                    </span>
                  </div>

                  <span className="text-[15px] font-medium text-primary">
                    {exp.company}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-[13px] font-mono text-muted-foreground mb-4">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{exp.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <p className="text-[14px] sm:text-[15px] text-muted-foreground leading-[1.6]">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Experience;
