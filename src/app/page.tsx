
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
    { id: "1", name: "Lonavala Monsoon Ride", distance: 184, date: "2024-06-12", type: "Joyride" },
    { id: "2", name: "Office Commute (BKC)", distance: 42, date: "2024-06-10", type: "Commute" },
    { id: "3", name: "Leh-Ladakh Leg 1", distance: 345, date: "2024-05-15", type: "Touring" },
  ]);

  const [isAddTripOpen, setIsAddTripOpen] = useState(false);
  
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
    <main className="min-h-screen pb-24 bg-[#0a0d14] selection:bg-primary/30">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 w-full bg-[#0a0d14]/80 backdrop-blur-xl border-b border-white/[0.05] h-16 flex items-center px-6 justify-between">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 orange-gradient rounded-xl flex items-center justify-center font-black text-white italic transition-transform group-hover:scale-105">M</div>
          <span className="font-bold text-xl tracking-tighter text-white italic">MOTOLOG</span>
        </div>
        <div className="flex gap-2">
          <Button size="icon" variant="ghost" className="rounded-full h-11 w-11 hover:bg-white/5 relative">
            <span className="sr-only">Notifications</span>
            <div className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse absolute top-2 right-2 border-2 border-[#0a0d14]" />
            <Bell className="w-6 h-6 text-slate-400" />
          </Button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        <BikeHeader model="Kawasaki Ninja 650" odometer={currentOdometer} />
        
        <ServiceAlert />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
           <StatsSummary 
            totalDistance={currentOdometer} 
            fuelEconomy={24.5} 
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

      {/* Floating Action Button */}
      <div className="fixed bottom-24 sm:bottom-8 right-6 z-50">
        <Button 
          onClick={() => setIsAddTripOpen(true)}
          className="h-16 w-16 rounded-3xl orange-gradient shadow-[0_15px_35px_rgba(255,94,0,0.4)] hover:scale-110 transition-all active:scale-95 group border-none"
        >
          <Plus className="w-9 h-9 text-white group-hover:rotate-90 transition-transform" />
          <span className="sr-only">Log New Trip</span>
        </Button>
      </div>

      <AddTripDialog 
        open={isAddTripOpen} 
        onOpenChange={setIsAddTripOpen} 
        onAdd={handleAddTrip} 
      />

      {/* Bottom Navigation for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 h-20 bg-[#0a0d14]/90 backdrop-blur-2xl border-t border-white/[0.05] flex items-center justify-around sm:hidden z-40 px-4">
        <NavIcon icon={<HomeIcon className="w-6 h-6" />} label="Home" active />
        <NavIcon icon={<History className="w-6 h-6" />} label="Trips" />
        <NavIcon icon={<Wrench className="w-6 h-6" />} label="Service" />
        <NavIcon icon={<User className="w-6 h-6" />} label="Profile" />
      </div>
    </main>
  );
}

function NavIcon({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <button className={`flex flex-col items-center justify-center gap-1.5 transition-all w-16 h-16 rounded-2xl ${active ? "text-primary bg-primary/5" : "text-slate-500 hover:text-slate-300"}`}>
      {icon}
      <span className="text-[9px] font-black uppercase tracking-[0.15em]">{label}</span>
    </button>
  );
}
