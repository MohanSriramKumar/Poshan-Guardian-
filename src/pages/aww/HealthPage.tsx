import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HeartPulse, Syringe, AlertTriangle, Calendar, Plus, CheckCircle, Clock } from "lucide-react";

const vaccinations = [
  { child: "Aarav K.", vaccine: "DPT Booster", dueDate: "2026-04-15", status: "Due Soon", color: "text-warning" },
  { child: "Priya M.", vaccine: "Measles 2nd Dose", dueDate: "2026-04-20", status: "Upcoming", color: "text-muted-foreground" },
  { child: "Rahul S.", vaccine: "OPV 3rd Dose", dueDate: "2026-04-10", status: "Overdue", color: "text-destructive" },
  { child: "Sneha D.", vaccine: "BCG", dueDate: "Completed", status: "Done", color: "text-success" },
];

const healthRecords = [
  { child: "Aarav K.", issue: "Common cold — recovered", date: "2026-03-28", severity: "Mild" },
  { child: "Rahul S.", issue: "Diarrhea — under treatment", date: "2026-04-05", severity: "Moderate" },
  { child: "Meera R.", issue: "Skin rash — referred to PHC", date: "2026-04-02", severity: "Moderate" },
];

const healthAlerts = [
  { child: "Rahul S.", alert: "Persistent diarrhea — 3 days. Needs medical attention.", priority: "high" },
  { child: "Aarav K.", alert: "Missed DPT booster — schedule immediately.", priority: "medium" },
];

const upcomingCamps = [
  { title: "Immunization Drive", date: "2026-04-18", org: "PHC Team", type: "Vaccination" },
  { title: "Nutrition Checkup Camp", date: "2026-04-25", org: "ANM + ASHA", type: "Health" },
];

export default function HealthPage() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Health Services</h1>
          <p className="text-sm text-muted-foreground">Vaccination tracking, health records & camps</p>
        </div>
        <Button size="sm" className="gap-1.5">
          <Plus className="h-4 w-4" /> Record Visit
        </Button>
      </div>

      {/* Health Alerts */}
      <Card className="border-destructive/20">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-destructive" /> Health Alerts
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {healthAlerts.map((a, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-destructive/5">
              <div className={`mt-0.5 h-2 w-2 rounded-full shrink-0 ${a.priority === "high" ? "bg-destructive" : "bg-warning"}`} />
              <div>
                <p className="text-sm font-medium">{a.child}</p>
                <p className="text-xs text-muted-foreground">{a.alert}</p>
              </div>
              <Button size="sm" variant="outline" className="ml-auto text-xs shrink-0">Action</Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Vaccination Tracker */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Syringe className="h-4 w-4 text-secondary" /> Vaccination Tracker
          </CardTitle>
          <p className="text-xs text-muted-foreground">Keep all children's immunizations up to date. Red = Overdue, Yellow = Due Soon</p>
        </CardHeader>
        <CardContent className="space-y-2">
          {vaccinations.map((v, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
              {v.status === "Done" ? (
                <CheckCircle className="h-4 w-4 text-success shrink-0" />
              ) : v.status === "Overdue" ? (
                <AlertTriangle className="h-4 w-4 text-destructive shrink-0" />
              ) : (
                <Clock className="h-4 w-4 text-warning shrink-0" />
              )}
              <div className="flex-1">
                <p className="text-sm font-medium">{v.child} — {v.vaccine}</p>
                <p className="text-xs text-muted-foreground">Due: {v.dueDate}</p>
              </div>
              <Badge variant="outline" className={`text-[10px] ${v.color}`}>{v.status}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Health Records */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <HeartPulse className="h-4 w-4 text-primary" /> Recent Health Records
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {healthRecords.map((r, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
              <div className="flex-1">
                <p className="text-sm font-medium">{r.child}</p>
                <p className="text-xs text-muted-foreground">{r.issue}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-muted-foreground">{r.date}</p>
                <Badge variant="outline" className={`text-[10px] ${
                  r.severity === "Mild" ? "text-success" : "text-warning"
                }`}>{r.severity}</Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Health Camps */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Calendar className="h-4 w-4 text-accent" /> Upcoming Health Camps
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {upcomingCamps.map((c, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-accent/5">
              <div className="flex-1">
                <p className="text-sm font-medium">{c.title}</p>
                <p className="text-xs text-muted-foreground">{c.org} · {c.date}</p>
              </div>
              <Badge className="bg-accent text-accent-foreground text-[10px]">{c.type}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
