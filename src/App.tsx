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

// AWW pages
import AWWChildrenPage from "@/pages/aww/ChildrenPage";
import AWWAttendancePage from "@/pages/aww/AttendancePage";
import AWWNutritionPage from "@/pages/aww/NutritionPage";
import AWWEducationPage from "@/pages/aww/EducationPage";
import AWWHealthPage from "@/pages/aww/HealthPage";
import AWWMaternalCarePage from "@/pages/aww/MaternalCarePage";
import AWWCommunityPage from "@/pages/aww/CommunityPage";
import AWWReferralsPage from "@/pages/aww/ReferralsPage";
import AWWMonthlyReportsPage from "@/pages/aww/MonthlyReportsPage";

// Supervisor pages
import CentresPage from "@/pages/supervisor/CentresPage";
import SupervisorChildrenPage from "@/pages/supervisor/ChildrenPage";
import SupervisorAttendancePage from "@/pages/supervisor/AttendancePage";
import SupervisorNutritionPage from "@/pages/supervisor/NutritionPage";
import InspectionsPage from "@/pages/supervisor/InspectionsPage";
import PerformancePage from "@/pages/supervisor/PerformancePage";
import ReviewReportsPage from "@/pages/supervisor/ReviewReportsPage";

// CDPO pages
import AnalyticsPage from "@/pages/cdpo/AnalyticsPage";
import BudgetPage from "@/pages/cdpo/BudgetPage";
import TrainingPage from "@/pages/cdpo/TrainingPage";
import CompliancePage from "@/pages/cdpo/CompliancePage";

// Parent pages
import ParentChildrenPage from "@/pages/parent/ChildrenPage";
import ParentAttendancePage from "@/pages/parent/AttendancePage";
import ParentNutritionPage from "@/pages/parent/NutritionPage";

// Shared pages
import ReportsPage from "@/pages/shared/ReportsPage";
import AlertsPage from "@/pages/shared/AlertsPage";
import FeedbackPage from "@/pages/shared/FeedbackPage";
import SettingsPage from "@/pages/shared/SettingsPage";

const queryClient = new QueryClient();

function ProtectedRoute({ children, allowedRole }: { children: React.ReactNode; allowedRole: string }) {
  const { user, role, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="h-6 w-6 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  if (!user || !role) return <Navigate to="/role-select" replace />;
  if (role !== allowedRole) return <Navigate to={`/${role}/dashboard`} replace />;
  return <AppLayout>{children}</AppLayout>;
}

function P({ children, allowedRole }: { children: React.ReactNode; allowedRole: string }) {
  return <ProtectedRoute allowedRole={allowedRole}>{children}</ProtectedRoute>;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { user, role, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="h-6 w-6 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  if (user && role) return <Navigate to={`/${role}/dashboard`} replace />;
  return <>{children}</>;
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
            <Route path="/role-select" element={<PublicRoute><RoleSelect /></PublicRoute>} />
            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />

            {/* Parent Routes */}
            <Route path="/parent/dashboard" element={<P allowedRole="parent"><ParentDashboard /></P>} />
            <Route path="/parent/children" element={<P allowedRole="parent"><ParentChildrenPage /></P>} />
            <Route path="/parent/health" element={<P allowedRole="parent"><ParentChildrenPage /></P>} />
            <Route path="/parent/attendance" element={<P allowedRole="parent"><ParentAttendancePage /></P>} />
            <Route path="/parent/nutrition" element={<P allowedRole="parent"><ParentNutritionPage /></P>} />
            <Route path="/parent/feedback" element={<P allowedRole="parent"><FeedbackPage /></P>} />
            <Route path="/parent/settings" element={<P allowedRole="parent"><SettingsPage /></P>} />

            {/* AWW Routes */}
            <Route path="/aww/dashboard" element={<P allowedRole="aww"><AWWDashboard /></P>} />
            <Route path="/aww/children" element={<P allowedRole="aww"><AWWChildrenPage /></P>} />
            <Route path="/aww/education" element={<P allowedRole="aww"><AWWEducationPage /></P>} />
            <Route path="/aww/nutrition" element={<P allowedRole="aww"><AWWNutritionPage /></P>} />
            <Route path="/aww/health" element={<P allowedRole="aww"><AWWHealthPage /></P>} />
            <Route path="/aww/maternal" element={<P allowedRole="aww"><AWWMaternalCarePage /></P>} />
            <Route path="/aww/attendance" element={<P allowedRole="aww"><AWWAttendancePage /></P>} />
            <Route path="/aww/community" element={<P allowedRole="aww"><AWWCommunityPage /></P>} />
            <Route path="/aww/referrals" element={<P allowedRole="aww"><AWWReferralsPage /></P>} />
            <Route path="/aww/reports" element={<P allowedRole="aww"><ReportsPage /></P>} />
            <Route path="/aww/monthly-reports" element={<P allowedRole="aww"><AWWMonthlyReportsPage /></P>} />
            <Route path="/aww/settings" element={<P allowedRole="aww"><SettingsPage /></P>} />

            {/* Supervisor Routes */}
            <Route path="/supervisor/dashboard" element={<P allowedRole="supervisor"><SupervisorDashboard /></P>} />
            <Route path="/supervisor/centres" element={<P allowedRole="supervisor"><CentresPage /></P>} />
            <Route path="/supervisor/children" element={<P allowedRole="supervisor"><SupervisorChildrenPage /></P>} />
            <Route path="/supervisor/attendance" element={<P allowedRole="supervisor"><SupervisorAttendancePage /></P>} />
            <Route path="/supervisor/nutrition" element={<P allowedRole="supervisor"><SupervisorNutritionPage /></P>} />
            <Route path="/supervisor/inspections" element={<P allowedRole="supervisor"><InspectionsPage /></P>} />
            <Route path="/supervisor/performance" element={<P allowedRole="supervisor"><PerformancePage /></P>} />
            <Route path="/supervisor/alerts" element={<P allowedRole="supervisor"><AlertsPage /></P>} />
            <Route path="/supervisor/reports" element={<P allowedRole="supervisor"><ReportsPage /></P>} />
            <Route path="/supervisor/review-reports" element={<P allowedRole="supervisor"><ReviewReportsPage /></P>} />
            <Route path="/supervisor/settings" element={<P allowedRole="supervisor"><SettingsPage /></P>} />

            {/* CDPO Routes */}
            <Route path="/cdpo/dashboard" element={<P allowedRole="cdpo"><CDPODashboard /></P>} />
            <Route path="/cdpo/analytics" element={<P allowedRole="cdpo"><AnalyticsPage /></P>} />
            <Route path="/cdpo/budget" element={<P allowedRole="cdpo"><BudgetPage /></P>} />
            <Route path="/cdpo/training" element={<P allowedRole="cdpo"><TrainingPage /></P>} />
            <Route path="/cdpo/compliance" element={<P allowedRole="cdpo"><CompliancePage /></P>} />
            <Route path="/cdpo/reports" element={<P allowedRole="cdpo"><ReportsPage /></P>} />
            <Route path="/cdpo/settings" element={<P allowedRole="cdpo"><SettingsPage /></P>} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
