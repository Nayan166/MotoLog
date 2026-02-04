
"use client";

import { AlertTriangle, ChevronRight } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function ServiceAlert() {
  return (
    <div className="mb-8">
      <Alert className="bg-primary/5 border-primary/20 text-white cursor-pointer hover:bg-primary/10 transition-colors group">
        <AlertTriangle className="h-4 w-4 text-primary" />
        <div className="flex-1">
          <AlertTitle className="text-sm font-bold flex items-center justify-between">
            Service Required Soon
            <ChevronRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
          </AlertTitle>
          <AlertDescription className="text-xs text-muted-foreground mt-1">
            Your 48,000km Major Service is approaching in <span className="text-primary font-bold">2,400km</span>. 
            Schedule an appointment to maintain peak performance.
          </AlertDescription>
        </div>
      </Alert>
    </div>
  );
}
