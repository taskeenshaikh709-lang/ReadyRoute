import { Link } from 'react-router-dom'
import {
  Activity,
  AlertTriangle,
  Ambulance,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Navigation,
  ShieldCheck,
} from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { useReadyRoute } from '../../context/ReadyRouteContext'
import MumbaiMMRMap from '../../components/maps/MumbaiMMRMap'
import { PriorityBadge, VerificationBadge } from '../../components/common/StatusBadge'

export default function DashboardOverview() {
  const { t } = useLanguage()
  const {
    hospitals,
    ambulances,
    emergencies,
    selectedCaseId,
    setSelectedCaseId,
    readinessAlert,
    triggerReadinessChange,
  } = useReadyRoute()

  const activeCase = emergencies.find((e) => e.id === selectedCaseId) || emergencies[0]
  const selectedHospital = hospitals.find((h) => h.id === activeCase?.selectedHospitalId)

  const verifiedCount = hospitals.filter((h) => h.verificationStatus === 'Verified').length
  const availableAmbulances = ambulances.filter((a) => a.status === 'Available').length
  const pendingConfirmations = emergencies.filter((e) => e.preAlertStatus === 'Pending').length
  const criticalAlerts = readinessAlert.active && !readinessAlert.confirmedNewHospitalId ? 1 : 0

  const kpis = [
    {
      label: t.dashboard.kpi.activeEmergencies,
      value: emergencies.length,
      icon: Activity,
      color: 'text-[#D92D3F] bg-[#D92D3F]/10',
    },
    {
      label: t.dashboard.kpi.availableAmbulances,
      value: `${availableAmbulances}/${ambulances.length}`,
      icon: Ambulance,
      color: 'text-[#101C35] bg-[#EAF1FA]',
    },
    {
      label: t.dashboard.kpi.hospitalsMonitored,
      value: hospitals.length,
      icon: Building2,
      color: 'text-[#101C35] bg-[#EAF1FA]',
    },
    {
      label: t.dashboard.kpi.verifiedData,
      value: `${verifiedCount}/${hospitals.length}`,
      icon: ShieldCheck,
      color: 'text-[#16A36A] bg-[#16A36A]/10',
    },
    {
      label: t.dashboard.kpi.pendingConfirmations,
      value: pendingConfirmations,
      icon: Clock,
      color: 'text-[#E9A23B] bg-[#E9A23B]/15',
    },
    {
      label: t.dashboard.kpi.criticalAlerts,
      value: criticalAlerts,
      icon: AlertTriangle,
      color: criticalAlerts > 0 ? 'text-[#D92D3F] bg-[#D92D3F]/15' : 'text-slate-600 bg-slate-100',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Readiness Alert Banner if active */}
      {readinessAlert.active && !readinessAlert.confirmedNewHospitalId && (
        <div className="rounded-2xl bg-[#D92D3F] text-white p-4 sm:p-5 shadow-md flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 shrink-0 mt-0.5" />
            <div>
              <div className="font-display font-bold text-base sm:text-lg">
                {t.dashboard.alerts.bannerTitle}
              </div>
              <p className="text-xs sm:text-sm text-white/90 mt-0.5">{t.dashboard.alerts.bannerDesc}</p>
            </div>
          </div>
          <Link
            to="/dashboard/alerts"
            className="rounded-xl bg-white text-[#D92D3F] px-4 py-2 text-xs sm:text-sm font-bold hover:bg-slate-100 transition-colors"
          >
            {t.dashboard.alerts.confirmNewDestBtn} →
          </Link>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3.5">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon
          return (
            <div
              key={idx}
              className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${kpi.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <div className="font-display text-2xl font-bold text-[#101C35]">{kpi.value}</div>
                <div className="text-xs text-slate-500 mt-0.5 leading-snug">{kpi.label}</div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Main Grid: Active Emergencies + Mumbai MMR Map */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Active Emergency Cases */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#101C35]">
              {t.dashboard.overview.activeCasesTitle}
            </h2>
            <Link
              to="/dashboard/new-emergency"
              className="text-xs font-semibold text-[#D92D3F] hover:underline"
            >
              + {t.dashboard.sidebar.newEmergency}
            </Link>
          </div>

          <div className="space-y-3">
            {emergencies.map((em) => {
              const hosp = hospitals.find((h) => h.id === em.selectedHospitalId)
              const isSelected = em.id === selectedCaseId
              return (
                <button
                  key={em.id}
                  type="button"
                  onClick={() => setSelectedCaseId(em.id)}
                  className={`w-full text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#101C35] bg-white shadow-md ring-1 ring-[#101C35]/10'
                      : 'border-slate-200 bg-white/80 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#101C35]">{em.id}</span>
                    <PriorityBadge priority={em.priority} />
                  </div>
                  <div className="mt-2 font-semibold text-sm text-[#101C35]">{em.category}</div>
                  <div className="mt-1 text-xs text-slate-500">{em.patientLocation}</div>

                  <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">{t.dashboard.overview.ambulanceStatus}:</span>
                      <span className="font-medium text-[#101C35]">{em.ambulanceId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">{t.dashboard.overview.selectedHospital}:</span>
                      <span className="font-medium text-[#101C35] truncate max-w-[160px]">
                        {hosp?.name.replace(' (Demo)', '')}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">{t.dashboard.overview.currentEta}:</span>
                      <span className="font-bold text-[#16A36A]">
                        {em.etaMins} {t.common.minutes}
                      </span>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Quick Action Buttons */}
          <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5">
            <button
              type="button"
              onClick={triggerReadinessChange}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D92D3F] hover:bg-[#B71F30] text-white text-xs sm:text-sm font-semibold py-2.5 px-4 transition-colors cursor-pointer"
            >
              <AlertTriangle className="w-4 h-4" />
              {t.dashboard.overview.simulateChangeBtn}
            </button>

            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/dashboard/hospitals"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-[#101C35] text-xs font-semibold py-2.5 px-3"
              >
                <Building2 className="w-3.5 h-3.5" />
                {t.dashboard.overview.compareHospitalsBtn}
              </Link>
              <Link
                to="/dashboard/routes"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-[#101C35] text-xs font-semibold py-2.5 px-3"
              >
                <Navigation className="w-3.5 h-3.5" />
                {t.dashboard.overview.routeIntelBtn}
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Interactive Mumbai Map + Selected Hospital Summary */}
        <div className="lg:col-span-8 space-y-4">
          <MumbaiMMRMap selectedHospitalId={selectedHospital?.id} />

          {selectedHospital && (
            <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500">
                    {t.dashboard.overview.selectedHospital}
                  </span>
                  <VerificationBadge status={selectedHospital.verificationStatus} />
                </div>
                <div className="mt-1 font-display font-bold text-base text-[#101C35]">
                  {selectedHospital.name}
                </div>
                <div className="text-xs text-slate-500">{selectedHospital.area}</div>
              </div>

              <div className="flex items-center gap-4 text-xs">
                <div className="text-center">
                  <div className="text-slate-500">{t.common.readinessScore}</div>
                  <div className="text-lg font-bold text-[#101C35]">
                    {selectedHospital.readinessScore}%
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-slate-500">ICU / Vent</div>
                  <div className="text-lg font-bold text-[#101C35]">
                    {selectedHospital.icuBeds} / {selectedHospital.ventilators}
                  </div>
                </div>
                <Link
                  to="/dashboard/hospitals"
                  className="inline-flex items-center gap-1 rounded-xl bg-[#EAF1FA] hover:bg-[#DCE7F7] text-[#101C35] font-semibold px-3.5 py-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#16A36A]" />
                  {t.common.viewDetails}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
