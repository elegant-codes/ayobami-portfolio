import { cn } from "@/lib/utils";

export const StatusBadge = ({ className }: { className?: string }) => {
  return (
    <div className={cn("inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-slate-300", className)}>
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-cyan opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyber-cyan"></span>
      </span>
      Available for Technical Leadership Roles
    </div>
  );
};
