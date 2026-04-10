import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  CheckCircle2, XCircle, Clock, Eye, Image,
  Baby, Apple, Syringe, HeartPulse, Megaphone,
  Home, PartyPopper, Sparkles, BookOpen, Star
} from "lucide-react";

const CATEGORY_META: Record<string, { label: string; icon: any; color: string }> = {
  growth_monitoring: { label: "Growth Monitoring", icon: Baby, color: "bg-blue-500" },
  nutrition_distribution: { label: "Supplementary Nutrition", icon: Apple, color: "bg-green-500" },
  immunization_health: { label: "Immunization / Health", icon: Syringe, color: "bg-red-500" },
  maternal_health: { label: "Maternal Health", icon: HeartPulse, color: "bg-pink-500" },
  community_awareness: { label: "Community Awareness", icon: Megaphone, color: "bg-purple-500" },
  home_visits: { label: "Home Visits", icon: Home, color: "bg-amber-500" },
  special_events: { label: "Special Events", icon: PartyPopper, color: "bg-orange-500" },
  cleanliness: { label: "Cleanliness", icon: Sparkles, color: "bg-teal-500" },
  preschool_activities: { label: "Pre-School Activities", icon: BookOpen, color: "bg-indigo-500" },
};

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function ReviewReportsPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [viewMonth, setViewMonth] = useState(new Date().getMonth() + 1);
  const [viewYear] = useState(new Date().getFullYear());
  const [statusFilter, setStatusFilter] = useState("pending");
  const [selectedReport, setSelectedReport] = useState<any>(null);
  const [reviewNotes, setReviewNotes] = useState("");
  const [score, setScore] = useState("10");

  const { data: reports = [], isLoading } = useQuery({
    queryKey: ["all-monthly-reports", viewMonth, viewYear, statusFilter],
    queryFn: async () => {
      let query = supabase
        .from("monthly_reports")
        .select("*")
        .eq("report_month", viewMonth)
        .eq("report_year", viewYear);
      if (statusFilter !== "all") query = query.eq("status", statusFilter);
      const { data, error } = await query.order("created_at", { ascending: false });
      if (error) throw error;
      return data || [];
    },
  });

  const reviewMutation = useMutation({
    mutationFn: async ({ id, status, notes, scoreVal }: { id: string; status: string; notes: string; scoreVal: number }) => {
      const { error } = await supabase
        .from("monthly_reports")
        .update({
          status,
          reviewer_id: user?.id,
          reviewer_notes: notes,
          score: status === "accepted" ? scoreVal : 0,
        })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Report reviewed successfully!");
      queryClient.invalidateQueries({ queryKey: ["all-monthly-reports"] });
      setSelectedReport(null);
      setReviewNotes("");
      setScore("10");
    },
    onError: (err: Error) => toast.error(err.message),
  });

  const pendingCount = reports.filter((r: any) => r.status === "pending").length;
  const acceptedCount = reports.filter((r: any) => r.status === "accepted").length;
  const rejectedCount = reports.filter((r: any) => r.status === "rejected").length;

  // Group reports by aww_user_id to show AWW-wise
  const grouped = reports.reduce((acc: Record<string, any[]>, r: any) => {
    acc[r.aww_user_id] = acc[r.aww_user_id] || [];
    acc[r.aww_user_id].push(r);
    return acc;
  }, {});

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Review AWW Reports</h1>
          <p className="text-xs text-muted-foreground">Accept or reject photo-proof submissions</p>
        </div>
      </div>

      <div className="flex gap-2">
        <Select value={String(viewMonth)} onValueChange={(v) => setViewMonth(Number(v))}>
          <SelectTrigger className="w-[120px] h-8 text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            {MONTHS.map((m, i) => <SelectItem key={i} value={String(i + 1)}>{m}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[100px] h-8 text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="accepted">Accepted</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2">
        <Card className="border-none shadow-sm"><CardContent className="p-3 text-center">
          <p className="text-xl font-bold text-amber-500">{pendingCount}</p>
          <p className="text-[10px] text-muted-foreground">Pending</p>
        </CardContent></Card>
        <Card className="border-none shadow-sm"><CardContent className="p-3 text-center">
          <p className="text-xl font-bold text-green-600">{acceptedCount}</p>
          <p className="text-[10px] text-muted-foreground">Accepted</p>
        </CardContent></Card>
        <Card className="border-none shadow-sm"><CardContent className="p-3 text-center">
          <p className="text-xl font-bold text-red-500">{rejectedCount}</p>
          <p className="text-[10px] text-muted-foreground">Rejected</p>
        </CardContent></Card>
      </div>

      {/* Reports list */}
      {isLoading ? (
        <div className="text-center py-8 text-sm text-muted-foreground">Loading reports...</div>
      ) : reports.length === 0 ? (
        <Card className="border-none shadow-sm"><CardContent className="p-6 text-center text-sm text-muted-foreground">
          No reports found for {MONTHS[viewMonth - 1]} {viewYear}
        </CardContent></Card>
      ) : (
        <div className="space-y-2">
          {reports.map((report: any) => {
            const meta = CATEGORY_META[report.category] || { label: report.category, icon: Image, color: "bg-gray-500" };
            const Icon = meta.icon;
            return (
              <Card key={report.id} className="border-none shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => { setSelectedReport(report); setReviewNotes(report.reviewer_notes || ""); }}>
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 rounded-xl ${meta.color} flex items-center justify-center shrink-0`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold">{meta.label}</p>
                      <p className="text-[10px] text-muted-foreground truncate">AWW: {report.aww_user_id.slice(0, 8)}…</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {report.status === "accepted" && <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />}
                      <Badge className={`text-[10px] ${
                        report.status === "pending" ? "bg-amber-100 text-amber-700" :
                        report.status === "accepted" ? "bg-green-100 text-green-700" :
                        "bg-red-100 text-red-700"
                      }`}>
                        {report.status === "pending" ? "Review" : report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                      </Badge>
                    </div>
                  </div>
                  {report.photo_urls?.length > 0 && (
                    <div className="flex gap-1.5 mt-2 flex-wrap">
                      {report.photo_urls.slice(0, 4).map((url: string, i: number) => (
                        <div key={i} className="h-12 w-12 rounded-lg overflow-hidden bg-muted border">
                          <img src={url} alt="" className="h-full w-full object-cover" />
                        </div>
                      ))}
                      {report.photo_urls.length > 4 && (
                        <div className="h-12 w-12 rounded-lg bg-muted border flex items-center justify-center text-xs text-muted-foreground">
                          +{report.photo_urls.length - 4}
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Review Dialog */}
      <Dialog open={!!selectedReport} onOpenChange={(open) => { if (!open) setSelectedReport(null); }}>
        <DialogContent className="max-w-sm max-h-[85vh] overflow-y-auto">
          {selectedReport && (() => {
            const meta = CATEGORY_META[selectedReport.category] || { label: selectedReport.category, icon: Image, color: "bg-gray-500" };
            const Icon = meta.icon;
            return (
              <>
                <DialogHeader>
                  <DialogTitle className="text-base flex items-center gap-2">
                    <Icon className="h-4 w-4" /> {meta.label}
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">AWW ID</p>
                    <p className="text-sm">{selectedReport.aww_user_id.slice(0, 12)}…</p>
                  </div>
                  {selectedReport.description && (
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Description</p>
                      <p className="text-sm">{selectedReport.description}</p>
                    </div>
                  )}
                  {selectedReport.photo_urls?.length > 0 && (
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-1">Photo Proof</p>
                      <div className="grid grid-cols-2 gap-2">
                        {selectedReport.photo_urls.map((url: string, i: number) => (
                          <a key={i} href={url} target="_blank" rel="noopener noreferrer" className="rounded-xl overflow-hidden border">
                            <img src={url} alt="" className="w-full aspect-square object-cover" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedReport.status === "pending" ? (
                    <>
                      <div>
                        <p className="text-xs font-medium mb-1">Score (1-10)</p>
                        <Select value={score} onValueChange={setScore}>
                          <SelectTrigger className="h-8 text-sm"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            {Array.from({ length: 10 }, (_, i) => (
                              <SelectItem key={i + 1} value={String(i + 1)}>{i + 1}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <Textarea
                        placeholder="Add review notes (optional)..."
                        value={reviewNotes}
                        onChange={(e) => setReviewNotes(e.target.value)}
                        className="text-sm"
                        rows={2}
                      />
                      <div className="flex gap-2">
                        <Button
                          className="flex-1 rounded-xl bg-green-600 hover:bg-green-700 text-white"
                          onClick={() => reviewMutation.mutate({
                            id: selectedReport.id,
                            status: "accepted",
                            notes: reviewNotes,
                            scoreVal: Number(score),
                          })}
                        >
                          <CheckCircle2 className="h-4 w-4 mr-1" /> Accept
                        </Button>
                        <Button
                          variant="destructive"
                          className="flex-1 rounded-xl"
                          onClick={() => reviewMutation.mutate({
                            id: selectedReport.id,
                            status: "rejected",
                            notes: reviewNotes,
                            scoreVal: 0,
                          })}
                        >
                          <XCircle className="h-4 w-4 mr-1" /> Reject
                        </Button>
                      </div>
                    </>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium">Status:</span>
                        <Badge className={`text-xs ${selectedReport.status === "accepted" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                          {selectedReport.status.charAt(0).toUpperCase() + selectedReport.status.slice(1)}
                        </Badge>
                      </div>
                      {selectedReport.score > 0 && <p className="text-sm">Score: <strong>{selectedReport.score}/10</strong></p>}
                      {selectedReport.reviewer_notes && <p className="text-sm italic text-muted-foreground">"{selectedReport.reviewer_notes}"</p>}
                    </div>
                  )}
                </div>
              </>
            );
          })()}
        </DialogContent>
      </Dialog>
    </div>
  );
}
