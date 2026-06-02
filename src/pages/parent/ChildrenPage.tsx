import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Baby, TrendingUp, Ruler, Weight, Syringe, Calendar } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { listChildrenForParent } from "@/integrations/firebase/children";

const child = {
  name: "Aarav Kumar",
  age: "2 years 4 months",
  gender: "Male",
  dob: "Dec 5, 2023",
  centre: "Anganwadi Centre #12",
  aww: "Sunita Devi",
  status: "Normal Weight",
};

const growthHistory = [
  { date: "Oct '25", weight: 8.0, height: 66 },
  { date: "Nov '25", weight: 8.2, height: 68 },
  { date: "Dec '25", weight: 8.5, height: 69 },
  { date: "Jan '26", weight: 8.9, height: 70 },
  { date: "Feb '26", weight: 9.1, height: 71 },
  { date: "Mar '26", weight: 9.4, height: 72 },
  { date: "Apr '26", weight: 9.8, height: 73 },
];

const vaccinations = [
  { name: "BCG", status: "done", date: "Dec 10, 2023" },
  { name: "OPV-1", status: "done", date: "Feb 5, 2024" },
  { name: "DPT-1", status: "done", date: "Feb 5, 2024" },
  { name: "OPV-2", status: "done", date: "Apr 5, 2024" },
  { name: "DPT-2", status: "done", date: "Apr 5, 2024" },
  { name: "DPT Booster", status: "due", date: "Apr 20, 2026" },
  { name: "Measles-2", status: "upcoming", date: "Jun 2026" },
];

export default function ParentChildrenPage() {
  const { user } = useAuth();
  const { data: myChildren = [] } = useQuery({
    queryKey: ["parent-children", user?.phoneNumber],
    queryFn: async () => {
      if (!user?.phoneNumber) return [];
      return listChildrenForParent(user.phoneNumber);
    },
    enabled: !!user?.phoneNumber,
  });
  const activeChild = myChildren[0];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold">My Child</h1>
        <p className="text-sm text-muted-foreground">Health & growth details</p>
      </div>

      {!activeChild && (
        <Card className="border-none shadow-sm">
          <CardContent className="p-4 text-sm text-muted-foreground">
            No child record is linked to your phone number yet. Ask your AWW worker to add your child using your mobile number.
          </CardContent>
        </Card>
      )}

      {/* Profile Card */}
      <Card className="border-none shadow-sm bg-gradient-to-r from-primary/5 to-accent/30">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center">
              <Baby className="h-8 w-8 text-primary" />
            </div>
            <div>
              <p className="font-bold text-lg">{activeChild?.name || child.name}</p>
              <p className="text-xs text-muted-foreground">{activeChild?.age || child.age} • {activeChild?.gender === "F" ? "Female" : activeChild?.gender === "M" ? "Male" : child.gender}</p>
              <p className="text-xs text-muted-foreground">DOB: {child.dob}</p>
              <Badge variant="outline" className="mt-1 bg-success/15 text-success border-0 text-[10px]">
                {activeChild?.status || child.status}
              </Badge>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-border/50 grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            <p>📍 {child.centre}</p>
            <p>👩‍⚕️ AWW: {child.aww}</p>
          </div>
        </CardContent>
      </Card>

      {/* Current Measurements */}
      <div className="grid grid-cols-3 gap-2">
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <Weight className="h-4 w-4 text-primary mx-auto mb-1" />
            <p className="text-lg font-bold">9.8 kg</p>
            <p className="text-[10px] text-muted-foreground">Weight</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <Ruler className="h-4 w-4 text-secondary mx-auto mb-1" />
            <p className="text-lg font-bold">73 cm</p>
            <p className="text-[10px] text-muted-foreground">Height</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <TrendingUp className="h-4 w-4 text-success mx-auto mb-1" />
            <p className="text-lg font-bold">18.4</p>
            <p className="text-[10px] text-muted-foreground">BMI</p>
          </CardContent>
        </Card>
      </div>

      {/* Growth Chart */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Growth History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={growthHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 20%, 85%)" />
                <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Line type="monotone" dataKey="weight" stroke="hsl(173, 100%, 24%)" strokeWidth={2} dot={{ r: 3 }} name="Weight (kg)" />
                <Line type="monotone" dataKey="height" stroke="hsl(235, 66%, 30%)" strokeWidth={2} dot={{ r: 3 }} name="Height (cm)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Vaccinations */}
      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Syringe className="h-4 w-4 text-primary" />
            Vaccination Record
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-1.5">
          {vaccinations.map((v) => (
            <div key={v.name} className="flex items-center justify-between p-2 rounded-lg">
              <div className="flex items-center gap-2">
                <div className={`h-2 w-2 rounded-full ${
                  v.status === "done" ? "bg-success" : v.status === "due" ? "bg-destructive" : "bg-muted-foreground"
                }`} />
                <p className="text-sm">{v.name}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">{v.date}</p>
                {v.status === "due" && <span className="text-[10px] text-destructive font-semibold">DUE</span>}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
