import { Terminal, Mail } from "lucide-react";
import { Section } from "./Section";

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const Footer = () => {
  return (
    <Section animate={false} className="py-12 md:py-16 bg-obsidian border-t border-white/5">
      <div className="bg-[#0D1117] border border-white/10 rounded-xl p-6 font-mono text-sm max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        
        <div className="flex items-center gap-3 text-slate-300">
          <Terminal className="w-5 h-5 text-electric-indigo" />
          <span>{`> ayobami.contact()`}</span>
          <span className="animate-pulse w-2 h-5 bg-cyber-cyan ml-1 inline-block" />
        </div>
        
        <div className="flex items-center gap-6">
          <a href="https://www.linkedin.com/in/ayobami-ajakaye" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
            <LinkedinIcon className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
          <a href="mailto:ajakayetolu@gmail.com" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
            <Mail className="w-4 h-4" />
            <span>Email</span>
          </a>
        </div>
        
      </div>
    </Section>
  );
};
