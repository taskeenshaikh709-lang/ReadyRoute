import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ShieldCheck, Info } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useReadyRoute } from '../context/ReadyRouteContext'
import Logo from '../components/common/Logo'
import LanguageSelector from '../components/common/LanguageSelector'

export default function LoginPage() {
  const { t } = useLanguage()
  const { loginDemoUser } = useReadyRoute()
  const navigate = useNavigate()

  const [email, setEmail] = useState('dispatcher@readyroute.demo')
  const [password, setPassword] = useState('demo1234')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)

  const handleSubmit = (e) => {
    e.preventDefault()
    loginDemoUser({
      name: 'Dispatcher Meera Nair',
      email,
      role: 'dispatcher',
    })
    navigate('/dashboard')
  }

  const handleQuickRole = (role) => {
    const map = {
      dispatcher: { name: 'Dispatcher Meera Nair', path: '/dashboard' },
      hospital: { name: 'Dr. Rohan Deshmukh (Admin)', path: '/hospital-admin' },
      ambulance: { name: 'Unit 104 Crew', path: '/ambulance' },
    }
    loginDemoUser({ name: map[role].name, email: `${role}@readyroute.demo`, role })
    navigate(map[role].path)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#DCE2F5] via-[#E8ECF8] to-[#F8F9FC] flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-20 w-[420px] h-[420px] rounded-full bg-[#3478E8]/20 blur-[120px]"
      />
      <div className="w-full max-w-5xl rounded-[32px] glass-panel overflow-hidden grid lg:grid-cols-12 relative z-10">
        {/* Left Form Section */}
        <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <Link to="/">
                <Logo />
              </Link>
              <LanguageSelector compact />
            </div>

            <div className="mt-8">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#101C35]">
                {t.auth.loginTitle}
              </h1>
              <p className="mt-1.5 text-sm text-slate-600">{t.auth.loginSubtitle}</p>
            </div>

            <div className="mt-4 rounded-xl bg-[#EAF1FA] border border-[#101C35]/10 px-3.5 py-2.5 flex items-start gap-2 text-xs text-[#101C35]">
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{t.auth.simNotice}</span>
            </div>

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
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-[#101C35] focus:bg-white focus:border-[#101C35] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#101C35] mb-1.5">
                  {t.auth.passwordLabel}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t.auth.passwordPlaceholder}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 pr-10 text-sm text-[#101C35] focus:bg-white focus:border-[#101C35] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="inline-flex items-center gap-2 text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="rounded border-slate-300 text-[#101C35]"
                  />
                  {t.auth.rememberMe}
                </label>
                <Link to="/forgot-password" className="font-semibold text-[#D92D3F] hover:underline">
                  {t.auth.forgotPassword}
                </Link>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#101C35] hover:bg-[#1A2B4C] text-white font-semibold py-3 text-sm shadow-sm transition-colors cursor-pointer"
              >
                {t.auth.loginBtn}
              </button>
            </form>

            {/* Quick Demo Role Switch */}
            <div className="mt-6 pt-5 border-t border-slate-100">
              <div className="text-xs font-semibold text-slate-500 mb-2.5">
                {t.auth.quickDemoTitle}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickRole('dispatcher')}
                  className="rounded-lg border border-slate-200 hover:border-[#101C35] hover:bg-[#EAF1FA]/50 px-2 py-2 text-xs font-semibold text-[#101C35] transition-colors cursor-pointer"
                >
                  {t.auth.roles.dispatcher}
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickRole('hospital')}
                  className="rounded-lg border border-slate-200 hover:border-[#101C35] hover:bg-[#EAF1FA]/50 px-2 py-2 text-xs font-semibold text-[#101C35] transition-colors cursor-pointer"
                >
                  {t.auth.roles.hospital}
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickRole('ambulance')}
                  className="rounded-lg border border-slate-200 hover:border-[#101C35] hover:bg-[#EAF1FA]/50 px-2 py-2 text-xs font-semibold text-[#101C35] transition-colors cursor-pointer"
                >
                  {t.auth.roles.ambulance}
                </button>
              </div>
            </div>
          </div>

          <p className="mt-6 text-xs text-slate-500 text-center">
            {t.auth.noAccount}{' '}
            <Link to="/register" className="font-semibold text-[#D92D3F] hover:underline">
              {t.auth.registerLink}
            </Link>
          </p>
        </div>

        {/* Right Visual Section with Ambulance Photography */}
        <div className="lg:col-span-6 bg-[#111827] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <img
            src="/assets/ambulance-hero.jpg"
            alt="ReadyRoute Ambulance"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/75 to-[#111827]/55" />
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200">
              <ShieldCheck className="w-3.5 h-3.5 text-[#16A36A]" />
              Mumbai Metropolitan Region
            </span>
            <h2 className="mt-5 font-display text-2xl sm:text-3xl font-bold leading-snug">
              {t.auth.leftHeadline}
            </h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              {t.auth.leftSubtext}
            </p>
          </div>

          <div className="relative z-10 mt-8 rounded-2xl bg-white/10 backdrop-blur border border-white/15 p-5">
            <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              {t.common.tagline}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-white/10 p-3">
                <div className="text-slate-300">Readiness Trust</div>
                <div className="text-base font-bold text-white mt-0.5">Verified / Pending</div>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <div className="text-slate-300">Monsoon Routing</div>
                <div className="text-base font-bold text-[#16A36A] mt-0.5">Safer Corridors</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
