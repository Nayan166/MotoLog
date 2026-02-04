
"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trip } from "./trip-log";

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
    date: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.distance) return;

    onAdd({
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      distance: parseFloat(formData.distance),
      type: formData.type,
      date: formData.date
    });

    setFormData({
      name: "",
      distance: "",
      type: "Joyride",
      date: new Date().toISOString().split('T')[0]
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-slate-900 border-white/10 text-white sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-2xl font-black italic text-primary">LOG NEW RIDE</DialogTitle>
            <DialogDescription className="text-slate-400">
              Enter the details of your latest adventure.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-xs uppercase font-bold tracking-widest text-slate-500">Trip Name</Label>
              <Input
                id="name"
                placeholder="e.g. Coastal Highway Run"
                className="bg-slate-800 border-white/5 focus:border-primary"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="distance" className="text-xs uppercase font-bold tracking-widest text-slate-500">Distance (KM)</Label>
                <Input
                  id="distance"
                  type="number"
                  placeholder="0"
                  className="bg-slate-800 border-white/5 focus:border-primary font-mono"
                  value={formData.distance}
                  onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type" className="text-xs uppercase font-bold tracking-widest text-slate-500">Trip Type</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) => setFormData({ ...formData, type: value })}
                >
                  <SelectTrigger className="bg-slate-800 border-white/5 focus:border-primary">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-white/10 text-white">
                    <SelectItem value="Joyride">Joyride</SelectItem>
                    <SelectItem value="Commute">Commute</SelectItem>
                    <SelectItem value="Touring">Touring</SelectItem>
                    <SelectItem value="Offroad">Offroad</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="date" className="text-xs uppercase font-bold tracking-widest text-slate-500">Date</Label>
              <Input
                id="date"
                type="date"
                className="bg-slate-800 border-white/5 focus:border-primary"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" className="w-full orange-gradient font-bold h-12">
              LOG TRIP
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
