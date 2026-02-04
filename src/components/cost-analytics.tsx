"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IndianRupee, TrendingDown, Fuel } from "lucide-react";

export function CostAnalytics() {
  const totalKm = 48500;
  const totalSpent = 142000;
  const costPerKm = (totalSpent / totalKm).toFixed(2);

  return (
    <Card className="glass-card mb-8">
      <CardHeader>
        <CardTitle className="text-xl font-bold flex items-center gap-2 text-foreground">
          <TrendingDown className="w-5 h-5 text-secondary" />
          Expense Tracking
        </CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-black/40 p-5 rounded-2xl flex items-center gap-4 border border-white/5">
          <div className="bg-secondary/20 p-3 rounded-xl">
            <IndianRupee className="w-6 h-6 text-secondary" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Cost per KM</p>
            <p className="text-2xl font-black font-mono tracking-tighter text-foreground">
              ₹{costPerKm}
            </p>
          </div>
        </div>
        <div className="bg-black/40 p-5 rounded-2xl flex items-center gap-4 border border-white/5">
          <div className="bg-primary/20 p-3 rounded-xl">
            <Fuel className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Total Fuel</p>
            <p className="text-2xl font-black font-mono tracking-tighter text-foreground">
              ₹{totalSpent.toLocaleString()}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
