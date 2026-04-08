import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BudgetCard } from "@/components/dashboard/BudgetCard";
import { Badge } from "@/components/ui/badge";
import { Wallet, Plus, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const allocations = [
  { category: "Supplementary Nutrition", allocated: 2000000, used: 1450000 },
  { category: "Pre-School Education", allocated: 800000, used: 520000 },
  { category: "Infrastructure & Maintenance", allocated: 600000, used: 380000 },
  { category: "Health Services", allocated: 500000, used: 420000 },
  { category: "Administrative Expenses", allocated: 400000, used: 280000 },
  { category: "Training & Capacity Building", allocated: 300000, used: 120000 },
  { category: "Community Outreach", allocated: 200000, used: 80000 },
];

function formatINR(n: number) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(0)}K`;
  return `₹${n}`;
}

export default function BudgetPage() {
  const totalAllocated = allocations.reduce((s, a) => s + a.allocated, 0);
  const totalUsed = allocations.reduce((s, a) => s + a.used, 0);

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Budget Management</h1>
          <p className="text-sm text-muted-foreground">Fund allocation & utilization tracking — FY 2026-27</p>
        </div>
        <Button size="sm" className="gap-1.5">
          <Plus className="h-4 w-4" /> Allocate Funds
        </Button>
      </div>

      <BudgetCard allocated={totalAllocated} used={totalUsed} />

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Wallet className="h-4 w-4 text-primary" /> Category-wise Breakdown
          </CardTitle>
          <p className="text-xs text-muted-foreground">
            Track spending across each budget head. Categories above 85% utilization 
            may need additional allocation. Below 40% indicates underutilization.
          </p>
        </CardHeader>
        <CardContent className="space-y-3">
          {allocations.map((a, i) => {
            const pct = Math.round((a.used / a.allocated) * 100);
            return (
              <div key={i} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{a.category}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{formatINR(a.used)} / {formatINR(a.allocated)}</span>
                    <Badge variant="outline" className={`text-[10px] ${
                      pct >= 85 ? "text-destructive" : pct >= 60 ? "text-warning" : "text-success"
                    }`}>
                      {pct}%
                    </Badge>
                  </div>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      pct >= 85 ? "bg-destructive" : pct >= 60 ? "bg-warning" : "bg-secondary"
                    }`}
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
