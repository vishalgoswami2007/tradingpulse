// src/pages/Dashboard/components/KPICard.tsx

import { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  subtext: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
}

export function KPICard({ title, value, subtext, icon: Icon, trend = "neutral" }: KPICardProps) {
  return (
    <div className="p-5 rounded-2xl bg-[#0A0E0C] border border-white/10 flex flex-col justify-between">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
          <Icon className="w-5 h-5" />
        </div>
        {trend === "up" && (
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            ↑ LIVE
          </span>
        )}
      </div>
      <div>
        <p className="text-xs font-mono text-zinc-400 mb-1">{title}</p>
        <p className="text-2xl font-bold font-mono text-white">{value}</p>
        <p className="text-[11px] text-zinc-500 mt-1">{subtext}</p>
      </div>
    </div>
  );
}