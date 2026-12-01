"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useRouter } from "next/navigation";
import { usePortfolio } from "@/context/PortfolioContext";
import { Skeleton } from "@/components/ui/skeleton";
import { useHackathonsQuery } from "@/hooks/usePortfolioQueries";
import { AnimatedCardShowcase } from "@/components/AnimatedCardShowcase";
import { ExternalLink } from "lucide-react";

const Hackathons = () => {
  const { ref, isVisible } = useScrollAnimation();
  const router = useRouter();
  const { openHackathon, isMobile } = usePortfolio();
  const { data: hackathons, isLoading } = useHackathonsQuery();
  const hackathonList = hackathons || [];

  if (isLoading && !hackathons) {
    return (
      <section id="hackathons" className="py-8 sm:py-12">
        <div className="max-w-4xl mx-auto space-y-6">
          <Skeleton className="h-64 sm:h-80 w-full rounded-[16px]" />
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} id="hackathons" className="py-8 sm:py-12 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <span className="block text-[12px] font-mono text-muted-foreground mb-2">
            04 / Competitions
          </span>
          <h2 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.02em] leading-[1.15] text-foreground">
            Hackathons
          </h2>
        </div>

        {hackathonList.length === 0 ? (
          <div className="text-center py-12 text-[14px] text-muted-foreground">
            No hackathons posted yet.
          </div>
        ) : (
          <div
            className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
          >
            <AnimatedCardShowcase
              items={hackathonList}
              getItemKey={(hackathon) => hackathon.id}
              renderItem={(hackathon) => (
                <div className="surface-card p-6 sm:p-8 flex flex-col space-y-5 w-full">
                  <div className="w-full aspect-[16/10] sm:aspect-video rounded-[10px] overflow-hidden border border-foreground/[0.08] flex items-center justify-center p-3 bg-muted">
                    <img
                      src={hackathon.image}
                      alt={hackathon.title}
                      className="w-full h-full object-contain rounded-[6px]"
                    />
                  </div>

                  <h3 className="text-[20px] sm:text-[24px] font-medium tracking-[-0.01em] text-foreground leading-tight">
                    {hackathon.title}
                  </h3>

                  <p className="text-muted-foreground leading-[1.6] text-[14px] sm:text-[15px]">
                    {hackathon.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {hackathon.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-[6px] text-[12px] font-mono surface-raised text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2 w-full">
                    <button
                      className="flex-1 h-10 px-5 rounded-[8px] bg-primary text-primary-foreground font-medium text-[14px] hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] duration-150"
                      onClick={() =>
                        isMobile
                          ? router.push(`/hackathon/${hackathon.id}`)
                          : openHackathon(hackathon.id)
                      }
                    >
                      View full story
                    </button>

                    {hackathon.demoUrl && (
                      <a
                        href={hackathon.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-10 px-5 rounded-[8px] surface-raised text-foreground font-medium text-[14px] hover:border-foreground/20 transition-colors duration-150 inline-flex items-center justify-center gap-2"
                      >
                        <ExternalLink className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                        <span>Live demo</span>
                      </a>
                    )}
                  </div>
                </div>
              )}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default Hackathons;
