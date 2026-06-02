import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth, type UserRole } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sprout, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { firebaseAuth } from "@/integrations/firebase/client";
import { RecaptchaVerifier } from "firebase/auth";

const roleLabels: Record<UserRole, string> = {
  parent: "Parent",
  aww: "Anganwadi Worker",
  supervisor: "Supervisor",
  cdpo: "CDPO / DPO",
};

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong.";
}

export default function Login() {
  const [searchParams] = useSearchParams();
  const role = (searchParams.get("role") as UserRole) || "parent";
  const navigate = useNavigate();
  const { sendOtp, verifyOtp, setDemoRole } = useAuth();
  const { toast } = useToast();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [fullName, setFullName] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const recaptchaRef = useRef<RecaptchaVerifier | null>(null);

  useEffect(() => {
    if (!recaptchaRef.current) {
      recaptchaRef.current = new RecaptchaVerifier(firebaseAuth, "recaptcha-container", {
        size: "normal",
      });
      void recaptchaRef.current.render();
    }

    return () => {
      recaptchaRef.current?.clear();
      recaptchaRef.current = null;
    };
  }, []);

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (!recaptchaRef.current) {
        throw new Error("reCAPTCHA is still loading. Please try again.");
      }

      await sendOtp(phoneNumber, recaptchaRef.current);
      setOtpSent(true);
      toast({ title: "OTP sent", description: "Enter the code sent to your mobile number." });
    } catch (err: unknown) {
      toast({ title: "Error", description: getErrorMessage(err), variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleVerifyOtp() {
    setSubmitting(true);
    try {
      const resolvedRole = await verifyOtp(otp, role, fullName);
      toast({ title: "Login successful" });
      navigate(`/${resolvedRole}/dashboard`);
    } catch (err: unknown) {
      toast({ title: "Verification failed", description: getErrorMessage(err), variant: "destructive" });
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
          <CardTitle className="text-lg">{roleLabels[role]} Mobile Login</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Enter your name" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone">Mobile Number</Label>
              <Input
                id="phone"
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="9876543210"
                required
              />
            </div>
            <Button type="submit" className="w-full rounded-xl" disabled={submitting}>
              {submitting ? "Please wait..." : otpSent ? "Resend OTP" : "Send OTP"}
            </Button>
          </form>
          <div id="recaptcha-container" className="mt-4 flex justify-center" />
          {otpSent && (
            <div className="mt-4 space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="otp">OTP</Label>
                <Input
                  id="otp"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit OTP"
                />
              </div>
              <Button className="w-full rounded-xl" disabled={submitting || otp.length < 6} onClick={handleVerifyOtp}>
                {submitting ? "Verifying..." : "Verify OTP"}
              </Button>
            </div>
          )}
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Use your India mobile number. If this is your first login, your selected role will be saved after OTP verification.
          </p>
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
