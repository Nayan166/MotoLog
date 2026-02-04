"use client";

import Image from "next/image";
import { Gauge, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";

interface BikeHeaderProps {
  model: string;
  odometer: number;
}

export function BikeHeader({ model, odometer }: BikeHeaderProps) {
  const bikeImage = (PlaceHolderImages || []).find((img) => img.id === "bike-hero");

  return (
    <div className="relative w-full overflow-hidden rounded-[1.5rem] bg-card border border-white/5 mb-8 shadow-2xl">
      <div className="relative h-64 sm:h-80 w-full group">
        <Image
          src={bikeImage?.imageUrl || "https://picsum.photos/seed/hrc/800/600"}
          alt={model}
          fill
          className="object-cover opacity-70 group-hover:scale-105 transition-transform duration-700"
          data-ai-hint="motorcycle sportbike"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent" />
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col sm:flex-row justify-between items-end gap-6">
        <div className="space-y-3">
          <Badge className="bg-secondary text-white border-none text-[10px] font-black uppercase tracking-[0.2em]">HRC Racing Edition</Badge>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tighter text-foreground italic uppercase">{model}</h1>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
              <Gauge className="w-5 h-5 text-secondary" />
              <span className="font-mono text-xl font-black text-white italic">
                {odometer.toLocaleString()} <span className="text-xs font-sans not-italic text-muted-foreground">KM</span>
              </span>
            </div>
          </div>
        </div>
        
        <Button variant="outline" size="sm" className="bg-white/5 border-white/10 hover:bg-primary hover:text-white text-white gap-2 h-12 px-6 rounded-xl font-bold transition-all">
          <Settings className="w-4 h-4" />
          Bike Setup
        </Button>
      </div>
    </div>
  );
}
