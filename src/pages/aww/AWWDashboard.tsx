import { StatCard } from "@/components/dashboard/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, CalendarCheck, AlertTriangle, ClipboardList, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const alertChildren = [
  { name: "Riya Sharma", age: "1y 8m", status: "Severely Underweight", color: "text-destructive" },
  { name: "Karan Patel", age: "3y 2m", status: "Underweight", color: "text-warning" },
  { name: "Meena Devi", age: "2y 5m", status: "Underweight", color: "text-warning" },
];

const nutritionData = [
  { name: "Normal", value: 42, fill: "hsl(122,39%,49%)" },
  { name: "Underweight", value: 12, fill: "hsl(40,90%,55%)" },
  { name: "Severe", value: 4, fill: "hsl(14,80%,55%)" },
];

const tasks = [
  { id: 1, text: "Complete growth measurements for all children", done: false },
  { id: 2, text: "Submit monthly nutrition report", done: false },
  { id: 3, text: "Update vaccination records", done: true },
];

export default function AWWDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold">AWW Dashboard</h1>
        <p className="text-sm text-muted-foreground">Anganwadi Centre #12 — Today's overview</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <StatCard title="Total Children" value={58} icon={Users} />
        <StatCard title="Present Today" value={45} icon={CalendarCheck} colorClass="bg-secondary/10 text-secondary" />
        <StatCard title="Malnutrition Alerts" value={4} icon={AlertTriangle} colorClass="bg-destructive/10 text-destructive" />
        <StatCard title="Tasks Pending" value={2} icon={ClipboardList} colorClass="bg-warning/10 text-warning" />
      </div>

      {/* Nutrition Distribution */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            Nutrition Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={nutritionData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(120,15%,90%)" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={80} />
                <Tooltip />
                <Bar dataKey="value" radius={[0, 8, 8, 0]} name="Children">
                  {nutritionData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* At-Risk Children */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-destructive" />
            At-Risk Children
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {alertChildren.map((child, i) => (
            <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-muted/50">
              <div>
                <p className="text-sm font-medium">{child.name}</p>
                <p className="text-xs text-muted-foreground">Age: {child.age}</p>
              </div>
              <span className={`text-xs font-semibold ${child.color}`}>{child.status}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Tasks */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Assigned Tasks</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {tasks.map((task) => (
            <div key={task.id} className="flex items-center gap-3 p-2">
              <div className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${task.done ? "bg-primary border-primary" : "border-muted-foreground"}`}>
                {task.done && <span className="text-primary-foreground text-[8px]">✓</span>}
              </div>
              <p className={`text-sm ${task.done ? "line-through text-muted-foreground" : ""}`}>{task.text}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
