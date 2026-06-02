import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Baby, Search, Plus, TrendingUp, TrendingDown, Phone, MapPin, User, Mic } from "lucide-react";
import { toast } from "sonner";
import { AiVoiceDictation } from "@/components/dashboard/AiVoiceDictation";
import { useAuth } from "@/contexts/AuthContext";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createChild, listChildrenByAww, type ChildRecord } from "@/integrations/firebase/children";

interface Child {
  id: string;
  name: string;
  age: string;
  gender: string;
  weight: string;
  height: string;
  guardianName: string;
  mobileNo: string;
  address: string;
  status: string;
  statusColor: string;
}

export default function AWWChildrenPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [selectedChild, setSelectedChild] = useState<Child | null>(null);
  const [gender, setGender] = useState("");
  const { data: children = [] } = useQuery({
    queryKey: ["children", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const result = await listChildrenByAww(user.id);
      return result.map((item) => mapRecordToChild(item));
    },
    enabled: !!user,
  });

  const createChildMutation = useMutation({
    mutationFn: async (payload: Omit<ChildRecord, "id" | "createdAt" | "status">) => {
      await createChild(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["children", user?.id] });
      setOpen(false);
      setGender("");
      toast.success("Child registered successfully!");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
  const filtered = children.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.guardianName.toLowerCase().includes(search.toLowerCase()) ||
      c.mobileNo.includes(search)
  );

  function handleAddChild(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!user) return;
    const fd = new FormData(e.currentTarget);
    createChildMutation.mutate({
      name: String(fd.get("name") || "").trim(),
      age: String(fd.get("age") || "").trim(),
      gender: gender as "M" | "F",
      weight: `${fd.get("weight")} kg`,
      height: `${fd.get("height")} cm`,
      guardianName: String(fd.get("guardianName") || "").trim(),
      mobileNo: String(fd.get("mobileNo") || "").replace(/\D/g, "").slice(-10),
      address: String(fd.get("address") || "").trim(),
      awwUserId: user.id,
    });
  }

  const handleVoiceData = (data: { name?: string; weight?: string; height?: string }) => {
    const form = document.getElementById("add-child-form") as HTMLFormElement;
    if (form) {
      if (data.name) (form.elements.namedItem("name") as HTMLInputElement).value = data.name;
      if (data.weight) (form.elements.namedItem("weight") as HTMLInputElement).value = data.weight;
      if (data.height) (form.elements.namedItem("height") as HTMLInputElement).value = data.height;
    }
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Children Registry</h1>
          <p className="text-sm text-muted-foreground">Manage all enrolled children at your centre</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1.5 rounded-xl">
              <Plus className="h-4 w-4" /> Add Child
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Register New Child</DialogTitle>
            </DialogHeader>
            <AiVoiceDictation onDataExtracted={handleVoiceData} />
            <form id="add-child-form" onSubmit={handleAddChild} className="space-y-3">
              <div className="space-y-1.5">
                <Label>Child's Full Name</Label>
                <Input name="name" placeholder="Child's full name" required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Age</Label>
                  <Input name="age" placeholder="e.g. 2y 6m" required />
                </div>
                <div className="space-y-1.5">
                  <Label>Gender</Label>
                  <Select value={gender} onValueChange={setGender} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="M">Male</SelectItem>
                      <SelectItem value="F">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Parent / Guardian Name</Label>
                <Input name="guardianName" placeholder="Parent or guardian name" required />
              </div>
              <div className="space-y-1.5">
                <Label>Mobile Number</Label>
                <Input name="mobileNo" placeholder="10-digit mobile number" pattern="[0-9]{10}" maxLength={10} required />
              </div>
              <div className="space-y-1.5">
                <Label>Address</Label>
                <Textarea name="address" placeholder="Full address" rows={2} required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Weight (kg)</Label>
                  <Input name="weight" type="number" step="0.1" placeholder="12.5" required />
                </div>
                <div className="space-y-1.5">
                  <Label>Height (cm)</Label>
                  <Input name="height" type="number" step="0.1" placeholder="92" required />
                </div>
              </div>
              <Button type="submit" className="w-full rounded-xl">
                {createChildMutation.isPending ? "Saving..." : "Register Child"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by child name, guardian, or mobile..."
          className="pl-9 rounded-xl"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Card className="text-center p-3 border-none shadow-sm">
          <p className="text-2xl font-bold text-secondary">{children.length}</p>
          <p className="text-xs text-muted-foreground">Total Enrolled</p>
        </Card>
        <Card className="text-center p-3 border-none shadow-sm">
          <p className="text-2xl font-bold text-success">{children.filter((c) => c.status === "Normal").length}</p>
          <p className="text-xs text-muted-foreground">Healthy</p>
        </Card>
        <Card className="text-center p-3 border-none shadow-sm">
          <p className="text-2xl font-bold text-destructive">
            {children.filter((c) => c.status === "Severe").length}
          </p>
          <p className="text-xs text-muted-foreground">At Risk</p>
        </Card>
      </div>

      {/* Child Detail Dialog */}
      <Dialog open={!!selectedChild} onOpenChange={(v) => !v && setSelectedChild(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>{selectedChild?.name}</DialogTitle>
          </DialogHeader>
          {selectedChild && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-muted-foreground">Age:</span> {selectedChild.age}
                </div>
                <div>
                  <span className="text-muted-foreground">Gender:</span>{" "}
                  {selectedChild.gender === "M" ? "Male" : "Female"}
                </div>
                <div>
                  <span className="text-muted-foreground">Weight:</span> {selectedChild.weight}
                </div>
                <div>
                  <span className="text-muted-foreground">Height:</span> {selectedChild.height}
                </div>
              </div>
              <div className="space-y-2 text-sm border-t pt-3">
                <div className="flex items-center gap-2">
                  <User className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-muted-foreground">Guardian:</span> {selectedChild.guardianName}
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-muted-foreground">Mobile:</span> {selectedChild.mobileNo}
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 text-muted-foreground mt-0.5" />
                  <span>
                    <span className="text-muted-foreground">Address:</span> {selectedChild.address}
                  </span>
                </div>
              </div>
              <Badge className={`${selectedChild.statusColor} border-0`}>{selectedChild.status}</Badge>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <p className="text-xs text-muted-foreground">
        Showing {filtered.length} of {children.length} children
      </p>

      <div className="space-y-2">
        {filtered.map((child) => (
          <Card
            key={child.id}
            className="cursor-pointer hover:shadow-md transition-shadow border-none shadow-sm"
            onClick={() => setSelectedChild(child)}
          >
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center shrink-0">
                <Baby className="h-5 w-5 text-accent-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-sm">{child.name}</p>
                  <Badge variant="outline" className="text-[10px] px-1.5">
                    {child.gender}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  Age: {child.age} · {child.weight} · Guardian: {child.guardianName}
                </p>
              </div>
              <Badge className={`text-[10px] ${child.statusColor} border-0 shrink-0`}>
                {child.status === "Normal" ? (
                  <TrendingUp className="h-3 w-3 mr-1" />
                ) : (
                  <TrendingDown className="h-3 w-3 mr-1" />
                )}
                {child.status}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function mapRecordToChild(item: ChildRecord): Child {
  return {
    id: item.id,
    name: item.name,
    age: item.age,
    gender: item.gender,
    weight: item.weight,
    height: item.height,
    guardianName: item.guardianName,
    mobileNo: item.mobileNo,
    address: item.address,
    status: item.status,
    statusColor:
      item.status === "Severe"
        ? "bg-destructive/10 text-destructive"
        : item.status === "Moderate"
          ? "bg-warning/10 text-warning"
          : "bg-success/10 text-success",
  };
}
