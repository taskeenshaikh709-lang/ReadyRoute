import { Globe } from 'lucide-react'
import { SUPPORTED_LANGUAGES } from '../../i18n/translations'
import { useLanguage } from '../../context/LanguageContext'

export default function LanguageSelector({ compact = false, dark = false }) {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="inline-flex items-center gap-1.5">
      <Globe className={`w-4 h-4 shrink-0 ${dark ? 'text-slate-300' : 'text-slate-500'}`} />
      <select
        aria-label="Select language"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className={`rounded-lg border text-xs sm:text-sm font-medium px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#101C35]/20 cursor-pointer transition-colors ${
          dark
            ? 'bg-white/10 border-white/20 text-white [&>option]:text-[#101C35]'
            : 'bg-white border-slate-200 text-[#101C35] hover:border-slate-300'
        } ${compact ? 'py-1 px-2 text-xs' : ''}`}
      >
        {SUPPORTED_LANGUAGES.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.nativeLabel}
          </option>
        ))}
      </select>
    </div>
  )
}
