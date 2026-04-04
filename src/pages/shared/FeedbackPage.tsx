import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { MessageSquare, Plus, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const feedbackList = [
  { id: "1", subject: "Meals not served on time", message: "Breakfast was delayed by 1 hour today", status: "pending", from: "You", date: "Today" },
  { id: "2", subject: "Need extra supplements", message: "We need more Iron-Folic acid tablets", status: "in_progress", from: "You", date: "2 days ago" },
  { id: "3", subject: "Centre cleanliness", message: "Floors and play area need cleaning", status: "resolved", from: "You", date: "1 week ago" },
];

const statusConfig = {
  pending: { label: "Pending", icon: Clock, className: "bg-warning/15 text-warning border-0" },
  in_progress: { label: "In Progress", icon: AlertCircle, className: "bg-secondary/15 text-secondary border-0" },
  resolved: { label: "Resolved", icon: CheckCircle, className: "bg-success/15 text-success border-0" },
};

export default function FeedbackPage() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    toast({ title: "Feedback submitted!", description: "Your feedback has been sent to the supervisor." });
    setOpen(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Feedback</h1>
          <p className="text-sm text-muted-foreground">Submit complaints & suggestions</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="rounded-xl gap-1">
              <Plus className="h-4 w-4" /> New
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm">
            <DialogHeader>
              <DialogTitle>Submit Feedback</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="space-y-1.5">
                <Label>Subject</Label>
                <Input placeholder="Brief subject" required />
              </div>
              <div className="space-y-1.5">
                <Label>Message</Label>
                <Textarea placeholder="Describe your feedback, complaint, or suggestion..." rows={4} required />
              </div>
              <Button type="submit" className="w-full rounded-xl">Submit</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-primary" />
            Your Feedback
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {feedbackList.map((fb) => {
            const config = statusConfig[fb.status as keyof typeof statusConfig];
            const StatusIcon = config.icon;
            return (
              <div key={fb.id} className="p-3 rounded-xl bg-muted/50">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-semibold">{fb.subject}</p>
                  <Badge variant="outline" className={config.className}>
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {config.label}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{fb.message}</p>
                <p className="text-[10px] text-muted-foreground mt-1">{fb.date}</p>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
