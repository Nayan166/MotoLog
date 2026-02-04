
"use client";

import { Route, Fuel, TrendingUp } from "lucide-react";

interface StatsSummaryProps {
  totalDistance: number;
  fuelEconomy: number;
  monthlyDistance: number;
}

export function StatsSummary({ totalDistance, fuelEconomy, monthlyDistance }: StatsSummaryProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
      <div className="bg-card/40 border border-white/5 p-5 rounded-2xl flex flex-col justify-between h-32 glass-card">
        <div className="bg-primary/10 w-10 h-10 rounded-xl flex items-center justify-center mb-2">
          <Route className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Total Ridden</p>
          <p className="text-2xl font-bold font-mono tracking-tighter">
            {totalDistance.toLocaleString()} <span className="text-xs text-muted-foreground font-sans">KM</span>
          </p>
        </div>
      </div>

      <div className="bg-card/40 border border-white/5 p-5 rounded-2xl flex flex-col justify-between h-32 glass-card">
        <div className="bg-primary/10 w-10 h-10 rounded-xl flex items-center justify-center mb-2">
          <Fuel className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Fuel Economy</p>
          <p className="text-2xl font-bold font-mono tracking-tighter">
            {fuelEconomy.toFixed(1)} <span className="text-xs text-muted-foreground font-sans">KM/L</span>
          </p>
        </div>
      </div>

      <div className="hidden md:flex bg-card/40 border border-white/5 p-5 rounded-2xl flex-col justify-between h-32 glass-card">
        <div className="bg-primary/10 w-10 h-10 rounded-xl flex items-center justify-center mb-2">
          <TrendingUp className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">This Month</p>
          <p className="text-2xl font-bold font-mono tracking-tighter">
            {monthlyDistance.toLocaleString()} <span className="text-xs text-muted-foreground font-sans">KM</span>
          </p>
        </div>
      </div>
    </div>
  );
}
