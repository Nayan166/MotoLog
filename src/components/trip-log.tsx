"use client";

import { MapPin, Calendar, MoveRight, Trash2, IndianRupee } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface Trip {
  id: string;
  name: string;
  distance: number;
  date: string;
  type: string;
  fuelCost?: number;
}

interface TripLogProps {
  trips: Trip[];
  onDelete?: (id: string) => void;
}

export function TripLog({ trips, onDelete }: TripLogProps) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center px-2">
        <h2 className="text-xl font-bold flex items-center gap-2 text-foreground uppercase tracking-tight">
          <MapPin className="w-5 h-5 text-secondary" />
          Mission History
        </h2>
        <span className="text-muted-foreground text-xs font-bold uppercase tracking-widest">{trips.length} Logs</span>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        {trips.length === 0 ? (
          <div className="glass-card rounded-2xl p-10 text-center border-dashed border-white/10">
            <p className="text-muted-foreground">No rides recorded. Start your first mission!</p>
          </div>
        ) : (
          trips.map((trip) => (
            <div key={trip.id} className="glass-card rounded-2xl p-6 group transition-all hover:border-secondary/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                 {onDelete && (
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-10 w-10 text-muted-foreground hover:text-primary"
                      onClick={() => onDelete(trip.id)}
                    >
                      <Trash2 className="w-5 h-5" />
                    </Button>
                 )}
              </div>
              <div className="flex justify-between items-start mb-6">
                <div className="space-y-1">
                  <h3 className="font-bold text-lg leading-tight text-foreground">{trip.name}</h3>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                    <Calendar className="w-3 h-3" />
                    {new Date(trip.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
                <Badge className="bg-secondary/20 text-secondary border-none text-[10px] uppercase font-black tracking-widest">
                  {trip.type}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex gap-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-mono font-black text-secondary italic">
                      {trip.distance}
                    </span>
                    <span className="text-[10px] font-black text-muted-foreground tracking-widest">KM</span>
                  </div>
                  {trip.fuelCost && (
                    <div className="flex items-baseline gap-1 border-l border-white/10 pl-8">
                      <span className="text-2xl font-mono font-black text-foreground italic">
                        ₹{trip.fuelCost}
                      </span>
                      <span className="text-[10px] font-black text-muted-foreground tracking-widest">FUEL</span>
                    </div>
                  )}
                </div>
                <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                  <MoveRight className="w-5 h-5 text-secondary" />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
