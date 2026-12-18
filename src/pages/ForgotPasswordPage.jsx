import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ArrowLeft } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import Logo from '../components/common/Logo'
import LanguageSelector from '../components/common/LanguageSelector'

export default function ForgotPasswordPage() {
  const { t } = useLanguage()
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email.trim()) setSent(true)
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-white shadow-xl border border-slate-200 p-7 sm:p-8">
        <div className="flex items-center justify-between">
          <Link to="/">
            <Logo />
          </Link>
          <LanguageSelector compact />
        </div>

        {!sent ? (
          <>
            <h1 className="mt-7 font-display text-2xl font-bold text-[#101C35]">
              {t.auth.forgotTitle}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">{t.auth.forgotSubtitle}</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#101C35] mb-1.5">
                  {t.auth.emailLabel}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.auth.emailPlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#101C35] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#101C35] hover:bg-[#1A2B4C] text-white font-semibold py-3 text-sm cursor-pointer"
              >
                {t.auth.sendResetBtn}
              </button>
            </form>
          </>
        ) : (
          <div className="mt-7 text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#16A36A]/10 text-[#16A36A] flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-[#101C35]">
              {t.auth.resetSentTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              {t.auth.resetSentDesc} <span className="font-semibold text-[#101C35]">{email}</span>
            </p>
          </div>
        )}

        <div className="mt-6 pt-5 border-t border-slate-100 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101C35] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {t.auth.backToLogin}
          </Link>
        </div>
      </div>
    </div>
  )
}
