
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Droplets, CircleSlash, RefreshCw, Cog, ChevronRight } from "lucide-react";

const tasks = [
  { id: "1", name: "Oil Change", icon: Droplets, interval: 5000, lastDone: 42000, current: 45600 },
  { id: "2", name: "Chain Clean & Lube", icon: CircleSlash, interval: 500, lastDone: 45400, current: 45600 },
  { id: "3", name: "Tire Pressure", icon: Cog, interval: 1000, lastDone: 45000, current: 45600 },
];

export function MaintenanceTracker() {
  return (
    <Card className="bg-card/30 border-white/5 backdrop-blur-md glass-card overflow-hidden">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          <RefreshCw className="w-5 h-5 text-primary animate-spin-slow" />
          Maintenance
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        {tasks.map((task) => {
          const distanceSince = task.current - task.lastDone;
          const percentage = Math.min(100, (distanceSince / task.interval) * 100);
          const isOverdue = percentage >= 90;

          return (
            <div key={task.id} className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl ${isOverdue ? 'bg-destructive/10' : 'bg-primary/10'}`}>
                    <task.icon className={`w-4 h-4 ${isOverdue ? 'text-destructive' : 'text-primary'}`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm tracking-tight">{task.name}</h3>
                    <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest">
                      Last: {task.lastDone.toLocaleString()} km
                    </p>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="h-7 text-[10px] uppercase font-black border-white/10 hover:border-primary/50 hover:bg-primary/5 px-2">
                  Log
                </Button>
              </div>
              <div className="space-y-2">
                <div className="relative h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className={`absolute inset-y-0 left-0 transition-all duration-1000 ${isOverdue ? 'bg-destructive' : 'orange-gradient'}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <div className="flex justify-between text-[9px] font-black uppercase tracking-widest">
                  <span className="text-muted-foreground">{distanceSince} km since last</span>
                  <span className={isOverdue ? "text-destructive animate-pulse" : "text-slate-500"}>
                    Interval: {task.interval} km
                  </span>
                </div>
              </div>
            </div>
          );
        })}
        
        <Button variant="ghost" className="w-full text-xs font-bold text-slate-400 hover:text-primary transition-colors group mt-2">
          View Detailed History
          <ChevronRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
        </Button>
      </CardContent>
    </Card>
  );
}
