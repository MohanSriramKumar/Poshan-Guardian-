import { StatCard } from "@/components/dashboard/StatCard";
import { AiRecommendations } from "@/components/dashboard/AiRecommendations";
import { WeeklyDietPlan } from "@/components/dashboard/WeeklyDietPlan";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Baby, TrendingUp, AlertTriangle, Syringe, CalendarCheck } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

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
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-xl font-bold">Welcome back! 👋</h1>
          <p className="text-sm text-muted-foreground">Your child's health at a glance</p>
        </div>
        <div className="bg-orange-100/80 border border-orange-200 text-orange-700 px-3 py-1.5 rounded-lg flex items-center gap-2 max-w-[180px] shadow-sm">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <p className="text-xs font-semibold leading-tight">Medium Malnutrition Risk Detected</p>
        </div>
      </div>

      <Card className="bg-gradient-to-r from-primary/5 to-accent/10">
        <CardContent className="p-4 flex items-center gap-4">
          <div className="h-14 w-14 rounded-full bg-primary/20 flex items-center justify-center">
            <Baby className="h-7 w-7 text-primary" />
          </div>
          <div>
            <p className="font-bold">Aarav Kumar</p>
            <p className="text-xs text-muted-foreground">Age: 2 years 4 months • Male</p>
            <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-orange-100 text-orange-600 text-xs font-medium">Medium Risk — Low weight gain</span>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <StatCard title="Weight" value="9.8 kg" icon={TrendingUp} trend="+0.4 kg" trendUp />
        <StatCard title="Height" value="73 cm" icon={TrendingUp} trend="+1 cm" trendUp />
        <StatCard title="Attendance" value="92%" icon={CalendarCheck} colorClass="bg-secondary/10 text-secondary" />
        <StatCard title="Vaccinations" value="1 Due" icon={Syringe} colorClass="bg-destructive/10 text-destructive" />
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Growth Trend</CardTitle>
          <p className="text-xs text-muted-foreground">
            📈 Green = weight (kg), Blue = height (cm). Steady upward curves indicate healthy growth. 
            Flat or declining lines need doctor consultation.
          </p>
        </CardHeader>
        <CardContent>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={growthData}>
                <XAxis dataKey="month" fontSize={11} />
                <YAxis fontSize={11} />
                <Tooltip />
                <Line type="monotone" dataKey="weight" stroke="hsl(173, 100%, 24%)" strokeWidth={2} dot={{ r: 3 }} name="Weight (kg)" />
                <Line type="monotone" dataKey="height" stroke="hsl(235, 66%, 30%)" strokeWidth={2} dot={{ r: 3 }} name="Height (cm)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <WeeklyDietPlan />
        <AiRecommendations 
          childName="Aarav" 
          ageText="2 years 4 months" 
          weightStatus="Underweight" 
        />
      </div>

      <Card className="border-l-4 border-l-destructive">
        <CardContent className="p-4 flex items-center gap-3">
          <AlertTriangle className="h-5 w-5 text-destructive shrink-0" />
          <div>
            <p className="text-sm font-semibold">Vaccination Due</p>
            <p className="text-xs text-muted-foreground">DPT Booster — Due by April 20, 2026</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2"><CardTitle className="text-sm font-semibold">Announcements</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {announcements.map(a => (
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
