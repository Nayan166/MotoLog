"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, FileText, AlertCircle, Plus, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const docs = [
  { type: "RC", expiry: "2032-12-15", status: "valid", icon: FileText },
  { type: "Insurance", expiry: "2024-10-24", status: "valid", icon: ShieldCheck },
  { type: "PUC", expiry: "2024-05-12", status: "expiring", icon: AlertCircle },
];

function getDaysRemaining(expiryDate: string) {
  const expiry = new Date(expiryDate);
  const today = new Date();
  const diffTime = expiry.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export function DocumentVault() {
  return (
    <Card className="glass-card mb-8">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="text-xl font-bold flex items-center gap-2 text-foreground">
          <ShieldCheck className="w-5 h-5 text-secondary" />
          Document Vault
        </CardTitle>
        <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-white/5 hover:bg-secondary/20">
          <Plus className="w-5 h-5" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {docs.map((doc) => {
          const daysLeft = getDaysRemaining(doc.expiry);
          const isCritical = daysLeft < 30;

          return (
            <div key={doc.type} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer border border-transparent hover:border-white/10">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${isCritical ? 'bg-primary/20' : 'bg-secondary/20'}`}>
                  <doc.icon className={`w-5 h-5 ${isCritical ? 'text-primary' : 'text-secondary'}`} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground uppercase text-xs tracking-widest">{doc.type}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <p className={`text-xs ${isCritical ? 'text-primary font-bold' : 'text-muted-foreground'}`}>
                      {daysLeft > 0 ? `${daysLeft} days remaining` : "Expired"}
                    </p>
                  </div>
                </div>
              </div>
              <Badge variant={isCritical ? "destructive" : "secondary"} className="h-8 px-3 font-bold">
                {isCritical ? "RENEW" : "VALID"}
              </Badge>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
