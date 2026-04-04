import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarCheck, CalendarX } from "lucide-react";

const monthlyData = [
  { week: "Week 1 (Mar 1-7)", present: 4, absent: 1, days: ["P", "P", "A", "P", "P"] },
  { week: "Week 2 (Mar 8-14)", present: 5, absent: 0, days: ["P", "P", "P", "P", "P"] },
  { week: "Week 3 (Mar 15-21)", present: 3, absent: 2, days: ["P", "A", "P", "A", "P"] },
  { week: "Week 4 (Mar 22-28)", present: 5, absent: 0, days: ["P", "P", "P", "P", "P"] },
];

export default function ParentAttendancePage() {
  const totalPresent = monthlyData.reduce((s, w) => s + w.present, 0);
  const totalDays = monthlyData.reduce((s, w) => s + w.present + w.absent, 0);
  const pct = Math.round((totalPresent / totalDays) * 100);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold">Attendance</h1>
        <p className="text-sm text-muted-foreground">Aarav Kumar — March 2026</p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-2xl font-bold text-primary">{totalPresent}</p>
            <p className="text-[10px] text-muted-foreground">Present</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-2xl font-bold text-destructive">{totalDays - totalPresent}</p>
            <p className="text-[10px] text-muted-foreground">Absent</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-2xl font-bold">{pct}%</p>
            <p className="text-[10px] text-muted-foreground">Rate</p>
          </CardContent>
        </Card>
      </div>

      {monthlyData.map((week) => (
        <Card key={week.week} className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">{week.week}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, i) => {
                const isPresent = week.days[i] === "P";
                return (
                  <div key={day} className="flex-1 text-center">
                    <div className={`h-10 rounded-lg flex items-center justify-center ${
                      isPresent ? "bg-success/15" : "bg-destructive/15"
                    }`}>
                      {isPresent ? (
                        <CalendarCheck className="h-4 w-4 text-success" />
                      ) : (
                        <CalendarX className="h-4 w-4 text-destructive" />
                      )}
                    </div>
                    <p className="text-[10px] mt-1 text-muted-foreground">{day}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
