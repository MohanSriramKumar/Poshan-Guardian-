import { StatCard } from "@/components/dashboard/StatCard";
import { BudgetCard } from "@/components/dashboard/BudgetCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const centrePerformance = [
  { name: "Centre 1", score: 85 },
  { name: "Centre 2", score: 72 },
  { name: "Centre 3", score: 91 },
  { name: "Centre 4", score: 64 },
  { name: "Centre 5", score: 78 },
];

const malnutritionTrend = [
  { month: "Jan", cases: 18 },
  { month: "Feb", cases: 16 },
  { month: "Mar", cases: 14 },
  { month: "Apr", cases: 12 },
  { month: "May", cases: 15 },
  { month: "Jun", cases: 11 },
];

const complaints = [
  { id: 1, from: "Priya K.", text: "Meals not served on time at Centre #4", date: "Today" },
  { id: 2, from: "Rajesh M.", text: "Need more nutritional supplements", date: "Yesterday" },
];

export default function SupervisorDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold">Supervisor Dashboard</h1>
        <p className="text-sm text-muted-foreground">Block: Tambaram — 22 centres</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <StatCard title="Centres" value={22} icon={Building2} />
        <StatCard title="Performance" value="78%" icon={TrendingUp} trend="+3%" trendUp colorClass="bg-secondary/10 text-secondary" />
        <StatCard title="Active Alerts" value={7} icon={AlertTriangle} colorClass="bg-destructive/10 text-destructive" />
        <StatCard title="Tasks Done" value="85%" icon={CheckCircle} colorClass="bg-success/10 text-success" />
      </div>

      <BudgetCard allocated={500000} used={325000} />

      {/* Centre Performance */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Centre Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={centrePerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(120,15%,90%)" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="score" fill="hsl(204,70%,53%)" radius={[8, 8, 0, 0]} name="Score %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Malnutrition Trend */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Malnutrition Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={malnutritionTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(120,15%,90%)" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="cases" stroke="hsl(14,80%,55%)" strokeWidth={2} dot={{ r: 3 }} name="Cases" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Parent Complaints */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Recent Complaints</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {complaints.map((c) => (
            <div key={c.id} className="p-3 rounded-xl bg-muted/50">
              <div className="flex justify-between">
                <span className="text-sm font-medium">{c.from}</span>
                <span className="text-xs text-muted-foreground">{c.date}</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">{c.text}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
