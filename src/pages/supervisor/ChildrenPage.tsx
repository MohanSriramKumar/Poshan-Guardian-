import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Users, Building2 } from "lucide-react";

const centreChildren = [
  { centre: "Centre #1 — Tambaram", total: 58, normal: 42, underweight: 12, severe: 4 },
  { centre: "Centre #2 — Chromepet", total: 45, normal: 35, underweight: 8, severe: 2 },
  { centre: "Centre #3 — Pallavaram", total: 62, normal: 44, underweight: 14, severe: 4 },
  { centre: "Centre #4 — Guindy", total: 38, normal: 30, underweight: 6, severe: 2 },
  { centre: "Centre #5 — Velachery", total: 51, normal: 38, underweight: 10, severe: 3 },
];

export default function SupervisorChildrenPage() {
  const [search, setSearch] = useState("");
  const filtered = centreChildren.filter((c) => c.centre.toLowerCase().includes(search.toLowerCase()));
  const totalChildren = centreChildren.reduce((s, c) => s + c.total, 0);
  const totalSevere = centreChildren.reduce((s, c) => s + c.severe, 0);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold">Children Overview</h1>
        <p className="text-sm text-muted-foreground">{totalChildren} children across {centreChildren.length} centres</p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-xl font-bold text-primary">{totalChildren}</p>
            <p className="text-[10px] text-muted-foreground">Total</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-xl font-bold text-warning">{centreChildren.reduce((s, c) => s + c.underweight, 0)}</p>
            <p className="text-[10px] text-muted-foreground">Underweight</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-xl font-bold text-destructive">{totalSevere}</p>
            <p className="text-[10px] text-muted-foreground">Severe</p>
          </CardContent>
        </Card>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search centres..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 rounded-xl" />
      </div>

      <div className="space-y-2">
        {filtered.map((c) => (
          <Card key={c.centre} className="border-none shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <p className="font-semibold text-sm">{c.centre}</p>
                  <p className="text-xs text-muted-foreground">{c.total} children registered</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Badge variant="outline" className="bg-success/15 text-success border-0 text-xs">
                  {c.normal} Normal
                </Badge>
                <Badge variant="outline" className="bg-warning/15 text-warning border-0 text-xs">
                  {c.underweight} Underweight
                </Badge>
                <Badge variant="outline" className="bg-destructive/15 text-destructive border-0 text-xs">
                  {c.severe} Severe
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
