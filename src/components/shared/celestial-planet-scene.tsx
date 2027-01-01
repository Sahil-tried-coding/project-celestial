"use client";

import Image from "next/image";
import { Layers, Zap, Globe } from "lucide-react";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}

function ServiceCard({ icon, title, subtitle }: ServiceCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-[#7F639F]/30 bg-[#25142E]/60 px-4 py-3 backdrop-blur-md transition-all duration-300 hover:border-[#E0AED0]/40 hover:bg-[#351d42]/70 cursor-default select-none">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#7F639F]/20 text-[#E0AED0]">
        {icon}
      </div>
      <div>
        <p className="text-xs font-semibold text-white leading-tight">{title}</p>
        <p className="text-[11px] text-white/50 leading-tight mt-0.5">{subtitle}</p>
      </div>
    </div>
  );
}

export { ServiceCard };
