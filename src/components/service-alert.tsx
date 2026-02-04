
"use client";

import { AlertTriangle, ChevronRight, CreditCard } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function ServiceAlert() {
  return (
    <div className="mb-8">
      <Alert className="bg-primary/5 border-primary/20 text-white p-6">
        <AlertTriangle className="h-5 w-5 text-primary top-6 left-6" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pl-1">
          <div className="flex-1">
            <AlertTitle className="text-lg font-black italic flex items-center justify-between uppercase">
              Major Service Due
            </AlertTitle>
            <AlertDescription className="text-sm text-slate-400 mt-2 leading-relaxed">
              Your 48,000km major service is approaching in <span className="text-primary font-black">2,400km</span>. 
              Schedule now for better resale value.
            </AlertDescription>
          </div>
          <Button className="w-full sm:w-auto upi-button h-12 px-6 rounded-xl font-black italic gap-3 border-none text-white shadow-lg">
            <CreditCard className="w-5 h-5" />
            PAY NOW (UPI)
          </Button>
        </div>
      </Alert>
    </div>
  );
}
