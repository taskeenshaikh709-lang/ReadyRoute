import { useState } from 'react'
import { AlertTriangle, Ambulance, Building2, CloudRain, ShieldCheck } from 'lucide-react'
import { FLOOD_ZONES, MONSOON_ROUTES } from '../../data/mockMMRData'
import { useLanguage } from '../../context/LanguageContext'
import { useReadyRoute } from '../../context/ReadyRouteContext'
import { RiskBadge, VerificationBadge } from '../common/StatusBadge'

export default function MumbaiMMRMap({
  selectedHospitalId,
  onSelectHospital,
  showRoutes = true,
  compact = false,
}) {
  const { t } = useLanguage()
  const { hospitals, ambulances, selectedRouteId, readinessAlert } = useReadyRoute()
  const [hoveredHospital, setHoveredHospital] = useState(null)

  const activeHospital =
    hospitals.find((h) => h.id === (hoveredHospital || selectedHospitalId)) || hospitals[0]

  return (
    <div className="relative rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      {/* Map Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-100 bg-slate-50/70">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#16A36A] animate-pulse" />
          <span className="text-xs sm:text-sm font-semibold text-[#101C35]">
            {t.dashboard.overview.mapTitle}
          </span>
        </div>
        <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#EAF1FA] text-[#101C35]">
          {t.common.simulatedBadge}
        </span>
      </div>

      {/* SVG Map Canvas */}
      <div className={`relative w-full bg-[#E8F0F8] ${compact ? 'h-[300px]' : 'h-[380px] sm:h-[440px]'}`}>
        <svg
          viewBox="0 0 800 520"
          className="w-full h-full object-cover"
          role="img"
          aria-label="Mumbai Metropolitan Region Demonstration Map"
        >
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#CBD5E1" strokeWidth="0.6" strokeOpacity="0.45" />
            </pattern>
          </defs>

          {/* Sea / Creek Background */}
          <rect width="800" height="520" fill="#DCE8F5" />
          <rect width="800" height="520" fill="url(#grid)" />

          {/* Mumbai Peninsula & Suburbs Landmass */}
          <path
            d="M 110 40 L 340 40 L 380 120 L 365 210 L 325 265 L 285 335 L 245 430 L 210 475 L 180 465 L 175 395 L 155 320 L 135 230 L 115 140 Z"
            fill="#F8FAFC"
            stroke="#CBD5E1"
            strokeWidth="2"
          />

          {/* Thane & Mainland */}
          <path
            d="M 340 40 L 660 40 L 680 190 L 450 215 L 405 160 L 380 120 Z"
            fill="#F8FAFC"
            stroke="#CBD5E1"
            strokeWidth="2"
          />

          {/* Navi Mumbai */}
          <path
            d="M 450 225 L 700 215 L 710 470 L 490 465 L 465 370 L 455 290 Z"
            fill="#F8FAFC"
            stroke="#CBD5E1"
            strokeWidth="2"
          />

          {/* Major Arterial Corridors */}
          <g stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="6 4" fill="none" opacity="0.65">
            {/* Western Express Highway */}
            <path d="M 155 60 L 170 185 L 195 270 L 220 380" />
            {/* Eastern Express Highway */}
            <path d="M 430 90 L 390 195 L 320 265 L 265 315 L 235 410" />
            {/* Sion - Panvel Expressway */}
            <path d="M 270 315 L 410 315 L 525 310 L 620 350" />
          </g>

          {/* Geography Labels */}
          <g fill="#64748B" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
            <text x="55" y="290">ARABIAN SEA</text>
            <text x="385" y="285" fontSize="10">THANE CREEK</text>
            <text x="145" y="135" fill="#475569">MUMBAI SUBURBS</text>
            <text x="455" y="105" fill="#475569">THANE</text>
            <text x="540" y="265" fill="#475569">NAVI MUMBAI</text>
            <text x="205" y="455" fill="#475569">SOUTH MUMBAI</text>
          </g>

          {/* Monsoon Routes */}
          {showRoutes &&
            MONSOON_ROUTES.map((route) => {
              const isSelected = route.id === selectedRouteId
              const strokeColor =
                route.risk === 'Elevated' ? '#D92D3F' : isSelected ? '#16A36A' : '#101C35'
              return (
                <path
                  key={route.id}
                  d={route.svgPath}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={isSelected ? 4.5 : 2.5}
                  strokeDasharray={route.risk === 'Elevated' ? '6 5' : isSelected ? 'none' : '4 4'}
                  opacity={isSelected ? 0.95 : 0.6}
                />
              )
            })}

          {/* Flood / Waterlogging Zones */}
          {FLOOD_ZONES.map((fz) => (
            <g key={fz.id} transform={`translate(${fz.coords.x}, ${fz.coords.y})`}>
              <circle
                r={fz.severity === 'High' ? 18 : 13}
                fill={fz.severity === 'High' ? '#D92D3F' : '#E9A23B'}
                fillOpacity="0.18"
                stroke={fz.severity === 'High' ? '#D92D3F' : '#E9A23B'}
                strokeWidth="1.5"
                strokeDasharray="3 2"
              />
              <circle r="4" fill={fz.severity === 'High' ? '#D92D3F' : '#E9A23B'} />
            </g>
          ))}

          {/* Hospital Markers */}
          {hospitals.map((h) => {
            const isSelected = h.id === selectedHospitalId
            const isAffected =
              readinessAlert.active && readinessAlert.affectedHospitalId === h.id && !readinessAlert.confirmedNewHospitalId
            const pinColor = isAffected
              ? '#D92D3F'
              : isSelected
              ? '#16A36A'
              : h.verificationStatus === 'Verified'
              ? '#101C35'
              : h.verificationStatus === 'Pending'
              ? '#E9A23B'
              : '#64748B'

            return (
              <g
                key={h.id}
                transform={`translate(${h.coords.x}, ${h.coords.y})`}
                className="cursor-pointer"
                onClick={() => onSelectHospital?.(h.id)}
                onMouseEnter={() => setHoveredHospital(h.id)}
                onMouseLeave={() => setHoveredHospital(null)}
              >
                {(isSelected || isAffected) && (
                  <circle
                    r="20"
                    fill={isAffected ? '#D92D3F' : '#16A36A'}
                    fillOpacity="0.22"
                    className="animate-pulse"
                  />
                )}
                <circle r="11" fill={pinColor} stroke="#FFFFFF" strokeWidth="2.5" />
                <text
                  textAnchor="middle"
                  dy="4"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="700"
                >
                  H
                </text>
                <g transform="translate(15, -6)">
                  <rect
                    x="0"
                    y="-10"
                    width="138"
                    height="22"
                    rx="6"
                    fill="#FFFFFF"
                    fillOpacity="0.94"
                    stroke={isSelected ? '#16A36A' : '#CBD5E1'}
                    strokeWidth="1"
                  />
                  <text x="7" y="4" fill="#101C35" fontSize="9.5" fontWeight="600">
                    {h.name.replace(' (Demo)', '').slice(0, 20)}
                  </text>
                </g>
              </g>
            )
          })}

          {/* Ambulance Markers */}
          {ambulances.map((amb) => (
            <g key={amb.id} transform={`translate(${amb.coords.x}, ${amb.coords.y})`}>
              <circle r="13" fill="#D92D3F" fillOpacity="0.2" />
              <circle r="8" fill="#D92D3F" stroke="#FFFFFF" strokeWidth="2" />
              <text
                y="-13"
                textAnchor="middle"
                fill="#101C35"
                fontSize="9"
                fontWeight="700"
              >
                {amb.id.replace('AMB-MMR-', 'AMB ')}
              </text>
            </g>
          ))}
        </svg>

        {/* Floating Selected Hospital Card */}
        {!compact && activeHospital && (
          <div className="hidden sm:block absolute bottom-3 left-3 max-w-xs rounded-xl bg-white/95 backdrop-blur border border-slate-200 shadow-lg p-3.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-[#101C35]">{activeHospital.name}</div>
                <div className="text-[11px] text-slate-500">{activeHospital.area}</div>
              </div>
              <VerificationBadge status={activeHospital.verificationStatus} />
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-slate-50 p-1.5">
                <div className="text-[10px] text-slate-500">{t.common.readinessScore}</div>
                <div className="text-sm font-bold text-[#101C35]">{activeHospital.readinessScore}%</div>
              </div>
              <div className="rounded-lg bg-slate-50 p-1.5">
                <div className="text-[10px] text-slate-500">ICU / Vent</div>
                <div className="text-sm font-bold text-[#101C35]">
                  {activeHospital.icuBeds} / {activeHospital.ventilators}
                </div>
              </div>
              <div className="rounded-lg bg-slate-50 p-1.5">
                <div className="text-[10px] text-slate-500">{t.common.eta}</div>
                <div className="text-sm font-bold text-[#101C35]">
                  {activeHospital.etaMins} {t.common.minutes}
                </div>
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px]">
              <RiskBadge level={activeHospital.routeRisk} />
              <span className="text-slate-500">
                {activeHospital.lastUpdatedMins}m ago
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2.5 bg-white border-t border-slate-100 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <Building2 className="w-3.5 h-3.5 text-[#101C35]" />
          {t.dashboard.overview.mapLegendHospital}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#16A36A]" />
          {t.dashboard.overview.mapLegendSelected}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Ambulance className="w-3.5 h-3.5 text-[#D92D3F]" />
          {t.dashboard.overview.mapLegendAmbulance}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CloudRain className="w-3.5 h-3.5 text-[#E9A23B]" />
          {t.dashboard.overview.mapLegendFlood}
        </span>
        {readinessAlert.active && !readinessAlert.confirmedNewHospitalId && (
          <span className="inline-flex items-center gap-1.5 text-[#D92D3F] font-semibold">
            <AlertTriangle className="w-3.5 h-3.5" />
            {t.dashboard.alerts.bannerTitle}
          </span>
        )}
      </div>
    </div>
  )
}
