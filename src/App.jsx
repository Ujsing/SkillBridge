import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ConfigProvider } from 'antd';

// Layouts
import Layout     from './layout/Layout';
import AuthLayout from './layout/AuthLayout';

// Auth
import LandingPage      from './auth/LandingPage';
import LoginPage        from './auth/LoginPage';
import OTPPage          from './auth/OTPPage';
import ProfileSetupPage from './auth/ProfileSetupPage';

// Dashboard
import DashboardPage from './features/dashboard/DashboardPage';

// Gap Analyser (lives in /pages – keep path as-is)
import GapAnalyser from './pages/GapAnalyser';

// Skills
import ExplorePage    from './features/skills/ExplorePage';
import LessonPage     from './features/skills/LessonPage';
import QuizPage       from './features/skills/QuizPage';
import SkillDetailPage from './features/skills/SkillDetailPage';

// Jobs
import JobMatchPage  from './features/jobs/JobMatchPage';
import JobDetailPage from './features/jobs/JobDetailPage';
import ApplyPage     from './features/jobs/ApplyPage';

// Mentors
import MentorListPage from './features/mentor/MentorListPage';
import MentorBookPage from './features/mentor/MentorBookPage';

// Profile & Settings
import ProfilePage      from './features/profile/ProfilePage';
import CertificatesPage from './features/profile/CertificatesPage';
import SettingsPage     from './features/profile/SettingsPage';

// Payment
import PricingPage from './features/payment/PricingPage';
import PaymentPage from './features/payment/PaymentPage';

// Public
import NotFoundPage   from './features/public/NotFoundPage';
import VerifyCertPage from './features/public/VerifyCertPage';

// Context
import { useApp } from './config/AppContext';

// Ant Design theme
const antdTheme = {
  token: {
    colorPrimary:        '#FF6FA3',
    colorLink:           '#FF6FA3',
    colorLinkHover:      '#e5558a',
    borderRadius:        10,
    fontFamily:          "'Nunito', -apple-system, sans-serif",
    colorBgContainer:    '#FFFFFF',
    colorBorder:         '#D5CFFF',
    colorText:           '#1A1535',
    colorTextSecondary:  '#8E84A8',
    colorTextPlaceholder:'#B8B0D5',
    colorFillAlter:      '#FAF8FF',
    colorBgElevated:     '#FFFFFF',
  },
  components: {
    Button:   { borderRadius: 10, fontWeight: 700 },
    Input:    { borderRadius: 10 },
    Select:   { borderRadius: 10 },
    Modal:    { borderRadius: 20 },
    Progress: { defaultColor: '#FF6FA3' },
    Tabs:     { inkBarColor: '#FF6FA3', itemActiveColor: '#FF6FA3', itemSelectedColor: '#FF6FA3' },
    Switch:   { colorPrimary: '#FF6FA3' },
  },
};

/** Redirects unauthenticated users to /landing */
function PrivateRoute({ children }) {
  const { isAuthenticated } = useApp();
  // During development / demo: allow all access
  // To enforce auth, change `true` to `isAuthenticated`
  return true ? children : <Navigate to="/landing" replace />;
}

export default function App() {
  return (
    <ConfigProvider theme={antdTheme}>
      <BrowserRouter>
        <Routes>

          {/* ── Public / Auth routes ────────────────────── */}
          <Route element={<AuthLayout />}>
            <Route path="/landing" element={<LandingPage />} />
            <Route path="/login"   element={<LoginPage />} />
            <Route path="/otp"     element={<OTPPage />} />
            <Route path="/setup"   element={<ProfileSetupPage />} />
          </Route>

          {/* ── Public utility routes (no sidebar) ──────── */}
          <Route path="/verify-cert/:id" element={<VerifyCertPage />} />

          {/* ── Protected app routes ────────────────────── */}
          <Route
            element={
              <PrivateRoute>
                <Layout />
              </PrivateRoute>
            }
          >
            {/* Dashboard */}
            <Route index                    element={<DashboardPage />} />

            {/* Gap Analyser */}
            <Route path="gap-analyser"      element={<GapAnalyser />} />

            {/* Explore & Courses */}
            <Route path="explore-skills"    element={<ExplorePage />} />
            <Route path="skills/:id"        element={<SkillDetailPage />} />
            <Route path="lesson/:id"        element={<LessonPage />} />
            <Route path="quiz/:id"          element={<QuizPage />} />

            {/* Jobs */}
            <Route path="job-matches"       element={<JobMatchPage />} />
            <Route path="jobs/:id"          element={<JobDetailPage />} />
            <Route path="jobs/:id/apply"    element={<ApplyPage />} />

            {/* Mentors */}
            <Route path="mentors"           element={<MentorListPage />} />
            <Route path="mentors/:id"       element={<MentorBookPage />} />

            {/* Profile & Settings */}
            <Route path="profile"           element={<ProfilePage />} />
            <Route path="certificates"      element={<CertificatesPage />} />
            <Route path="settings"          element={<SettingsPage />} />

            {/* Leaderboard placeholder */}
            <Route path="leader-board"      element={<Navigate to="/" replace />} />

            {/* Pricing & Payment */}
            <Route path="pricing"           element={<PricingPage />} />
            <Route path="payment/:planId"   element={<PaymentPage />} />
          </Route>

          {/* ── 404 ─────────────────────────────────────── */}
          <Route path="*" element={<NotFoundPage />} />

        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
}