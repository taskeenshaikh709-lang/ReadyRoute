import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Activity,
  ArrowRight,
  BellRing,
  CheckCircle2,
  Clock,
  CloudRain,
  MapPin,
  Menu,
  Navigation,
  PhoneCall,
  ShieldCheck,
  X,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import Logo from '../components/common/Logo'
import LanguageSelector from '../components/common/LanguageSelector'
import SimulatedBanner from '../components/common/SimulatedBanner'
import MumbaiMMRMap from '../components/maps/MumbaiMMRMap'
import { RiskBadge, VerificationBadge } from '../components/common/StatusBadge'

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function LandingPage() {
  const { t } = useLanguage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#DCE2F5] via-[#E8ECF8] to-[#F8F9FC] text-[#111827] overflow-x-hidden">
      {/* Floating Pill Glass Navigation */}
      <header className="sticky top-3 z-40 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-full glass-panel px-4 sm:px-6">
          <div className="flex h-14 items-center justify-between gap-4">
            <Link to="/" className="shrink-0">
              <Logo size="sm" />
            </Link>

            <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#64708A]">
              <a href="#top" className="hover:text-[#111827] transition-colors">
                {t.nav.home}
              </a>
              <a href="#how-it-works" className="hover:text-[#111827] transition-colors">
                {t.nav.howItWorks}
              </a>
              <a href="#features" className="hover:text-[#111827] transition-colors">
                {t.landing.intelTitle.split(' ')[0]}
              </a>
              <a href="#showcase" className="hover:text-[#111827] transition-colors">
                {t.nav.about}
              </a>
              <a href="#footer" className="hover:text-[#111827] transition-colors">
                Contact
              </a>
            </nav>

            <div className="hidden md:flex items-center gap-2.5">
              <LanguageSelector compact />
              <Link
                to="/login"
                className="rounded-full px-4 py-1.5 text-sm font-semibold text-[#111827] hover:bg-white/60 transition-colors"
              >
                {t.nav.login}
              </Link>
              <Link
                to="/dashboard"
                className="rounded-full bg-[#3478E8] hover:bg-[#2563EB] px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition-colors"
              >
                {t.nav.getStarted}
              </Link>
            </div>

            <div className="flex md:hidden items-center gap-2">
              <LanguageSelector compact />
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle menu"
                className="p-2 rounded-full bg-white/70 text-[#111827]"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden pb-4 pt-2 border-t border-white/60 space-y-2 text-sm">
              <a
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-xl hover:bg-white/60 font-medium"
              >
                {t.nav.howItWorks}
              </a>
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-xl hover:bg-white/60 font-medium"
              >
                Features
              </a>
              <Link
                to="/hospital-admin"
                className="block px-3 py-2 rounded-xl hover:bg-white/60 font-medium"
              >
                {t.nav.forHospitals}
              </Link>
              <Link
                to="/ambulance"
                className="block px-3 py-2 rounded-xl hover:bg-white/60 font-medium"
              >
                {t.nav.ambulanceTeam}
              </Link>
              <div className="pt-2 flex gap-2">
                <Link
                  to="/login"
                  className="flex-1 text-center rounded-full border border-slate-300 bg-white/80 py-2 font-semibold"
                >
                  {t.nav.login}
                </Link>
                <Link
                  to="/dashboard"
                  className="flex-1 text-center rounded-full bg-[#3478E8] text-white py-2 font-semibold"
                >
                  {t.nav.getStarted}
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="relative pt-12 pb-16 lg:pt-16 lg:pb-24 px-4 sm:px-6 lg:px-8">
        {/* Soft ambient blue glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[680px] h-[360px] rounded-full bg-[#3478E8]/20 blur-[120px]"
        />

        <div className="mx-auto max-w-6xl relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/75 backdrop-blur px-4 py-1.5 text-xs font-semibold text-[#111827] border border-white shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#E5484D] animate-pulse" />
              {t.landing.heroBadge}
            </span>

            <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-tight text-[#111827] leading-[1.08]">
              Every Second Matters.
              <br />
              <span className="text-[#3478E8]">Every Route Counts.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#64708A] leading-relaxed max-w-2xl mx-auto">
              AI-powered ambulance routing and real-time hospital readiness to help emergency teams
              make smarter decisions across Mumbai and MMR.
            </p>

            <div className="mt-8 flex flex-wrap justify-center items-center gap-3.5">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-full bg-[#111827] hover:bg-[#1E293B] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-all"
              >
                Explore Platform
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-full bg-white/80 hover:bg-white px-7 py-3.5 text-sm font-semibold text-[#111827] border border-white shadow-sm transition-all"
              >
                {t.landing.heroSecondaryCta}
              </a>
            </div>
          </motion.div>

          {/* Large Glassmorphism Hero Visual with Actual Ambulance Photography */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="mt-12 relative rounded-[32px] glass-panel p-4 sm:p-6 lg:p-8"
          >
            <div className="grid lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-[#C9D3EE]/50 shadow-inner">
                <img
                  src="/assets/ambulance-hero.jpg"
                  alt="ReadyRoute Mumbai Emergency Ambulance"
                  className="w-full h-[260px] sm:h-[340px] lg:h-[390px] object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/45 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-white">
                  <div className="rounded-full bg-[#111827]/75 backdrop-blur px-3.5 py-1.5 text-xs font-semibold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#16A36A] animate-pulse" />
                    AMB-MMR-104 • En Route (Simulated)
                  </div>
                  <span className="rounded-full bg-white/20 backdrop-blur px-3 py-1 text-[11px] font-medium">
                    Mumbai Metropolitan Region
                  </span>
                </div>
              </div>

              {/* 4 Floating Glass Cards */}
              <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
                <div className="glass-card rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-medium text-[#64708A]">Estimated Arrival Time</div>
                    <div className="font-display text-2xl font-bold text-[#111827] mt-0.5">
                      23 {t.common.minutes}
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#3478E8]/10 text-[#3478E8] flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                </div>

                <div className="glass-card rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-medium text-[#64708A]">Hospital Readiness</div>
                    <div className="font-display text-xl font-bold text-[#111827] mt-0.5">
                      94% • Verified
                    </div>
                  </div>
                  <VerificationBadge status="Verified" />
                </div>

                <div className="glass-card rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-medium text-[#64708A]">Monsoon Route Risk</div>
                    <div className="font-display text-lg font-bold text-[#111827] mt-0.5">
                      Route B (BKC Bypass)
                    </div>
                  </div>
                  <RiskBadge level="Lower" />
                </div>

                <div className="glass-card rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-medium text-[#64708A]">Live Emergency Status</div>
                    <div className="text-sm font-bold text-[#E5484D] mt-0.5">
                      Pre-Alert Confirmed • Human Gate
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#E5484D]/10 text-[#E5484D] flex items-center justify-center">
                    <Activity className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Healthcare Technology Preview (Mumbai Map) */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-[28px] glass-panel p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111827]">
                  {t.landing.previewTitle}
                </h2>
                <p className="text-sm text-[#64708A] mt-1">{t.landing.previewSubtitle}</p>
              </div>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-full bg-[#3478E8] hover:bg-[#2563EB] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm"
              >
                {t.landing.previewOpenBtn}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <SimulatedBanner compact />
            <div className="mt-4">
              <MumbaiMMRMap selectedHospitalId="hosp-sahyadri" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111827]">
              Intelligence That Moves Lives Forward
            </h2>
            <p className="mt-3 text-[#64708A]">{t.landing.intelSubtitle}</p>
          </div>

          <div className="mt-10 grid lg:grid-cols-3 gap-6">
            <div className="glass-card rounded-3xl p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#3478E8]/10 text-[#3478E8] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#111827]">
                  {t.landing.feat1Title}
                </h3>
                <p className="mt-2 text-sm text-[#64708A] leading-relaxed">
                  Know which hospitals are ready to receive emergency patients through verified
                  facility information.
                </p>
              </div>
              <div className="mt-5 rounded-2xl bg-[#F8F9FC] border border-slate-200/80 p-3.5 text-xs space-y-1.5">
                <div className="flex justify-between font-semibold">
                  <span>ICU: 6 • Ventilators: 4</span>
                  <span className="text-[#16A36A]">Verified</span>
                </div>
                <div className="text-[#64708A]">Confidence: 96% • Updated 2m ago</div>
              </div>
            </div>

            <div className="glass-card rounded-3xl p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#3478E8]/10 text-[#3478E8] flex items-center justify-center">
                  <CloudRain className="w-5 h-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#111827]">
                  {t.landing.feat2Title}
                </h3>
                <p className="mt-2 text-sm text-[#64708A] leading-relaxed">
                  Compare routes using estimated arrival times, waterlogging information and
                  flood-prone road risks.
                </p>
              </div>
              <div className="mt-5 rounded-2xl bg-[#F8F9FC] border border-slate-200/80 p-3.5 text-xs space-y-1.5">
                <div className="flex justify-between font-semibold">
                  <span>Route A: 18 min</span>
                  <span className="text-[#E5484D]">High Waterlogging</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span>Route B: 23 min</span>
                  <span className="text-[#16A36A]">Lower Risk</span>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#E5484D]/10 text-[#E5484D] flex items-center justify-center">
                  <BellRing className="w-5 h-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#111827]">
                  {t.landing.feat3Title}
                </h3>
                <p className="mt-2 text-sm text-[#64708A] leading-relaxed">
                  Get notified when a required hospital facility becomes unavailable and identify
                  alternative hospitals.
                </p>
              </div>
              <div className="mt-5 rounded-2xl bg-[#E5484D]/10 border border-[#E5484D]/25 p-3.5 text-xs space-y-1">
                <div className="font-bold text-[#E5484D]">Ventilator Unavailable Alert</div>
                <div className="text-[#111827]">Alternative suggested • Human confirmation required</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works (4-Step Horizontal Process) */}
      <section id="how-it-works" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111827]">
              {t.landing.howTitle}
            </h2>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: PhoneCall, title: 'Emergency Request', desc: '112 / 108 intake & clinical needs' },
              { icon: MapPin, title: 'Ambulance Location', desc: 'Nearest ALS/BLS unit telemetry' },
              { icon: Navigation, title: 'Intelligent Route & Hospital Matching', desc: 'Readiness + monsoon corridor check' },
              { icon: CheckCircle2, title: 'Hospital Pre-alert & Arrival', desc: 'Dispatcher-confirmed handover' },
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <div key={idx} className="glass-card rounded-3xl p-6 text-center">
                  <div className="mx-auto w-12 h-12 rounded-2xl bg-[#3478E8] text-white flex items-center justify-center shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="mt-4 text-xs font-bold text-[#3478E8]">STEP 0{idx + 1}</div>
                  <h3 className="mt-1 font-display text-base font-bold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#64708A]">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Ambulance Showcase Section */}
      <section id="showcase" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-[32px] glass-panel p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#3478E8]">
              ReadyRoute Mumbai Fleet Concept
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#111827] leading-tight">
              More Than a Route. A Smarter Emergency Response.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#64708A] leading-relaxed">
              From ambulance exterior dispatch to patient-care compartment coordination, ReadyRoute
              keeps dispatchers, paramedics, and hospital emergency teams aligned before arrival.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/ambulance"
                className="rounded-full bg-[#111827] text-white px-6 py-2.5 text-xs sm:text-sm font-semibold"
              >
                {t.nav.ambulanceTeam}
              </Link>
              <Link
                to="/hospital-admin"
                className="rounded-full bg-white text-[#111827] border border-slate-200 px-6 py-2.5 text-xs sm:text-sm font-semibold"
              >
                {t.nav.hospitalAdmin}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl overflow-hidden shadow-lg">
            <img
              src="/assets/ambulance-hero.jpg"
              alt="ReadyRoute Ambulance Exterior and Patient Care"
              className="w-full h-[280px] sm:h-[340px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-[32px] glass-panel p-8 sm:p-12 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111827]">
            Every Second Deserves a Smarter Response.
          </h2>
          <p className="mt-3 text-[#64708A] max-w-xl mx-auto">{t.landing.ctaSubtext}</p>
          <div className="mt-7">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 rounded-full bg-[#3478E8] hover:bg-[#2563EB] px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-colors"
            >
              {t.nav.getStarted}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="border-t border-white/70 bg-white/60 backdrop-blur py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div>
            <Logo size="sm" />
            <p className="mt-3 text-xs text-[#64708A] leading-relaxed">{t.landing.footerDesc}</p>
          </div>

          <div>
            <div className="font-semibold text-[#111827] mb-3">{t.landing.footerNav}</div>
            <ul className="space-y-2 text-xs text-[#64708A]">
              <li><a href="#top" className="hover:text-[#111827]">{t.nav.home}</a></li>
              <li><a href="#how-it-works" className="hover:text-[#111827]">{t.nav.howItWorks}</a></li>
              <li><a href="#features" className="hover:text-[#111827]">Features</a></li>
            </ul>
          </div>

          <div>
            <div className="font-semibold text-[#111827] mb-3">{t.landing.footerPortals}</div>
            <ul className="space-y-2 text-xs text-[#64708A]">
              <li><Link to="/dashboard" className="hover:text-[#111827]">{t.nav.dispatcherPortal}</Link></li>
              <li><Link to="/hospital-admin" className="hover:text-[#111827]">{t.nav.hospitalAdmin}</Link></li>
              <li><Link to="/ambulance" className="hover:text-[#111827]">{t.nav.ambulanceTeam}</Link></li>
            </ul>
          </div>

          <div>
            <div className="font-semibold text-[#111827] mb-3">Contact &amp; Legal</div>
            <ul className="space-y-2 text-xs text-[#64708A]">
              <li>{t.landing.contactLabel}</li>
              <li>{t.landing.privacyPolicy}</li>
              <li>{t.landing.termsOfUse}</li>
              <li className="pt-2">
                <LanguageSelector compact />
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  )
}
