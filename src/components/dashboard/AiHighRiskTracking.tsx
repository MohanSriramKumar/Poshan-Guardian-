import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, AlertTriangle, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const highRiskChildren = [
  { id: "A12", name: "Ravi Kumar", severity: "High Risk", probability: "89%", reason: "Weight loss over last 3 months & low diet score", muac: "11.2 cm" },
  { id: "A45", name: "Pooja Sharma", severity: "Medium Risk", probability: "65%", reason: "Low calorie intake and missed attendance", muac: "12.0 cm" },
];

export function AiHighRiskTracking() {
  return (
    <Card className="border-t-4 border-t-red-500 shadow-sm border-x-0 border-b-0 overflow-hidden">
      <CardHeader className="pb-3 bg-red-500/5">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2">
            <div className="bg-destructive/10 p-2 rounded-full border border-destructive/20 shadow-sm">
              <Activity className="h-5 w-5 text-destructive" />
            </div>
            <div>
              <CardTitle className="text-base font-bold text-slate-800">ML Risk Predictor</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                AI Tracking (Random Forest Classification)
              </p>
            </div>
          </div>
          <Badge className="bg-destructive hover:bg-destructive/90 text-white animate-pulse shadow-sm">Active Alerts</Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        {highRiskChildren.map((child, idx) => (
          <div key={idx} className="flex flex-col border border-border/60 rounded-2xl p-4 bg-white shadow-sm hover:shadow-md transition-all duration-300">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-2">
                {child.severity === "High Risk" && <AlertTriangle className="h-4 w-4 text-destructive animate-pulse" />}
                <p className="font-semibold text-sm text-slate-800">{child.name}</p>
                <div className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold shadow-sm ${
                  child.severity === "High Risk" ? "bg-destructive/10 text-destructive border-destructive/20" : "bg-warning/20 text-warning-foreground border-warning/30"
                }`}>
                  {child.severity}
                </div>
              </div>
              <div className="flex items-center gap-2">
                  <div className="relative h-8 w-8 flex items-center justify-center">
                    <svg className="h-8 w-8 -rotate-90" viewBox="0 0 36 36">
                      <path className="text-muted/50" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                      <path className={child.severity === "High Risk" ? "text-destructive" : "text-warning"} strokeDasharray={`${child.probability.replace('%','')} 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                    </svg>
                    <span className="absolute text-[8px] font-bold text-slate-700">{child.probability}</span>
                  </div>
              </div>
            </div>
            <div className="flex items-start gap-2 bg-slate-50 p-2 rounded-lg mt-1">
              <AlertTriangle className="h-4 w-4 text-orange-500 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-600 font-medium">
                <span className="text-slate-800 font-semibold mr-1">Reason:</span>
                {child.reason}
              </p>
            </div>
            <div className="flex justify-between items-center mt-3">
               <div className="flex gap-3 text-xs font-medium text-slate-500">
                  <span className="flex items-center gap-1"><TrendingDown className="h-3 w-3 text-destructive" /> MUAC: {child.muac}</span>
               </div>
               <Button size="sm" variant="outline" className="h-7 text-xs rounded-md">Log Action</Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
