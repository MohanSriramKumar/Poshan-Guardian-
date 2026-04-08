import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, TrendingUp, Users, Building2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, LineChart, Line } from "recharts";

const blockComparison = [
  { block: "Tambaram", attendance: 82, nutrition: 78, records: 85 },
  { block: "Chromepet", attendance: 75, nutrition: 70, records: 72 },
  { block: "Pallavaram", attendance: 68, nutrition: 62, records: 65 },
  { block: "Guindy", attendance: 88, nutrition: 85, records: 90 },
  { block: "Velachery", attendance: 71, nutrition: 68, records: 70 },
];

const malnutritionByBlock = [
  { name: "Normal", value: 4200, fill: "hsl(130, 45%, 40%)" },
  { name: "Moderate", value: 850, fill: "hsl(40, 90%, 50%)" },
  { name: "Severe", value: 320, fill: "hsl(0, 72%, 51%)" },
  { name: "Overweight", value: 150, fill: "hsl(230, 60%, 50%)" },
];

const monthlyTrend = [
  { month: "Jan", malnutrition: 12.5, attendance: 78 },
  { month: "Feb", malnutrition: 11.8, attendance: 80 },
  { month: "Mar", malnutrition: 11.2, attendance: 82 },
  { month: "Apr", malnutrition: 10.5, attendance: 83 },
  { month: "May", malnutrition: 10.1, attendance: 85 },
  { month: "Jun", malnutrition: 9.8, attendance: 84 },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold">District Analytics</h1>
        <p className="text-sm text-muted-foreground">Data-driven insights for policy decisions</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Block-wise Metrics Comparison</CardTitle>
            <p className="text-xs text-muted-foreground">
              📊 Compare attendance, nutrition, and record-keeping across blocks.
              Blocks with all bars above 80% are performing well. 
              Focus resources on blocks with the shortest bars.
            </p>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={blockComparison}>
                  <XAxis dataKey="block" fontSize={10} />
                  <YAxis fontSize={11} />
                  <Tooltip />
                  <Bar dataKey="attendance" fill="hsl(28, 100%, 45%)" name="Attendance %" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="nutrition" fill="hsl(130, 45%, 40%)" name="Nutrition %" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="records" fill="hsl(230, 60%, 50%)" name="Records %" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">District Nutrition Distribution</CardTitle>
            <p className="text-xs text-muted-foreground">
              🥗 Out of 5,520 children: {((4200/5520)*100).toFixed(0)}% are Normal weight.
              Goal is to reduce Moderate + Severe below 15% combined.
            </p>
          </CardHeader>
          <CardContent>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={malnutritionByBlock} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                    {malnutritionByBlock.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Monthly Trend — Malnutrition vs Attendance</CardTitle>
          <p className="text-xs text-muted-foreground">
            📈 As attendance (blue) increases, malnutrition rate (red) declines — 
            showing direct impact of consistent service delivery. 
            Keep pushing attendance above 85% for sustained improvement.
          </p>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrend}>
                <XAxis dataKey="month" fontSize={11} />
                <YAxis fontSize={11} />
                <Tooltip />
                <Line type="monotone" dataKey="malnutrition" stroke="hsl(0, 72%, 51%)" strokeWidth={2} dot={{ r: 4 }} name="Malnutrition %" />
                <Line type="monotone" dataKey="attendance" stroke="hsl(230, 60%, 50%)" strokeWidth={2} dot={{ r: 4 }} name="Attendance %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
