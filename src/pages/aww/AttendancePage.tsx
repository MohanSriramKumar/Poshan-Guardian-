import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { CalendarCheck, Save, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AttendanceRecord {
  childId: string;
  name: string;
  present: boolean;
}

const today = new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

const initialAttendance: AttendanceRecord[] = [
  { childId: "1", name: "Aarav Kumar", present: false },
  { childId: "2", name: "Riya Sharma", present: false },
  { childId: "3", name: "Karan Patel", present: false },
  { childId: "4", name: "Ananya Singh", present: false },
  { childId: "5", name: "Meena Devi", present: false },
  { childId: "6", name: "Rohit Gupta", present: false },
  { childId: "7", name: "Sita Ram", present: false },
  { childId: "8", name: "Deepa Nair", present: false },
];

const weekHistory = [
  { day: "Mon", present: 42, total: 58 },
  { day: "Tue", present: 45, total: 58 },
  { day: "Wed", present: 38, total: 58 },
  { day: "Thu", present: 48, total: 58 },
  { day: "Fri", present: 0, total: 58 },
];

export default function AttendancePage() {
  const [records, setRecords] = useState<AttendanceRecord[]>(initialAttendance);
  const [saved, setSaved] = useState(false);
  const { toast } = useToast();

  const presentCount = records.filter((r) => r.present).length;

  function toggleAll(checked: boolean) {
    setRecords(records.map((r) => ({ ...r, present: checked })));
  }

  function toggle(childId: string) {
    setRecords(records.map((r) => r.childId === childId ? { ...r, present: !r.present } : r));
  }

  function handleSave() {
    setSaved(true);
    toast({ title: "Attendance saved!", description: `${presentCount}/${records.length} present today` });
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Attendance</h1>
          <p className="text-sm text-muted-foreground">{today}</p>
        </div>
        <Button size="sm" className="rounded-xl gap-1" onClick={handleSave} disabled={saved}>
          <Save className="h-4 w-4" /> {saved ? "Saved" : "Save"}
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-2">
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-2xl font-bold text-primary">{presentCount}</p>
            <p className="text-xs text-muted-foreground">Present</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-2xl font-bold text-destructive">{records.length - presentCount}</p>
            <p className="text-xs text-muted-foreground">Absent</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-2xl font-bold">{records.length > 0 ? Math.round((presentCount / records.length) * 100) : 0}%</p>
            <p className="text-xs text-muted-foreground">Rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Mark Attendance */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <CalendarCheck className="h-4 w-4 text-primary" />
              Mark Attendance
            </CardTitle>
            <div className="flex items-center gap-2">
              <Checkbox
                id="all"
                checked={presentCount === records.length}
                onCheckedChange={(checked) => toggleAll(!!checked)}
              />
              <label htmlFor="all" className="text-xs text-muted-foreground cursor-pointer">All</label>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-1">
          {records.map((r) => (
            <div
              key={r.childId}
              className="flex items-center justify-between p-2.5 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer"
              onClick={() => toggle(r.childId)}
            >
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-4 w-4 text-primary" />
                </div>
                <p className="text-sm font-medium">{r.name}</p>
              </div>
              <Checkbox checked={r.present} onCheckedChange={() => toggle(r.childId)} />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Weekly History */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">This Week</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            {weekHistory.map((d) => {
              const pct = d.total > 0 ? Math.round((d.present / d.total) * 100) : 0;
              return (
                <div key={d.day} className="flex-1 text-center">
                  <div className="h-20 bg-muted/50 rounded-lg relative overflow-hidden mb-1">
                    <div
                      className="absolute bottom-0 inset-x-0 bg-primary/20 rounded-lg transition-all"
                      style={{ height: `${pct}%` }}
                    />
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-bold">
                      {pct > 0 ? `${pct}%` : "—"}
                    </span>
                  </div>
                  <p className="text-[10px] font-medium text-muted-foreground">{d.day}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
