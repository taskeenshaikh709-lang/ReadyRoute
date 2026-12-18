import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import {
  Activity,
  AlertTriangle,
  Ambulance,
  Bell,
  Building2,
  History,
  LayoutDashboard,
  Menu,
  Navigation,
  PlusCircle,
  Search,
  Settings,
  User,
  X,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useReadyRoute } from '../context/ReadyRouteContext'
import Logo from '../components/common/Logo'
import LanguageSelector from '../components/common/LanguageSelector'
import SimulatedBanner from '../components/common/SimulatedBanner'
import LogoutButton from '../components/common/LogoutButton'

export default function DashboardLayout() {
  const { t } = useLanguage()
  const { readinessAlert, demoUser } = useReadyRoute()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const navItems = [
    { to: '/dashboard', label: t.dashboard.sidebar.overview, icon: LayoutDashboard, end: true },
    { to: '/dashboard/new-emergency', label: t.dashboard.sidebar.newEmergency, icon: PlusCircle },
    { to: '/dashboard/active', label: t.dashboard.sidebar.activeEmergencies, icon: Activity },
    { to: '/dashboard/hospitals', label: t.dashboard.sidebar.hospitalNetwork, icon: Building2 },
    { to: '/dashboard/routes', label: t.dashboard.sidebar.routeIntelligence, icon: Navigation },
    {
      to: '/dashboard/alerts',
      label: t.dashboard.sidebar.alerts,
      icon: AlertTriangle,
      badge: readinessAlert.active && !readinessAlert.confirmedNewHospitalId ? '1' : null,
    },
    { to: '/dashboard/history', label: t.dashboard.sidebar.history, icon: History },
    { to: '/dashboard/settings', label: t.dashboard.sidebar.settings, icon: Settings },
  ]

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#101C35] text-white p-4">
      <div>
        <div className="flex items-center justify-between px-2 py-2">
          <Link to="/" onClick={() => setSidebarOpen(false)}>
            <Logo light size="sm" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:bg-white/10"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 px-2">
          <div className="rounded-xl bg-white/10 px-3 py-2 text-xs font-medium text-slate-200">
            {t.dashboard.topBar.roleBadge}
          </div>
        </div>

        <nav className="mt-5 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#D92D3F] text-white shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.badge && (
                  <span className="rounded-full bg-white text-[#D92D3F] px-2 py-0.5 text-[10px] font-bold">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            )
          })}
        </nav>
      </div>

      {/* Role Switcher Links */}
      <div className="pt-4 border-t border-white/10 space-y-1.5">
        <Link
          to="/hospital-admin"
          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
        >
          <Building2 className="w-4 h-4" />
          {t.nav.hospitalAdmin}
        </Link>
        <Link
          to="/ambulance"
          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
        >
          <Ambulance className="w-4 h-4" />
          {t.nav.ambulanceTeam}
        </Link>
        <div className="pt-2">
          <LogoutButton className="w-full justify-start text-slate-200 hover:bg-white/10" />
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8ECFA] via-[#EEF1FB] to-[#F8F9FC] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#101C35]/60 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10">{sidebarContent}</div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-xl border border-slate-200 text-[#101C35]"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="relative max-w-md w-full hidden sm:block">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.common.searchPlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2 text-xs sm:text-sm focus:bg-white focus:border-[#101C35] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3">
              <LanguageSelector compact />

              <Link
                to="/dashboard/alerts"
                className="relative p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
                aria-label={t.dashboard.topBar.notifications}
              >
                <Bell className="w-4 h-4" />
                {readinessAlert.active && !readinessAlert.confirmedNewHospitalId && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#D92D3F]" />
                )}
              </Link>

              <div className="hidden sm:flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5">
                <User className="w-4 h-4 text-[#101C35]" />
                <span className="text-xs font-semibold text-[#101C35]">
                  {demoUser?.name || t.dashboard.topBar.profile}
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 space-y-5 max-w-[1440px] w-full mx-auto">
          <SimulatedBanner compact />
          <Outlet context={{ searchQuery }} />
        </main>
      </div>
    </div>
  )
}
