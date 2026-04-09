import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/StatCard";
import { Baby, CalendarCheck, Apple, AlertTriangle, HeartPulse, BookOpen, ClipboardList } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, CartesianGrid } from "recharts";
import { useNavigate } from "react-router-dom";

const nutritionData = [
  { name: "Normal", value: 62, fill: "hsl(130, 45%, 40%)" },
  { name: "Moderate", value: 18, fill: "hsl(40, 90%, 50%)" },
  { name: "Severe", value: 5, fill: "hsl(0, 72%, 51%)" },
  { name: "Overweight", value: 3, fill: "hsl(230, 60%, 50%)" },
];

const attendanceWeek = [
  { day: "Mon", present: 42 },
  { day: "Tue", present: 38 },
  { day: "Wed", present: 45 },
  { day: "Thu", present: 40 },
  { day: "Fri", present: 44 },
  { day: "Sat", present: 35 },
];

const tasks = [
  { id: 1, text: "Record growth measurements", done: false, priority: "high" },
  { id: 2, text: "Update vaccination records", done: false, priority: "high" },
  { id: 3, text: "Submit weekly nutrition report", done: true, priority: "medium" },
  { id: 4, text: "Home visit — Ravi's family", done: false, priority: "medium" },
  { id: 5, text: "Prepare pre-school activity plan", done: true, priority: "low" },
];

const alerts = [
  { child: "Aarav K.", issue: "Severe underweight — needs referral", color: "text-destructive", path: "/aww/referrals" },
  { child: "Priya M.", issue: "Missed 3 vaccinations", color: "text-warning", path: "/aww/health" },
  { child: "Rahul S.", issue: "Absent for 5 consecutive days", color: "text-primary", path: "/aww/attendance" },
];

const CustomTooltipStyle = { borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" };

export default function AWWDashboard() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Anganwadi Dashboard</h1>
        <p className="text-muted-foreground text-sm">Centre: Lotus Nagar AWC — Welcome back!</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard title="Total Children" value="88" icon={Baby} trend="+3 this month" />
        <StatCard title="Attendance Today" value="72%" icon={CalendarCheck} trend="45 of 63 present" />
        <StatCard title="At-Risk Children" value="5" icon={AlertTriangle} trend="2 severe, 3 moderate" colorClass="bg-destructive/10 text-destructive" />
        <StatCard title="Meals Served Today" value="58" icon={Apple} trend="Lunch completed" colorClass="bg-secondary/10 text-secondary" />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Nutrition Status Distribution</CardTitle>
            <p className="text-xs text-muted-foreground">
              Shows the percentage of children in each nutritional category.
              🟢 Normal is the target — aim to keep this above 70%.
              🟡 Moderate needs dietary intervention. 🔴 Severe requires immediate referral.
            </p>
          </CardHeader>
          <CardContent>
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={nutritionData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={85} innerRadius={40} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} paddingAngle={2}>
                    {nutritionData.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={CustomTooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Weekly Attendance Trend</CardTitle>
            <p className="text-xs text-muted-foreground">
              Number of children present each day this week.
              Consistent attendance above 40 indicates good engagement.
              Dips may signal festivals, weather, or parent concerns to follow up on.
            </p>
          </CardHeader>
          <CardContent>
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attendanceWeek}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(45, 20%, 88%)" />
                  <XAxis dataKey="day" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip contentStyle={CustomTooltipStyle} />
                  <Bar dataKey="present" fill="hsl(28, 100%, 45%)" radius={[8, 8, 0, 0]} name="Present" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-destructive" /> Critical Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {alerts.map((a, i) => (
              <div key={i} className="flex items-start gap-3 p-2.5 rounded-xl bg-muted/50 cursor-pointer hover:bg-muted/70 transition-colors" onClick={() => navigate(a.path)}>
                <div className={`mt-0.5 h-2 w-2 rounded-full shrink-0 ${a.color === "text-destructive" ? "bg-destructive" : a.color === "text-warning" ? "bg-warning" : "bg-primary"}`} />
                <div>
                  <p className="text-sm font-medium">{a.child}</p>
                  <p className="text-xs text-muted-foreground">{a.issue}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <ClipboardList className="h-4 w-4 text-secondary" /> Today's Tasks
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {tasks.map((t) => (
              <div key={t.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-muted/50 transition-colors">
                <div className={`h-4 w-4 rounded border-2 flex items-center justify-center ${t.done ? "bg-secondary border-secondary" : "border-muted-foreground/30"}`}>
                  {t.done && <span className="text-secondary-foreground text-[10px]">✓</span>}
                </div>
                <span className={`text-sm flex-1 ${t.done ? "line-through text-muted-foreground" : ""}`}>{t.text}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                  t.priority === "high" ? "bg-destructive/10 text-destructive" :
                  t.priority === "medium" ? "bg-warning/10 text-warning" :
                  "bg-muted text-muted-foreground"
                }`}>{t.priority}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard title="Home Visits" value="12" icon={HeartPulse} trend="This month" colorClass="bg-primary/10 text-primary" />
        <StatCard title="Pre-School Sessions" value="18" icon={BookOpen} trend="Activities done" colorClass="bg-secondary/10 text-secondary" />
        <StatCard title="Pregnant Women" value="6" icon={Baby} trend="Under monitoring" colorClass="bg-warning/10 text-warning" />
        <StatCard title="Pending Referrals" value="2" icon={AlertTriangle} trend="Action needed" colorClass="bg-destructive/10 text-destructive" />
      </div>
    </div>
  );
}
