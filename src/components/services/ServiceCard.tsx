"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { Service } from "@/types/service";

type ServiceCardProps = {
  service: Service;
  index: number;
};

const ServiceCard = ({ service, index }: ServiceCardProps) => {
  const prefersReducedMotion = useReducedMotion();

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.35,
        delay: prefersReducedMotion ? 0 : Math.min(index, 5) * 0.05,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="h-full"
    >
      <div className="surface-card p-6 flex flex-col justify-between h-full transition-colors duration-150 hover:border-foreground/15">
        <div>
          <div className="w-full aspect-video rounded-[10px] border border-foreground/[0.08] mb-4 bg-muted flex items-center justify-center p-3">
            <img
              src={service.image}
              alt={service.imageAlt}
              className="max-h-36 max-w-full object-contain"
              draggable={false}
            />
          </div>

          <h3 className="text-[20px] font-medium tracking-[-0.01em] text-foreground mb-2">
            {service.title}
          </h3>

          <p className="text-[14px] text-muted-foreground leading-[1.6] mb-4">
            {service.description}
          </p>
        </div>

        <ul className="flex flex-wrap gap-1.5 pt-2" aria-label={`${service.title} technologies`}>
          {service.technologies.map((tech) => (
            <li key={tech}>
              <span className="inline-block rounded-[6px] surface-raised text-muted-foreground px-2.5 py-1 text-[12px] font-mono">
                {tech}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
