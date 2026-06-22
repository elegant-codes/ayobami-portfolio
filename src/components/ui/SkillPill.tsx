import { cn } from "@/lib/utils";

export const SkillPill = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  return (
    <span className={cn("inline-flex items-center px-3 py-1 rounded-md bg-obsidian-light border border-white/5 text-xs font-medium text-slate-300", className)}>
      {children}
    </span>
  );
};
