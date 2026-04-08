import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Home, MapPin, MessageSquare, Bell, Plus, CheckCircle, Clock } from "lucide-react";

const homeVisits = [
  { family: "Kumar Family", child: "Aarav K.", date: "2026-04-06", notes: "Growth improving, diet counseling given", geoTagged: true },
  { family: "Singh Family", child: "Rahul S.", date: "2026-04-04", notes: "Referred to PHC for persistent illness", geoTagged: true },
  { family: "Patel Family", child: "Arjun P.", date: "2026-04-02", notes: "Immunization reminder given to parents", geoTagged: false },
  { family: "Devi Family", child: "Sneha D.", date: "2026-03-30", notes: "Hygiene awareness session conducted", geoTagged: true },
];

const campaigns = [
  { title: "Handwashing Day Campaign", date: "2026-04-15", status: "Planned", type: "Hygiene", desc: "Demonstration of proper handwashing technique for mothers and children" },
  { title: "Nutrition Awareness Week", date: "2026-04-08", status: "Active", type: "Nutrition", desc: "Daily sessions on balanced diet, locally available foods" },
  { title: "Immunization Drive Poster", date: "2026-04-20", status: "Planned", type: "Health", desc: "Distribution of vaccination schedule posters in the community" },
];

const parentFeedback = [
  { parent: "Mrs. Kumar", message: "Thank you for the extra attention to Aarav's diet", date: "2026-04-05", type: "Appreciation" },
  { parent: "Mr. Singh", message: "When is the next health camp? My son needs checkup", date: "2026-04-03", type: "Query" },
  { parent: "Mrs. Reddy", message: "Food quality has improved this month", date: "2026-04-01", type: "Feedback" },
];

export default function CommunityPage() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Community Outreach</h1>
          <p className="text-sm text-muted-foreground">Home visits, awareness campaigns & parent engagement</p>
        </div>
        <Button size="sm" className="gap-1.5">
          <Plus className="h-4 w-4" /> Log Visit
        </Button>
      </div>

      {/* Home Visits */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Home className="h-4 w-4 text-primary" /> Recent Home Visits
          </CardTitle>
          <p className="text-xs text-muted-foreground">Track door-to-door visits with geo-tagged location proof</p>
        </CardHeader>
        <CardContent className="space-y-2">
          {homeVisits.map((v, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium">{v.family}</p>
                  {v.geoTagged && (
                    <Badge variant="outline" className="text-[10px] gap-1">
                      <MapPin className="h-2.5 w-2.5" /> Tagged
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">Child: {v.child} · {v.date}</p>
                <p className="text-xs text-muted-foreground mt-1">📝 {v.notes}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Awareness Campaigns */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Bell className="h-4 w-4 text-secondary" /> Awareness Campaigns
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {campaigns.map((c, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium">{c.title}</p>
                  <Badge className={`text-[10px] border-0 ${
                    c.status === "Active" ? "bg-success/10 text-success" : "bg-accent/10 text-accent"
                  }`}>{c.status}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">{c.desc}</p>
                <p className="text-[10px] text-muted-foreground mt-1">{c.type} · {c.date}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Parent Feedback */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-accent" /> Parent Feedback
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {parentFeedback.map((f, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium">{f.parent}</p>
                  <Badge variant="outline" className="text-[10px]">{f.type}</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">"{f.message}"</p>
                <p className="text-[10px] text-muted-foreground mt-1">{f.date}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
