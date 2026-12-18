import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Info, ShieldCheck } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useReadyRoute } from '../context/ReadyRouteContext'
import Logo from '../components/common/Logo'
import LanguageSelector from '../components/common/LanguageSelector'

export default function RegisterPage() {
  const { t } = useLanguage()
  const { loginDemoUser } = useReadyRoute()
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [mobile, setMobile] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [role, setRole] = useState('dispatcher')
  const [agreed, setAgreed] = useState(true)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    if (!agreed) {
      setError('Please acknowledge the demonstration notice.')
      return
    }
    setError('')
    loginDemoUser({
      name: fullName || 'Demo User',
      email: email || 'demo@readyroute.demo',
      role,
    })
    if (role === 'hospital') navigate('/hospital-admin')
    else if (role === 'ambulance') navigate('/ambulance')
    else navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl rounded-3xl bg-white shadow-xl border border-slate-200 overflow-hidden grid lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-10">
          <div className="flex items-center justify-between gap-2">
            <Link to="/">
              <Logo />
            </Link>
            <LanguageSelector compact />
          </div>

          <h1 className="mt-7 font-display text-2xl sm:text-3xl font-bold text-[#101C35]">
            {t.auth.registerTitle}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.auth.registerSubtitle}</p>

          <div className="mt-4 rounded-xl bg-[#EAF1FA] border border-[#101C35]/10 px-3.5 py-2.5 flex items-start gap-2 text-xs text-[#101C35]">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{t.auth.simNotice}</span>
          </div>

          {error && (
            <div className="mt-3 rounded-xl bg-[#D92D3F]/10 border border-[#D92D3F]/30 px-3.5 py-2 text-xs font-semibold text-[#D92D3F]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#101C35] mb-1">
                  {t.auth.fullNameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t.auth.fullNamePlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#101C35] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#101C35] mb-1">
                  {t.auth.mobileLabel}
                </label>
                <input
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder={t.auth.mobilePlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#101C35] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#101C35] mb-1">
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
              <div>
                <label className="block text-xs font-semibold text-[#101C35] mb-1">
                  {t.auth.roleLabel}
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#101C35] focus:outline-none"
                >
                  <option value="dispatcher">{t.auth.roles.dispatcher}</option>
                  <option value="ambulance">{t.auth.roles.ambulance}</option>
                  <option value="hospital">{t.auth.roles.hospital}</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#101C35] mb-1">
                  {t.auth.passwordLabel}
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#101C35] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#101C35] mb-1">
                  {t.auth.confirmPasswordLabel}
                </label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#101C35] focus:outline-none"
                />
              </div>
            </div>

            <label className="flex items-start gap-2 text-xs text-slate-600 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-[#101C35]"
              />
              <span>{t.auth.termsAgree}</span>
            </label>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#D92D3F] hover:bg-[#B71F30] text-white font-semibold py-3 text-sm shadow-sm transition-colors cursor-pointer"
            >
              {t.auth.registerBtn}
            </button>
          </form>

          <p className="mt-5 text-xs text-slate-500 text-center">
            {t.auth.hasAccount}{' '}
            <Link to="/login" className="font-semibold text-[#101C35] hover:underline">
              {t.auth.loginLink}
            </Link>
          </p>
        </div>

        <div className="lg:col-span-5 bg-[#101C35] text-white p-8 flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#16A36A]" />
              Role-Based Prototype
            </span>
            <h2 className="mt-5 font-display text-2xl font-bold">{t.auth.leftHeadline}</h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">{t.auth.leftSubtext}</p>
          </div>
          <div className="mt-8 text-xs text-slate-400">{t.common.humanControlNote}</div>
        </div>
      </div>
    </div>
  )
}
