import { CheckCircle2, CloudRain, ShieldAlert } from 'lucide-react'
import { FLOOD_ZONES, MONSOON_ROUTES } from '../../data/mockMMRData'
import { useLanguage } from '../../context/LanguageContext'
import { useReadyRoute } from '../../context/ReadyRouteContext'
import MumbaiMMRMap from '../../components/maps/MumbaiMMRMap'
import { RiskBadge } from '../../components/common/StatusBadge'

export default function RouteIntelligencePage() {
  const { t } = useLanguage()
  const { selectedRouteId, setSelectedRouteId } = useReadyRoute()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#101C35]">
          {t.dashboard.routes.title}
        </h1>
        <p className="text-sm text-slate-600 mt-1">{t.dashboard.routes.subtitle}</p>
      </div>

      {/* Large Map */}
      <MumbaiMMRMap selectedHospitalId="hosp-sahyadri" showRoutes />

      {/* Route Comparison Cards */}
      <div className="grid lg:grid-cols-3 gap-5">
        {MONSOON_ROUTES.map((route) => {
          const isSelected = route.id === selectedRouteId
          const badgeLabel =
            route.badgeType === 'lowestEta'
              ? t.dashboard.routes.lowestEtaBadge
              : route.badgeType === 'lowerRisk'
              ? t.dashboard.routes.lowerRiskBadge
              : t.dashboard.routes.altRouteBadge

          return (
            <div
              key={route.id}
              className={`rounded-2xl border p-5 flex flex-col justify-between transition-all ${
                isSelected
                  ? 'border-[#101C35] bg-white shadow-md ring-1 ring-[#101C35]/10'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                      route.badgeType === 'lowerRisk'
                        ? 'bg-[#16A36A]/10 text-[#16A36A]'
                        : route.badgeType === 'lowestEta'
                        ? 'bg-[#E9A23B]/15 text-[#9A600C]'
                        : 'bg-[#EAF1FA] text-[#101C35]'
                    }`}
                  >
                    {badgeLabel}
                  </span>
                  <RiskBadge level={route.risk} />
                </div>

                <h2 className="mt-3 font-display font-bold text-base text-[#101C35]">
                  {route.name}
                </h2>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{route.summary}</p>

                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-slate-50 p-2">
                    <div className="text-[10px] text-slate-500">{t.common.eta}</div>
                    <div className="text-base font-bold text-[#101C35]">
                      {route.etaMins} {t.common.minutes}
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-2">
                    <div className="text-[10px] text-slate-500">{t.common.distance}</div>
                    <div className="text-base font-bold text-[#101C35]">
                      {route.distanceKm} {t.common.km}
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-2">
                    <div className="text-[10px] text-slate-500">{t.common.waterlogging}</div>
                    <div className="text-xs font-bold text-[#101C35] mt-1">
                      {route.waterlogging}
                    </div>
                  </div>
                </div>

                <div className="mt-3 text-xs text-slate-600 space-y-1">
                  <div>
                    <span className="font-semibold text-[#101C35]">{t.common.traffic}: </span>
                    {route.traffic}
                  </div>
                  <div>
                    <span className="font-semibold text-[#101C35]">Road Status: </span>
                    {route.roadClosures}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedRouteId(route.id)}
                className={`mt-5 w-full rounded-xl py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#16A36A] text-white'
                    : 'bg-[#101C35] hover:bg-[#1A2B4C] text-white'
                }`}
              >
                {isSelected ? (
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    {t.dashboard.routes.selectedRouteBadge}
                  </span>
                ) : (
                  t.dashboard.routes.selectRouteBtn
                )}
              </button>
            </div>
          )
        })}
      </div>

      {/* Why Safer & Active Flood Zones */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="rounded-2xl bg-[#EAF1FA] border border-[#101C35]/10 p-5">
          <div className="flex items-center gap-2 font-display font-bold text-base text-[#101C35]">
            <CloudRain className="w-5 h-5 text-[#101C35]" />
            {t.dashboard.routes.whySaferTitle}
          </div>
          <p className="mt-2 text-sm text-slate-700 leading-relaxed">
            {t.dashboard.routes.whySaferDesc}
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5">
          <div className="flex items-center gap-2 font-display font-bold text-base text-[#101C35]">
            <ShieldAlert className="w-5 h-5 text-[#D92D3F]" />
            {t.dashboard.routes.floodZonesTitle}
          </div>
          <div className="mt-3 space-y-2">
            {FLOOD_ZONES.map((fz) => (
              <div
                key={fz.id}
                className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-xs"
              >
                <div>
                  <div className="font-semibold text-[#101C35]">{fz.name}</div>
                  <div className="text-slate-500">{fz.status}</div>
                </div>
                <RiskBadge level={fz.severity} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
