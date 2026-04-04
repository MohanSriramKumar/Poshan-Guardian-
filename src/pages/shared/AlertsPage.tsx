import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Bell, Syringe, TrendingDown, CalendarX } from "lucide-react";

const alerts = [
  { id: "1", title: "Severe Malnutrition Alert", desc: "Riya Sharma (1y 8m) — Weight critically low at 6.5kg", type: "critical", icon: TrendingDown, time: "2 hours ago" },
  { id: "2", title: "Vaccination Overdue", desc: "3 children have missed DPT Booster dose", type: "warning", icon: Syringe, time: "5 hours ago" },
  { id: "3", title: "Low Attendance", desc: "Attendance dropped below 60% on Wednesday", type: "warning", icon: CalendarX, time: "1 day ago" },
  { id: "4", title: "Growth Check Reminder", desc: "Monthly growth measurements due for 12 children", type: "info", icon: Bell, time: "2 days ago" },
  { id: "5", title: "Supplement Stock Low", desc: "Iron-Folic Acid tablets running low (45 remaining)", type: "warning", icon: AlertTriangle, time: "3 days ago" },
  { id: "6", title: "Underweight Alert", desc: "Karan Patel (3y 2m) — Weight below normal range", type: "warning", icon: TrendingDown, time: "4 days ago" },
];

const typeConfig = {
  critical: { label: "Critical", className: "bg-destructive/15 text-destructive border-0" },
  warning: { label: "Warning", className: "bg-warning/15 text-warning border-0" },
  info: { label: "Info", className: "bg-secondary/15 text-secondary border-0" },
};

export default function AlertsPage() {
  const criticalCount = alerts.filter((a) => a.type === "critical").length;
  const warningCount = alerts.filter((a) => a.type === "warning").length;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold">Alerts</h1>
        <p className="text-sm text-muted-foreground">{alerts.length} active alerts</p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-2xl font-bold text-destructive">{criticalCount}</p>
            <p className="text-[10px] text-muted-foreground">Critical</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-2xl font-bold text-warning">{warningCount}</p>
            <p className="text-[10px] text-muted-foreground">Warnings</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-2xl font-bold text-primary">{alerts.length}</p>
            <p className="text-[10px] text-muted-foreground">Total</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Bell className="h-4 w-4 text-primary" />
            All Alerts
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {alerts.map((alert) => {
            const Icon = alert.icon;
            const config = typeConfig[alert.type as keyof typeof typeConfig];
            return (
              <div key={alert.id} className="p-3 rounded-xl bg-muted/50">
                <div className="flex items-start gap-3">
                  <div className={`h-9 w-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                    alert.type === "critical" ? "bg-destructive/10" : alert.type === "warning" ? "bg-warning/10" : "bg-secondary/10"
                  }`}>
                    <Icon className={`h-4 w-4 ${
                      alert.type === "critical" ? "text-destructive" : alert.type === "warning" ? "text-warning" : "text-secondary"
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-semibold">{alert.title}</p>
                      <Badge variant="outline" className={config.className}>{config.label}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{alert.desc}</p>
                    <p className="text-[10px] text-muted-foreground mt-1">{alert.time}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
