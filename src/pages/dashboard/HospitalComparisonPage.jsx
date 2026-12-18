import { useState } from 'react'
import { CheckCircle2, Info } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { useReadyRoute } from '../../context/ReadyRouteContext'
import { RiskBadge, VerificationBadge } from '../../components/common/StatusBadge'

export default function HospitalComparisonPage() {
  const { t } = useLanguage()
  const { hospitals } = useReadyRoute()
  const [filterVerified, setFilterVerified] = useState(false)
  const [sortBy, setSortBy] = useState('score')
  const [selectedId, setSelectedId] = useState(hospitals[0].id)

  const filtered = hospitals
    .filter((h) => (!filterVerified ? true : h.verificationStatus === 'Verified'))
    .sort((a, b) => (sortBy === 'score' ? b.readinessScore - a.readinessScore : a.etaMins - b.etaMins))

  const selectedHospital = hospitals.find((h) => h.id === selectedId) || hospitals[0]

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#101C35]">
            {t.dashboard.comparison.title}
          </h1>
          <p className="text-sm text-slate-600 mt-1">{t.dashboard.comparison.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFilterVerified((v) => !v)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold border cursor-pointer ${
              filterVerified
                ? 'bg-[#101C35] text-white border-[#101C35]'
                : 'bg-white text-[#101C35] border-slate-200'
            }`}
          >
            {filterVerified ? t.dashboard.comparison.filterVerified : t.dashboard.comparison.filterAll}
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#101C35]"
          >
            <option value="score">{t.dashboard.comparison.sortByScore}</option>
            <option value="eta">{t.dashboard.comparison.sortByEta}</option>
          </select>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="rounded-2xl bg-white border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4">{t.dashboard.comparison.cols.hospital}</th>
                <th className="py-3.5 px-3">{t.dashboard.comparison.cols.suitability}</th>
                <th className="py-3.5 px-3">{t.dashboard.comparison.cols.score}</th>
                <th className="py-3.5 px-3">{t.dashboard.comparison.cols.verification}</th>
                <th className="py-3.5 px-3">{t.dashboard.comparison.cols.icu}</th>
                <th className="py-3.5 px-3">{t.dashboard.comparison.cols.ventilator}</th>
                <th className="py-3.5 px-3">{t.dashboard.comparison.cols.updated}</th>
                <th className="py-3.5 px-3">{t.dashboard.comparison.cols.eta}</th>
                <th className="py-3.5 px-4">{t.dashboard.comparison.cols.risk}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
              {filtered.map((h) => {
                const isSelected = h.id === selectedId
                return (
                  <tr
                    key={h.id}
                    onClick={() => setSelectedId(h.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-[#EAF1FA]/60' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[#101C35]">{h.name}</div>
                      <div className="text-xs text-slate-500">{h.area}</div>
                    </td>
                    <td className="py-3.5 px-3 font-semibold text-[#101C35]">
                      {h.clinicalSuitability}%
                    </td>
                    <td className="py-3.5 px-3 font-bold text-[#101C35]">{h.readinessScore}%</td>
                    <td className="py-3.5 px-3">
                      <VerificationBadge status={h.verificationStatus} />
                    </td>
                    <td className="py-3.5 px-3 font-semibold">{h.icuBeds}</td>
                    <td className="py-3.5 px-3 font-semibold">
                      <span className={h.ventilators === 0 ? 'text-[#D92D3F] font-bold' : ''}>
                        {h.ventilators}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-slate-500">{h.lastUpdatedMins}m ago</td>
                    <td className="py-3.5 px-3 font-bold text-[#101C35]">
                      {h.etaMins} {t.common.minutes}
                    </td>
                    <td className="py-3.5 px-4">
                      <RiskBadge level={h.routeRisk} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Why Recommended Explanation Panel */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display font-bold text-base text-[#101C35]">
            {t.dashboard.comparison.whyTitle} — {selectedHospital.name}
          </h2>
          <VerificationBadge status={selectedHospital.verificationStatus} />
        </div>
        <ul className="space-y-1.5 text-sm text-slate-700">
          {selectedHospital.recommendationReasons.map((r, i) => (
            <li key={i} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#16A36A] shrink-0 mt-0.5" />
              <span>{r}</span>
            </li>
          ))}
        </ul>
        <div className="pt-2 border-t border-slate-100 flex items-start gap-2 text-xs text-slate-500">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{t.dashboard.comparison.disclaimer}</span>
        </div>
      </div>
    </div>
  )
}
