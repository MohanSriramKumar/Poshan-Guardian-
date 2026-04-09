import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Baby, Search, Plus, TrendingUp, TrendingDown } from "lucide-react";
import { toast } from "sonner";

interface Child {
  id: number;
  name: string;
  age: string;
  gender: string;
  weight: string;
  height: string;
  status: string;
  statusColor: string;
}

const initialChildren: Child[] = [
  { id: 1, name: "Aarav Kumar", age: "3y 4m", gender: "M", weight: "12.5 kg", height: "92 cm", status: "Normal", statusColor: "bg-success/10 text-success" },
  { id: 2, name: "Priya Mehta", age: "2y 8m", gender: "F", weight: "9.2 kg", height: "82 cm", status: "Moderate", statusColor: "bg-warning/10 text-warning" },
  { id: 3, name: "Rahul Singh", age: "4y 1m", gender: "M", weight: "11.0 kg", height: "95 cm", status: "Severe", statusColor: "bg-destructive/10 text-destructive" },
  { id: 4, name: "Sneha Devi", age: "1y 6m", gender: "F", weight: "9.8 kg", height: "76 cm", status: "Normal", statusColor: "bg-success/10 text-success" },
  { id: 5, name: "Arjun Patel", age: "3y 0m", gender: "M", weight: "13.1 kg", height: "90 cm", status: "Normal", statusColor: "bg-success/10 text-success" },
  { id: 6, name: "Meera Reddy", age: "2y 2m", gender: "F", weight: "8.5 kg", height: "79 cm", status: "Moderate", statusColor: "bg-warning/10 text-warning" },
];

export default function AWWChildrenPage() {
  const [search, setSearch] = useState("");
  const [children, setChildren] = useState(initialChildren);
  const [open, setOpen] = useState(false);
  const [selectedChild, setSelectedChild] = useState<Child | null>(null);
  const filtered = children.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  function handleAddChild(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const newChild: Child = {
      id: Date.now(),
      name: fd.get("name") as string,
      age: fd.get("age") as string,
      gender: fd.get("gender") as string,
      weight: `${fd.get("weight")} kg`,
      height: `${fd.get("height")} cm`,
      status: "Normal",
      statusColor: "bg-success/10 text-success",
    };
    setChildren([...children, newChild]);
    setOpen(false);
    toast.success("Child registered successfully!");
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Children Registry</h1>
          <p className="text-sm text-muted-foreground">Manage all enrolled children at your centre</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1.5 rounded-xl"><Plus className="h-4 w-4" /> Add Child</Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm">
            <DialogHeader><DialogTitle>Register New Child</DialogTitle></DialogHeader>
            <form onSubmit={handleAddChild} className="space-y-3">
              <div className="space-y-1.5"><Label>Full Name</Label><Input name="name" placeholder="Child's full name" required /></div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5"><Label>Age</Label><Input name="age" placeholder="e.g. 2y 6m" required /></div>
                <div className="space-y-1.5">
                  <Label>Gender</Label>
                  <Select name="gender" required>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent><SelectItem value="M">Male</SelectItem><SelectItem value="F">Female</SelectItem></SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5"><Label>Weight (kg)</Label><Input name="weight" type="number" step="0.1" placeholder="12.5" required /></div>
                <div className="space-y-1.5"><Label>Height (cm)</Label><Input name="height" type="number" step="0.1" placeholder="92" required /></div>
              </div>
              <Button type="submit" className="w-full rounded-xl">Register Child</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search children by name..." className="pl-9 rounded-xl" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Card className="text-center p-3 border-none shadow-sm"><p className="text-2xl font-bold text-secondary">{children.length}</p><p className="text-xs text-muted-foreground">Total Enrolled</p></Card>
        <Card className="text-center p-3 border-none shadow-sm"><p className="text-2xl font-bold text-success">{children.filter(c => c.status === "Normal").length}</p><p className="text-xs text-muted-foreground">Healthy</p></Card>
        <Card className="text-center p-3 border-none shadow-sm"><p className="text-2xl font-bold text-destructive">{children.filter(c => c.status === "Severe").length}</p><p className="text-xs text-muted-foreground">At Risk</p></Card>
      </div>

      {/* Child Detail Dialog */}
      <Dialog open={!!selectedChild} onOpenChange={(v) => !v && setSelectedChild(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader><DialogTitle>{selectedChild?.name}</DialogTitle></DialogHeader>
          {selectedChild && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-muted-foreground">Age:</span> {selectedChild.age}</div>
                <div><span className="text-muted-foreground">Gender:</span> {selectedChild.gender === "M" ? "Male" : "Female"}</div>
                <div><span className="text-muted-foreground">Weight:</span> {selectedChild.weight}</div>
                <div><span className="text-muted-foreground">Height:</span> {selectedChild.height}</div>
              </div>
              <Badge className={`${selectedChild.statusColor} border-0`}>{selectedChild.status}</Badge>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <div className="space-y-2">
        {filtered.map(child => (
          <Card key={child.id} className="cursor-pointer hover:shadow-md transition-shadow border-none shadow-sm" onClick={() => setSelectedChild(child)}>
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
