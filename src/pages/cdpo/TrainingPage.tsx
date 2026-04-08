import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Calendar, Plus, Users, CheckCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const trainings = [
  { title: "Growth Monitoring Techniques", date: "2026-04-20", venue: "Block Office, Tambaram", participants: 22, status: "Upcoming", type: "Workshop" },
  { title: "ICDS Data Entry Training", date: "2026-04-12", venue: "Online (Google Meet)", participants: 45, status: "Completed", type: "Webinar" },
  { title: "Malnutrition Detection & Referral", date: "2026-05-05", venue: "PHC Tambaram", participants: 30, status: "Planned", type: "Hands-on" },
  { title: "Monthly Review Meeting", date: "2026-04-28", venue: "CDPO Office", participants: 10, status: "Upcoming", type: "Meeting" },
];

const reviewSchedule = [
  { block: "Tambaram", supervisor: "Ramesh K.", nextReview: "2026-04-15", lastReview: "2026-03-15", status: "On Schedule" },
  { block: "Guindy", supervisor: "Vijaya S.", nextReview: "2026-04-18", lastReview: "2026-03-18", status: "On Schedule" },
  { block: "Chromepet", supervisor: "Pradeep M.", nextReview: "2026-04-10", lastReview: "2026-03-10", status: "Overdue" },
  { block: "Pallavaram", supervisor: "Lakshmi R.", nextReview: "2026-04-22", lastReview: "2026-03-22", status: "On Schedule" },
];

export default function TrainingPage() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Training & Meetings</h1>
          <p className="text-sm text-muted-foreground">Schedule trainings, workshops & review meetings</p>
        </div>
        <Button size="sm" className="gap-1.5">
          <Plus className="h-4 w-4" /> Schedule
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-primary" /> Training Sessions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {trainings.map((t, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
              {t.status === "Completed" ? (
                <CheckCircle className="h-4 w-4 text-success shrink-0 mt-0.5" />
              ) : (
                <Clock className="h-4 w-4 text-warning shrink-0 mt-0.5" />
              )}
              <div className="flex-1">
                <p className="text-sm font-medium">{t.title}</p>
                <p className="text-xs text-muted-foreground">{t.venue} · {t.date}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className="text-[10px]">{t.type}</Badge>
                  <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                    <Users className="h-2.5 w-2.5" /> {t.participants}
                  </span>
                </div>
              </div>
              <Badge variant="outline" className={`text-[10px] ${
                t.status === "Completed" ? "text-success" : t.status === "Upcoming" ? "text-primary" : "text-muted-foreground"
              }`}>{t.status}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Calendar className="h-4 w-4 text-secondary" /> Review Meeting Schedule
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {reviewSchedule.map((r, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
              <div className="flex-1">
                <p className="text-sm font-medium">{r.block} — {r.supervisor}</p>
                <p className="text-xs text-muted-foreground">Next: {r.nextReview} · Last: {r.lastReview}</p>
              </div>
              <Badge variant="outline" className={`text-[10px] ${r.status === "Overdue" ? "text-destructive" : "text-success"}`}>
                {r.status}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
