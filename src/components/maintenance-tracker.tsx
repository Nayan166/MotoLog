
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Droplets, CircleSlash, Cog, ChevronRight } from "lucide-react";

const tasks = [
  { id: "1", name: "Oil Change", icon: Droplets, interval: 5000, lastDone: 42000, current: 45600 },
  { id: "2", name: "Chain Lube", icon: CircleSlash, interval: 500, lastDone: 45400, current: 45600 },
  { id: "3", name: "Tire Pressure", icon: Cog, interval: 1000, lastDone: 45000, current: 45600 },
];

export function MaintenanceTracker() {
  return (
    <Card className="glass-card overflow-hidden">
      <CardHeader className="p-6">
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          <RefreshCw className="w-5 h-5 text-primary" />
          Maintenance
        </CardTitle>
      </CardHeader>
      <CardContent className="px-6 pb-8 space-y-10">
        {tasks.map((task) => {
          const distanceSince = task.current - task.lastDone;
          const percentage = Math.min(100, (distanceSince / task.interval) * 100);
          const isOverdue = percentage >= 90;

          return (
            <div key={task.id} className="space-y-5">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-2xl ${isOverdue ? 'bg-destructive/10' : 'bg-primary/10'}`}>
                    <task.icon className={`w-5 h-5 ${isOverdue ? 'text-destructive' : 'text-primary'}`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-white">{task.name}</h3>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                      Last: {task.lastDone.toLocaleString()} km
                    </p>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="h-11 min-w-[4rem] text-[10px] uppercase font-black border-white/10 hover:border-primary/50">
                  Log
                </Button>
              </div>
              <div className="space-y-3">
                <div className="relative h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={`absolute inset-y-0 left-0 transition-all duration-1000 ${isOverdue ? 'bg-destructive' : 'orange-gradient'}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-slate-500">{distanceSince} km since last</span>
                  <span className={isOverdue ? "text-destructive animate-pulse" : "text-slate-500"}>
                    Interval: {task.interval} km
                  </span>
                </div>
              </div>
            </div>
          );
        })}
        
        <Button variant="ghost" className="w-full h-12 text-sm font-bold text-slate-400 hover:text-primary transition-colors group">
          View Detailed History
          <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
        </Button>
      </CardContent>
    </Card>
  );
}
