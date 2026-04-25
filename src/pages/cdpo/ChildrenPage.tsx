import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Building2, TrendingDown } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const districtData = [
  { name: "Normal", value: 3800, color: "hsl(173, 100%, 24%)" },
  { name: "Underweight", value: 1200, color: "hsl(43, 74%, 66%)" },
  { name: "Severe", value: 520, color: "hsl(0, 84%, 60%)" },
];

const blockwise = [
  { block: "Tambaram", total: 1240, severe: 45, trend: "down" },
  { block: "Chromepet", total: 980, severe: 38, trend: "down" },
  { block: "Pallavaram", total: 1100, severe: 62, trend: "up" },
  { block: "Guindy", total: 850, severe: 25, trend: "down" },
  { block: "Velachery", total: 1350, severe: 55, trend: "up" },
];

export default function CDPOChildrenPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold">District Children</h1>
        <p className="text-sm text-muted-foreground">5,520 children across 112 centres</p>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Nutrition Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48 flex items-center">
            <ResponsiveContainer width="50%" height="100%">
              <PieChart>
                <Pie data={districtData} cx="50%" cy="50%" outerRadius={70} innerRadius={40} dataKey="value" paddingAngle={2}>
                  {districtData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {districtData.map((d) => (
                <div key={d.name} className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-xs">{d.name}: <strong>{d.value}</strong></span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Block-wise Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {blockwise.map((b) => (
            <div key={b.block} className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Building2 className="h-4 w-4 text-secondary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">{b.block}</p>
                  <p className="text-xs text-muted-foreground">{b.total} children</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-destructive">{b.severe} severe</p>
                <Badge variant="outline" className={`text-[10px] border-0 ${
                  b.trend === "down" ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive"
                }`}>
                  {b.trend === "down" ? "↓ Improving" : "↑ Rising"}
                </Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
