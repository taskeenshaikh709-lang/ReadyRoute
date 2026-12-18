import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import { ReadyRouteProvider } from './context/ReadyRouteContext'
import LanguageModal from './components/common/LanguageModal'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import DashboardLayout from './layouts/DashboardLayout'
import DashboardOverview from './pages/dashboard/DashboardOverview'
import NewEmergencyPage from './pages/dashboard/NewEmergencyPage'
import HospitalComparisonPage from './pages/dashboard/HospitalComparisonPage'
import RouteIntelligencePage from './pages/dashboard/RouteIntelligencePage'
import ReadinessAlertsPage from './pages/dashboard/ReadinessAlertsPage'
import HistoryPage from './pages/dashboard/HistoryPage'
import SettingsPage from './pages/dashboard/SettingsPage'
import HospitalAdminPage from './pages/HospitalAdminPage'
import AmbulancePage from './pages/AmbulancePage'
import PatientPage from './pages/PatientPage'

export default function App() {
  return (
    <LanguageProvider>
      <ReadyRouteProvider>
        <BrowserRouter>
          <LanguageModal />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<DashboardOverview />} />
              <Route path="new-emergency" element={<NewEmergencyPage />} />
              <Route path="active" element={<DashboardOverview />} />
              <Route path="hospitals" element={<HospitalComparisonPage />} />
              <Route path="routes" element={<RouteIntelligencePage />} />
              <Route path="alerts" element={<ReadinessAlertsPage />} />
              <Route path="history" element={<HistoryPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route>

            <Route path="/hospital-admin" element={<HospitalAdminPage />} />
            <Route path="/ambulance" element={<AmbulancePage />} />
            <Route path="/patient" element={<PatientPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ReadyRouteProvider>
    </LanguageProvider>
  )
}
