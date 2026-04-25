import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Apple, AlertTriangle, CheckCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const nutritionByCenter = [
  { centre: "C1", normal: 42, underweight: 12, severe: 4 },
  { centre: "C2", normal: 35, underweight: 8, severe: 2 },
  { centre: "C3", normal: 44, underweight: 14, severe: 4 },
  { centre: "C4", normal: 30, underweight: 6, severe: 2 },
  { centre: "C5", normal: 38, underweight: 10, severe: 3 },
];

const stockAlerts = [
  { centre: "Centre #3", item: "Iron-Folic Acid", stock: 10, status: "critical" },
  { centre: "Centre #4", item: "Take Home Ration", stock: 5, status: "critical" },
  { centre: "Centre #1", item: "Vitamin A", stock: 30, status: "low" },
];

export default function SupervisorNutritionPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold">Nutrition Overview</h1>
        <p className="text-sm text-muted-foreground">Status across all centres</p>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Apple className="h-4 w-4 text-primary" />
            Nutrition Status by Centre
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={nutritionByCenter}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 85%)" />
                <XAxis dataKey="centre" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="normal" stackId="a" fill="hsl(173, 100%, 24%)" name="Normal" />
                <Bar dataKey="underweight" stackId="a" fill="hsl(43, 74%, 66%)" name="Underweight" />
                <Bar dataKey="severe" stackId="a" fill="hsl(0, 84%, 60%)" name="Severe" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-warning" />
            Supplement Stock Alerts
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {stockAlerts.map((a, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
              <div>
                <p className="text-sm font-semibold">{a.centre}</p>
                <p className="text-xs text-muted-foreground">{a.item} — {a.stock} remaining</p>
              </div>
              <Badge variant="outline" className={
                a.status === "critical" ? "bg-destructive/15 text-destructive border-0" : "bg-warning/15 text-warning border-0"
              }>
                {a.status === "critical" ? "Critical" : "Low"}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Compliance */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Meal Compliance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {[
            { centre: "Centre #1", status: "compliant" },
            { centre: "Centre #2", status: "compliant" },
            { centre: "Centre #3", status: "non-compliant" },
            { centre: "Centre #4", status: "non-compliant" },
            { centre: "Centre #5", status: "compliant" },
          ].map((c) => (
            <div key={c.centre} className="flex items-center justify-between p-2.5 rounded-xl bg-muted/50">
              <p className="text-sm font-medium">{c.centre}</p>
              {c.status === "compliant" ? (
                <Badge variant="outline" className="bg-success/15 text-success border-0 text-xs">
                  <CheckCircle className="h-3 w-3 mr-1" /> Compliant
                </Badge>
              ) : (
                <Badge variant="outline" className="bg-destructive/15 text-destructive border-0 text-xs">
                  <AlertTriangle className="h-3 w-3 mr-1" /> Issues
                </Badge>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
