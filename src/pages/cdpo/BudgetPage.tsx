import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BudgetCard } from "@/components/dashboard/BudgetCard";
import { Badge } from "@/components/ui/badge";
import { Wallet, Plus } from "lucide-react";
import { toast } from "sonner";

const initialAllocations = [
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
  const [allocations, setAllocations] = useState(initialAllocations);
  const [allocOpen, setAllocOpen] = useState(false);
  const totalAllocated = allocations.reduce((s, a) => s + a.allocated, 0);
  const totalUsed = allocations.reduce((s, a) => s + a.used, 0);

  function handleAllocate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const category = fd.get("category") as string;
    const amount = Number(fd.get("amount")) * 100000;
    setAllocations(prev => {
      const existing = prev.find(a => a.category === category);
      if (existing) {
        return prev.map(a => a.category === category ? { ...a, allocated: a.allocated + amount } : a);
      }
      return [...prev, { category, allocated: amount, used: 0 }];
    });
    setAllocOpen(false);
    toast.success(`₹${(amount / 100000).toFixed(1)}L allocated to ${category}!`);
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Budget Management</h1>
          <p className="text-sm text-muted-foreground">Fund allocation & utilization tracking — FY 2026-27</p>
        </div>
        <Dialog open={allocOpen} onOpenChange={setAllocOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1.5 rounded-xl"><Plus className="h-4 w-4" /> Allocate Funds</Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm">
            <DialogHeader><DialogTitle>Allocate Funds</DialogTitle></DialogHeader>
            <form onSubmit={handleAllocate} className="space-y-3">
              <div className="space-y-1.5">
                <Label>Category</Label>
                <Select name="category" required>
                  <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                  <SelectContent>
                    {allocations.map(a => <SelectItem key={a.category} value={a.category}>{a.category}</SelectItem>)}
                    <SelectItem value="New Category">+ New Category</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5"><Label>Amount (in Lakhs)</Label><Input name="amount" type="number" step="0.1" placeholder="5.0" required /></div>
              <Button type="submit" className="w-full rounded-xl">Allocate</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <BudgetCard allocated={totalAllocated} used={totalUsed} />

      <Card className="border-none shadow-sm">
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
                    <Badge variant="outline" className={`text-[10px] ${pct >= 85 ? "text-destructive" : pct >= 60 ? "text-warning" : "text-success"}`}>{pct}%</Badge>
                  </div>
                </div>
                <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-500 ${pct >= 85 ? "bg-destructive" : pct >= 60 ? "bg-warning" : "bg-secondary"}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
