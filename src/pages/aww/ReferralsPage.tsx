import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, MapPin, ArrowRight, CheckCircle, Clock, Hospital } from "lucide-react";

const riskChildren = [
  { name: "Rahul S.", age: "4y 1m", risk: "Severe Acute Malnutrition", indicator: "Weight < 3rd percentile, MUAC 11cm", action: "Immediate referral to NRC" },
  { name: "Priya M.", age: "2y 8m", risk: "Moderate Acute Malnutrition", indicator: "Weight-for-height below -2 SD", action: "Therapeutic food supplementation" },
  { name: "Meera R.", age: "2y 2m", risk: "Persistent Diarrhea", indicator: "3+ days, dehydration signs", action: "Refer to PHC" },
];

const referrals = [
  { child: "Rahul S.", facility: "District NRC, Kancheepuram", date: "2026-04-06", status: "Referred", color: "text-warning" },
  { child: "Meera R.", facility: "PHC Tambaram", date: "2026-04-04", status: "Under Treatment", color: "text-secondary" },
  { child: "Vikram T.", facility: "Sub-centre Guduvanchery", date: "2026-03-20", status: "Treated", color: "text-success" },
  { child: "Ananya K.", facility: "District Hospital", date: "2026-03-15", status: "Follow-up", color: "text-primary" },
];

const nearbyFacilities = [
  { name: "PHC Tambaram", type: "Primary Health Centre", distance: "2.5 km", phone: "044-2239xxxx" },
  { name: "District NRC", type: "Nutrition Rehab Centre", distance: "8 km", phone: "044-2240xxxx" },
  { name: "Govt. Hospital Chengalpattu", type: "District Hospital", distance: "15 km", phone: "044-2741xxxx" },
];

export default function ReferralsPage() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold">Identification & Referral</h1>
        <p className="text-sm text-muted-foreground">Detect risk, refer cases, and track treatment status</p>
      </div>

      {/* Risk Detection */}
      <Card className="border-destructive/20">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-destructive" /> Risk Detection — Children Needing Attention
          </CardTitle>
          <p className="text-xs text-muted-foreground">
            Children flagged based on growth measurements, illness history, and attendance patterns. 
            Red = immediate action required.
          </p>
        </CardHeader>
        <CardContent className="space-y-3">
          {riskChildren.map((c, i) => (
            <div key={i} className="p-3 rounded-lg bg-destructive/5 space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">{c.name} <span className="text-xs font-normal text-muted-foreground">({c.age})</span></p>
                  <p className="text-xs font-medium text-destructive">{c.risk}</p>
                </div>
                <Button size="sm" className="gap-1 bg-destructive hover:bg-destructive/90 text-xs">
                  Refer <ArrowRight className="h-3 w-3" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">📊 {c.indicator}</p>
              <p className="text-xs text-muted-foreground">💡 {c.action}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Case Tracking */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Hospital className="h-4 w-4 text-secondary" /> Case Tracking Dashboard
          </CardTitle>
          <p className="text-xs text-muted-foreground">Track referral status: Pending → Referred → Under Treatment → Treated</p>
        </CardHeader>
        <CardContent className="space-y-2">
          {referrals.map((r, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
              {r.status === "Treated" ? (
                <CheckCircle className="h-4 w-4 text-success shrink-0" />
              ) : r.status === "Referred" ? (
                <Clock className="h-4 w-4 text-warning shrink-0" />
              ) : (
                <ArrowRight className="h-4 w-4 text-secondary shrink-0" />
              )}
              <div className="flex-1">
                <p className="text-sm font-medium">{r.child}</p>
                <p className="text-xs text-muted-foreground">{r.facility} · {r.date}</p>
              </div>
              <Badge variant="outline" className={`text-[10px] ${r.color}`}>{r.status}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Nearby Facilities */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" /> Nearby Health Facilities
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {nearbyFacilities.map((f, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
              <div className="flex-1">
                <p className="text-sm font-medium">{f.name}</p>
                <p className="text-xs text-muted-foreground">{f.type} · {f.distance}</p>
              </div>
              <p className="text-xs text-muted-foreground">{f.phone}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
