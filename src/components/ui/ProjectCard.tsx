"use client";

import { ExternalLink, Database } from "lucide-react";
import { SkillPill } from "./SkillPill";
import { motion } from "framer-motion";

export interface ProjectProps {
  title: string;
  role: string;
  impact: string;
  stack: string[];
  link: string;
  index: number;
}

export const ProjectCard = ({ title, role, impact, stack, link, index }: ProjectProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -10 }}
      className="group relative flex flex-col justify-between bg-[#111827] border border-white/5 rounded-3xl p-8 overflow-hidden transition-all duration-700 hover:border-electric-indigo/40 hover:shadow-2xl hover:shadow-electric-indigo/20"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-electric-indigo/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      
      <div className="z-10">
        <h3 className="text-3xl font-display font-bold text-slate-100 mb-2 group-hover:text-electric-indigo transition-colors duration-500">{title}</h3>
        <p className="text-cyber-cyan font-mono text-sm mb-6 uppercase tracking-widest">{role}</p>
        
        <p className="text-slate-400 text-base mb-8 leading-relaxed font-light">
          {impact}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-10">
          {stack.map((s) => (
            <SkillPill key={s} className="bg-white/5 border-transparent text-xs px-3 py-1 group-hover:bg-white/10 transition-colors duration-500">{s}</SkillPill>
          ))}
        </div>
      </div>
      
      <div className="z-10 flex items-center gap-6 mt-auto pt-6 border-t border-white/5">
        <a href={link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors group/link">
          <ExternalLink className="w-4 h-4 group-hover/link:rotate-12 transition-transform duration-300" />
          <span className="group-hover/link:underline underline-offset-4">Live Site</span>
        </a>
        <button className="flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors group/link ml-auto">
          <Database className="w-4 h-4 group-hover/link:-translate-y-1 transition-transform duration-300" />
          <span className="group-hover/link:underline underline-offset-4">Architecture</span>
        </button>
      </div>
    </motion.div>
  );
};
