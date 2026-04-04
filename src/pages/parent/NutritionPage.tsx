import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Apple, Utensils, Clock } from "lucide-react";

const todayMeals = [
  { type: "Breakfast", items: "Khichdi, Milk", time: "9:00 AM", served: true },
  { type: "Lunch", items: "Dal Rice, Sabzi, Egg", time: "12:30 PM", served: true },
  { type: "Snack", items: "Banana, Biscuits", time: "3:00 PM", served: false },
];

const weeklyMenu = [
  { day: "Mon", meal: "Poha + Milk, Dal Rice + Egg, Banana" },
  { day: "Tue", meal: "Khichdi, Chole Rice, Biscuit + Milk" },
  { day: "Wed", meal: "Upma + Milk, Sambar Rice + Egg, Apple" },
  { day: "Thu", meal: "Daliya, Rajma Rice, Groundnut Chikki" },
  { day: "Fri", meal: "Suji Halwa, Kadhi Rice + Egg, Banana + Milk" },
];

const supplements = [
  { name: "Iron-Folic Acid", status: "Given", date: "Mar 28" },
  { name: "Vitamin A", status: "Due", date: "Apr 15" },
  { name: "Take Home Ration", status: "Collected", date: "Mar 25" },
];

export default function ParentNutritionPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold">Nutrition</h1>
        <p className="text-sm text-muted-foreground">What your child eats at the centre</p>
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
          {todayMeals.map((meal) => (
            <div key={meal.type} className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
              <div className="flex items-center gap-3">
                <div className={`h-9 w-9 rounded-full flex items-center justify-center ${
                  meal.served ? "bg-success/10" : "bg-muted"
                }`}>
                  <Apple className={`h-4 w-4 ${meal.served ? "text-success" : "text-muted-foreground"}`} />
                </div>
                <div>
                  <p className="text-sm font-semibold">{meal.type}</p>
                  <p className="text-xs text-muted-foreground">{meal.items}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-xs font-medium ${meal.served ? "text-success" : "text-muted-foreground"}`}>
                  {meal.served ? "✓ Served" : "Upcoming"}
                </p>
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
          <CardTitle className="text-base">This Week's Menu</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {weeklyMenu.map((d) => (
            <div key={d.day} className="flex gap-3 p-2 rounded-lg">
              <span className="text-sm font-bold text-primary w-8">{d.day}</span>
              <p className="text-xs text-muted-foreground">{d.meal}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Supplements */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Supplements</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {supplements.map((s) => (
            <div key={s.name} className="flex items-center justify-between p-2.5 rounded-xl bg-muted/50">
              <p className="text-sm font-medium">{s.name}</p>
              <div className="text-right">
                <p className={`text-xs font-semibold ${
                  s.status === "Due" ? "text-warning" : "text-success"
                }`}>{s.status}</p>
                <p className="text-[10px] text-muted-foreground">{s.date}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
