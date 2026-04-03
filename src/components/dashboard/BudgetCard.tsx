import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { IndianRupee } from "lucide-react";

interface BudgetCardProps {
  allocated: number;
  used: number;
}

export function BudgetCard({ allocated, used }: BudgetCardProps) {
  const remaining = allocated - used;
  const percentage = Math.round((used / allocated) * 100);

  const data = [
    { name: "Used", value: used },
    { name: "Remaining", value: remaining },
  ];

  const COLORS = ["hsl(204, 70%, 53%)", "hsl(120, 20%, 90%)"];

  return (
    <Card className="animate-fade-in border-none shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold flex items-center gap-2">
          <IndianRupee className="h-4 w-4 text-primary" />
          Budget Utilization
        </CardTitle>
      </CardHeader>
      <CardContent className="flex items-center gap-6">
        <div className="w-28 h-28 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={32}
                outerRadius={48}
                paddingAngle={3}
                dataKey="value"
                startAngle={90}
                endAngle={-270}
              >
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-sm font-bold">{percentage}%</span>
          </div>
        </div>
        <div className="flex-1 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Allocated</span>
            <span className="font-semibold">₹{allocated.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Used</span>
            <span className="font-semibold text-secondary">₹{used.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between border-t pt-1">
            <span className="text-muted-foreground">Remaining</span>
            <span className="font-semibold text-primary">₹{remaining.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
