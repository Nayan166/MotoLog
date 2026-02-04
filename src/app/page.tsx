
"use client";

import { useState, useMemo } from "react";
import { BikeHeader } from "@/components/bike-header";
import { StatsSummary } from "@/components/stats-summary";
import { MaintenanceTracker } from "@/components/maintenance-tracker";
import { TripLog, Trip } from "@/components/trip-log";
import { ServiceAlert } from "@/components/service-alert";
import { Button } from "@/components/ui/button";
import { Plus, Bell, Home as HomeIcon, History, Wrench, User } from "lucide-react";
import { AddTripDialog } from "@/components/add-trip-dialog";

export default function Home() {
  const [trips, setTrips] = useState<Trip[]>([
    { id: "1", name: "Coastal Highway Run", distance: 124, date: "2024-05-12", type: "Joyride" },
    { id: "2", name: "Mountain Pass Expedition", distance: 342, date: "2024-05-10", type: "Touring" },
    { id: "3", name: "Weekend Breakfast Ride", distance: 45, date: "2024-05-05", type: "Joyride" },
  ]);

  const [isAddTripOpen, setIsAddTripOpen] = useState(false);
  
  // Base odometer is what it was before these trips
  const baseOdometer = 45089;
  
  const totalTripDistance = useMemo(() => 
    trips.reduce((acc, trip) => acc + trip.distance, 0), 
  [trips]);

  const currentOdometer = baseOdometer + totalTripDistance;

  const monthlyDistance = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    return trips
      .filter(t => {
        const d = new Date(t.date);
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
      })
      .reduce((acc, t) => acc + t.distance, 0);
  }, [trips]);

  const handleAddTrip = (newTrip: Trip) => {
    setTrips([newTrip, ...trips]);
  };

  const handleDeleteTrip = (id: string) => {
    setTrips(trips.filter(t => t.id !== id));
  };

  return (
    <main className="min-h-screen pb-24 bg-slate-900 selection:bg-primary/30">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 w-full bg-slate-900/80 backdrop-blur-lg border-b border-white/5 h-16 flex items-center px-6 justify-between">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 orange-gradient rounded-lg flex items-center justify-center font-black text-white italic transition-transform group-hover:scale-110">M</div>
          <span className="font-bold text-lg tracking-tight text-white">MotoLog</span>
        </div>
        <div className="flex gap-2">
          <Button size="icon" variant="ghost" className="rounded-full hover:bg-white/5 relative">
            <span className="sr-only">Notifications</span>
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse absolute top-2 right-2 border-2 border-slate-900" />
            <Bell className="w-5 h-5 text-slate-400" />
          </Button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        <BikeHeader model="Kawasaki Ninja 650" odometer={currentOdometer} />
        
        <ServiceAlert />

        <StatsSummary 
          totalDistance={currentOdometer} 
          fuelEconomy={24.5} 
          monthlyDistance={monthlyDistance} 
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <TripLog trips={trips} onDelete={handleDeleteTrip} />
          </div>
          <div className="lg:col-span-2">
            <MaintenanceTracker />
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <Button 
          onClick={() => setIsAddTripOpen(true)}
          className="h-14 w-14 rounded-full orange-gradient shadow-[0_0_20px_rgba(255,140,0,0.4)] hover:scale-110 transition-all active:scale-95 group border-none"
        >
          <Plus className="w-8 h-8 text-white group-hover:rotate-90 transition-transform" />
          <span className="sr-only">Log New Trip</span>
        </Button>
      </div>

      <AddTripDialog 
        open={isAddTripOpen} 
        onOpenChange={setIsAddTripOpen} 
        onAdd={handleAddTrip} 
      />

      {/* Bottom Navigation for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 h-16 bg-slate-900/90 backdrop-blur-xl border-t border-white/5 flex items-center justify-around sm:hidden z-40">
        <NavIcon icon={<HomeIcon className="w-5 h-5" />} label="Home" active />
        <NavIcon icon={<History className="w-5 h-5" />} label="Trips" />
        <div className="w-12 h-12" /> {/* Spacer for FAB */}
        <NavIcon icon={<Wrench className="w-5 h-5" />} label="Service" />
        <NavIcon icon={<User className="w-5 h-5" />} label="Profile" />
      </div>
    </main>
  );
}

function NavIcon({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <button className={`flex flex-col items-center gap-1 transition-colors ${active ? "text-primary" : "text-slate-500 hover:text-slate-300"}`}>
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </button>
  );
}
