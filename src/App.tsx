import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import AppLayout from "@/components/layout/AppLayout";
import Splash from "@/pages/Splash";
import RoleSelect from "@/pages/RoleSelect";
import Login from "@/pages/Login";
import NotFound from "@/pages/NotFound";

// Dashboards
import ParentDashboard from "@/pages/parent/ParentDashboard";
import AWWDashboard from "@/pages/aww/AWWDashboard";
import SupervisorDashboard from "@/pages/supervisor/SupervisorDashboard";
import CDPODashboard from "@/pages/cdpo/CDPODashboard";

// Parent pages
import ParentChildrenPage from "@/pages/parent/ChildrenPage";
import ParentAttendancePage from "@/pages/parent/AttendancePage";
import ParentNutritionPage from "@/pages/parent/NutritionPage";

// AWW pages
import AWWChildrenPage from "@/pages/aww/ChildrenPage";
import AWWAttendancePage from "@/pages/aww/AttendancePage";
import AWWNutritionPage from "@/pages/aww/NutritionPage";

// Supervisor pages
import SupervisorChildrenPage from "@/pages/supervisor/ChildrenPage";
import SupervisorAttendancePage from "@/pages/supervisor/AttendancePage";
import SupervisorNutritionPage from "@/pages/supervisor/NutritionPage";

// CDPO pages
import CDPOChildrenPage from "@/pages/cdpo/ChildrenPage";
import CDPOAttendancePage from "@/pages/cdpo/AttendancePage";
import CDPONutritionPage from "@/pages/cdpo/NutritionPage";

// Shared pages
import ReportsPage from "@/pages/shared/ReportsPage";
import AlertsPage from "@/pages/shared/AlertsPage";
import FeedbackPage from "@/pages/shared/FeedbackPage";
import SettingsPage from "@/pages/shared/SettingsPage";

const queryClient = new QueryClient();

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { role, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="h-6 w-6 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  if (!role) return <Navigate to="/role-select" replace />;
  return <AppLayout>{children}</AppLayout>;
}

function P({ children }: { children: React.ReactNode }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Splash />} />
            <Route path="/role-select" element={<RoleSelect />} />
            <Route path="/login" element={<Login />} />

            {/* Parent Routes */}
            <Route path="/parent/dashboard" element={<P><ParentDashboard /></P>} />
            <Route path="/parent/children" element={<P><ParentChildrenPage /></P>} />
            <Route path="/parent/attendance" element={<P><ParentAttendancePage /></P>} />
            <Route path="/parent/nutrition" element={<P><ParentNutritionPage /></P>} />
            <Route path="/parent/reports" element={<P><ReportsPage /></P>} />
            <Route path="/parent/alerts" element={<P><AlertsPage /></P>} />
            <Route path="/parent/feedback" element={<P><FeedbackPage /></P>} />
            <Route path="/parent/settings" element={<P><SettingsPage /></P>} />

            {/* AWW Routes */}
            <Route path="/aww/dashboard" element={<P><AWWDashboard /></P>} />
            <Route path="/aww/children" element={<P><AWWChildrenPage /></P>} />
            <Route path="/aww/attendance" element={<P><AWWAttendancePage /></P>} />
            <Route path="/aww/nutrition" element={<P><AWWNutritionPage /></P>} />
            <Route path="/aww/reports" element={<P><ReportsPage /></P>} />
            <Route path="/aww/alerts" element={<P><AlertsPage /></P>} />
            <Route path="/aww/feedback" element={<P><FeedbackPage /></P>} />
            <Route path="/aww/settings" element={<P><SettingsPage /></P>} />

            {/* Supervisor Routes */}
            <Route path="/supervisor/dashboard" element={<P><SupervisorDashboard /></P>} />
            <Route path="/supervisor/children" element={<P><SupervisorChildrenPage /></P>} />
            <Route path="/supervisor/attendance" element={<P><SupervisorAttendancePage /></P>} />
            <Route path="/supervisor/nutrition" element={<P><SupervisorNutritionPage /></P>} />
            <Route path="/supervisor/reports" element={<P><ReportsPage /></P>} />
            <Route path="/supervisor/alerts" element={<P><AlertsPage /></P>} />
            <Route path="/supervisor/feedback" element={<P><FeedbackPage /></P>} />
            <Route path="/supervisor/settings" element={<P><SettingsPage /></P>} />

            {/* CDPO Routes */}
            <Route path="/cdpo/dashboard" element={<P><CDPODashboard /></P>} />
            <Route path="/cdpo/children" element={<P><CDPOChildrenPage /></P>} />
            <Route path="/cdpo/attendance" element={<P><CDPOAttendancePage /></P>} />
            <Route path="/cdpo/nutrition" element={<P><CDPONutritionPage /></P>} />
            <Route path="/cdpo/reports" element={<P><ReportsPage /></P>} />
            <Route path="/cdpo/alerts" element={<P><AlertsPage /></P>} />
            <Route path="/cdpo/feedback" element={<P><FeedbackPage /></P>} />
            <Route path="/cdpo/settings" element={<P><SettingsPage /></P>} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
