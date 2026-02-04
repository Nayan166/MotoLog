"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trip } from "./trip-log";
import { IndianRupee } from "lucide-react";

interface AddTripDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (trip: Trip) => void;
}

export function AddTripDialog({ open, onOpenChange, onAdd }: AddTripDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    distance: "",
    type: "Joyride",
    date: new Date().toISOString().split('T')[0],
    fuelCost: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.distance) return;

    onAdd({
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      distance: parseFloat(formData.distance),
      type: formData.type,
      date: formData.date,
      fuelCost: formData.fuelCost ? parseFloat(formData.fuelCost) : undefined
    });

    setFormData({
      name: "",
      distance: "",
      type: "Joyride",
      date: new Date().toISOString().split('T')[0],
      fuelCost: ""
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-white/10 text-white sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-2xl font-black italic text-secondary uppercase">LOG RIDE</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Track your latest mission.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">Mission Name</Label>
              <Input
                id="name"
                placeholder="e.g. Highway Run"
                className="bg-black/50 border-white/10 focus:border-secondary h-12"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="distance" className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">Distance (KM)</Label>
                <Input
                  id="distance"
                  type="number"
                  placeholder="0"
                  className="bg-black/50 border-white/10 focus:border-secondary font-mono h-12"
                  value={formData.distance}
                  onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type" className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">Terrain</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) => setFormData({ ...formData, type: value })}
                >
                  <SelectTrigger className="bg-black/50 border-white/10 focus:border-secondary h-12">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-white/10 text-white">
                    <SelectItem value="Joyride">Joyride</SelectItem>
                    <SelectItem value="Commute">Commute</SelectItem>
                    <SelectItem value="Touring">Touring</SelectItem>
                    <SelectItem value="Offroad">Track Day</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="fuelCost" className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">Estimated Fuel Cost (₹)</Label>
              <div className="relative">
                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="fuelCost"
                  type="number"
                  placeholder="Optional"
                  className="bg-black/50 border-white/10 focus:border-secondary pl-10 h-12"
                  value={formData.fuelCost}
                  onChange={(e) => setFormData({ ...formData, fuelCost: e.target.value })}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 font-black h-14 text-lg">
              LOG MISSION
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
