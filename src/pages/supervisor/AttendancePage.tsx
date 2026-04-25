import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { CalendarCheck, TrendingUp } from "lucide-react";

const centreAttendance = [
  { centre: "Centre 1", rate: 89 },
  { centre: "Centre 2", rate: 76 },
  { centre: "Centre 3", rate: 92 },
  { centre: "Centre 4", rate: 58 },
  { centre: "Centre 5", rate: 84 },
];

const weeklyTrend = [
  { day: "Mon", rate: 82 },
  { day: "Tue", rate: 85 },
  { day: "Wed", rate: 71 },
  { day: "Thu", rate: 88 },
  { day: "Fri", rate: 79 },
];

export default function SupervisorAttendancePage() {
  const avg = Math.round(centreAttendance.reduce((s, c) => s + c.rate, 0) / centreAttendance.length);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold">Attendance Overview</h1>
        <p className="text-sm text-muted-foreground">All centres — This week</p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-2xl font-bold text-primary">{avg}%</p>
            <p className="text-[10px] text-muted-foreground">Average</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-2xl font-bold text-success">92%</p>
            <p className="text-[10px] text-muted-foreground">Best</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-2xl font-bold text-destructive">58%</p>
            <p className="text-[10px] text-muted-foreground">Lowest</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <CalendarCheck className="h-4 w-4 text-primary" />
            Centre-wise Attendance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={centreAttendance}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 85%)" />
                <XAxis dataKey="centre" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="rate" fill="hsl(235, 66%, 30%)" radius={[8, 8, 0, 0]} name="Attendance %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            Weekly Trend
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {weeklyTrend.map((d) => (
              <div key={d.day} className="flex items-center gap-3">
                <span className="text-sm font-medium w-8">{d.day}</span>
                <div className="flex-1 h-6 bg-muted/50 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${d.rate >= 80 ? "bg-primary/30" : d.rate >= 70 ? "bg-warning/30" : "bg-destructive/30"}`}
                    style={{ width: `${d.rate}%` }}
                  />
                </div>
                <span className="text-sm font-bold w-10 text-right">{d.rate}%</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
