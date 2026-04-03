import { StatCard } from "@/components/dashboard/StatCard";
import { BudgetCard } from "@/components/dashboard/BudgetCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Users, AlertTriangle, IndianRupee, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const districtData = [
  { block: "Tambaram", score: 82, children: 1240 },
  { block: "Chromepet", score: 75, children: 980 },
  { block: "Pallavaram", score: 68, children: 1100 },
  { block: "Guindy", score: 88, children: 850 },
  { block: "Velachery", score: 71, children: 1350 },
];

const highRiskCentres = [
  { name: "Centre #8 — Pallavaram", risk: "High", reason: "12 severely underweight", color: "bg-destructive/10 text-destructive" },
  { name: "Centre #14 — Chromepet", risk: "Medium", reason: "Low attendance (45%)", color: "bg-warning/10 text-warning" },
  { name: "Centre #3 — Velachery", risk: "Medium", reason: "Missed vaccinations (8)", color: "bg-warning/10 text-warning" },
];

function getBarColor(score: number) {
  if (score >= 80) return "hsl(122,39%,49%)";
  if (score >= 70) return "hsl(40,90%,55%)";
  return "hsl(14,80%,55%)";
}

export default function CDPODashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold">CDPO Dashboard</h1>
        <p className="text-sm text-muted-foreground">District: Kancheepuram — Overview</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <StatCard title="Total Centres" value={112} icon={Building2} />
        <StatCard title="Total Children" value="5,520" icon={Users} colorClass="bg-secondary/10 text-secondary" />
        <StatCard title="High-Risk Centres" value={8} icon={AlertTriangle} colorClass="bg-destructive/10 text-destructive" />
        <StatCard title="Budget Used" value="65%" icon={IndianRupee} trend="₹32.5L / ₹50L" colorClass="bg-warning/10 text-warning" />
      </div>

      {/* Main Budget Section */}
      <BudgetCard allocated={5000000} used={3250000} />

      {/* District Performance */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            Block-wise Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={districtData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(120,15%,90%)" />
                <XAxis dataKey="block" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="score" radius={[8, 8, 0, 0]} name="Score %">
                  {districtData.map((entry, i) => (
                    <Cell key={i} fill={getBarColor(entry.score)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* High-Risk Centres */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-destructive" />
            High-Risk Centres
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {highRiskCentres.map((centre, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
              <div>
                <p className="text-sm font-medium">{centre.name}</p>
                <p className="text-xs text-muted-foreground">{centre.reason}</p>
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${centre.color}`}>{centre.risk}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
