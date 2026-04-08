import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, CheckCircle, AlertTriangle, FileText } from "lucide-react";

const complianceItems = [
  { area: "Nutrition Program", status: "Compliant", details: "All centres serving meals as per ICDS guidelines", score: 92 },
  { area: "Growth Monitoring", status: "Partial", details: "15 centres have outdated growth charts (>2 months)", score: 72 },
  { area: "Vaccination Coverage", status: "Compliant", details: "98% coverage across all blocks", score: 98 },
  { area: "Pre-School Education", status: "Non-Compliant", details: "8 centres not conducting daily pre-school activities", score: 58 },
  { area: "Record Maintenance", status: "Partial", details: "Digital records incomplete at 12 centres", score: 68 },
  { area: "Infrastructure Standards", status: "Partial", details: "5 centres need building repairs, 3 need water supply", score: 70 },
  { area: "Staff Attendance", status: "Compliant", details: "Average AWW attendance 94% across district", score: 94 },
];

const stateReports = [
  { title: "Monthly Progress Report — March 2026", submitted: true, date: "2026-04-02" },
  { title: "Quarterly Nutrition Summary — Q4 FY26", submitted: true, date: "2026-04-01" },
  { title: "Monthly Progress Report — April 2026", submitted: false, date: "Due: 2026-05-02" },
  { title: "Annual Performance Review — FY26", submitted: false, date: "Due: 2026-04-30" },
];

export default function CompliancePage() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold">Policy Compliance</h1>
        <p className="text-sm text-muted-foreground">Monitor ICDS implementation standards & state reporting</p>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Shield className="h-4 w-4 text-accent" /> Compliance Status
          </CardTitle>
          <p className="text-xs text-muted-foreground">
            Each area is scored based on field inspections and data analysis. 
            🟢 Compliant (80%+) · 🟡 Partial (60-80%) · 🔴 Non-Compliant (below 60%)
          </p>
        </CardHeader>
        <CardContent className="space-y-3">
          {complianceItems.map((c, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
              {c.status === "Compliant" ? (
                <CheckCircle className="h-4 w-4 text-success shrink-0 mt-0.5" />
              ) : c.status === "Non-Compliant" ? (
                <AlertTriangle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-warning shrink-0 mt-0.5" />
              )}
              <div className="flex-1">
                <p className="text-sm font-medium">{c.area}</p>
                <p className="text-xs text-muted-foreground">{c.details}</p>
              </div>
              <div className="text-right shrink-0">
                <p className={`text-lg font-bold ${c.score >= 80 ? "text-success" : c.score >= 60 ? "text-warning" : "text-destructive"}`}>
                  {c.score}%
                </p>
                <Badge variant="outline" className={`text-[10px] ${
                  c.status === "Compliant" ? "text-success" : c.status === "Non-Compliant" ? "text-destructive" : "text-warning"
                }`}>{c.status}</Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <FileText className="h-4 w-4 text-secondary" /> State Government Reports
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {stateReports.map((r, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
              {r.submitted ? (
                <CheckCircle className="h-4 w-4 text-success shrink-0" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-warning shrink-0" />
              )}
              <div className="flex-1">
                <p className="text-sm font-medium">{r.title}</p>
                <p className="text-xs text-muted-foreground">{r.date}</p>
              </div>
              <Badge variant="outline" className={`text-[10px] ${r.submitted ? "text-success" : "text-warning"}`}>
                {r.submitted ? "Submitted" : "Pending"}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
