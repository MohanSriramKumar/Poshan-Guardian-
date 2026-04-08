import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Play, Star, CheckCircle, Clock } from "lucide-react";

const modules = [
  { id: 1, title: "Alphabets & Numbers", desc: "Interactive alphabet and counting exercises with audio", progress: 75, lessons: 12, icon: "🔤" },
  { id: 2, title: "Rhymes & Songs", desc: "Popular nursery rhymes with sing-along feature", progress: 60, lessons: 8, icon: "🎵" },
  { id: 3, title: "Colors & Shapes", desc: "Visual recognition games for colors and shapes", progress: 40, lessons: 10, icon: "🎨" },
  { id: 4, title: "Story Time", desc: "Illustrated stories with moral values", progress: 30, lessons: 15, icon: "📖" },
  { id: 5, title: "Hygiene Habits", desc: "Handwashing, brushing teeth, cleanliness routines", progress: 90, lessons: 6, icon: "🧼" },
];

const activities = [
  { day: "Monday", activity: "Alphabet Recognition (A-E)", status: "completed" },
  { day: "Tuesday", activity: "Counting Objects (1-10)", status: "completed" },
  { day: "Wednesday", activity: "Color Matching Game", status: "today" },
  { day: "Thursday", activity: "Rhyme: Twinkle Twinkle", status: "upcoming" },
  { day: "Friday", activity: "Story: The Thirsty Crow", status: "upcoming" },
];

const studentProgress = [
  { name: "Aarav K.", level: "Intermediate", color: "bg-secondary/10 text-secondary" },
  { name: "Priya M.", level: "Beginner", color: "bg-warning/10 text-warning" },
  { name: "Rahul S.", level: "Advanced", color: "bg-success/10 text-success" },
  { name: "Sneha D.", level: "Beginner", color: "bg-warning/10 text-warning" },
  { name: "Arjun P.", level: "Intermediate", color: "bg-secondary/10 text-secondary" },
];

export default function EducationPage() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold">Early Childhood Education</h1>
        <p className="text-sm text-muted-foreground">Digital learning modules & activity planner</p>
      </div>

      {/* Learning Modules */}
      <div>
        <h2 className="text-sm font-semibold mb-3 flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-primary" /> Learning Modules
        </h2>
        <div className="grid gap-3">
          {modules.map(m => (
            <Card key={m.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="text-3xl">{m.icon}</div>
                <div className="flex-1">
                  <p className="font-semibold text-sm">{m.title}</p>
                  <p className="text-xs text-muted-foreground">{m.desc}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${m.progress}%` }} />
                    </div>
                    <span className="text-[10px] text-muted-foreground font-medium">{m.progress}%</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1">{m.lessons} lessons</p>
                </div>
                <Button size="sm" variant="outline" className="gap-1">
                  <Play className="h-3 w-3" /> Start
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Weekly Activity Planner */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Clock className="h-4 w-4 text-secondary" /> Weekly Activity Plan
          </CardTitle>
          <p className="text-xs text-muted-foreground">Pre-school education schedule for this week</p>
        </CardHeader>
        <CardContent className="space-y-2">
          {activities.map((a, i) => (
            <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-muted/30">
              {a.status === "completed" ? (
                <CheckCircle className="h-4 w-4 text-success shrink-0" />
              ) : a.status === "today" ? (
                <Play className="h-4 w-4 text-primary shrink-0" />
              ) : (
                <Clock className="h-4 w-4 text-muted-foreground shrink-0" />
              )}
              <div className="flex-1">
                <p className="text-sm font-medium">{a.day}</p>
                <p className="text-xs text-muted-foreground">{a.activity}</p>
              </div>
              <Badge variant="outline" className={`text-[10px] ${
                a.status === "completed" ? "text-success border-success/30" :
                a.status === "today" ? "text-primary border-primary/30" :
                "text-muted-foreground"
              }`}>
                {a.status === "completed" ? "Done" : a.status === "today" ? "Today" : "Upcoming"}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Student Progress */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Star className="h-4 w-4 text-warning" /> Student Learning Progress
          </CardTitle>
          <p className="text-xs text-muted-foreground">Track each child's learning level — Beginner, Intermediate, or Advanced</p>
        </CardHeader>
        <CardContent className="space-y-2">
          {studentProgress.map((s, i) => (
            <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-muted/30">
              <span className="text-sm font-medium">{s.name}</span>
              <Badge className={`text-[10px] border-0 ${s.color}`}>{s.level}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
