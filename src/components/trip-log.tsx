
"use client";

import { MapPin, Calendar, MoveRight, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface Trip {
  id: string;
  name: string;
  distance: number;
  date: string;
  type: string;
}

interface TripLogProps {
  trips: Trip[];
  onDelete?: (id: string) => void;
}

export function TripLog({ trips, onDelete }: TripLogProps) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center px-2">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          Recent Trips
        </h2>
        <span className="text-muted-foreground text-xs font-medium">{trips.length} entries</span>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        {trips.length === 0 ? (
          <div className="glass-card rounded-2xl p-10 text-center border-dashed border-white/10">
            <p className="text-muted-foreground">No trips logged yet. Hit the + button to start!</p>
          </div>
        ) : (
          trips.map((trip) => (
            <div key={trip.id} className="glass-card rounded-2xl p-5 group transition-all hover:border-primary/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                 {onDelete && (
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={() => onDelete(trip.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                 )}
              </div>
              <div className="flex justify-between items-start mb-4">
                <div className="space-y-1">
                  <h3 className="font-bold text-lg leading-tight">{trip.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    {new Date(trip.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
                <Badge variant="secondary" className="bg-primary/10 text-primary border-none text-[10px] uppercase font-bold tracking-wider">
                  {trip.type}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-mono font-black text-primary italic">
                    {trip.distance}
                  </span>
                  <span className="text-xs font-bold text-muted-foreground tracking-widest">KM</span>
                </div>
                <div className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <MoveRight className="w-4 h-4 text-primary" />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
