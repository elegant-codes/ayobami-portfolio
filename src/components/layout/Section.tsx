"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  containerClassName?: string;
  animate?: boolean;
}

export const Section = ({ children, className, containerClassName, animate = true, ...props }: SectionProps) => {
  const content = (
    <div className={cn("container mx-auto px-6 max-w-7xl", containerClassName)}>
      {children}
    </div>
  );

  return (
    <section className={cn("py-24 md:py-32 w-full", className)} {...props}>
      {animate ? (
        <motion.div 
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} 
        >
          {content}
        </motion.div>
      ) : (
        content
      )}
    </section>
  );
};
