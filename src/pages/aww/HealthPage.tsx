import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { HeartPulse, Syringe, AlertTriangle, Calendar, Plus, CheckCircle, Clock } from "lucide-react";
import { toast } from "sonner";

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

const upcomingCamps = [
  { title: "Immunization Drive", date: "2026-04-18", org: "PHC Team", type: "Vaccination" },
  { title: "Nutrition Checkup Camp", date: "2026-04-25", org: "ANM + ASHA", type: "Health" },
];

export default function HealthPage() {
  const [visitOpen, setVisitOpen] = useState(false);
  const [healthAlerts, setHealthAlerts] = useState([
    { child: "Rahul S.", alert: "Persistent diarrhea — 3 days. Needs medical attention.", priority: "high" },
    { child: "Aarav K.", alert: "Missed DPT booster — schedule immediately.", priority: "medium" },
  ]);

  function handleRecordVisit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setVisitOpen(false);
    toast.success("Health visit recorded successfully!");
  }

  function handleAlertAction(index: number) {
    setHealthAlerts(prev => prev.filter((_, i) => i !== index));
    toast.success("Alert resolved and action taken!");
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Health Services</h1>
          <p className="text-sm text-muted-foreground">Vaccination tracking, health records & camps</p>
        </div>
        <Dialog open={visitOpen} onOpenChange={setVisitOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1.5 rounded-xl"><Plus className="h-4 w-4" /> Record Visit</Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm">
            <DialogHeader><DialogTitle>Record Health Visit</DialogTitle></DialogHeader>
            <form onSubmit={handleRecordVisit} className="space-y-3">
              <div className="space-y-1.5"><Label>Child Name</Label><Input placeholder="Enter child's name" required /></div>
              <div className="space-y-1.5"><Label>Diagnosis / Observation</Label><Textarea placeholder="Describe health observation..." rows={3} required /></div>
              <div className="space-y-1.5"><Label>Severity</Label><Input placeholder="Mild / Moderate / Severe" required /></div>
              <Button type="submit" className="w-full rounded-xl">Save Record</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {healthAlerts.length > 0 && (
        <Card className="border-destructive/20 border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-destructive" /> Health Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {healthAlerts.map((a, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-destructive/5">
                <div className={`mt-0.5 h-2 w-2 rounded-full shrink-0 ${a.priority === "high" ? "bg-destructive" : "bg-warning"}`} />
                <div className="flex-1">
                  <p className="text-sm font-medium">{a.child}</p>
                  <p className="text-xs text-muted-foreground">{a.alert}</p>
                </div>
                <Button size="sm" variant="outline" className="text-xs shrink-0 rounded-lg" onClick={() => handleAlertAction(i)}>
                  Resolve
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Syringe className="h-4 w-4 text-secondary" /> Vaccination Tracker
          </CardTitle>
          <p className="text-xs text-muted-foreground">Keep all children's immunizations up to date. Red = Overdue, Yellow = Due Soon</p>
        </CardHeader>
        <CardContent className="space-y-2">
          {vaccinations.map((v, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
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

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <HeartPulse className="h-4 w-4 text-primary" /> Recent Health Records
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {healthRecords.map((r, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
              <div className="flex-1">
                <p className="text-sm font-medium">{r.child}</p>
                <p className="text-xs text-muted-foreground">{r.issue}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-muted-foreground">{r.date}</p>
                <Badge variant="outline" className={`text-[10px] ${r.severity === "Mild" ? "text-success" : "text-warning"}`}>{r.severity}</Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Calendar className="h-4 w-4 text-accent" /> Upcoming Health Camps
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {upcomingCamps.map((c, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-accent/5 hover:bg-accent/10 transition-colors">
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
