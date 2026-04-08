import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  colorClass?: string;
}

export function StatCard({ title, value, icon: Icon, trend, trendUp, colorClass = "bg-primary/10 text-primary" }: StatCardProps) {
  return (
    <Card className="animate-fade-in hover:shadow-md transition-shadow">
      <CardContent className="p-4 flex items-center gap-3">
        <div className={`rounded-xl p-2.5 ${colorClass}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-muted-foreground truncate">{title}</p>
          <p className="text-xl font-bold tracking-tight">{value}</p>
          {trend && (
            <p className={`text-[10px] mt-0.5 ${trendUp === true ? "text-success" : trendUp === false ? "text-destructive" : "text-muted-foreground"}`}>
              {trend}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
