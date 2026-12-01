"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { usePortfolio } from "@/context/PortfolioContext";
import { useProfileQuery } from "@/hooks/usePortfolioQueries";
import { ArrowUpRight } from "lucide-react";

const DEFAULT_PROFILE = {
  name: "Hammad",
  fullName: "Hammad Ismail",
  title: "Full-Stack & AI Developer",
  profileImage: "/profile.webp",
  bioQuote:
    "Full-stack and AI developer building production web, mobile, and LLM-powered systems.",
  bio: [
    "Specializing in React, Next.js, React Native, Node.js, FastAPI, and NestJS, with backend systems built on MongoDB, PostgreSQL, and Neo4j.",
    "Integrating language models and structured workflows into reliable, human-facing software.",
  ],
};

const Hero = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { navigateToSection } = usePortfolio();
  const { data: profile } = useProfileQuery();
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const activeProfile = profile
    ? {
        ...DEFAULT_PROFILE,
        ...profile,
        name: profile.name.includes("Hammad")
          ? "Hammad"
          : profile.name.split(" ")[0] || "Hammad",
      }
    : DEFAULT_PROFILE;

  const scrollToSection = (id: string) => {
    navigateToSection(id as any);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="profile" className="pt-8 sm:pt-12 pb-8 scroll-mt-24">
      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16">
        {/* Hero Split */}
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
          }`}
        >
          {/* Portrait */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
            <button
              type="button"
              onClick={() => setPreviewImage(activeProfile.profileImage)}
              className="group surface-card p-2 max-w-[280px] sm:max-w-[340px] w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Preview profile photo"
            >
              <div className="aspect-[4/5] rounded-[8px] overflow-hidden bg-muted">
                <img
                  src={activeProfile.profileImage}
                  alt={activeProfile.fullName}
                  className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-center justify-between px-2 pt-2.5 pb-1 text-[12px] font-mono text-muted-foreground">
                <span>{activeProfile.fullName}</span>
              </div>
            </button>
          </div>

          {/* Copy & Actions */}
          <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 text-[12px] font-mono text-muted-foreground mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              <span>Available for Full-Stack & AI roles</span>
            </div>

            <h1 className="text-[38px] sm:text-[56px] lg:text-[64px] font-medium tracking-[-0.03em] leading-[1.05] text-foreground mb-4">
              {activeProfile.fullName}
            </h1>

            <p className="text-[18px] sm:text-[20px] leading-[1.5] text-muted-foreground max-w-[36rem] mb-6">
              {activeProfile.bioQuote}
            </p>

            <div className="space-y-2 max-w-[36rem] mb-8">
              {activeProfile.bio.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[14px] sm:text-[15px] text-muted-foreground leading-[1.6]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => scrollToSection("projects")}
                className="h-11 px-5 rounded-[8px] bg-primary text-primary-foreground text-[14px] font-medium inline-flex items-center gap-2 hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] duration-150"
              >
                <span>View projects</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </button>

              <button
                onClick={() => scrollToSection("contact")}
                className="h-11 px-5 rounded-[8px] surface-raised text-foreground text-[14px] font-medium hover:border-foreground/20 active:scale-[0.98] transition-[border-color,transform] duration-150"
              >
                Get in touch
              </button>
            </div>
          </div>
        </div>

        {/* Studio Spec Card */}
        <div className="surface-panel p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="surface-raised rounded-[12px] p-5 font-mono text-[12px] sm:text-[13px] leading-relaxed">
                <div className="flex items-center justify-between text-muted-foreground pb-3 mb-3 border-b border-foreground/[0.08]">
                  <span>developer.ts</span>
                  <span>typescript</span>
                </div>
                <div className="space-y-1 text-foreground">
                  <div>
                    <span className="text-muted-foreground">const</span>{" "}
                    <span>profile</span> = {"{"}
                  </div>
                  <div className="pl-4">
                    <span className="text-muted-foreground">role:</span>{" "}
                    <span className="text-primary">
                      &quot;{activeProfile.title}&quot;
                    </span>
                    ,
                  </div>
                  <div className="pl-4">
                    <span className="text-muted-foreground">stack:</span> [
                    &quot;Next.js&quot;, &quot;FastAPI&quot;, &quot;NestJS&quot;],
                  </div>
                  <div className="pl-4">
                    <span className="text-muted-foreground">data:</span> [
                    &quot;PostgreSQL&quot;, &quot;MongoDB&quot;, &quot;Neo4j&quot;],
                  </div>
                  <div className="pl-4">
                    <span className="text-muted-foreground">focus:</span>{" "}
                    &quot;Production web & AI systems&quot;
                  </div>
                  <div>{"};"}</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col items-start text-left space-y-4">
              <span className="text-[12px] font-mono text-muted-foreground">
                01 / Approach
              </span>
              <h2 className="text-[24px] sm:text-[32px] font-medium tracking-[-0.02em] leading-[1.15] text-foreground">
                Systems architecture & thoughtful interfaces
              </h2>
              <p className="text-[14px] sm:text-[15px] text-muted-foreground leading-[1.6] max-w-[38rem]">
                I enjoy turning complex backend workflows and language model pipelines into clear, responsive software. Every layer—from database schema to interaction timing—is built to feel deliberate and reliable.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {["Full-stack architecture", "Applied AI & LLMs", "Interactive 3D UI"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-[6px] surface-raised text-[12px] font-mono text-muted-foreground"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={!!previewImage} onOpenChange={(open) => !open && setPreviewImage(null)}>
        <DialogContent className="max-w-xl surface-panel p-3">
          <DialogTitle className="sr-only">Profile Preview</DialogTitle>
          {previewImage && (
            <img
              src={previewImage}
              alt="Profile avatar preview"
              className="w-full h-auto max-h-[75vh] object-cover rounded-[12px]"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Hero;
