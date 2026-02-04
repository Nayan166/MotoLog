"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Droplets, CircleSlash, Cog, ChevronRight } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const tasks = [
  { id: "1", name: "Engine Oil", icon: Droplets, interval: 6000, lastDone: 42000, current: 48500 },
  { id: "2", name: "Chain Maintenance", icon: CircleSlash, interval: 500, lastDone: 48200, current: 48500 },
  { id: "3", name: "Tire Pressure", icon: Cog, interval: 1000, lastDone: 48000, current: 48500 },
];

export function MaintenanceTracker() {
  return (
    <Card className="glass-card overflow-hidden">
      <CardHeader className="p-6">
        <CardTitle className="text-xl font-bold flex items-center gap-2 text-foreground">
          <RefreshCw className="w-5 h-5 text-secondary" />
          Track Service
        </CardTitle>
      </CardHeader>
      <CardContent className="px-6 pb-8 space-y-10">
        {tasks.map((task) => {
          const distanceSince = task.current - task.lastDone;
          const percentage = Math.min(100, (distanceSince / task.interval) * 100);
          const isOverdue = percentage >= 90;

          return (
            <div key={task.id} className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-2xl ${isOverdue ? 'bg-primary/20' : 'bg-secondary/20'}`}>
                    <task.icon className={`w-5 h-5 ${isOverdue ? 'text-primary' : 'text-secondary'}`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-white">{task.name}</h3>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                      At: {task.lastDone.toLocaleString()} km
                    </p>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="h-11 min-w-[4.5rem] text-[10px] uppercase font-black border-white/10 hover:border-secondary">
                  LOG
                </Button>
              </div>
              <div className="space-y-3">
                <div className="relative h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={`absolute inset-y-0 left-0 transition-all duration-1000 ${isOverdue ? 'bg-primary' : 'bg-secondary'}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-muted-foreground">{distanceSince} km since last</span>
                  <span className={isOverdue ? "text-primary animate-pulse" : "text-muted-foreground"}>
                    Limit: {task.interval} km
                  </span>
                </div>
              </div>
            </div>
          );
        })}
        
        <Button variant="ghost" className="w-full h-12 text-sm font-bold text-muted-foreground hover:text-secondary transition-colors group">
          Detailed Logbook
          <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
        </Button>
      </CardContent>
    </Card>
  );
}
