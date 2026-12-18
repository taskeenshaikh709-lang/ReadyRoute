import { Info } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

export default function SimulatedBanner({ compact = false }) {
  const { t } = useLanguage()

  return (
    <div
      className={`flex items-center gap-2.5 rounded-xl border border-[#101C35]/15 bg-[#EAF1FA] text-[#101C35] ${
        compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2.5 text-xs sm:text-sm'
      }`}
    >
      <Info className="w-4 h-4 text-[#101C35] shrink-0" />
      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
        <span className="font-semibold uppercase tracking-wide text-[11px] bg-[#101C35] text-white px-2 py-0.5 rounded">
          {t.common.simulatedBadge}
        </span>
        <span className="text-slate-700">{t.common.simulatedDisclaimer}</span>
      </div>
    </div>
  )
}
