"use client";

import { Section } from "@/components/layout/Section";
import { Users, Code2, CloudCog } from "lucide-react";
import { motion } from "framer-motion";

export const Leadership = () => {
  return (
    <Section className="border-t border-white/5">
      <div className="mb-16 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tight">Leadership & Philosophy</h2>
        <p className="text-slate-400 text-lg font-light">
          I believe that robust architecture is only as good as the team building it. My approach balances technical excellence with healthy engineering cultures.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {/* Box 1: Mentorship */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.02 }}
          className="md:col-span-2 bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-3xl p-10 hover:border-white/20 transition-all cursor-default"
        >
          <Users className="w-10 h-10 text-electric-indigo mb-6" />
          <h3 className="text-2xl font-bold mb-3">Team Mentorship & Growth</h3>
          <p className="text-slate-400 text-base leading-relaxed font-light">
            Leading by example and fostering an environment of continuous learning. At Cecure Academy, I guided a cohort of junior engineers through complex Next.js builds, conducting rigorous code reviews and accelerating their path to autonomy.
          </p>
        </motion.div>
        
        {/* Box 2: Code Quality */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-3xl p-10 hover:border-white/20 transition-all cursor-default"
        >
          <Code2 className="w-10 h-10 text-cyber-cyan mb-6" />
          <h3 className="text-2xl font-bold mb-3">Code Quality</h3>
          <p className="text-slate-400 text-base leading-relaxed font-light">
            Enforcing established standards through TDD, Jest, and Cypress to ensure zero regressions in production.
          </p>
        </motion.div>
        
        {/* Box 3: Architecture */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.01 }}
          className="md:col-span-3 bg-gradient-to-r from-obsidian-light to-transparent border border-white/10 rounded-3xl p-10 flex flex-col md:flex-row items-center gap-10 hover:border-electric-indigo/30 transition-all cursor-default overflow-hidden relative group"
        >
          <div className="absolute right-0 top-0 w-64 h-64 bg-electric-indigo/10 blur-[80px] rounded-full group-hover:bg-electric-indigo/20 transition-colors duration-700 pointer-events-none" />
          <div className="p-5 bg-obsidian rounded-full border border-white/5 relative z-10 shrink-0 group-hover:scale-110 transition-transform duration-500">
            <CloudCog className="w-12 h-12 text-electric-indigo" />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-3">AWS Architecture & Scale</h3>
            <p className="text-slate-400 text-base leading-relaxed max-w-3xl font-light">
              As a certified AWS Solutions Architect, I bridge the gap between frontend interfaces and serverless backend infrastructure. I design resilient systems using API Gateway, Lambda, and S3, ensuring our web applications are not just beautiful, but highly available and scalable under load.
            </p>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};
