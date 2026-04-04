import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Apple, Plus, Utensils, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const meals = [
  { id: "1", type: "Breakfast", items: "Khichdi, Milk", servings: 42, time: "9:00 AM" },
  { id: "2", type: "Lunch", items: "Dal Rice, Sabzi, Egg", servings: 45, time: "12:30 PM" },
  { id: "3", type: "Snack", items: "Banana, Biscuits", servings: 38, time: "3:00 PM" },
];

const weeklyMenu = [
  { day: "Mon", breakfast: "Poha + Milk", lunch: "Dal Rice + Egg", snack: "Banana" },
  { day: "Tue", breakfast: "Khichdi", lunch: "Chole Rice", snack: "Biscuit + Milk" },
  { day: "Wed", breakfast: "Upma + Milk", lunch: "Sambar Rice + Egg", snack: "Apple" },
  { day: "Thu", breakfast: "Daliya", lunch: "Rajma Rice", snack: "Groundnut Chikki" },
  { day: "Fri", breakfast: "Suji Halwa", lunch: "Kadhi Rice + Egg", snack: "Banana + Milk" },
];

const supplements = [
  { name: "Iron-Folic Acid", stock: 120, unit: "tablets" },
  { name: "Vitamin A", stock: 45, unit: "drops" },
  { name: "Take Home Ration", stock: 30, unit: "packets" },
];

export default function NutritionPage() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  function handleLogMeal(e: React.FormEvent) {
    e.preventDefault();
    toast({ title: "Meal logged successfully!" });
    setOpen(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Nutrition</h1>
          <p className="text-sm text-muted-foreground">Meal tracking & supplements</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="rounded-xl gap-1">
              <Plus className="h-4 w-4" /> Log Meal
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm">
            <DialogHeader>
              <DialogTitle>Log Meal Distribution</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleLogMeal} className="space-y-3">
              <div className="space-y-1.5">
                <Label>Meal Type</Label>
                <Select required>
                  <SelectTrigger><SelectValue placeholder="Select meal" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="breakfast">Breakfast</SelectItem>
                    <SelectItem value="lunch">Lunch</SelectItem>
                    <SelectItem value="snack">Snack</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Items Served</Label>
                <Input placeholder="e.g. Khichdi, Milk" required />
              </div>
              <div className="space-y-1.5">
                <Label>Number of Servings</Label>
                <Input type="number" placeholder="e.g. 45" required />
              </div>
              <Button type="submit" className="w-full rounded-xl">Save</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Today's Meals */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Utensils className="h-4 w-4 text-primary" />
            Today's Meals
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {meals.map((meal) => (
            <div key={meal.id} className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
                  <Apple className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">{meal.type}</p>
                  <p className="text-xs text-muted-foreground">{meal.items}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold">{meal.servings}</p>
                <p className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                  <Clock className="h-2.5 w-2.5" /> {meal.time}
                </p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Weekly Menu */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Weekly Menu</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto -mx-4 px-4">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 font-semibold text-muted-foreground">Day</th>
                  <th className="text-left py-2 font-semibold text-muted-foreground">Breakfast</th>
                  <th className="text-left py-2 font-semibold text-muted-foreground">Lunch</th>
                  <th className="text-left py-2 font-semibold text-muted-foreground">Snack</th>
                </tr>
              </thead>
              <tbody>
                {weeklyMenu.map((row) => (
                  <tr key={row.day} className="border-b last:border-0">
                    <td className="py-2 font-semibold">{row.day}</td>
                    <td className="py-2 text-muted-foreground">{row.breakfast}</td>
                    <td className="py-2 text-muted-foreground">{row.lunch}</td>
                    <td className="py-2 text-muted-foreground">{row.snack}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Supplements Stock */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Supplement Stock</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {supplements.map((s) => (
            <div key={s.name} className="flex items-center justify-between p-2.5 rounded-xl bg-muted/50">
              <p className="text-sm font-medium">{s.name}</p>
              <span className={`text-sm font-bold ${s.stock < 50 ? "text-warning" : "text-primary"}`}>
                {s.stock} {s.unit}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
