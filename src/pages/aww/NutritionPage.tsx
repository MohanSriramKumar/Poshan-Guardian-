import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Apple, Plus, Package, Calendar } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { toast } from "sonner";

const growthTrend = [
  { month: "Jan", normal: 58, moderate: 15, severe: 5 },
  { month: "Feb", normal: 60, moderate: 14, severe: 5 },
  { month: "Mar", normal: 62, moderate: 13, severe: 4 },
  { month: "Apr", normal: 63, moderate: 12, severe: 4 },
  { month: "May", normal: 65, moderate: 11, severe: 3 },
  { month: "Jun", normal: 66, moderate: 10, severe: 3 },
];

const weeklyMenu = [
  { day: "Mon", menu: "Khichdi + Egg + Fruit" },
  { day: "Tue", menu: "Dal Rice + Vegetable Curry" },
  { day: "Wed", menu: "Upma + Milk + Banana" },
  { day: "Thu", menu: "Kheer + Chikki + Boiled Egg" },
  { day: "Fri", menu: "Mixed Veg Pulao + Curd" },
  { day: "Sat", menu: "Poha + Milk + Seasonal Fruit" },
];

const initialInventory = [
  { item: "Rice", qty: "25 kg", status: "Sufficient", color: "text-success" },
  { item: "Dal", qty: "8 kg", status: "Low", color: "text-warning" },
  { item: "Eggs", qty: "120 units", status: "Sufficient", color: "text-success" },
  { item: "Oil", qty: "2 L", status: "Critical", color: "text-destructive" },
  { item: "Milk Powder", qty: "5 kg", status: "Sufficient", color: "text-success" },
];

export default function AWWNutritionPage() {
  const [mealDialogOpen, setMealDialogOpen] = useState(false);
  const [mealLog, setMealLog] = useState([
    { date: "Today", type: "Lunch", items: "Khichdi, Egg, Banana", served: 58, icon: "🍛" },
    { date: "Today", type: "Snack", items: "Chikki, Milk", served: 55, icon: "🥛" },
    { date: "Yesterday", type: "Lunch", items: "Dal Rice, Vegetables", served: 52, icon: "🍚" },
  ]);

  function handleLogMeal(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setMealLog([
      { date: "Today", type: fd.get("mealType") as string, items: fd.get("items") as string, served: Number(fd.get("served")), icon: "🍽️" },
      ...mealLog,
    ]);
    setMealDialogOpen(false);
    toast.success("Meal logged successfully!");
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Nutrition & Feeding</h1>
          <p className="text-sm text-muted-foreground">Growth monitoring, meals & inventory management</p>
        </div>
        <Dialog open={mealDialogOpen} onOpenChange={setMealDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1.5 rounded-xl"><Plus className="h-4 w-4" /> Log Meal</Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm">
            <DialogHeader><DialogTitle>Log Meal Distribution</DialogTitle></DialogHeader>
            <form onSubmit={handleLogMeal} className="space-y-3">
              <div className="space-y-1.5">
                <Label>Meal Type</Label>
                <Select name="mealType" required>
                  <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Breakfast">Breakfast</SelectItem>
                    <SelectItem value="Lunch">Lunch</SelectItem>
                    <SelectItem value="Snack">Snack</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5"><Label>Items Served</Label><Input name="items" placeholder="e.g. Dal Rice, Egg, Banana" required /></div>
              <div className="space-y-1.5"><Label>Servings Count</Label><Input name="served" type="number" placeholder="58" required /></div>
              <Button type="submit" className="w-full rounded-xl">Save Meal Log</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Growth Monitoring Trend</CardTitle>
          <p className="text-xs text-muted-foreground">
            📈 This chart shows how children's nutritional status has changed over 6 months.
            Rising green bars (Normal) indicate improvement. Target: Normal above 70%.
          </p>
        </CardHeader>
        <CardContent>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={growthTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 85%)" />
                <XAxis dataKey="month" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="normal" stackId="a" fill="hsl(173, 100%, 24%)" name="Normal" radius={[0, 0, 0, 0]} />
                <Bar dataKey="moderate" stackId="a" fill="hsl(43, 74%, 66%)" name="Moderate" />
                <Bar dataKey="severe" stackId="a" fill="hsl(0, 84%, 60%)" name="Severe" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Apple className="h-4 w-4 text-primary" /> Meal Distribution Log
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {mealLog.map((m, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
              <span className="text-2xl">{m.icon}</span>
              <div className="flex-1">
                <p className="text-sm font-medium">{m.type} — {m.date}</p>
                <p className="text-xs text-muted-foreground">{m.items}</p>
              </div>
              <Badge variant="outline" className="text-xs rounded-lg">{m.served} served</Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        <Card className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Calendar className="h-4 w-4 text-secondary" /> Weekly Menu
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {weeklyMenu.map((m, i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl bg-muted/30">
                <span className="text-xs font-bold text-primary w-8">{m.day}</span>
                <span className="text-sm">{m.menu}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Package className="h-4 w-4 text-accent" /> Stock Inventory
            </CardTitle>
            <p className="text-xs text-muted-foreground">Reorder items marked Critical or Low</p>
          </CardHeader>
          <CardContent className="space-y-2">
            {initialInventory.map((item, i) => (
              <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-muted/30">
                <div>
                  <p className="text-sm font-medium">{item.item}</p>
                  <p className="text-xs text-muted-foreground">{item.qty}</p>
                </div>
                <span className={`text-xs font-semibold ${item.color}`}>{item.status}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
