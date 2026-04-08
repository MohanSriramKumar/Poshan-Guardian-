import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ClipboardList, Plus, CheckCircle, AlertTriangle, Eye } from "lucide-react";

const inspections = [
  {
    centre: "Lotus Nagar AWC", date: "2026-04-05", score: 92,
    checklist: [
      { item: "Attendance register updated", pass: true },
      { item: "Growth charts maintained", pass: true },
      { item: "Meal served as per menu", pass: true },
      { item: "Clean drinking water", pass: true },
      { item: "Pre-school activities conducted", pass: true },
    ],
    remarks: "Excellent performance. All records up to date."
  },
  {
    centre: "Ambedkar St AWC", date: "2026-04-03", score: 64,
    checklist: [
      { item: "Attendance register updated", pass: true },
      { item: "Growth charts maintained", pass: false },
      { item: "Meal served as per menu", pass: false },
      { item: "Clean drinking water", pass: true },
      { item: "Pre-school activities conducted", pass: false },
    ],
    remarks: "Growth charts outdated. Menu not followed. AWW needs training."
  },
  {
    centre: "Gandhi Colony AWC", date: "2026-04-01", score: 78,
    checklist: [
      { item: "Attendance register updated", pass: true },
      { item: "Growth charts maintained", pass: true },
      { item: "Meal served as per menu", pass: true },
      { item: "Clean drinking water", pass: false },
      { item: "Pre-school activities conducted", pass: true },
    ],
    remarks: "Water filter needs repair. Otherwise good performance."
  },
];

export default function InspectionsPage() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Field Inspections</h1>
          <p className="text-sm text-muted-foreground">Record and review centre inspection reports</p>
        </div>
        <Button size="sm" className="gap-1.5">
          <Plus className="h-4 w-4" /> New Inspection
        </Button>
      </div>

      <div className="space-y-4">
        {inspections.map((insp, i) => (
          <Card key={i}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-semibold">{insp.centre}</CardTitle>
                <div className="text-right">
                  <p className={`text-lg font-bold ${insp.score >= 80 ? "text-success" : insp.score >= 70 ? "text-warning" : "text-destructive"}`}>
                    {insp.score}%
                  </p>
                  <p className="text-[10px] text-muted-foreground">{insp.date}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {insp.checklist.map((c, j) => (
                <div key={j} className="flex items-center gap-2 text-sm">
                  {c.pass ? (
                    <CheckCircle className="h-4 w-4 text-success shrink-0" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-destructive shrink-0" />
                  )}
                  <span className={c.pass ? "" : "text-destructive"}>{c.item}</span>
                </div>
              ))}
              <div className="mt-2 p-2.5 rounded-lg bg-muted/30">
                <p className="text-xs text-muted-foreground">📝 {insp.remarks}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
