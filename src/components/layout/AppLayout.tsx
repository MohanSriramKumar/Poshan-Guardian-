import { useAuth, type UserRole } from "@/contexts/AuthContext";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {
  LayoutDashboard, Users, CalendarCheck, Apple, FileText, Bell, MessageSquare, Settings, LogOut, Sprout,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "dashboard" },
  { label: "Children", icon: Users, path: "children" },
  { label: "Attendance", icon: CalendarCheck, path: "attendance" },
  { label: "Nutrition", icon: Apple, path: "nutrition" },
  { label: "Reports", icon: FileText, path: "reports" },
  { label: "Alerts", icon: Bell, path: "alerts" },
  { label: "Feedback", icon: MessageSquare, path: "feedback" },
  { label: "Settings", icon: Settings, path: "settings" },
];

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const { role, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const basePath = `/${role}`;

  async function handleSignOut() {
    await signOut();
    navigate("/");
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:flex-col w-60 border-r bg-sidebar p-4 gap-1">
        <div className="flex items-center gap-2 px-2 mb-6">
          <Sprout className="h-6 w-6 text-primary" />
          <span className="font-bold text-sm">Poshan Guardian</span>
        </div>
        {navItems.map(({ label, icon: Icon, path }) => {
          const fullPath = `${basePath}/${path}`;
          const active = location.pathname === fullPath;
          return (
            <Link
              key={path}
              to={fullPath}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                active
                  ? "bg-primary/10 text-primary"
                  : "text-sidebar-foreground hover:bg-sidebar-accent"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
        <div className="mt-auto pt-4">
          <Button variant="ghost" size="sm" className="w-full justify-start gap-2 text-muted-foreground" onClick={handleSignOut}>
            <LogOut className="h-4 w-4" /> Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 pb-20 md:pb-0 overflow-auto">
        <div className="p-4 md:p-6 max-w-5xl mx-auto">{children}</div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-card border-t flex justify-around items-center py-2 z-50">
        {navItems.slice(0, 5).map(({ label, icon: Icon, path }) => {
          const fullPath = `${basePath}/${path}`;
          const active = location.pathname === fullPath;
          return (
            <Link
              key={path}
              to={fullPath}
              className={cn(
                "flex flex-col items-center gap-0.5 text-[10px] font-medium py-1 px-2 rounded-lg transition-colors",
                active ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Icon className={cn("h-5 w-5", active && "text-primary")} />
              {label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
