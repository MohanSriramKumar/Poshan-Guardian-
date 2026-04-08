import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sprout } from "lucide-react";

export default function Splash() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
    const timer = setTimeout(() => navigate("/role-select"), 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-accent via-accent/80 to-secondary/60">
      <div className={`flex flex-col items-center gap-5 transition-all duration-700 ${show ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}>
        <div className="rounded-2xl bg-primary/20 p-6 animate-scale-in backdrop-blur-sm">
          <Sprout className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-3xl font-extrabold text-accent-foreground tracking-tight">
          Poshan Guardian
        </h1>
        <p className="text-accent-foreground/70 text-sm text-center max-w-[260px]">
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
