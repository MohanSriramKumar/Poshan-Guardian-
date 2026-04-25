import { StatCard } from "@/components/dashboard/StatCard";
import { AiCenterScoring } from "@/components/dashboard/AiCenterScoring";
import { AiFraudDetection } from "@/components/dashboard/AiFraudDetection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, TrendingUp, AlertTriangle, CheckCircle, Users, Eye, ClipboardList } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, Cell, CartesianGrid, Legend } from "recharts";
import { useNavigate } from "react-router-dom";

const centrePerformance = [
  { name: "Lotus Nagar", score: 92 },
  { name: "Gandhi Colony", score: 78 },
  { name: "Nehru Nagar", score: 85 },
  { name: "Ambedkar St", score: 64 },
  { name: "Shanti Vihar", score: 88 },
  { name: "Patel Colony", score: 71 },
];

const malnutritionTrend = [
  { month: "Jan", cases: 22 },
  { month: "Feb", cases: 19 },
  { month: "Mar", cases: 17 },
  { month: "Apr", cases: 15 },
  { month: "May", cases: 18 },
  { month: "Jun", cases: 12 },
];

const recentInspections = [
  { centre: "Lotus Nagar AWC", date: "2026-04-05", score: 92, issues: 0, status: "Excellent" },
  { centre: "Ambedkar St AWC", date: "2026-04-03", score: 64, issues: 4, status: "Needs Improvement" },
  { centre: "Gandhi Colony AWC", date: "2026-04-01", score: 78, issues: 2, status: "Good" },
];

const complaints = [
  { from: "Mrs. Kumar", centre: "Ambedkar St AWC", text: "Meals not served on time for 3 days", date: "Today", status: "Open" },
  { from: "Mr. Singh", centre: "Patel Colony AWC", text: "AWW absent, no substitute arranged", date: "Yesterday", status: "Open" },
  { from: "Mrs. Reddy", centre: "Gandhi Colony AWC", text: "Need more nutritional supplements", date: "2 days ago", status: "Resolved" },
];

function getBarColor(score: number) {
  if (score >= 80) return "hsl(173, 100%, 24%)";
  if (score >= 70) return "hsl(43, 74%, 66%)";
  return "hsl(0, 84%, 60%)";
}

const TooltipStyle = { borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" };

export default function SupervisorDashboard() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Supervisor Dashboard</h1>
        <p className="text-muted-foreground text-sm">Block: Tambaram — Monitoring 22 centres</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard title="Total Centres" value="22" icon={Building2} />
        <StatCard title="Avg Performance" value="78%" icon={TrendingUp} trend="+3% vs last month" trendUp />
        <StatCard title="Active Alerts" value="7" icon={AlertTriangle} trend="2 critical" colorClass="bg-destructive/10 text-destructive" />
        <StatCard title="Inspections Done" value="18/22" icon={CheckCircle} trend="This month" colorClass="bg-success/10 text-success" />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Centre-wise Performance</CardTitle>
            <p className="text-xs text-muted-foreground">
              📊 Each bar shows a centre's overall score. 🟢 80+ = Excellent. 🟡 70-80 = Needs attention. 🔴 Below 70 = Intervention needed.
            </p>
          </CardHeader>
          <CardContent>
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={centrePerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 85%)" />
                  <XAxis dataKey="name" fontSize={10} angle={-15} textAnchor="end" height={50} />
                  <YAxis fontSize={11} />
                  <Tooltip contentStyle={TooltipStyle} />
                  <Bar dataKey="score" radius={[8, 8, 0, 0]} name="Score %">
                    {centrePerformance.map((entry, i) => <Cell key={i} fill={getBarColor(entry.score)} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Malnutrition Trend</CardTitle>
            <p className="text-xs text-muted-foreground">
              📉 Declining cases means interventions are working. Spikes indicate new cases needing investigation.
            </p>
          </CardHeader>
          <CardContent>
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={malnutritionTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 85%)" />
                  <XAxis dataKey="month" fontSize={11} />
                  <YAxis fontSize={11} />
                  <Tooltip contentStyle={TooltipStyle} />
                  <Line type="monotone" dataKey="cases" stroke="hsl(0, 84%, 60%)" strokeWidth={2.5} dot={{ r: 5, fill: "hsl(0, 84%, 60%)" }} name="Cases" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <AiCenterScoring />
        <AiFraudDetection />
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Eye className="h-4 w-4 text-secondary" /> Recent Inspections
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {recentInspections.map((insp, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => navigate("/supervisor/inspections")}>
              <div className="flex-1">
                <p className="text-sm font-medium">{insp.centre}</p>
                <p className="text-xs text-muted-foreground">{insp.date} · {insp.issues} issues found</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold" style={{ color: getBarColor(insp.score) }}>{insp.score}%</p>
                <Badge variant="outline" className="text-[10px]">{insp.status}</Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <ClipboardList className="h-4 w-4 text-warning" /> Parent Complaints
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {complaints.map((c, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-muted/30">
              <div className="flex-1">
                <p className="text-sm font-medium">{c.from} — {c.centre}</p>
                <p className="text-xs text-muted-foreground">{c.text}</p>
                <p className="text-[10px] text-muted-foreground mt-1">{c.date}</p>
              </div>
              <Badge variant="outline" className={`text-[10px] ${c.status === "Open" ? "text-destructive" : "text-success"}`}>{c.status}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
