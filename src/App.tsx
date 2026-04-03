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
import ParentDashboard from "@/pages/parent/ParentDashboard";
import AWWDashboard from "@/pages/aww/AWWDashboard";
import SupervisorDashboard from "@/pages/supervisor/SupervisorDashboard";
import CDPODashboard from "@/pages/cdpo/CDPODashboard";
import PlaceholderPage from "@/pages/PlaceholderPage";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { role, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="h-6 w-6 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  if (!role) return <Navigate to="/role-select" replace />;
  return <AppLayout>{children}</AppLayout>;
}

const placeholders = ["children", "attendance", "nutrition", "reports", "alerts", "feedback", "settings"];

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
            <Route path="/parent/dashboard" element={<ProtectedRoute><ParentDashboard /></ProtectedRoute>} />
            {placeholders.map((p) => (
              <Route key={`parent-${p}`} path={`/parent/${p}`} element={<ProtectedRoute><PlaceholderPage title={p.charAt(0).toUpperCase() + p.slice(1)} /></ProtectedRoute>} />
            ))}

            {/* AWW Routes */}
            <Route path="/aww/dashboard" element={<ProtectedRoute><AWWDashboard /></ProtectedRoute>} />
            {placeholders.map((p) => (
              <Route key={`aww-${p}`} path={`/aww/${p}`} element={<ProtectedRoute><PlaceholderPage title={p.charAt(0).toUpperCase() + p.slice(1)} /></ProtectedRoute>} />
            ))}

            {/* Supervisor Routes */}
            <Route path="/supervisor/dashboard" element={<ProtectedRoute><SupervisorDashboard /></ProtectedRoute>} />
            {placeholders.map((p) => (
              <Route key={`supervisor-${p}`} path={`/supervisor/${p}`} element={<ProtectedRoute><PlaceholderPage title={p.charAt(0).toUpperCase() + p.slice(1)} /></ProtectedRoute>} />
            ))}

            {/* CDPO Routes */}
            <Route path="/cdpo/dashboard" element={<ProtectedRoute><CDPODashboard /></ProtectedRoute>} />
            {placeholders.map((p) => (
              <Route key={`cdpo-${p}`} path={`/cdpo/${p}`} element={<ProtectedRoute><PlaceholderPage title={p.charAt(0).toUpperCase() + p.slice(1)} /></ProtectedRoute>} />
            ))}

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
