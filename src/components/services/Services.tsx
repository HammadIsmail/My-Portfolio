"use client";

import { services } from "@/data/services";
import { LayoutGrid, Orbit } from "lucide-react";
import { useState } from "react";
import ServiceCard from "./ServiceCard";
import { OrbitingServices3D } from "./OrbitingServices3D";

const Services = () => {
  const [viewMode, setViewMode] = useState<"3d" | "grid">("3d");

  return (
    <section id="services" className="py-8 sm:py-12 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="block text-[12px] font-mono text-muted-foreground mb-2">
              07 / Expertise
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.02em] leading-[1.15] text-foreground">
              Technical services
            </h2>
            <p className="mt-2 text-[14px] text-muted-foreground max-w-[36rem]">
              Building scalable web applications, AI-powered solutions, and cross-platform mobile experiences.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 surface-raised rounded-[10px] self-start md:self-auto">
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

        {viewMode === "3d" ? (
          <OrbitingServices3D services={services} />
        ) : (
          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;
