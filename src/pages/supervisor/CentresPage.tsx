import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const centres = [
  { name: "Lotus Nagar AWC", aww: "Sunita Devi", children: 88, attendance: "82%", score: 92, status: "Active" },
  { name: "Gandhi Colony AWC", aww: "Kavita Singh", children: 72, attendance: "75%", score: 78, status: "Active" },
  { name: "Nehru Nagar AWC", aww: "Anita Kumari", children: 65, attendance: "88%", score: 85, status: "Active" },
  { name: "Ambedkar St AWC", aww: "Rani Patel", children: 54, attendance: "58%", score: 64, status: "Warning" },
  { name: "Shanti Vihar AWC", aww: "Meera Sharma", children: 78, attendance: "85%", score: 88, status: "Active" },
  { name: "Patel Colony AWC", aww: "Lakshmi Devi", children: 60, attendance: "68%", score: 71, status: "Warning" },
  { name: "Rajiv Nagar AWC", aww: "Geeta Verma", children: 82, attendance: "90%", score: 94, status: "Active" },
  { name: "Subhash Lane AWC", aww: "Savitri Kumari", children: 70, attendance: "80%", score: 83, status: "Active" },
  { name: "Tagore Street AWC", aww: "Pushpa Devi", children: 55, attendance: "62%", score: 66, status: "Warning" },
  { name: "Vivekananda AWC", aww: "Sushma Yadav", children: 90, attendance: "87%", score: 89, status: "Active" },
  { name: "Bose Nagar AWC", aww: "Kamla Singh", children: 48, attendance: "55%", score: 58, status: "Warning" },
  { name: "Tilak Road AWC", aww: "Manju Gupta", children: 75, attendance: "83%", score: 86, status: "Active" },
  { name: "Sarojini Devi AWC", aww: "Rita Sharma", children: 62, attendance: "78%", score: 80, status: "Active" },
  { name: "Bhagat Singh AWC", aww: "Usha Pandey", children: 58, attendance: "72%", score: 74, status: "Active" },
  { name: "Azad Nagar AWC", aww: "Prema Reddy", children: 66, attendance: "65%", score: 68, status: "Warning" },
  { name: "Indira Colony AWC", aww: "Sarla Mishra", children: 80, attendance: "86%", score: 90, status: "Active" },
  { name: "Lal Bahadur AWC", aww: "Kanta Devi", children: 52, attendance: "60%", score: 62, status: "Warning" },
  { name: "Chandra Shekhar AWC", aww: "Nirmala Iyer", children: 85, attendance: "89%", score: 91, status: "Active" },
  { name: "Kamaraj Nagar AWC", aww: "Vimla Das", children: 73, attendance: "81%", score: 84, status: "Active" },
  { name: "Periyar Street AWC", aww: "Jayalakshmi S.", children: 68, attendance: "76%", score: 77, status: "Active" },
  { name: "Anna Nagar AWC", aww: "Selvi Kumar", children: 50, attendance: "57%", score: 60, status: "Warning" },
  { name: "MGR Colony AWC", aww: "Revathi Nair", children: 77, attendance: "84%", score: 87, status: "Active" },
];

function getScoreColor(score: number) {
  if (score >= 80) return "text-success";
  if (score >= 70) return "text-warning";
  return "text-destructive";
}

function getScoreBg(score: number) {
  if (score >= 80) return "bg-success/10";
  if (score >= 70) return "bg-warning/10";
  return "bg-destructive/10";
}

export default function CentresPage() {
  const [search, setSearch] = useState("");

  const highPerformance = centres.filter((c) => c.score >= 80);
  const lowPerformance = centres.filter((c) => c.score < 80);
  const onTrack = highPerformance.length;
  const needAttention = lowPerformance.length;

  const filterList = (list: typeof centres) =>
    list.filter(
      (c) =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.aww.toLowerCase().includes(search.toLowerCase())
    );

  const CentreCard = ({ c, i }: { c: (typeof centres)[0]; i: number }) => (
    <Card key={i} className="cursor-pointer hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <div className={`h-10 w-10 rounded-full ${getScoreBg(c.score)} flex items-center justify-center shrink-0`}>
            <Building2 className={`h-5 w-5 ${getScoreColor(c.score)}`} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="font-semibold text-sm">{c.name}</p>
              <Badge
                variant="outline"
                className={`text-[10px] ${c.status === "Warning" ? "text-warning border-warning/30" : "text-success border-success/30"}`}
              >
                {c.status}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              AWW: {c.aww} · {c.children} children · Att: {c.attendance}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className={`text-lg font-bold ${getScoreColor(c.score)}`}>{c.score}%</p>
            <p className="text-[10px] text-muted-foreground">Score</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold">Centre Management</h1>
        <p className="text-sm text-muted-foreground">Monitor all {centres.length} Anganwadi centres in your block</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Card className="text-center p-3">
          <p className="text-2xl font-bold text-secondary">{centres.length}</p>
          <p className="text-xs text-muted-foreground">Total Centres</p>
        </Card>
        <Card className="text-center p-3">
          <p className="text-2xl font-bold text-success">{onTrack}</p>
          <p className="text-xs text-muted-foreground">On Track (80+)</p>
        </Card>
        <Card className="text-center p-3">
          <p className="text-2xl font-bold text-destructive">{needAttention}</p>
          <p className="text-xs text-muted-foreground">Need Attention</p>
        </Card>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search centres or AWW name..."
          className="pl-9 rounded-xl"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all">All ({centres.length})</TabsTrigger>
          <TabsTrigger value="high" className="text-success">High ({onTrack})</TabsTrigger>
          <TabsTrigger value="low" className="text-destructive">Low ({needAttention})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-2 mt-3">
          {filterList(centres).map((c, i) => (
            <CentreCard key={i} c={c} i={i} />
          ))}
        </TabsContent>

        <TabsContent value="high" className="space-y-2 mt-3">
          <p className="text-xs text-muted-foreground mb-1">🟢 Centres scoring 80% and above</p>
          {filterList(highPerformance).map((c, i) => (
            <CentreCard key={i} c={c} i={i} />
          ))}
        </TabsContent>

        <TabsContent value="low" className="space-y-2 mt-3">
          <p className="text-xs text-muted-foreground mb-1">🔴 Centres scoring below 80% — need intervention</p>
          {filterList(lowPerformance).map((c, i) => (
            <CentreCard key={i} c={c} i={i} />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
