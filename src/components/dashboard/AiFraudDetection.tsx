import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldAlert, AlertOctagon, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const anomalies = [
  { 
    id: "F1", 
    center: "Nehru Nagar AWC", 
    severity: "High", 
    reason: "Spending pattern highly atypical. Exceeds expected supplement budget by 42%.",
    expected: "₹4,200",
    actual: "₹6,800",
    confidence: "94%"
  }
];

export function AiFraudDetection() {
  return (
    <Card className="border-t-4 border-t-destructive shadow-sm border-x-0 border-b-0">
      <CardHeader className="pb-3 bg-destructive/5">
        <div className="flex items-center gap-2">
          <div className="bg-destructive/20 p-2 rounded-full shadow-sm border border-destructive/30">
            <ShieldAlert className="h-5 w-5 text-destructive" />
          </div>
          <div>
            <CardTitle className="text-base font-bold text-slate-800">Anomaly & Fraud Detection</CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5">
              Isolation Forest ML evaluating allocation vs usage
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-4 space-y-4">
        {anomalies.length > 0 ? (
          anomalies.map((anomaly, idx) => (
            <div key={idx} className="relative bg-white border-2 border-destructive/60 p-4 rounded-2xl shadow-[0_0_15px_rgba(231,111,81,0.15)]">
              <div className="absolute top-0 right-0 bg-destructive text-white text-[9px] font-bold px-3 py-1 rounded-bl-xl rounded-tr-[14px] flex items-center gap-1 shadow-sm uppercase tracking-wider animate-pulse">
                ⚠️ Anomaly Detected
              </div>
              <div className="flex justify-between items-start mb-3 mt-1">
                <div className="flex items-center gap-2 pt-1 border-b border-border/50 pb-2 w-full">
                  <AlertOctagon className="h-4 w-4 text-destructive" />
                  <p className="font-bold text-sm text-slate-800">{anomaly.center}</p>
                </div>
              </div>
              
              <p className="text-xs text-destructive font-semibold mb-4 bg-destructive/5 border border-destructive/10 p-2.5 rounded-lg">
                {anomaly.reason}
              </p>
              
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider mb-0.5">Expected</p>
                  <p className="text-sm font-bold text-slate-700">{anomaly.expected}</p>
                </div>
                <div className="bg-destructive/10 p-3 rounded-xl border border-destructive/20">
                  <p className="text-[10px] text-destructive font-bold uppercase tracking-wider mb-0.5">Actual</p>
                  <div className="flex items-center justify-between">
                     <p className="text-base font-black text-destructive">{anomaly.actual}</p>
                     <ArrowUpRight className="h-4 w-4 text-destructive" />
                  </div>
                </div>
              </div>

              <div className="w-full bg-slate-100 rounded-full h-2 mb-4 relative overflow-hidden">
                 <div className="absolute inset-y-0 left-0 bg-secondary w-1/2 rounded-full border-r-2 border-white z-10" />
                 <div className="absolute inset-y-0 left-1/2 bg-destructive w-[42%] rounded-r-full animate-pulse" />
              </div>
              
              <div className="flex justify-between items-center">
                <p className="text-[10px] text-slate-500 font-medium">Model Confidence: {anomaly.confidence}</p>
                <Button size="sm" variant="destructive" className="h-7 text-xs rounded-lg px-4 shadow-sm">
                  Investigate
                </Button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-6">
            <div className="bg-green-100 h-10 w-10 rounded-full flex items-center justify-center mx-auto mb-2">
              <ShieldAlert className="h-5 w-5 text-green-600" />
            </div>
            <p className="text-sm font-semibold text-slate-800">All systems clear</p>
            <p className="text-xs text-muted-foreground mt-1">No spending anomalies detected across your 22 centres.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
