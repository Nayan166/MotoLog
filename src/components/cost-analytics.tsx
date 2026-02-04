
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IndianRupee, TrendingDown, Fuel } from "lucide-react";

export function CostAnalytics() {
  const totalKm = 45600;
  const totalSpent = 125400;
  const costPerKm = (totalSpent / totalKm).toFixed(2);

  return (
    <Card className="glass-card mb-8">
      <CardHeader>
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          <TrendingDown className="w-5 h-5 text-primary" />
          Cost Analytics
        </CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white/5 p-4 rounded-2xl flex items-center gap-4 h-24">
          <div className="bg-primary/10 p-3 rounded-xl">
            <IndianRupee className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Cost per KM</p>
            <p className="text-2xl font-black font-mono tracking-tighter text-white">
              ₹{costPerKm}
            </p>
          </div>
        </div>
        <div className="bg-white/5 p-4 rounded-2xl flex items-center gap-4 h-24">
          <div className="bg-primary/10 p-3 rounded-xl">
            <Fuel className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total Fuel Exp.</p>
            <p className="text-2xl font-black font-mono tracking-tighter text-white">
              ₹{totalSpent.toLocaleString()}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
