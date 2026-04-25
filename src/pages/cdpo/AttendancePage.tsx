import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { CalendarCheck, TrendingUp } from "lucide-react";

const blockAttendance = [
  { block: "Tambaram", rate: 85 },
  { block: "Chromepet", rate: 72 },
  { block: "Pallavaram", rate: 68 },
  { block: "Guindy", rate: 91 },
  { block: "Velachery", rate: 76 },
];

function getColor(rate: number) {
  if (rate >= 85) return "hsl(173, 100%, 24%)";
  if (rate >= 75) return "hsl(43, 74%, 66%)";
  return "hsl(0, 84%, 60%)";
}

const monthlyTrend = [
  { month: "Jan", rate: 78 },
  { month: "Feb", rate: 80 },
  { month: "Mar", rate: 82 },
  { month: "Apr", rate: 79 },
];

export default function CDPOAttendancePage() {
  const avg = Math.round(blockAttendance.reduce((s, b) => s + b.rate, 0) / blockAttendance.length);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold">District Attendance</h1>
        <p className="text-sm text-muted-foreground">Across all blocks</p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-2xl font-bold text-primary">{avg}%</p>
            <p className="text-[10px] text-muted-foreground">District Avg</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-2xl font-bold text-success">91%</p>
            <p className="text-[10px] text-muted-foreground">Best Block</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-2xl font-bold text-destructive">68%</p>
            <p className="text-[10px] text-muted-foreground">Lowest</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <CalendarCheck className="h-4 w-4 text-primary" />
            Block-wise Attendance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={blockAttendance}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 85%)" />
                <XAxis dataKey="block" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="rate" radius={[8, 8, 0, 0]} name="Attendance %">
                  {blockAttendance.map((entry, i) => (
                    <Cell key={i} fill={getColor(entry.rate)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            Monthly Trend
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {monthlyTrend.map((m) => (
            <div key={m.month} className="flex items-center gap-3">
              <span className="text-sm font-medium w-8">{m.month}</span>
              <div className="flex-1 h-6 bg-muted/50 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary/30 rounded-full transition-all"
                  style={{ width: `${m.rate}%` }}
                />
              </div>
              <span className="text-sm font-bold w-10 text-right">{m.rate}%</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
