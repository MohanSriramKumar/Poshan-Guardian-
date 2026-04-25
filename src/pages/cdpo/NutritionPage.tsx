import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Apple, AlertTriangle, IndianRupee } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const blockNutrition = [
  { block: "Tambaram", normal: 920, underweight: 260, severe: 60 },
  { block: "Chromepet", normal: 710, underweight: 210, severe: 60 },
  { block: "Pallavaram", normal: 750, underweight: 280, severe: 70 },
  { block: "Guindy", normal: 650, underweight: 160, severe: 40 },
  { block: "Velachery", normal: 870, underweight: 370, severe: 110 },
];

const budgetNutrition = [
  { category: "Supplementary Nutrition", allocated: 2000000, used: 1450000 },
  { category: "Take Home Ration", allocated: 800000, used: 620000 },
  { category: "Hot Cooked Meals", allocated: 1200000, used: 980000 },
];

export default function CDPONutritionPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold">District Nutrition</h1>
        <p className="text-sm text-muted-foreground">Nutrition program overview</p>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Apple className="h-4 w-4 text-primary" />
            Block-wise Nutrition
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={blockNutrition}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 85%)" />
                <XAxis dataKey="block" tick={{ fontSize: 10 }} />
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
            <IndianRupee className="h-4 w-4 text-primary" />
            Nutrition Budget
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {budgetNutrition.map((b) => {
            const pct = Math.round((b.used / b.allocated) * 100);
            return (
              <div key={b.category}>
                <div className="flex justify-between mb-1">
                  <p className="text-sm font-medium">{b.category}</p>
                  <p className="text-xs text-muted-foreground">₹{(b.used / 100000).toFixed(1)}L / ₹{(b.allocated / 100000).toFixed(1)}L</p>
                </div>
                <div className="h-3 bg-muted/50 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${pct > 85 ? "bg-destructive/60" : "bg-primary/40"}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
