import { useAuth, type UserRole } from "@/contexts/AuthContext";
import { useNavigate, useLocation, Link } from "react-router-dom";
import PoshanAssistant from "@/components/PoshanAssistant";
import {
  LayoutDashboard, Users, CalendarCheck, Apple, FileText, Bell, MessageSquare, Settings, LogOut,
  Sprout, HeartPulse, Baby, BookOpen, Home, MapPin, AlertTriangle, Building2, BarChart3,
  Wallet, GraduationCap, Shield, ClipboardList, Camera, Eye,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type NavItem = { label: string; icon: React.ComponentType<any>; path: string };

const awwNav: NavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, path: "dashboard" },
  { label: "Children", icon: Baby, path: "children" },
  { label: "Education", icon: BookOpen, path: "education" },
  { label: "Nutrition", icon: Apple, path: "nutrition" },
  { label: "Health", icon: HeartPulse, path: "health" },
  { label: "Maternal Care", icon: Users, path: "maternal" },
  { label: "Attendance", icon: CalendarCheck, path: "attendance" },
  { label: "Community", icon: Home, path: "community" },
  { label: "Referrals", icon: AlertTriangle, path: "referrals" },
  { label: "Reports", icon: FileText, path: "reports" },
  { label: "Monthly Tasks", icon: Camera, path: "monthly-reports" },
  { label: "Settings", icon: Settings, path: "settings" },
];

const supervisorNav: NavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, path: "dashboard" },
  { label: "Centres", icon: Building2, path: "centres" },
  { label: "Children", icon: Baby, path: "children" },
  { label: "Attendance", icon: CalendarCheck, path: "attendance" },
  { label: "Nutrition", icon: Apple, path: "nutrition" },
  { label: "Inspections", icon: ClipboardList, path: "inspections" },
  { label: "Performance", icon: BarChart3, path: "performance" },
  { label: "Alerts", icon: Bell, path: "alerts" },
  { label: "Reports", icon: FileText, path: "reports" },
  { label: "Review Reports", icon: Eye, path: "review-reports" },
  { label: "Settings", icon: Settings, path: "settings" },
];

const cdpoNav: NavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, path: "dashboard" },
  { label: "Analytics", icon: BarChart3, path: "analytics" },
  { label: "Budget", icon: Wallet, path: "budget" },
  { label: "Training", icon: GraduationCap, path: "training" },
  { label: "Compliance", icon: Shield, path: "compliance" },
  { label: "Reports", icon: FileText, path: "reports" },
  { label: "Settings", icon: Settings, path: "settings" },
];

const parentNav: NavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, path: "dashboard" },
  { label: "My Child", icon: Baby, path: "children" },
  { label: "Health", icon: HeartPulse, path: "health" },
  { label: "Attendance", icon: CalendarCheck, path: "attendance" },
  { label: "Nutrition", icon: Apple, path: "nutrition" },
  { label: "Feedback", icon: MessageSquare, path: "feedback" },
  { label: "Settings", icon: Settings, path: "settings" },
];

function getNavForRole(role: UserRole | null): NavItem[] {
  switch (role) {
    case "aww": return awwNav;
    case "supervisor": return supervisorNav;
    case "cdpo": return cdpoNav;
    case "parent": return parentNav;
    default: return parentNav;
  }
}

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const { role, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const basePath = `/${role}`;
  const navItems = getNavForRole(role);

  async function handleSignOut() {
    await signOut();
    navigate("/");
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* Desktop Sidebar — Dark Navy */}
      <aside className="hidden md:flex md:flex-col w-60 bg-sidebar text-sidebar-foreground p-4 gap-0.5">
        <div className="flex items-center gap-2.5 px-3 mb-6 mt-2">
          <div className="rounded-lg bg-sidebar-primary/20 p-1.5">
            <Sprout className="h-5 w-5 text-sidebar-primary" />
          </div>
          <div>
            <span className="font-bold text-sm text-sidebar-foreground">Poshan Guardian</span>
            <p className="text-[10px] text-sidebar-foreground/60 capitalize">{role} Portal</p>
          </div>
        </div>
        
        {navItems.map(({ label, icon: Icon, path }) => {
          const fullPath = `${basePath}/${path}`;
          const active = location.pathname === fullPath;
          return (
            <Link
              key={path}
              to={fullPath}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-md"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </Link>
          );
        })}
        <div className="mt-auto pt-4 border-t border-sidebar-border">
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start gap-2 text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={handleSignOut}
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 pb-20 md:pb-0 overflow-auto">
        <div className="p-4 md:p-6 max-w-6xl mx-auto">{children}</div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-card border-t flex justify-around items-center py-2 z-50 shadow-lg">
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
      {(role === "cdpo" || role === "supervisor") && <PoshanAssistant />}
    </div>
  );
}
