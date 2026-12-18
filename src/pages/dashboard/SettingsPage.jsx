import { RotateCcw } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { useReadyRoute } from '../../context/ReadyRouteContext'
import LanguageSelector from '../../components/common/LanguageSelector'

export default function SettingsPage() {
  const { t } = useLanguage()
  const { resetDemoState } = useReadyRoute()

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#101C35]">
          {t.dashboard.settings.title}
        </h1>
        <p className="text-sm text-slate-600 mt-1">{t.dashboard.settings.subtitle}</p>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
        <h2 className="font-display font-bold text-base text-[#101C35]">
          {t.dashboard.settings.langSection}
        </h2>
        <LanguageSelector />
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
        <h2 className="font-display font-bold text-base text-[#101C35]">
          {t.dashboard.settings.simSection}
        </h2>
        <p className="text-sm text-slate-600">{t.dashboard.settings.resetDesc}</p>
        <button
          type="button"
          onClick={resetDemoState}
          className="inline-flex items-center gap-2 rounded-xl bg-[#101C35] hover:bg-[#1A2B4C] text-white px-4 py-2.5 text-xs font-semibold cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          {t.common.reset}
        </button>
      </div>
    </div>
  )
}
