import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth, type UserRole } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sprout, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const roleLabels: Record<UserRole, string> = {
  parent: "Parent",
  aww: "Anganwadi Worker",
  supervisor: "Supervisor",
  cdpo: "CDPO / DPO",
};

export default function Login() {
  const [searchParams] = useSearchParams();
  const role = (searchParams.get("role") as UserRole) || "parent";
  const navigate = useNavigate();
  const { signIn, signUp, setDemoRole } = useAuth();
  const { toast } = useToast();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (isSignUp) {
        await signUp(email, password, role, fullName);
        toast({ title: "Account created! Check your email to confirm." });
      } else {
        await signIn(email, password);
      }
      navigate(`/${role}/dashboard`);
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  }

  function handleDemo() {
    setDemoRole(role);
    navigate(`/${role}/dashboard`);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-primary/5 to-background">
      <Card className="w-full max-w-sm border-none shadow-md animate-fade-in">
        <CardHeader className="text-center pb-2">
          <button onClick={() => navigate("/role-select")} className="absolute left-4 top-4 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex justify-center mb-2">
            <Sprout className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-lg">{roleLabels[role]} Login</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div className="space-y-1.5">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Enter your name" required />
              </div>
            )}
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
            </div>
            <Button type="submit" className="w-full rounded-xl" disabled={submitting}>
              {submitting ? "Please wait..." : isSignUp ? "Create Account" : "Sign In"}
            </Button>
          </form>
          <div className="mt-3 text-center">
            <button onClick={() => setIsSignUp(!isSignUp)} className="text-xs text-muted-foreground hover:text-foreground">
              {isSignUp ? "Already have an account? Sign in" : "Don't have an account? Sign up"}
            </button>
          </div>
          <div className="mt-4 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-card px-2 text-muted-foreground">or</span>
            </div>
          </div>
          <Button variant="outline" className="w-full mt-4 rounded-xl" onClick={handleDemo}>
            Try Demo Mode
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
