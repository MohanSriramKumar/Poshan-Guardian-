import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, LineChart, Line } from "recharts";

const blockComparison = [
  { block: "Tambaram", attendance: 82, nutrition: 78, records: 85 },
  { block: "Chromepet", attendance: 75, nutrition: 70, records: 72 },
  { block: "Pallavaram", attendance: 68, nutrition: 62, records: 65 },
  { block: "Guindy", attendance: 88, nutrition: 85, records: 90 },
  { block: "Velachery", attendance: 71, nutrition: 68, records: 70 },
  { block: "Alandur", attendance: 84, nutrition: 80, records: 83 },
  { block: "Sholinganallur", attendance: 79, nutrition: 76, records: 78 },
  { block: "Thiruvanmiyur", attendance: 91, nutrition: 88, records: 92 },
  { block: "Adyar", attendance: 86, nutrition: 82, records: 87 },
  { block: "Mylapore", attendance: 73, nutrition: 69, records: 71 },
  { block: "T. Nagar", attendance: 77, nutrition: 74, records: 76 },
  { block: "Saidapet", attendance: 65, nutrition: 60, records: 63 },
];

const malnutritionByBlock = [
  { name: "Normal", value: 9200, fill: "hsl(173, 100%, 24%)" },
  { name: "Moderate", value: 1850, fill: "hsl(43, 74%, 66%)" },
  { name: "Severe", value: 720, fill: "hsl(0, 84%, 60%)" },
  { name: "Overweight", value: 400, fill: "hsl(235, 66%, 30%)" },
];

const totalChildren = malnutritionByBlock.reduce((s, d) => s + d.value, 0);

const monthlyTrend = [
  { month: "Jan", malnutrition: 12.5, attendance: 78 },
  { month: "Feb", malnutrition: 11.8, attendance: 80 },
  { month: "Mar", malnutrition: 11.2, attendance: 82 },
  { month: "Apr", malnutrition: 10.5, attendance: 83 },
  { month: "May", malnutrition: 10.1, attendance: 85 },
  { month: "Jun", malnutrition: 9.8, attendance: 84 },
  { month: "Jul", malnutrition: 9.4, attendance: 86 },
  { month: "Aug", malnutrition: 9.0, attendance: 87 },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold">District Analytics</h1>
        <p className="text-sm text-muted-foreground">Data-driven insights across all 12 blocks · {totalChildren.toLocaleString()} children</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Block-wise Metrics (All 12 Blocks)</CardTitle>
            <p className="text-xs text-muted-foreground">
              Compare attendance, nutrition, and record-keeping. All bars above 80% = performing well.
            </p>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={blockComparison}>
                  <XAxis dataKey="block" fontSize={9} angle={-35} textAnchor="end" height={60} />
                  <YAxis fontSize={11} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 10 }} />
                  <Bar dataKey="attendance" fill="hsl(21, 100%, 45%)" name="Attendance %" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="nutrition" fill="hsl(173, 100%, 24%)" name="Nutrition %" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="records" fill="hsl(235, 66%, 30%)" name="Records %" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">District Nutrition Distribution</CardTitle>
            <p className="text-xs text-muted-foreground">
              Out of {totalChildren.toLocaleString()} children: {((9200 / totalChildren) * 100).toFixed(0)}% Normal.
              Goal: reduce Moderate + Severe below 15%.
            </p>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={malnutritionByBlock}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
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
            As attendance increases, malnutrition declines. Push attendance above 85% for sustained improvement.
          </p>
        </CardHeader>
        <CardContent>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrend}>
                <XAxis dataKey="month" fontSize={11} />
                <YAxis fontSize={11} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="malnutrition" stroke="hsl(0, 84%, 60%)" strokeWidth={2} dot={{ r: 4 }} name="Malnutrition %" />
                <Line type="monotone" dataKey="attendance" stroke="hsl(235, 66%, 30%)" strokeWidth={2} dot={{ r: 4 }} name="Attendance %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
