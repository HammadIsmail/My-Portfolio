"use client";

import { useState } from "react";
import { services } from "@/data/services";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex] || services[0];

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-8 sm:py-12 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <span className="block text-[12px] font-mono text-muted-foreground mb-2">
            05 / Expertise
          </span>
          <h2 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.02em] leading-[1.15] text-foreground">
            Technical services
          </h2>
          <p className="mt-2 text-[14px] sm:text-[15px] text-muted-foreground max-w-[38rem]">
            End-to-end engineering across web platforms, AI workflows, mobile apps, and cloud infrastructure.
          </p>
        </div>

        {/* Mobile: In-place Accordion (no scrolling down to read details) */}
        <div className="lg:hidden space-y-2.5">
          {services.map((service, idx) => {
            const isOpen = idx === activeIndex;
            return (
              <div
                key={service.id}
                className={cn(
                  "surface-card overflow-hidden transition-colors duration-150",
                  isOpen ? "border-foreground/[0.14]" : ""
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveIndex(isOpen ? -1 : idx)}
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
                      {service.title}
                    </span>
                  </div>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 shrink-0 text-muted-foreground transition-transform duration-200",
                      isOpen ? "rotate-180 text-primary" : ""
                    )}
                    strokeWidth={1.5}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-3 space-y-4 border-t border-foreground/[0.08]">
                    <p className="text-[14px] text-muted-foreground leading-[1.6]">
                      {service.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {service.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-[6px] surface-raised text-[11px] font-mono text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={scrollToContact}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-primary"
                    >
                      <span>Discuss a project</span>
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop: 2D Interactive Split-Screen Capabilities */}
        <div className="hidden lg:grid surface-panel p-4 grid-cols-12 gap-4 items-stretch">
          {/* Left: Capability Selector List */}
          <div
            className="col-span-5 flex flex-col gap-1.5"
            role="tablist"
            aria-label="Technical services"
          >
            {services.map((service, idx) => {
              const isActive = idx === activeIndex || (activeIndex === -1 && idx === 0);
              return (
                <button
                  key={service.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "w-full text-left px-4 py-3.5 rounded-[10px] border transition-[background-color,border-color,color] duration-150 flex items-center justify-between gap-3",
                    isActive
                      ? "bg-card border-foreground/[0.12] text-foreground shadow-sm"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:bg-card/50"
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={cn(
                        "text-[12px] font-mono shrink-0",
                        isActive ? "text-primary" : "text-muted-foreground"
                      )}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[15px] font-medium truncate">
                      {service.title}
                    </span>
                  </div>

                  <ArrowRight
                    className={cn(
                      "w-4 h-4 shrink-0 transition-[opacity,transform] duration-150",
                      isActive
                        ? "opacity-100 text-primary translate-x-0"
                        : "opacity-0 -translate-x-1"
                    )}
                    strokeWidth={1.5}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Active Capability Detail Panel */}
          <div
            role="tabpanel"
            className="col-span-7 surface-card p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2 text-[12px] font-mono text-muted-foreground">
                <span>
                  {String((activeIndex === -1 ? 0 : activeIndex) + 1).padStart(2, "0")} / Capability
                </span>
                <span>{activeService.technologies.length} technologies</span>
              </div>

              <div>
                <h3 className="text-[26px] font-medium tracking-[-0.02em] text-foreground mb-2.5">
                  {activeService.title}
                </h3>
                <p className="text-[15px] text-muted-foreground leading-[1.65]">
                  {activeService.description}
                </p>
              </div>

              <div>
                <span className="block text-[12px] font-mono text-muted-foreground mb-2.5">
                  Stack & tools
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeService.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-[6px] surface-raised text-[12px] font-mono text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-foreground/[0.08] flex items-center justify-between gap-4">
              <span className="text-[13px] text-muted-foreground">
                Available for project & contract work
              </span>
              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-primary hover:opacity-80 transition-opacity duration-150 shrink-0"
              >
                <span>Discuss a project</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
