import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/contexts/AuthContext";
import { Bell, Shield, LogOut, Smartphone } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function SettingsPage() {
  const { user, role, signOut } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  async function handleSignOut() {
    await signOut();
    navigate("/");
  }

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    toast.success("Profile updated successfully!");
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your account</p>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <div className="bg-primary/10 h-24 w-full"></div>
        <CardHeader className="pb-2 pt-0 relative">
          <div className="absolute -top-12 left-6">
            <Avatar className="h-24 w-24 border-4 border-background shadow-md">
              <AvatarImage src="" />
              <AvatarFallback className="text-3xl bg-primary text-primary-foreground">
                {user?.user_metadata?.full_name?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
          </div>
          <div className="mt-14">
            <CardTitle className="text-xl font-bold">
              {user?.user_metadata?.full_name || "Demo User"}
            </CardTitle>
            <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
              <Shield className="h-3 w-3" /> {role?.toUpperCase() || "N/A"}
            </p>
          </div>
        </CardHeader>
        <CardContent className="mt-4">
          <form onSubmit={handleSaveProfile} className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5 sm:col-span-2 md:col-span-1">
              <Label>Full Name</Label>
              <Input defaultValue={user?.user_metadata?.full_name || "Demo User"} className="bg-background" />
            </div>
            <div className="space-y-1.5 sm:col-span-2 md:col-span-1">
              <Label>Role</Label>
              <Input value={role?.toUpperCase() || "N/A"} disabled className="bg-muted text-muted-foreground" />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label>Mobile Number</Label>
              <Input defaultValue={user?.phoneNumber || user?.user_metadata?.phone_number || "+91"} disabled className="bg-muted text-muted-foreground" />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label>Backup Email</Label>
              <Input defaultValue={user?.email || ""} placeholder="Optional email" className="bg-background" />
            </div>
            <div className="sm:col-span-2 mt-2">
              <Button type="submit" className="w-full sm:w-auto px-8 rounded-xl shadow-sm hover:shadow-md transition-all">Save Changes</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2"><Bell className="h-4 w-4 text-primary" /> Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div><p className="text-sm font-medium">Push Notifications</p><p className="text-xs text-muted-foreground">Receive alerts and reminders</p></div>
            <Switch checked={notifications} onCheckedChange={(v) => { setNotifications(v); toast.success(v ? "Notifications enabled" : "Notifications disabled"); }} />
          </div>
          <div className="flex items-center justify-between">
            <div><p className="text-sm font-medium">Dark Mode</p><p className="text-xs text-muted-foreground">Use dark color theme</p></div>
            <Switch checked={darkMode} onCheckedChange={(v) => { setDarkMode(v); document.documentElement.classList.toggle("dark", v); toast.success(v ? "Dark mode enabled" : "Light mode enabled"); }} />
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2"><Shield className="h-4 w-4 text-primary" /> Security</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="rounded-xl border bg-muted/40 p-3 text-sm">
            <div className="flex items-center gap-2 font-medium">
              <Smartphone className="h-4 w-4 text-primary" />
              OTP-based mobile login is enabled
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              This app now signs in with Firebase phone verification instead of email and password.
            </p>
          </div>
          <Button variant="destructive" className="w-full rounded-xl gap-2" onClick={handleSignOut}>
            <LogOut className="h-4 w-4" /> Sign Out
          </Button>
        </CardContent>
      </Card>

      <p className="text-center text-xs text-muted-foreground py-4">Poshan Guardian v1.0 • Made with ❤️ for Anganwadi</p>
    </div>
  );
}
