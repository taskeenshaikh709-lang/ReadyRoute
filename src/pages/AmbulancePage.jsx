import { Link } from 'react-router-dom'
import { AlertTriangle, Ambulance, ArrowLeft, CheckCircle2, Navigation, ShieldCheck } from 'lucide-react'
import { MONSOON_ROUTES } from '../data/mockMMRData'
import { useLanguage } from '../context/LanguageContext'
import { useReadyRoute } from '../context/ReadyRouteContext'
import Logo from '../components/common/Logo'
import LanguageSelector from '../components/common/LanguageSelector'
import SimulatedBanner from '../components/common/SimulatedBanner'
import { PriorityBadge, RiskBadge } from '../components/common/StatusBadge'

export default function AmbulancePage() {
  const { t } = useLanguage()
  const {
    hospitals,
    emergencies,
    selectedCaseId,
    selectedRouteId,
    readinessAlert,
    acknowledgeAmbulanceUpdate,
  } = useReadyRoute()

  const activeCase = emergencies.find((e) => e.id === selectedCaseId) || emergencies[0]
  const hospital = hospitals.find((h) => h.id === activeCase?.selectedHospitalId) || hospitals[0]
  const route = MONSOON_ROUTES.find((r) => r.id === selectedRouteId) || MONSOON_ROUTES[1]

  const hasDestChange =
    readinessAlert.active &&
    readinessAlert.confirmedNewHospitalId &&
    !readinessAlert.ambulanceAcknowledged

  return (
    <div className="min-h-screen bg-[#101C35] text-white">
      <header className="border-b border-white/10 px-4 sm:px-6 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to="/">
              <Logo light size="sm" />
            </Link>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10">
              <Ambulance className="w-3.5 h-3.5 text-[#D92D3F]" />
              {activeCase?.ambulanceId}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <LanguageSelector dark compact />
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/15 px-3 py-1.5 text-xs font-semibold text-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {t.nav.dispatcherPortal}
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 sm:p-6 space-y-5">
        <SimulatedBanner compact />

        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">{t.ambulance.title}</h1>
          <p className="text-sm text-slate-300 mt-1">{t.ambulance.subtitle}</p>
        </div>

        {/* Destination Change Notification */}
        {hasDestChange ? (
          <div className="rounded-2xl bg-[#D92D3F] p-5 shadow-lg flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 shrink-0 mt-0.5" />
              <div>
                <div className="font-display font-bold text-lg">{t.ambulance.destChangeTitle}</div>
                <p className="text-sm text-white/90 mt-0.5">{t.ambulance.destChangeDesc}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={acknowledgeAmbulanceUpdate}
              className="rounded-xl bg-white text-[#D92D3F] px-4 py-2.5 text-xs sm:text-sm font-bold cursor-pointer"
            >
              {t.ambulance.acknowledgeBtn}
            </button>
          </div>
        ) : (
          <div className="rounded-2xl bg-[#16A36A]/20 border border-[#16A36A]/40 px-4 py-3 flex items-center gap-2.5 text-sm text-emerald-100">
            <CheckCircle2 className="w-5 h-5 text-[#16A36A] shrink-0" />
            <span>{t.ambulance.noChange}</span>
          </div>
        )}

        {/* High-Contrast Cab Cards */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white text-[#101C35] p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t.ambulance.assignedCase}
              </span>
              <PriorityBadge priority={activeCase?.priority} />
            </div>
            <div className="mt-2 font-mono text-xl font-extrabold">{activeCase?.id}</div>
            <div className="mt-1 text-base font-bold text-[#D92D3F]">{activeCase?.category}</div>
            <div className="mt-2 text-xs text-slate-600">{activeCase?.patientLocation}</div>
          </div>

          <div className="rounded-2xl bg-white text-[#101C35] p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t.ambulance.confirmedDest}
              </span>
              <ShieldCheck className="w-5 h-5 text-[#16A36A]" />
            </div>
            <div className="mt-2 font-display text-xl font-extrabold">{hospital.name}</div>
            <div className="mt-1 text-xs text-slate-600">{hospital.area}</div>
            <div className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#16A36A]/10 text-[#16A36A] px-3 py-1 text-xs font-bold">
              {t.ambulance.preAlertStatus}: {activeCase?.preAlertStatus}
            </div>
          </div>
        </div>

        {/* Route & ETA */}
        <div className="rounded-2xl bg-white/10 border border-white/15 p-6 flex flex-wrap items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
              <Navigation className="w-4 h-4 text-[#16A36A]" />
              {t.ambulance.selectedRoute}
            </div>
            <div className="mt-1.5 font-display text-lg sm:text-xl font-bold">{route.name}</div>
            <div className="mt-2 flex items-center gap-3">
              <RiskBadge level={route.risk} />
              <span className="text-xs text-slate-300">
                {route.distanceKm} {t.common.km}
              </span>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs text-slate-300">{t.ambulance.etaLabel}</div>
            <div className="font-display text-4xl font-extrabold text-[#16A36A]">
              {activeCase?.etaMins} <span className="text-lg font-semibold">{t.common.minutes}</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
