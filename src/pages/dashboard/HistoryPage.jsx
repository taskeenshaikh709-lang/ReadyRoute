import { CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { useReadyRoute } from '../../context/ReadyRouteContext'

export default function HistoryPage() {
  const { t } = useLanguage()
  const { history } = useReadyRoute()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#101C35]">
          {t.dashboard.history.title}
        </h1>
        <p className="text-sm text-slate-600 mt-1">{t.dashboard.history.subtitle}</p>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4">Case ID</th>
                <th className="py-3.5 px-3">Category</th>
                <th className="py-3.5 px-3">Origin</th>
                <th className="py-3.5 px-3">Hospital</th>
                <th className="py-3.5 px-3">ETA</th>
                <th className="py-3.5 px-4">Outcome</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
              {history.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#101C35]">{item.id}</td>
                  <td className="py-3.5 px-3 font-medium text-[#101C35]">{item.category}</td>
                  <td className="py-3.5 px-3 text-slate-600">{item.origin}</td>
                  <td className="py-3.5 px-3 text-slate-700">{item.hospital}</td>
                  <td className="py-3.5 px-3 font-semibold">
                    {item.etaMins} {t.common.minutes}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#16A36A]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {item.outcome}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
