import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/contexts/AuthContext";
import { Settings, User, Bell, Shield, LogOut, KeyRound } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function SettingsPage() {
  const { user, role, signOut } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);

  async function handleSignOut() {
    await signOut();
    navigate("/");
  }

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    toast.success("Profile updated successfully!");
  }

  function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    setPasswordOpen(false);
    toast.success("Password changed successfully!");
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
              <Label>Email Address</Label>
              <Input defaultValue={user?.email || "demo@example.com"} disabled className="bg-muted text-muted-foreground" />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label>Phone Number</Label>
              <Input placeholder="+91 XXXXX XXXXX" className="bg-background" />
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
          <Dialog open={passwordOpen} onOpenChange={setPasswordOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="w-full rounded-xl justify-start gap-2">
                <KeyRound className="h-4 w-4" /> Change Password
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-sm">
              <DialogHeader><DialogTitle>Change Password</DialogTitle></DialogHeader>
              <form onSubmit={handleChangePassword} className="space-y-3">
                <div className="space-y-1.5"><Label>Current Password</Label><Input type="password" placeholder="••••••••" required /></div>
                <div className="space-y-1.5"><Label>New Password</Label><Input type="password" placeholder="••••••••" required /></div>
                <div className="space-y-1.5"><Label>Confirm New Password</Label><Input type="password" placeholder="••••••••" required /></div>
                <Button type="submit" className="w-full rounded-xl">Update Password</Button>
              </form>
            </DialogContent>
          </Dialog>
          <Button variant="destructive" className="w-full rounded-xl gap-2" onClick={handleSignOut}>
            <LogOut className="h-4 w-4" /> Sign Out
          </Button>
        </CardContent>
      </Card>

      <p className="text-center text-xs text-muted-foreground py-4">Poshan Guardian v1.0 • Made with ❤️ for Anganwadi</p>
    </div>
  );
}
