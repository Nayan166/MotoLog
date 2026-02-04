
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, FileText, AlertCircle, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const docs = [
  { type: "RC", expiry: "Life Tax Paid", status: "valid", icon: FileText },
  { type: "Insurance", expiry: "24 Oct 2024", status: "valid", icon: ShieldCheck },
  { type: "PUC", expiry: "12 May 2024", status: "expiring", icon: AlertCircle },
];

export function DocumentVault() {
  return (
    <Card className="glass-card mb-8">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-primary" />
          Document Vault
        </CardTitle>
        <Button variant="ghost" size="icon" className="h-11 w-11 rounded-full bg-white/5">
          <Plus className="w-5 h-5" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {docs.map((doc) => (
          <div key={doc.type} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer border border-transparent hover:border-white/10">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl ${doc.status === 'expiring' ? 'bg-destructive/10' : 'bg-primary/10'}`}>
                <doc.icon className={`w-5 h-5 ${doc.status === 'expiring' ? 'text-destructive' : 'text-primary'}`} />
              </div>
              <div>
                <h4 className="font-bold text-white uppercase text-xs tracking-widest">{doc.type}</h4>
                <p className={`text-sm ${doc.status === 'expiring' ? 'text-destructive font-bold' : 'text-slate-400'}`}>
                  {doc.expiry}
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="h-11 px-4 text-xs font-bold border-white/10">
              View
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
