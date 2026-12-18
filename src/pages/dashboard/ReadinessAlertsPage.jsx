import { AlertTriangle, CheckCircle2, RotateCcw, ShieldCheck } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { useReadyRoute } from '../../context/ReadyRouteContext'
import { RiskBadge, VerificationBadge } from '../../components/common/StatusBadge'

export default function ReadinessAlertsPage() {
  const { t } = useLanguage()
  const {
    hospitals,
    readinessAlert,
    triggerReadinessChange,
    confirmNewDestination,
    resetDemoState,
  } = useReadyRoute()

  const affectedHospital = hospitals.find((h) => h.id === readinessAlert.affectedHospitalId)
  const alternatives = hospitals
    .filter((h) => h.id !== readinessAlert.affectedHospitalId && h.ventilators > 0)
    .sort((a, b) => b.readinessScore - a.readinessScore)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#101C35]">
            {t.dashboard.alerts.title}
          </h1>
          <p className="text-sm text-slate-600 mt-1">{t.dashboard.alerts.subtitle}</p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={triggerReadinessChange}
            className="inline-flex items-center gap-2 rounded-xl bg-[#D92D3F] hover:bg-[#B71F30] text-white px-4 py-2.5 text-xs sm:text-sm font-semibold shadow-sm cursor-pointer"
          >
            <AlertTriangle className="w-4 h-4" />
            {t.dashboard.alerts.simulateBtn}
          </button>
          <button
            type="button"
            onClick={resetDemoState}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[#101C35] px-3.5 py-2.5 text-xs font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t.dashboard.alerts.resetSimBtn}
          </button>
        </div>
      </div>

      {!readinessAlert.active ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center">
          <ShieldCheck className="w-10 h-10 text-[#16A36A] mx-auto" />
          <h2 className="mt-3 font-display text-lg font-bold text-[#101C35]">
            All Monitored Hospitals Operational (Demo)
          </h2>
          <p className="mt-1 text-sm text-slate-600 max-w-md mx-auto">
            Click <strong>{t.dashboard.alerts.simulateBtn}</strong> above to demonstrate a mid-transit ventilator unavailability alert and human-confirmed re-routing.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Alert Banner */}
          <div className="rounded-2xl bg-[#D92D3F] text-white p-5 shadow-md">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 shrink-0 mt-0.5" />
              <div>
                <h2 className="font-display text-lg font-bold">{t.dashboard.alerts.bannerTitle}</h2>
                <p className="text-sm text-white/90 mt-1">{t.dashboard.alerts.bannerDesc}</p>
                <div className="mt-3 flex flex-wrap gap-3 text-xs">
                  <span className="rounded-lg bg-white/15 px-3 py-1.5 font-semibold">
                    {t.dashboard.alerts.affectedHospital}: {affectedHospital?.name}
                  </span>
                  <span className="rounded-lg bg-white/25 px-3 py-1.5 font-bold">
                    {t.dashboard.alerts.affectedResource}: {readinessAlert.affectedResource} → 0 (Unavailable)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {readinessAlert.confirmedNewHospitalId && (
            <div className="rounded-2xl bg-[#16A36A]/10 border border-[#16A36A]/30 p-4 flex items-center gap-3 text-sm font-semibold text-[#101C35]">
              <CheckCircle2 className="w-5 h-5 text-[#16A36A] shrink-0" />
              <span>{t.dashboard.alerts.confirmedBanner}</span>
            </div>
          )}

          {/* Recalculated Alternatives */}
          <div>
            <h3 className="font-display text-base font-bold text-[#101C35] mb-3">
              {t.dashboard.alerts.recalculatedTitle}
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {alternatives.slice(0, 4).map((alt) => {
                const isConfirmed = readinessAlert.confirmedNewHospitalId === alt.id
                return (
                  <div
                    key={alt.id}
                    className={`rounded-2xl border p-5 bg-white flex flex-col justify-between ${
                      isConfirmed ? 'border-[#16A36A] ring-2 ring-[#16A36A]/20' : 'border-slate-200'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-bold text-sm text-[#101C35]">{alt.name}</div>
                          <div className="text-xs text-slate-500">{alt.area}</div>
                        </div>
                        <VerificationBadge status={alt.verificationStatus} />
                      </div>

                      <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                        <div className="rounded-lg bg-slate-50 p-2">
                          <div className="text-slate-500">{t.common.readinessScore}</div>
                          <div className="font-bold text-[#101C35]">{alt.readinessScore}%</div>
                        </div>
                        <div className="rounded-lg bg-slate-50 p-2">
                          <div className="text-slate-500">Ventilators</div>
                          <div className="font-bold text-[#16A36A]">{alt.ventilators}</div>
                        </div>
                        <div className="rounded-lg bg-slate-50 p-2">
                          <div className="text-slate-500">{t.common.eta}</div>
                          <div className="font-bold text-[#101C35]">
                            {alt.etaMins} {t.common.minutes}
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between text-xs">
                        <RiskBadge level={alt.routeRisk} />
                        <span className="text-slate-500">{alt.lastUpdatedMins}m ago</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={isConfirmed}
                      onClick={() => confirmNewDestination(alt.id)}
                      className={`mt-4 w-full rounded-xl py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                        isConfirmed
                          ? 'bg-[#16A36A] text-white'
                          : 'bg-[#101C35] hover:bg-[#1A2B4C] text-white'
                      }`}
                    >
                      {isConfirmed ? t.common.confirmed : t.dashboard.alerts.confirmNewDestBtn}
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
