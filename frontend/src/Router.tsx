import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import { AppLayout } from './layouts/AppLayout';
import { AuthLayout } from './layouts/AuthLayout';
import { LandingPage } from './pages/landing/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { VitalsPage } from './pages/vitals/VitalsPage';
import { NutritionPage } from './pages/nutrition/NutritionPage';
import { MindPage } from './pages/mind/MindPage';
import { RewardsPage } from './pages/rewards/RewardsPage';
import { ProfilePage } from './pages/profile/ProfilePage';
import { DoctorsPage } from './pages/doctors/DoctorsPage';
import { OnboardingPage } from './pages/onboarding/OnboardingPage';

function Protected({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div className="flex h-screen items-center justify-center text-[var(--text-2)]">Loading…</div>;
  return user ? <>{children}</> : <Navigate to="/login" replace />;
}

function Guest({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  if (isLoading) return null;
  return user ? <Navigate to="/dashboard" replace /> : <>{children}</>;
}

export function AppRouter() {
  return (
    <Routes>
      {/* Landing page — public, first page */}
      <Route path="/" element={<LandingPage />} />

      {/* Auth pages */}
      <Route element={<AuthLayout />}>
        <Route path="/login"           element={<Guest><LoginPage /></Guest>} />
        <Route path="/register"        element={<Guest><RegisterPage /></Guest>} />
        <Route path="/forgot-password" element={<Guest><ForgotPasswordPage /></Guest>} />
      </Route>

      {/* Onboarding — authenticated but no sidebar */}
      <Route path="/onboarding" element={<Protected><OnboardingPage /></Protected>} />

      {/* Authenticated app */}
      <Route element={<Protected><AppLayout /></Protected>}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/vitals"    element={<VitalsPage />} />
        <Route path="/nutrition" element={<NutritionPage />} />
        <Route path="/mind"      element={<MindPage />} />
        <Route path="/rewards"   element={<RewardsPage />} />
        <Route path="/profile"   element={<ProfilePage />} />
        <Route path="/doctors"   element={<DoctorsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
