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
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-primary/10 via-background to-accent/30">
      <div className={`flex flex-col items-center gap-4 transition-all duration-700 ${show ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}>
        <div className="rounded-full bg-primary/15 p-6 animate-scale-in">
          <Sprout className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-3xl font-extrabold text-foreground tracking-tight">
          Poshan Guardian
        </h1>
        <p className="text-muted-foreground text-sm text-center max-w-[240px]">
          Smart Child Nutrition & Growth Monitoring
        </p>
        <div className="mt-8 flex gap-1">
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
