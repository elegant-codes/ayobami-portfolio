"use client";

import { motion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Section } from "@/components/layout/Section";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
};

export const Hero = () => {
  return (
    <Section animate={false} className="min-h-[95vh] flex flex-col justify-center relative overflow-hidden">
      {/* Background glow effect */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electric-indigo/20 blur-[120px] rounded-full pointer-events-none" 
      />
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto space-y-8"
      >
        <motion.div variants={itemVariants}>
          <StatusBadge />
        </motion.div>
        
        <motion.div variants={itemVariants} className="space-y-4">
          <p className="text-cyber-cyan font-mono text-lg md:text-xl uppercase tracking-[0.2em]">
            Ayobami Ajakaye
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight text-slate-white leading-[1.05]">
            Engineering Scalable Web Architectures.
          </h1>
        </motion.div>
        
        <motion.div variants={itemVariants}>
          <p className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed">
            Frontend Team Lead & AWS Certified Solutions Architect building high-performance, resilient digital experiences.
          </p>
        </motion.div>
        
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-6 pt-8">
          <Button href="#projects" variant="primary" className="h-14 px-8 text-lg rounded-full hover:scale-105 transition-transform duration-300">
            View Executive Projects
          </Button>
          <Button href="https://www.linkedin.com/in/ayobami-ajakaye" target="_blank" rel="noopener noreferrer" variant="outline" className="h-14 px-8 text-lg rounded-full hover:scale-105 transition-transform duration-300 border-white/30 hover:border-white">
            Read My Story
          </Button>
        </motion.div>
      </motion.div>
    </Section>
  );
};
