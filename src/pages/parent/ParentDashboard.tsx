import { StatCard } from "@/components/dashboard/StatCard";
import { BudgetCard } from "@/components/dashboard/BudgetCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Baby, TrendingUp, AlertTriangle, Syringe } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const growthData = [
  { month: "Jan", weight: 8.2, height: 68 },
  { month: "Feb", weight: 8.5, height: 69 },
  { month: "Mar", weight: 8.9, height: 70 },
  { month: "Apr", weight: 9.1, height: 71 },
  { month: "May", weight: 9.4, height: 72 },
  { month: "Jun", weight: 9.8, height: 73 },
];

const announcements = [
  { id: 1, text: "Vaccination camp on 15th April at Anganwadi Centre #12", date: "2 hours ago" },
  { id: 2, text: "New nutrition supplements available for pickup", date: "1 day ago" },
];

export default function ParentDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold">Welcome back! 👋</h1>
        <p className="text-sm text-muted-foreground">Your child's health at a glance</p>
      </div>

      {/* Child Profile */}
      <Card className="border-none shadow-sm bg-gradient-to-r from-primary/5 to-accent/30">
        <CardContent className="p-4 flex items-center gap-4">
          <div className="h-14 w-14 rounded-full bg-primary/20 flex items-center justify-center">
            <Baby className="h-7 w-7 text-primary" />
          </div>
          <div>
            <p className="font-bold">Aarav Kumar</p>
            <p className="text-xs text-muted-foreground">Age: 2 years 4 months • Male</p>
            <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-success/15 text-success text-xs font-medium">
              Normal Weight
            </span>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <StatCard title="Weight" value="9.8 kg" icon={TrendingUp} trend="+0.4 kg" trendUp />
        <StatCard title="Height" value="73 cm" icon={TrendingUp} trend="+1 cm" trendUp />
        <StatCard title="Attendance" value="92%" icon={Baby} colorClass="bg-secondary/10 text-secondary" />
        <StatCard title="Vaccinations" value="1 Due" icon={Syringe} colorClass="bg-destructive/10 text-destructive" />
      </div>

      {/* Growth Chart */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Growth Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={growthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(120,15%,90%)" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="weight" stroke="hsl(122,39%,49%)" strokeWidth={2} dot={{ r: 3 }} name="Weight (kg)" />
                <Line type="monotone" dataKey="height" stroke="hsl(204,70%,53%)" strokeWidth={2} dot={{ r: 3 }} name="Height (cm)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Vaccination Alert */}
      <Card className="border-none shadow-sm border-l-4 border-l-destructive">
        <CardContent className="p-4 flex items-center gap-3">
          <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold">Vaccination Due</p>
            <p className="text-xs text-muted-foreground">DPT Booster — Due by April 20, 2026</p>
          </div>
        </CardContent>
      </Card>

      {/* Announcements */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Announcements</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {announcements.map((a) => (
            <div key={a.id} className="flex justify-between items-start gap-2">
              <p className="text-sm">{a.text}</p>
              <span className="text-xs text-muted-foreground whitespace-nowrap">{a.date}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
