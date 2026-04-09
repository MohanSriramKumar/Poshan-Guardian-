import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Baby, HeartPulse, Bell, AlertTriangle, Plus, Calendar } from "lucide-react";
import { toast } from "sonner";

const initialWomen = [
  { name: "Sunita Devi", trimester: 2, edd: "2026-08-15", risk: "Normal", lastVisit: "2026-04-01", color: "text-success" },
  { name: "Kavita Singh", trimester: 3, edd: "2026-05-20", risk: "High Risk", lastVisit: "2026-03-28", color: "text-destructive" },
  { name: "Anita Kumari", trimester: 1, edd: "2026-11-10", risk: "Normal", lastVisit: "2026-04-05", color: "text-success" },
  { name: "Rani Patel", trimester: 2, edd: "2026-07-08", risk: "Moderate", lastVisit: "2026-03-30", color: "text-warning" },
];

const reminders = [
  { woman: "Kavita Singh", reminder: "3rd trimester ultrasound — due in 5 days", type: "Checkup", urgent: true },
  { woman: "Sunita Devi", reminder: "Iron + Folic acid supplement refill", type: "Supplement", urgent: false },
  { woman: "Anita Kumari", reminder: "TT-1 vaccination — schedule this week", type: "Vaccination", urgent: false },
  { woman: "Rani Patel", reminder: "Blood pressure monitoring needed", type: "Health", urgent: true },
];

const resources = [
  { title: "Breastfeeding Guide", type: "Article", icon: "📖" },
  { title: "Healthy Pregnancy Diet", type: "Video", icon: "🎥" },
  { title: "Hygiene During Pregnancy", type: "Article", icon: "📖" },
  { title: "Danger Signs to Watch", type: "Infographic", icon: "🖼️" },
  { title: "Post-Delivery Care", type: "Video", icon: "🎥" },
];

export default function MaternalCarePage() {
  const [registerOpen, setRegisterOpen] = useState(false);
  const [women, setWomen] = useState(initialWomen);
  const [resourceOpen, setResourceOpen] = useState<string | null>(null);

  function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setWomen([...women, {
      name: fd.get("name") as string,
      trimester: Number(fd.get("trimester")),
      edd: fd.get("edd") as string,
      risk: "Normal",
      lastVisit: new Date().toISOString().split("T")[0],
      color: "text-success",
    }]);
    setRegisterOpen(false);
    toast.success("Mother registered successfully!");
  }

  function handleEmergency() {
    toast.error("Emergency alert sent to supervisor and nearby PHC!", { duration: 5000 });
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Maternal Care</h1>
          <p className="text-sm text-muted-foreground">Pregnancy monitoring, reminders & educational content</p>
        </div>
        <Dialog open={registerOpen} onOpenChange={setRegisterOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1.5 rounded-xl"><Plus className="h-4 w-4" /> Register Mother</Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm">
            <DialogHeader><DialogTitle>Register Expecting Mother</DialogTitle></DialogHeader>
            <form onSubmit={handleRegister} className="space-y-3">
              <div className="space-y-1.5"><Label>Full Name</Label><Input name="name" placeholder="Mother's name" required /></div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Trimester</Label>
                  <Select name="trimester" required>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1st</SelectItem>
                      <SelectItem value="2">2nd</SelectItem>
                      <SelectItem value="3">3rd</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5"><Label>Expected Delivery</Label><Input name="edd" type="date" required /></div>
              </div>
              <Button type="submit" className="w-full rounded-xl">Register</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Baby className="h-4 w-4 text-primary" /> Registered Pregnant Women ({women.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {women.map((w, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center"><span className="text-lg">🤰</span></div>
              <div className="flex-1">
                <p className="text-sm font-medium">{w.name}</p>
                <p className="text-xs text-muted-foreground">Trimester {w.trimester} · EDD: {w.edd} · Last visit: {w.lastVisit}</p>
              </div>
              <Badge variant="outline" className={`text-[10px] ${w.color}`}>{w.risk}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Bell className="h-4 w-4 text-warning" /> Upcoming Reminders
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {reminders.map((r, i) => (
            <div key={i} className={`flex items-start gap-3 p-3 rounded-xl ${r.urgent ? "bg-destructive/5" : "bg-muted/30"}`}>
              {r.urgent ? <AlertTriangle className="h-4 w-4 text-destructive shrink-0 mt-0.5" /> : <Calendar className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />}
              <div className="flex-1">
                <p className="text-sm font-medium">{r.woman}</p>
                <p className="text-xs text-muted-foreground">{r.reminder}</p>
              </div>
              <Badge variant="outline" className="text-[10px]">{r.type}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      <Button variant="destructive" className="w-full gap-2 py-6 text-base rounded-xl" onClick={handleEmergency}>
        <AlertTriangle className="h-5 w-5" /> Emergency Alert — Report Complication
      </Button>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <HeartPulse className="h-4 w-4 text-secondary" /> Educational Content Hub
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {resources.map((r, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 cursor-pointer hover:bg-muted/50 transition" onClick={() => toast.info(`Opening: ${r.title}`, { description: "Content will be available in the next update." })}>
              <span className="text-xl">{r.icon}</span>
              <div className="flex-1"><p className="text-sm font-medium">{r.title}</p></div>
              <Badge variant="outline" className="text-[10px]">{r.type}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
