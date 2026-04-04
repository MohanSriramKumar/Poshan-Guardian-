import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Search, Baby, TrendingUp, Ruler, Weight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Child {
  id: string;
  name: string;
  age: string;
  gender: string;
  weight: number;
  height: number;
  status: "normal" | "underweight" | "severe";
  parentName: string;
}

const mockChildren: Child[] = [
  { id: "1", name: "Aarav Kumar", age: "2y 4m", gender: "Male", weight: 9.8, height: 73, status: "normal", parentName: "Priya Kumar" },
  { id: "2", name: "Riya Sharma", age: "1y 8m", gender: "Female", weight: 6.5, height: 64, status: "severe", parentName: "Meena Sharma" },
  { id: "3", name: "Karan Patel", age: "3y 2m", gender: "Male", weight: 10.2, height: 82, status: "underweight", parentName: "Rajesh Patel" },
  { id: "4", name: "Ananya Singh", age: "2y 0m", gender: "Female", weight: 9.1, height: 71, status: "normal", parentName: "Sunita Singh" },
  { id: "5", name: "Meena Devi", age: "2y 5m", gender: "Female", weight: 7.8, height: 70, status: "underweight", parentName: "Lakshmi Devi" },
  { id: "6", name: "Rohit Gupta", age: "4y 1m", gender: "Male", weight: 14.5, height: 95, status: "normal", parentName: "Amit Gupta" },
];

const statusConfig = {
  normal: { label: "Normal", className: "bg-success/15 text-success border-0" },
  underweight: { label: "Underweight", className: "bg-warning/15 text-warning border-0" },
  severe: { label: "Severe", className: "bg-destructive/15 text-destructive border-0" },
};

export default function ChildrenPage() {
  const [search, setSearch] = useState("");
  const [children] = useState<Child[]>(mockChildren);
  const [open, setOpen] = useState(false);
  const [growthOpen, setGrowthOpen] = useState(false);
  const [selectedChild, setSelectedChild] = useState<Child | null>(null);
  const { toast } = useToast();

  const filtered = children.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  function handleAddChild(e: React.FormEvent) {
    e.preventDefault();
    toast({ title: "Child registered successfully!" });
    setOpen(false);
  }

  function handleRecordGrowth(e: React.FormEvent) {
    e.preventDefault();
    toast({ title: "Growth recorded!", description: `Updated measurements for ${selectedChild?.name}` });
    setGrowthOpen(false);
    setSelectedChild(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Children</h1>
          <p className="text-sm text-muted-foreground">{children.length} registered</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="rounded-xl gap-1">
              <Plus className="h-4 w-4" /> Add
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm">
            <DialogHeader>
              <DialogTitle>Register New Child</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddChild} className="space-y-3">
              <div className="space-y-1.5">
                <Label>Full Name</Label>
                <Input placeholder="Child's name" required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Date of Birth</Label>
                  <Input type="date" required />
                </div>
                <div className="space-y-1.5">
                  <Label>Gender</Label>
                  <Select required>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Parent Name</Label>
                <Input placeholder="Parent/Guardian name" required />
              </div>
              <div className="space-y-1.5">
                <Label>Aadhaar Number (Optional)</Label>
                <Input placeholder="XXXX-XXXX-XXXX" />
              </div>
              <Button type="submit" className="w-full rounded-xl">Register Child</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search children..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 rounded-xl"
        />
      </div>

      <div className="space-y-2">
        {filtered.map((child) => (
          <Card key={child.id} className="border-none shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Baby className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm truncate">{child.name}</p>
                    <Badge variant="outline" className={statusConfig[child.status].className}>
                      {statusConfig[child.status].label}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{child.age} • {child.gender} • Parent: {child.parentName}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Weight className="h-3 w-3" /> {child.weight} kg
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Ruler className="h-3 w-3" /> {child.height} cm
                    </span>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-xl text-xs flex-shrink-0"
                  onClick={() => { setSelectedChild(child); setGrowthOpen(true); }}
                >
                  <TrendingUp className="h-3 w-3 mr-1" /> Record
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Growth Recording Dialog */}
      <Dialog open={growthOpen} onOpenChange={setGrowthOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Record Growth — {selectedChild?.name}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleRecordGrowth} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Weight (kg)</Label>
                <Input type="number" step="0.1" placeholder="e.g. 9.8" required />
              </div>
              <div className="space-y-1.5">
                <Label>Height (cm)</Label>
                <Input type="number" step="0.1" placeholder="e.g. 73" required />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>MUAC (cm)</Label>
              <Input type="number" step="0.1" placeholder="Mid-upper arm circumference" />
            </div>
            <Button type="submit" className="w-full rounded-xl">Save Measurements</Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
