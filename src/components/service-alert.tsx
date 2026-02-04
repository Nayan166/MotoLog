"use client";

import { AlertTriangle, CreditCard } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function ServiceAlert() {
  return (
    <div className="mb-8">
      <Alert className="bg-primary/10 border-primary/30 text-white p-6 rounded-2xl">
        <AlertTriangle className="h-6 w-6 text-primary top-6 left-6" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pl-2">
          <div className="flex-1">
            <AlertTitle className="text-xl font-black italic flex items-center justify-between uppercase text-primary">
              CRITICAL SERVICE ALERT
            </AlertTitle>
            <AlertDescription className="text-sm text-muted-foreground mt-2 leading-relaxed max-w-lg">
              Your 48,000km Major Service is overdue by <span className="text-primary font-black">500km</span>. 
              Schedule immediately to prevent mechanical failure.
            </AlertDescription>
          </div>
          <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 h-14 px-8 rounded-xl font-black italic gap-3 border-none text-white shadow-xl">
            <CreditCard className="w-5 h-5" />
            PAY SERVICE (₹)
          </Button>
        </div>
      </Alert>
    </div>
  );
}
