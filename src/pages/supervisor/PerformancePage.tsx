import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, TrendingUp, TrendingDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from "recharts";

const awwPerformance = [
  { name: "Sunita D.", attendance: 95, nutrition: 88, records: 92, visits: 85, education: 90 },
  { name: "Kavita S.", attendance: 78, nutrition: 72, records: 65, visits: 70, education: 60 },
  { name: "Anita K.", attendance: 88, nutrition: 85, records: 90, visits: 82, education: 88 },
  { name: "Rani P.", attendance: 65, nutrition: 58, records: 55, visits: 45, education: 50 },
  { name: "Meera S.", attendance: 92, nutrition: 90, records: 88, visits: 88, education: 85 },
];

const radarData = [
  { metric: "Attendance", best: 95, worst: 65, avg: 84 },
  { metric: "Nutrition", best: 90, worst: 58, avg: 79 },
  { metric: "Records", best: 92, worst: 55, avg: 78 },
  { metric: "Home Visits", best: 88, worst: 45, avg: 74 },
  { metric: "Education", best: 90, worst: 50, avg: 75 },
];

export default function PerformancePage() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold">Performance Tracking</h1>
        <p className="text-sm text-muted-foreground">Evaluate AWW performance across key metrics</p>
      </div>

      {/* Radar Chart */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Block-Level Performance Radar</CardTitle>
          <p className="text-xs text-muted-foreground">
            🎯 This radar shows the best, worst, and average scores across 5 key areas.
            A larger colored area means better overall performance. 
            Narrow spikes indicate uneven quality — target the weak areas for training.
          </p>
        </CardHeader>
        <CardContent>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" fontSize={11} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} fontSize={10} />
                <Radar name="Best" dataKey="best" stroke="hsl(173, 100%, 24%)" fill="hsl(173, 100%, 24%)" fillOpacity={0.2} />
                <Radar name="Average" dataKey="avg" stroke="hsl(21, 100%, 45%)" fill="hsl(21, 100%, 45%)" fillOpacity={0.3} />
                <Radar name="Worst" dataKey="worst" stroke="hsl(0, 84%, 60%)" fill="hsl(0, 84%, 60%)" fillOpacity={0.1} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* AWW Rankings */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">AWW Performance Rankings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {awwPerformance
            .sort((a, b) => {
              const avgA = (a.attendance + a.nutrition + a.records + a.visits + a.education) / 5;
              const avgB = (b.attendance + b.nutrition + b.records + b.visits + b.education) / 5;
              return avgB - avgA;
            })
            .map((aww, i) => {
              const avg = Math.round((aww.attendance + aww.nutrition + aww.records + aww.visits + aww.education) / 5);
              return (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                  <span className="text-lg font-bold text-muted-foreground w-6">#{i + 1}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{aww.name}</p>
                    <p className="text-xs text-muted-foreground">
                      Att: {aww.attendance}% · Nut: {aww.nutrition}% · Rec: {aww.records}%
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`text-lg font-bold ${avg >= 80 ? "text-success" : avg >= 70 ? "text-warning" : "text-destructive"}`}>
                      {avg}%
                    </p>
                    {avg >= 80 ? <TrendingUp className="h-3 w-3 text-success ml-auto" /> : <TrendingDown className="h-3 w-3 text-destructive ml-auto" />}
                  </div>
                </div>
              );
            })}
        </CardContent>
      </Card>
    </div>
  );
}
