"use client";

import Image from "next/image";
import { Gauge, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

interface BikeHeaderProps {
  model: string;
  odometer: number;
}

export function BikeHeader({ model, odometer }: BikeHeaderProps) {
  const bikeImage = (PlaceHolderImages || []).find((img) => img.id === "bike-hero");

  return (
    <div className="relative w-full overflow-hidden rounded-[2rem] bg-slate-900 border border-white/5 mb-8 shadow-2xl">
      <div className="relative h-64 sm:h-80 w-full group">
        <Image
          src={bikeImage?.imageUrl || "https://picsum.photos/seed/bike/800/600"}
          alt={model}
          fill
          className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
          data-ai-hint="motorcycle sportsbike"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col sm:flex-row justify-between items-end gap-6">
        <div className="space-y-2">
          <Badge variant="outline" className="mb-2 bg-primary/20 text-primary border-primary/20 text-[10px] font-black uppercase tracking-[0.2em]">Active Vehicle</Badge>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tighter text-white italic uppercase">{model}</h1>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-slate-800/50 backdrop-blur-md px-4 py-2 rounded-xl border border-white/5">
              <Gauge className="w-5 h-5 text-primary" />
              <span className="font-mono text-xl font-black text-primary italic">
                {odometer.toLocaleString()} <span className="text-xs font-sans not-italic text-slate-400">KM</span>
              </span>
            </div>
          </div>
        </div>
        
        <Button variant="outline" size="sm" className="bg-white/5 border-white/10 hover:bg-primary/10 hover:text-primary hover:border-primary/30 text-white gap-2 h-11 px-6 rounded-xl font-bold transition-all">
          <Settings className="w-4 h-4" />
          Settings
        </Button>
      </div>
    </div>
  );
}

function Badge({ children, variant, className }: { children: React.ReactNode, variant?: string, className?: string }) {
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-[10px] ${className}`}>
      {children}
    </span>
  );
}
