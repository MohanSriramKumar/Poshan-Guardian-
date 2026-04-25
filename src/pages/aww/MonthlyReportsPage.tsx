import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Camera, Upload, CheckCircle2, Clock, XCircle,
  Baby, Apple, Syringe, HeartPulse, Megaphone,
  Home, PartyPopper, Sparkles, BookOpen, Plus, Image, Truck
} from "lucide-react";

const TASK_CATEGORIES = [
  { key: "growth_monitoring", label: "Growth Monitoring Day", desc: "Monthly weighing & height measurement", icon: Baby, color: "bg-blue-500" },
  { key: "nutrition_distribution", label: "Supplementary Nutrition", desc: "Food distribution, THR – Take Home Ration", icon: Apple, color: "bg-green-500" },
  { key: "immunization_health", label: "Immunization / Health Camp", desc: "Vaccination drives & health check-ups", icon: Syringe, color: "bg-red-500" },
  { key: "maternal_health", label: "Maternal Health Sessions", desc: "Pregnant women checkups & counseling", icon: HeartPulse, color: "bg-pink-500" },
  { key: "community_awareness", label: "Community Awareness", desc: "Nutrition, hygiene & breastfeeding awareness", icon: Megaphone, color: "bg-purple-500" },
  { key: "home_visits", label: "Home Visits", desc: "Visits to malnourished children & pregnant women", icon: Home, color: "bg-amber-500" },
  { key: "special_events", label: "Special Events / Campaigns", desc: "Poshan Maah, VHSND, Annaprashan Diwas", icon: PartyPopper, color: "bg-orange-500" },
  { key: "cleanliness", label: "Cleanliness & Infrastructure", desc: "Centre cleaning & sanitation drives", icon: Sparkles, color: "bg-teal-500" },
  { key: "preschool_activities", label: "Pre-School Activities", desc: "Classroom teaching, drawing, games", icon: BookOpen, color: "bg-indigo-500" },
  { key: "stock_delivery", label: "Stock Delivery Report", desc: "Monthly stock delivered details & proof", icon: Truck, color: "bg-slate-500" },
];

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function MonthlyReportsPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();
  const [viewMonth, setViewMonth] = useState(currentMonth);
  const [viewYear] = useState(currentYear);

  const { data: reports = [], isLoading } = useQuery({
    queryKey: ["monthly-reports", user?.id, viewMonth, viewYear],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("monthly_reports")
        .select("*")
        .eq("aww_user_id", user.id)
        .eq("report_month", viewMonth)
        .eq("report_year", viewYear);
      if (error) throw error;
      return data || [];
    },
    enabled: !!user,
  });

  const submitMutation = useMutation({
    mutationFn: async () => {
      if (!user || !selectedCategory) throw new Error("Missing data");

      setUploading(true);
      const photoUrls: string[] = [];

      for (const file of photos) {
        const ext = file.name.split(".").pop();
        const path = `${user.id}/${viewYear}-${viewMonth}/${selectedCategory}_${Date.now()}.${ext}`;
        const { error: uploadError } = await supabase.storage
          .from("report-photos")
          .upload(path, file);
        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage
          .from("report-photos")
          .getPublicUrl(path);
        photoUrls.push(urlData.publicUrl);
      }

      const { error } = await supabase.from("monthly_reports").insert({
        aww_user_id: user.id,
        category: selectedCategory,
        description,
        photo_urls: photoUrls,
        report_month: viewMonth,
        report_year: viewYear,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Report submitted successfully!");
      queryClient.invalidateQueries({ queryKey: ["monthly-reports"] });
      setSelectedCategory(null);
      setDescription("");
      setPhotos([]);
      setDialogOpen(false);
      setUploading(false);
    },
    onError: (err: Error) => {
      toast.error("Failed to submit: " + err.message);
      setUploading(false);
    },
  });

  const getStatusForCategory = (key: string) => {
    const report = reports.find((r: any) => r.category === key);
    if (!report) return null;
    return report;
  };

  const statusIcon = (status: string) => {
    if (status === "accepted") return <CheckCircle2 className="h-4 w-4 text-green-600" />;
    if (status === "rejected") return <XCircle className="h-4 w-4 text-red-600" />;
    return <Clock className="h-4 w-4 text-amber-500" />;
  };

  const statusBadge = (status: string) => {
    const map: Record<string, string> = {
      pending: "bg-amber-100 text-amber-700",
      accepted: "bg-green-100 text-green-700",
      rejected: "bg-red-100 text-red-700",
    };
    return <Badge className={`${map[status] || ""} text-[10px]`}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>;
  };

  const acceptedCount = reports.filter((r: any) => r.status === "accepted").length;
  const pendingCount = reports.filter((r: any) => r.status === "pending").length;
  const totalScore = reports.reduce((sum: number, r: any) => sum + (r.score || 0), 0);

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Monthly Task Reports</h1>
          <p className="text-xs text-muted-foreground">Submit photo proof for monthly activities</p>
        </div>
        <Select value={String(viewMonth)} onValueChange={(v) => setViewMonth(Number(v))}>
          <SelectTrigger className="w-[130px] h-8 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {MONTHS.map((m, i) => (
              <SelectItem key={i} value={String(i + 1)}>{m}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Score summary */}
      <div className="grid grid-cols-3 gap-2">
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-xl font-bold text-green-600">{acceptedCount}</p>
            <p className="text-[10px] text-muted-foreground">Accepted</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-xl font-bold text-amber-500">{pendingCount}</p>
            <p className="text-[10px] text-muted-foreground">Pending</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardContent className="p-3 text-center">
            <p className="text-xl font-bold text-primary">{totalScore}</p>
            <p className="text-[10px] text-muted-foreground">Total Score</p>
          </CardContent>
        </Card>
      </div>

      {/* Task Categories */}
      <div className="space-y-2">
        {TASK_CATEGORIES.map((cat) => {
          const existing = getStatusForCategory(cat.key) as any;
          const Icon = cat.icon;
          return (
            <Card key={cat.key} className="border-none shadow-sm">
              <CardContent className="p-3">
                <div className="flex items-center gap-3">
                  <div className={`h-10 w-10 rounded-xl ${cat.color} flex items-center justify-center shrink-0`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{cat.label}</p>
                    <p className="text-[10px] text-muted-foreground">{cat.desc}</p>
                  </div>
                  {existing ? (
                    <div className="flex items-center gap-1.5">
                      {statusIcon(existing.status)}
                      {statusBadge(existing.status)}
                    </div>
                  ) : (
                    <Dialog open={dialogOpen && selectedCategory === cat.key} onOpenChange={(open) => {
                      setDialogOpen(open);
                      if (open) setSelectedCategory(cat.key);
                      else { setSelectedCategory(null); setPhotos([]); setDescription(""); }
                    }}>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="outline" className="rounded-xl text-xs gap-1">
                          <Plus className="h-3 w-3" /> Submit
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-sm">
                        <DialogHeader>
                          <DialogTitle className="text-base flex items-center gap-2">
                            <Icon className="h-4 w-4" /> {cat.label}
                          </DialogTitle>
                        </DialogHeader>
                        <div className="space-y-3">
                          <Textarea
                            placeholder="Describe the activity performed..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="text-sm"
                            rows={3}
                          />
                          <div>
                            <p className="text-xs font-medium mb-1.5 flex items-center gap-1">
                              <Camera className="h-3.5 w-3.5" /> Photo Proof (required)
                            </p>
                            <label className="flex flex-col items-center justify-center gap-1 border-2 border-dashed border-muted-foreground/30 rounded-xl p-4 cursor-pointer hover:border-primary/50 transition-colors">
                              <Upload className="h-5 w-5 text-muted-foreground" />
                              <span className="text-xs text-muted-foreground">Tap to upload photos</span>
                              <input
                                type="file"
                                accept="image/*"
                                multiple
                                className="hidden"
                                onChange={(e) => {
                                  if (e.target.files) setPhotos(Array.from(e.target.files));
                                }}
                              />
                            </label>
                            {photos.length > 0 && (
                              <div className="flex gap-2 mt-2 flex-wrap">
                                {photos.map((f, i) => (
                                  <div key={i} className="relative h-16 w-16 rounded-lg overflow-hidden bg-muted">
                                    <img src={URL.createObjectURL(f)} alt="" className="h-full w-full object-cover" />
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                          <Button
                            className="w-full rounded-xl"
                            disabled={photos.length === 0 || uploading}
                            onClick={() => submitMutation.mutate()}
                          >
                            {uploading ? "Uploading..." : "Submit Report"}
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}
                </div>
                {/* Show photos & reviewer notes if submitted */}
                {existing && (
                  <div className="mt-2 pl-13">
                    {existing.photo_urls?.length > 0 && (
                      <div className="flex gap-1.5 flex-wrap mt-1">
                        {existing.photo_urls.map((url: string, i: number) => (
                          <a key={i} href={url} target="_blank" rel="noopener noreferrer">
                            <div className="h-12 w-12 rounded-lg overflow-hidden bg-muted border">
                              <img src={url} alt="" className="h-full w-full object-cover" />
                            </div>
                          </a>
                        ))}
                      </div>
                    )}
                    {existing.reviewer_notes && (
                      <p className="text-[10px] mt-1 text-muted-foreground italic">Reviewer: {existing.reviewer_notes}</p>
                    )}
                    {existing.score > 0 && (
                      <p className="text-[10px] mt-0.5 font-medium text-primary">Score: +{existing.score}</p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
