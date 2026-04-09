import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Play, Star, CheckCircle, Clock } from "lucide-react";
import { toast } from "sonner";

const modules = [
  { id: 1, title: "Alphabets & Numbers", desc: "Interactive alphabet and counting exercises with audio", progress: 75, lessons: 12, icon: "🔤" },
  { id: 2, title: "Rhymes & Songs", desc: "Popular nursery rhymes with sing-along feature", progress: 60, lessons: 8, icon: "🎵" },
  { id: 3, title: "Colors & Shapes", desc: "Visual recognition games for colors and shapes", progress: 40, lessons: 10, icon: "🎨" },
  { id: 4, title: "Story Time", desc: "Illustrated stories with moral values", progress: 30, lessons: 15, icon: "📖" },
  { id: 5, title: "Hygiene Habits", desc: "Handwashing, brushing teeth, cleanliness routines", progress: 90, lessons: 6, icon: "🧼" },
];

const initialActivities = [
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
  const [moduleProgress, setModuleProgress] = useState(modules);
  const [activities, setActivities] = useState(initialActivities);

  function handleStartModule(id: number) {
    setModuleProgress(prev => prev.map(m => m.id === id ? { ...m, progress: Math.min(m.progress + 10, 100) } : m));
    toast.success("Module started! Progress updated.");
  }

  function handleCompleteActivity(day: string) {
    setActivities(prev => prev.map(a => a.day === day ? { ...a, status: "completed" } : a));
    toast.success(`Activity for ${day} marked as completed!`);
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold">Early Childhood Education</h1>
        <p className="text-sm text-muted-foreground">Digital learning modules & activity planner</p>
      </div>

      <div>
        <h2 className="text-sm font-semibold mb-3 flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-primary" /> Learning Modules
        </h2>
        <div className="grid gap-3">
          {moduleProgress.map(m => (
            <Card key={m.id} className="hover:shadow-md transition-shadow border-none shadow-sm">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="text-3xl">{m.icon}</div>
                <div className="flex-1">
                  <p className="font-semibold text-sm">{m.title}</p>
                  <p className="text-xs text-muted-foreground">{m.desc}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex-1 h-2.5 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-500" style={{ width: `${m.progress}%` }} />
                    </div>
                    <span className="text-[10px] text-muted-foreground font-medium">{m.progress}%</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1">{m.lessons} lessons</p>
                </div>
                <Button size="sm" variant="outline" className="gap-1 rounded-lg" onClick={() => handleStartModule(m.id)}>
                  <Play className="h-3 w-3" /> {m.progress >= 100 ? "Done" : "Start"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Clock className="h-4 w-4 text-secondary" /> Weekly Activity Plan
          </CardTitle>
          <p className="text-xs text-muted-foreground">Pre-school education schedule for this week</p>
        </CardHeader>
        <CardContent className="space-y-2">
          {activities.map((a, i) => (
            <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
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
              {a.status === "today" ? (
                <Button size="sm" variant="outline" className="text-[10px] rounded-lg h-7" onClick={() => handleCompleteActivity(a.day)}>
                  Complete
                </Button>
              ) : (
                <Badge variant="outline" className={`text-[10px] ${
                  a.status === "completed" ? "text-success border-success/30" : "text-muted-foreground"
                }`}>
                  {a.status === "completed" ? "Done" : "Upcoming"}
                </Badge>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Star className="h-4 w-4 text-warning" /> Student Learning Progress
          </CardTitle>
          <p className="text-xs text-muted-foreground">Track each child's learning level — Beginner, Intermediate, or Advanced</p>
        </CardHeader>
        <CardContent className="space-y-2">
          {studentProgress.map((s, i) => (
            <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-muted/30">
              <span className="text-sm font-medium">{s.name}</span>
              <Badge className={`text-[10px] border-0 ${s.color}`}>{s.level}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
