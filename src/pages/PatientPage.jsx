import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Ambulance, Building2, CheckCircle2, Clock, PhoneCall, ShieldCheck } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useReadyRoute } from '../context/ReadyRouteContext'
import Logo from '../components/common/Logo'
import LanguageSelector from '../components/common/LanguageSelector'
import SimulatedBanner from '../components/common/SimulatedBanner'
import LogoutButton from '../components/common/LogoutButton'
import { VerificationBadge } from '../components/common/StatusBadge'

export default function PatientPage() {
  const { t } = useLanguage()
  const { hospitals, emergencies, selectedCaseId } = useReadyRoute()
  const [requested, setRequested] = useState(false)

  const activeCase = emergencies.find((e) => e.id === selectedCaseId) || emergencies[0]
  const hospital = hospitals.find((h) => h.id === activeCase?.selectedHospitalId) || hospitals[0]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8ECFA] via-[#EEF1FB] to-[#F8F9FC] text-[#111827]">
      <header className="sticky top-3 z-30 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto rounded-full glass-panel px-5 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to="/">
              <Logo size="sm" />
            </Link>
            <span className="hidden sm:inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[#3978DB]/10 text-[#3978DB]">
              Patient / Family Portal
            </span>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSelector compact />
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 sm:p-6 mt-4 space-y-6">
        <SimulatedBanner compact />

        <div className="rounded-3xl glass-panel p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111827]">
              Emergency Assistance &amp; Live Status
            </h1>
            <p className="text-sm text-[#64708A] mt-1">
              Track your assigned ambulance, confirmed hospital readiness, and estimated arrival.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setRequested(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#E4515B] hover:bg-[#d13e48] text-white px-6 py-3 text-sm font-semibold shadow-sm cursor-pointer"
          >
            <PhoneCall className="w-4 h-4" />
            {requested ? 'Assistance Request Logged (Demo)' : 'Request Emergency Assistance'}
          </button>
        </div>

        {requested && (
          <div className="rounded-2xl bg-[#20A477]/15 border border-[#20A477]/30 p-4 flex items-center gap-3 text-sm font-semibold text-[#111827]">
            <CheckCircle2 className="w-5 h-5 text-[#20A477] shrink-0" />
            <span>Simulated emergency request received. Dispatcher is coordinating unit {activeCase?.ambulanceId}.</span>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-5">
          <div className="glass-card rounded-3xl p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#64708A]">
              <Ambulance className="w-4 h-4 text-[#E4515B]" />
              Ambulance Status
            </div>
            <div className="mt-3 font-display text-xl font-bold text-[#111827]">
              {activeCase?.ambulanceId}
            </div>
            <p className="mt-1 text-sm text-[#64708A]">{activeCase?.ambulanceStatus}</p>
          </div>

          <div className="glass-card rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#64708A]">
                <Building2 className="w-4 h-4 text-[#3978DB]" />
                Confirmed Hospital
              </span>
              <VerificationBadge status={hospital.verificationStatus} />
            </div>
            <div className="mt-3 font-display text-lg font-bold text-[#111827]">
              {hospital.name}
            </div>
            <p className="mt-1 text-xs text-[#64708A]">{hospital.area}</p>
          </div>

          <div className="glass-card rounded-3xl p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#64708A]">
              <Clock className="w-4 h-4 text-[#20A477]" />
              Estimated Arrival
            </div>
            <div className="mt-3 font-display text-3xl font-extrabold text-[#20A477]">
              {activeCase?.etaMins} {t.common.minutes}
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-[#64708A]">
              <ShieldCheck className="w-4 h-4 text-[#20A477]" />
              Pre-Alert: {activeCase?.preAlertStatus}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
