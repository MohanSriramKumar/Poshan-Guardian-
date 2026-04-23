import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, TrendingUp, TrendingDown, Info } from "lucide-react";

const centerRankings = [
  { id: "C1", name: "Lotus Nagar AWC", score: 92, rank: 1, status: "Top 10%", issues: [] },
  { id: "C2", name: "Shanti Vihar AWC", score: 88, rank: 2, status: "Good", issues: ["Stock slightly low"] },
  { id: "C3", name: "Ambedkar St AWC", score: 64, rank: 22, status: "Intervention", issues: ["Low attendance (40%)", "High malnutrition"] },
];

export function AiCenterScoring() {
  return (
    <Card className="border-t-4 border-t-primary shadow-sm">
      <CardHeader className="pb-3 bg-primary/5 items-start flex-row justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary/20 p-2 rounded-full">
            <Trophy className="h-5 w-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-base font-bold text-slate-800">AI Performance Ranking</CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5">
              Weighted scoring based on 5 health & operational metrics
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        {centerRankings.map((center, idx) => (
          <div key={idx} className="flex flex-col border border-border/50 rounded-xl p-3 bg-white shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center mb-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-extrabold text-slate-400">#{center.rank}</span>
                <p className="font-semibold text-sm text-slate-800">{center.name}</p>
                <Badge className={`text-[9px] uppercase tracking-wider ml-2 ${center.status === "Top 10%" ? "bg-primary text-primary-foreground" : center.status === "Intervention" ? "bg-destructive text-white" : "bg-secondary text-secondary-foreground"}`}>{center.status}</Badge>
              </div>
              <span className="text-sm font-bold text-slate-700">{center.score}%</span>
            </div>
            
            <div className="w-full bg-slate-100 rounded-full h-2 mb-3 mt-1">
               <div 
                  className={`h-2 rounded-full ${center.score >= 80 ? "bg-primary" : center.score > 70 ? "bg-secondary" : "bg-destructive"}`} 
                  style={{ width: `${center.score}%` }}
               ></div>
            </div>
            
            {center.issues.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-1">
                {center.issues.map((issue, i) => (
                   <span key={i} className="text-[10px] bg-red-50 text-destructive border border-destructive/20 px-2 py-0.5 rounded-full font-medium shadow-sm flex items-center gap-1">
                      <TrendingDown className="h-3 w-3" /> {issue}
                   </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
