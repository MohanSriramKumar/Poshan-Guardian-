import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Utensils, Info } from "lucide-react";

const dietPlan = [
  { day: "Monday", meal: "Rice + Dal + Egg", key_nutrient: "Protein", icon: "🥚" },
  { day: "Tuesday", meal: "Khichdi + Seasonal Veg", key_nutrient: "Vitamins", icon: "🥦" },
  { day: "Wednesday", meal: "Roti + Spinach Dal", key_nutrient: "Iron", icon: "🥬" },
  { day: "Thursday", meal: "Oats + Milk", key_nutrient: "Calcium", icon: "🥛" },
  { day: "Friday", meal: "Rice + Rajma", key_nutrient: "Protein", icon: "🍛" },
  { day: "Saturday", meal: "Mixed Veg Upma", key_nutrient: "Fiber", icon: "🥘" },
  { day: "Sunday", meal: "Paneer + Roti", key_nutrient: "Protein High", icon: "🧀" },
];

export function WeeklyDietPlan() {
  return (
    <Card className="border-t-4 border-t-primary overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-3 bg-primary/5">
        <div className="flex items-center gap-2">
          <div className="bg-primary/20 p-2 rounded-full border border-primary/30">
            <Utensils className="h-5 w-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-base font-bold text-slate-800">Weekly Nutrition Plan</CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5">
              AI-Optimized • 1200 kcal/day • Focus: Protein + Iron
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        {dietPlan.map((item, idx) => (
          <div key={idx} className="flex flex-col bg-slate-50 border border-slate-100/50 rounded-xl p-3 hover:bg-slate-100 transition-colors">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] font-bold text-primary uppercase tracking-wider">{item.day}</span>
              <span className="text-[9px] px-2 py-0.5 rounded-full bg-secondary/30 text-secondary-foreground font-semibold border border-secondary/50">
                {item.key_nutrient}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-lg bg-white p-1 rounded-md shadow-sm border border-slate-100">{item.icon}</span>
              <p className="text-sm font-semibold text-slate-800">{item.meal}</p>
            </div>
          </div>
        ))}
        
        <div className="bg-blue-50 p-3 rounded-lg flex gap-2 mt-4 items-start">
          <Info className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
          <p className="text-xs text-blue-700">
            <strong>Substitutions:</strong> Ensure locally available leafy greens can be substituted for spinach based on market availability.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
