import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Construction } from "lucide-react";

export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold">{title}</h1>
      <Card className="border-none shadow-sm">
        <CardContent className="p-8 flex flex-col items-center gap-3 text-center">
          <Construction className="h-10 w-10 text-muted-foreground" />
          <p className="text-muted-foreground text-sm">This section is coming soon</p>
        </CardContent>
      </Card>
    </div>
  );
}
