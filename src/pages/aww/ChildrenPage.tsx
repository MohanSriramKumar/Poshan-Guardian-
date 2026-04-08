import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Baby, Search, Plus, TrendingUp, TrendingDown } from "lucide-react";
import { useState } from "react";

const children = [
  { id: 1, name: "Aarav Kumar", age: "3y 4m", gender: "M", weight: "12.5 kg", height: "92 cm", status: "Normal", statusColor: "bg-success/10 text-success" },
  { id: 2, name: "Priya Mehta", age: "2y 8m", gender: "F", weight: "9.2 kg", height: "82 cm", status: "Moderate", statusColor: "bg-warning/10 text-warning" },
  { id: 3, name: "Rahul Singh", age: "4y 1m", gender: "M", weight: "11.0 kg", height: "95 cm", status: "Severe", statusColor: "bg-destructive/10 text-destructive" },
  { id: 4, name: "Sneha Devi", age: "1y 6m", gender: "F", weight: "9.8 kg", height: "76 cm", status: "Normal", statusColor: "bg-success/10 text-success" },
  { id: 5, name: "Arjun Patel", age: "3y 0m", gender: "M", weight: "13.1 kg", height: "90 cm", status: "Normal", statusColor: "bg-success/10 text-success" },
  { id: 6, name: "Meera Reddy", age: "2y 2m", gender: "F", weight: "8.5 kg", height: "79 cm", status: "Moderate", statusColor: "bg-warning/10 text-warning" },
];

export default function AWWChildrenPage() {
  const [search, setSearch] = useState("");
  const filtered = children.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Children Registry</h1>
          <p className="text-sm text-muted-foreground">Manage all enrolled children at your centre</p>
        </div>
        <Button size="sm" className="gap-1.5"><Plus className="h-4 w-4" /> Add Child</Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search children by name..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Card className="text-center p-3"><p className="text-2xl font-bold text-secondary">{children.length}</p><p className="text-xs text-muted-foreground">Total Enrolled</p></Card>
        <Card className="text-center p-3"><p className="text-2xl font-bold text-success">{children.filter(c => c.status === "Normal").length}</p><p className="text-xs text-muted-foreground">Healthy</p></Card>
        <Card className="text-center p-3"><p className="text-2xl font-bold text-destructive">{children.filter(c => c.status === "Severe").length}</p><p className="text-xs text-muted-foreground">At Risk</p></Card>
      </div>

      <div className="space-y-2">
        {filtered.map(child => (
          <Card key={child.id} className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center">
                <Baby className="h-5 w-5 text-accent-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-sm">{child.name}</p>
                  <Badge variant="outline" className="text-[10px] px-1.5">{child.gender}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">Age: {child.age} · {child.weight} · {child.height}</p>
              </div>
              <Badge className={`text-[10px] ${child.statusColor} border-0`}>
                {child.status === "Normal" ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                {child.status}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
