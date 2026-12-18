import { useState } from 'react'
import { Check, Globe } from 'lucide-react'
import { SUPPORTED_LANGUAGES, translations } from '../../i18n/translations'
import { useLanguage } from '../../context/LanguageContext'
import Logo from './Logo'

export default function LanguageModal() {
  const { showFirstVisitModal, confirmFirstVisitLanguage } = useLanguage()
  const [selected, setSelected] = useState('en')

  if (!showFirstVisitModal) return null

  const previewT = translations[selected] || translations.en

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101C35]/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lang-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        <div className="bg-[#101C35] px-6 py-5 text-white flex items-center justify-between">
          <Logo light />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
            <Globe className="w-3.5 h-3.5" />
            EN / मराठी / हिन्दी
          </span>
        </div>

        <div className="p-6 sm:p-7">
          <h2 id="lang-modal-title" className="text-2xl font-bold text-[#101C35]">
            Choose Your Language
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Select your preferred language to continue.
          </p>

          <div className="mt-5 space-y-3">
            {SUPPORTED_LANGUAGES.map((lang) => {
              const isSelected = selected === lang.code
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setSelected(lang.code)}
                  className={`w-full flex items-center justify-between rounded-xl border-2 px-4 py-3.5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#101C35] bg-[#EAF1FA]/60 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <div className="text-base font-semibold text-[#101C35]">{lang.nativeLabel}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{lang.subtitle}</div>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${
                      isSelected
                        ? 'bg-[#101C35] border-[#101C35] text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                  </div>
                </button>
              )
            })}
          </div>

          <p className="mt-4 text-xs text-slate-500">{previewT.langModal.note}</p>

          <button
            type="button"
            onClick={() => confirmFirstVisitLanguage(selected)}
            className="mt-5 w-full rounded-xl bg-[#D92D3F] hover:bg-[#B71F30] text-white font-semibold py-3 px-4 transition-colors shadow-sm cursor-pointer"
          >
            {previewT.langModal.continueBtn}
          </button>
        </div>
      </div>
    </div>
  )
}
