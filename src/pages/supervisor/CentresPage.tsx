import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, CheckCircle, AlertTriangle, Users, Eye } from "lucide-react";

const centres = [
  { name: "Lotus Nagar AWC", aww: "Sunita Devi", children: 88, attendance: "82%", score: 92, status: "Active" },
  { name: "Gandhi Colony AWC", aww: "Kavita Singh", children: 72, attendance: "75%", score: 78, status: "Active" },
  { name: "Nehru Nagar AWC", aww: "Anita Kumari", children: 65, attendance: "88%", score: 85, status: "Active" },
  { name: "Ambedkar St AWC", aww: "Rani Patel", children: 54, attendance: "58%", score: 64, status: "Warning" },
  { name: "Shanti Vihar AWC", aww: "Meera Sharma", children: 78, attendance: "85%", score: 88, status: "Active" },
  { name: "Patel Colony AWC", aww: "Lakshmi Devi", children: 60, attendance: "68%", score: 71, status: "Warning" },
];

function getScoreColor(score: number) {
  if (score >= 80) return "text-success";
  if (score >= 70) return "text-warning";
  return "text-destructive";
}

export default function CentresPage() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold">Centre Management</h1>
        <p className="text-sm text-muted-foreground">Monitor all 22 Anganwadi centres in your block</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Card className="text-center p-3">
          <p className="text-2xl font-bold text-secondary">22</p>
          <p className="text-xs text-muted-foreground">Total Centres</p>
        </Card>
        <Card className="text-center p-3">
          <p className="text-2xl font-bold text-success">18</p>
          <p className="text-xs text-muted-foreground">On Track</p>
        </Card>
        <Card className="text-center p-3">
          <p className="text-2xl font-bold text-destructive">4</p>
          <p className="text-xs text-muted-foreground">Need Attention</p>
        </Card>
      </div>

      <div className="space-y-2">
        {centres.map((c, i) => (
          <Card key={i} className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center shrink-0">
                  <Building2 className="h-5 w-5 text-accent-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm">{c.name}</p>
                    <Badge variant="outline" className={`text-[10px] ${c.status === "Warning" ? "text-warning border-warning/30" : "text-success border-success/30"}`}>
                      {c.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">AWW: {c.aww} · {c.children} children · Att: {c.attendance}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className={`text-lg font-bold ${getScoreColor(c.score)}`}>{c.score}%</p>
                  <p className="text-[10px] text-muted-foreground">Score</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
