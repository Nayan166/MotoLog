"use client";

import { useState, useMemo } from "react";
import { BikeHeader } from "@/components/bike-header";
import { StatsSummary } from "@/components/stats-summary";
import { MaintenanceTracker } from "@/components/maintenance-tracker";
import { TripLog, Trip } from "@/components/trip-log";
import { ServiceAlert } from "@/components/service-alert";
import { DocumentVault } from "@/components/document-vault";
import { CostAnalytics } from "@/components/cost-analytics";
import { Button } from "@/components/ui/button";
import { Plus, Bell, Home as HomeIcon, History, Wrench, User } from "lucide-react";
import { AddTripDialog } from "@/components/add-trip-dialog";

export default function Home() {
  const [trips, setTrips] = useState<Trip[]>([
    { id: "1", name: "Pune to Lavasa Sprint", distance: 112, date: "2024-06-15", type: "Joyride", fuelCost: 850 },
    { id: "2", name: "Early Morning Track Session", distance: 45, date: "2024-06-10", type: "Offroad", fuelCost: 400 },
    { id: "3", name: "Western Ghats Coastal Run", distance: 284, date: "2024-05-20", type: "Touring", fuelCost: 1200 },
  ]);

  const [isAddTripOpen, setIsAddTripOpen] = useState(false);
  
  const baseOdometer = 48500;
  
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
    <main className="min-h-screen pb-24 bg-[#1A1A1A] selection:bg-secondary/30">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 w-full bg-[#1A1A1A]/90 backdrop-blur-xl border-b border-white/[0.05] h-16 flex items-center px-6 justify-between">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center font-black text-white italic transition-transform group-hover:rotate-12">H</div>
          <span className="font-black text-xl tracking-tighter text-white italic">MOTOLOG <span className="text-secondary">PRO</span></span>
        </div>
        <div className="flex gap-2">
          <Button size="icon" variant="ghost" className="rounded-full h-12 w-12 hover:bg-white/5 relative">
            <span className="sr-only">Notifications</span>
            <div className="w-2 h-2 bg-primary rounded-full absolute top-3 right-3 border-2 border-[#1A1A1A]" />
            <Bell className="w-6 h-6 text-muted-foreground" />
          </Button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        <BikeHeader model="CBR1000RR-R Fireblade" odometer={currentOdometer} />
        
        <ServiceAlert />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
           <StatsSummary 
            totalDistance={currentOdometer} 
            fuelEconomy={16.8} 
            monthlyDistance={monthlyDistance} 
          />
          <CostAnalytics />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-8">
            <DocumentVault />
            <TripLog trips={trips} onDelete={handleDeleteTrip} />
          </div>
          <div className="lg:col-span-2">
            <MaintenanceTracker />
          </div>
        </div>
      </div>

      {/* Floating Action Button - Optimized for glove use (48px+) */}
      <div className="fixed bottom-24 sm:bottom-8 right-6 z-50">
        <Button 
          onClick={() => setIsAddTripOpen(true)}
          className="h-16 w-16 rounded-full bg-primary hover:bg-primary/90 shadow-2xl hover:scale-110 transition-all active:scale-95 group border-none"
        >
          <Plus className="w-10 h-10 text-white" />
          <span className="sr-only">Log New Trip</span>
        </Button>
      </div>

      <AddTripDialog 
        open={isAddTripOpen} 
        onOpenChange={setIsAddTripOpen} 
        onAdd={handleAddTrip} 
      />

      {/* Bottom Navigation for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 h-20 bg-[#1A1A1A]/95 backdrop-blur-2xl border-t border-white/[0.05] flex items-center justify-around sm:hidden z-40 px-4">
        <NavIcon icon={<HomeIcon className="w-6 h-6" />} label="Dash" active />
        <NavIcon icon={<History className="w-6 h-6" />} label="Logs" />
        <NavIcon icon={<Wrench className="w-6 h-6" />} label="Setup" />
        <NavIcon icon={<User className="w-6 h-6" />} label="Pilot" />
      </div>
    </main>
  );
}

function NavIcon({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <button className={`flex flex-col items-center justify-center gap-1 transition-all w-16 h-16 rounded-xl ${active ? "text-secondary bg-secondary/10" : "text-muted-foreground"}`}>
      {icon}
      <span className="text-[8px] font-black uppercase tracking-[0.2em]">{label}</span>
    </button>
  );
}
