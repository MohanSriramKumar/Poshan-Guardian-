import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sprout } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function Splash() {
  const navigate = useNavigate();
  const { user, role, loading } = useAuth();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (loading) return;

    setShow(true);
    const targetPath = user && role ? `/${role}/dashboard` : "/role-select";
    const timer = setTimeout(() => navigate(targetPath), 2500);
    return () => clearTimeout(timer);
  }, [loading, navigate, role, user]);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-100 via-cyan-100 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="absolute h-72 w-72 rounded-full bg-primary/20 blur-3xl animate-pulse" />
      <div className="absolute h-56 w-56 rounded-full bg-secondary/25 blur-3xl animate-pulse [animation-delay:500ms]" />
      <div className={`relative z-10 flex flex-col items-center gap-5 transition-all duration-700 ${show ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}>
        <div className="relative rounded-3xl bg-white/60 p-6 shadow-xl backdrop-blur-md dark:bg-slate-900/50">
          <div className="absolute inset-0 rounded-3xl border border-primary/20 animate-ping" />
          <Sprout className="relative h-16 w-16 text-primary animate-bounce" />
        </div>
        <h1 className="text-3xl font-extrabold text-foreground tracking-tight">
          Poshan Guardian
        </h1>
        <p className="text-muted-foreground text-sm text-center max-w-[260px]">
          Empowering Anganwadi — Nourishing India's Future
        </p>
        <div className="mt-8 flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-2 w-2 rounded-full bg-primary animate-pulse"
              style={{ animationDelay: `${i * 0.3}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
