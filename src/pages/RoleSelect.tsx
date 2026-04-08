import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Sprout, Users, ClipboardCheck, Building2, Shield } from "lucide-react";
import type { UserRole } from "@/contexts/AuthContext";

const roles: { role: UserRole; label: string; desc: string; icon: typeof Users; color: string }[] = [
  { role: "parent", label: "Parent / Guardian", desc: "Track your child's growth & health", icon: Users, color: "bg-primary/10 text-primary" },
  { role: "aww", label: "Anganwadi Worker", desc: "Manage children, nutrition & education", icon: ClipboardCheck, color: "bg-secondary/10 text-secondary" },
  { role: "supervisor", label: "Supervisor", desc: "Monitor 10-25 Anganwadi centres", icon: Building2, color: "bg-accent/10 text-accent" },
  { role: "cdpo", label: "CDPO / DPO", desc: "District-level management & budget", icon: Shield, color: "bg-warning/10 text-warning" },
];

export default function RoleSelect() {
  const navigate = useNavigate();

  function handleRole(role: UserRole) {
    navigate(`/login?role=${role}`);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-accent/5 to-background">
      <div className="flex items-center gap-2.5 mb-8">
        <div className="rounded-xl bg-primary/10 p-2">
          <Sprout className="h-7 w-7 text-primary" />
        </div>
        <h1 className="text-2xl font-bold">Poshan Guardian</h1>
      </div>
      <p className="text-muted-foreground text-sm mb-6">I am a...</p>
      <div className="grid gap-3 w-full max-w-sm">
        {roles.map(({ role, label, desc, icon: Icon, color }) => (
          <Card
            key={role}
            className="cursor-pointer border shadow-sm hover:shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
            onClick={() => handleRole(role)}
          >
            <CardContent className="p-4 flex items-center gap-4">
              <div className={`rounded-xl p-3 ${color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm">{label}</p>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
