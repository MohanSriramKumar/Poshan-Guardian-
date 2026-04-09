import { StatCard } from "@/components/dashboard/StatCard";
import { BudgetCard } from "@/components/dashboard/BudgetCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Users, AlertTriangle, IndianRupee, TrendingUp, Shield } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LineChart, Line, CartesianGrid, Legend } from "recharts";
import { useNavigate } from "react-router-dom";

const districtData = [
  { block: "Tambaram", score: 82, children: 1240 },
  { block: "Chromepet", score: 75, children: 980 },
  { block: "Pallavaram", score: 68, children: 1100 },
  { block: "Guindy", score: 88, children: 850 },
  { block: "Velachery", score: 71, children: 1350 },
];

const fundTrend = [
  { month: "Apr", allocated: 50, used: 28 },
  { month: "May", allocated: 50, used: 35 },
  { month: "Jun", allocated: 50, used: 40 },
  { month: "Jul", allocated: 50, used: 42 },
  { month: "Aug", allocated: 50, used: 45 },
];

const highRiskCentres = [
  { name: "Centre #8 — Pallavaram", risk: "High", reason: "12 severely underweight children", color: "bg-destructive/10 text-destructive" },
  { name: "Centre #14 — Chromepet", risk: "Medium", reason: "Low attendance (45%)", color: "bg-warning/10 text-warning" },
  { name: "Centre #3 — Velachery", risk: "Medium", reason: "Missed vaccinations (8 children)", color: "bg-warning/10 text-warning" },
];

const supervisorScores = [
  { name: "Ramesh K.", block: "Tambaram", centres: 22, score: 82 },
  { name: "Vijaya S.", block: "Guindy", centres: 18, score: 88 },
  { name: "Pradeep M.", block: "Chromepet", centres: 20, score: 75 },
  { name: "Lakshmi R.", block: "Pallavaram", centres: 25, score: 68 },
  { name: "Suresh V.", block: "Velachery", centres: 22, score: 71 },
];

function getBarColor(score: number) {
  if (score >= 80) return "hsl(130, 45%, 40%)";
  if (score >= 70) return "hsl(40, 90%, 50%)";
  return "hsl(0, 72%, 51%)";
}

const TooltipStyle = { borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" };

export default function CDPODashboard() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">CDPO Dashboard</h1>
        <p className="text-muted-foreground text-sm">District: Kancheepuram — 112 centres · 5,520 children</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard title="Total Centres" value="112" icon={Building2} />
        <StatCard title="Total Children" value="5,520" icon={Users} colorClass="bg-secondary/10 text-secondary" />
        <StatCard title="High-Risk Centres" value="8" icon={AlertTriangle} trend="3 critical" colorClass="bg-destructive/10 text-destructive" />
        <StatCard title="Budget Utilized" value="65%" icon={IndianRupee} trend="₹32.5L / ₹50L" colorClass="bg-warning/10 text-warning" />
      </div>

      <BudgetCard allocated={5000000} used={3250000} />

      <div className="grid md:grid-cols-2 gap-4">
        <Card className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Block-wise Performance</CardTitle>
            <p className="text-xs text-muted-foreground">
              📊 Performance scores combine attendance, nutrition, and record compliance. 🟢 80+ = Well-performing. 🔴 Below 70 = Needs intervention.
            </p>
          </CardHeader>
          <CardContent>
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={districtData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(45, 20%, 88%)" />
                  <XAxis dataKey="block" fontSize={10} />
                  <YAxis fontSize={11} />
                  <Tooltip contentStyle={TooltipStyle} />
                  <Bar dataKey="score" radius={[8, 8, 0, 0]} name="Score %">
                    {districtData.map((entry, i) => <Cell key={i} fill={getBarColor(entry.score)} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Fund Utilization Trend (₹ Lakhs)</CardTitle>
            <p className="text-xs text-muted-foreground">
              💰 Blue = allocated, saffron = spent. Aim for 85-95% utilization by year end.
            </p>
          </CardHeader>
          <CardContent>
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={fundTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(45, 20%, 88%)" />
                  <XAxis dataKey="month" fontSize={11} />
                  <YAxis fontSize={11} />
                  <Tooltip contentStyle={TooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="allocated" stroke="hsl(230, 60%, 50%)" strokeWidth={2} strokeDasharray="5 5" name="Allocated" />
                  <Line type="monotone" dataKey="used" stroke="hsl(28, 100%, 45%)" strokeWidth={2.5} dot={{ r: 5, fill: "hsl(28, 100%, 45%)" }} name="Used" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2"><Shield className="h-4 w-4 text-accent" /> Supervisor Performance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {supervisorScores.map((s, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
              <div className="flex-1">
                <p className="text-sm font-medium">{s.name}</p>
                <p className="text-xs text-muted-foreground">{s.block} · {s.centres} centres</p>
              </div>
              <p className="text-lg font-bold" style={{ color: getBarColor(s.score) }}>{s.score}%</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-destructive" /> High-Risk Centres</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {highRiskCentres.map((c, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-muted/30">
              <div><p className="text-sm font-medium">{c.name}</p><p className="text-xs text-muted-foreground">{c.reason}</p></div>
              <Badge className={`text-[10px] border-0 ${c.color}`}>{c.risk}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
