import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, BarChart3, TrendingUp, Users, Calendar } from "lucide-react";
import { toast } from "sonner";

const reports = [
  { id: "1", title: "Monthly Progress Report", period: "March 2026", type: "Growth", icon: TrendingUp, ready: true },
  { id: "2", title: "Attendance Summary", period: "March 2026", type: "Attendance", icon: Calendar, ready: true },
  { id: "3", title: "Nutrition Distribution Report", period: "March 2026", type: "Nutrition", icon: BarChart3, ready: true },
  { id: "4", title: "Children Enrollment Report", period: "Q1 2026", type: "Enrollment", icon: Users, ready: true },
  { id: "5", title: "Monthly Progress Report", period: "April 2026", type: "Growth", icon: TrendingUp, ready: false },
];

const stats = [
  { label: "Reports Generated", value: "24", sub: "This year" },
  { label: "Pending Reports", value: "2", sub: "Due this week" },
  { label: "Last Submitted", value: "Mar 28", sub: "Monthly report" },
];

function handleDownload(title: string) {
  toast.success(`Downloading: ${title}`, { description: "Report will be saved to your device." });
}

export default function ReportsPage() {
  return (
    <div className="space-y-4 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold">Reports</h1>
        <p className="text-sm text-muted-foreground">Generate and download reports</p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {stats.map((s) => (
          <Card key={s.label} className="border-none shadow-sm">
            <CardContent className="p-3 text-center">
              <p className="text-xl font-bold text-primary">{s.value}</p>
              <p className="text-[10px] text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2"><FileText className="h-4 w-4 text-primary" /> Available Reports</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {reports.map((r) => {
            const Icon = r.icon;
            return (
              <div key={r.id} className="flex items-center justify-between p-3 rounded-xl bg-muted/50 hover:bg-muted/70 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{r.title}</p>
                    <p className="text-xs text-muted-foreground">{r.period} • {r.type}</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-xl text-xs"
                  disabled={!r.ready}
                  onClick={() => r.ready && handleDownload(r.title)}
                >
                  {r.ready ? <><Download className="h-3 w-3 mr-1" /> Download</> : "Pending"}
                </Button>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
