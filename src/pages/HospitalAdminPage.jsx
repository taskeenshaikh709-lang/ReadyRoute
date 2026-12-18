import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Building2, CheckCircle2, Clock, RefreshCw } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useReadyRoute } from '../context/ReadyRouteContext'
import Logo from '../components/common/Logo'
import LanguageSelector from '../components/common/LanguageSelector'
import SimulatedBanner from '../components/common/SimulatedBanner'
import { VerificationBadge } from '../components/common/StatusBadge'

export default function HospitalAdminPage() {
  const { t } = useLanguage()
  const { hospitals, emergencies, updateHospitalResources, respondToPreAlert } = useReadyRoute()
  const [activeHospitalId, setActiveHospitalId] = useState(hospitals[0].id)

  const hospital = hospitals.find((h) => h.id === activeHospitalId) || hospitals[0]
  const incomingAlerts = emergencies.filter((e) => e.selectedHospitalId === hospital.id)

  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to="/">
              <Logo size="sm" />
            </Link>
            <span className="hidden sm:inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-[#EAF1FA] text-[#101C35]">
              {t.nav.hospitalAdmin}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <LanguageSelector compact />
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#101C35] hover:bg-slate-50"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {t.nav.dispatcherPortal}
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
        <SimulatedBanner />

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#101C35]">
              {t.hospitalAdmin.title}
            </h1>
            <p className="text-sm text-slate-600 mt-1">{t.hospitalAdmin.subtitle}</p>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">
              {t.hospitalAdmin.selectHospital}
            </label>
            <select
              value={activeHospitalId}
              onChange={(e) => setActiveHospitalId(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#101C35]"
            >
              {hospitals.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Resource Controls */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-5 h-5 text-[#101C35]" />
                <div>
                  <h2 className="font-display font-bold text-base text-[#101C35]">
                    {hospital.name}
                  </h2>
                  <p className="text-xs text-slate-500">{hospital.area}</p>
                </div>
              </div>
              <VerificationBadge status={hospital.verificationStatus} />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-slate-50 p-4">
                <div className="text-xs font-semibold text-slate-500">
                  {t.hospitalAdmin.icuBeds}
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-display text-2xl font-bold text-[#101C35]">
                    {hospital.icuBeds}
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        updateHospitalResources(hospital.id, {
                          icuBeds: Math.max(0, hospital.icuBeds - 1),
                        })
                      }
                      className="w-8 h-8 rounded-lg border border-slate-300 bg-white font-bold cursor-pointer"
                    >
                      -
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateHospitalResources(hospital.id, { icuBeds: hospital.icuBeds + 1 })
                      }
                      className="w-8 h-8 rounded-lg border border-slate-300 bg-white font-bold cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <div className="text-xs font-semibold text-slate-500">
                  {t.hospitalAdmin.ventilators}
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span
                    className={`font-display text-2xl font-bold ${
                      hospital.ventilators === 0 ? 'text-[#D92D3F]' : 'text-[#101C35]'
                    }`}
                  >
                    {hospital.ventilators}
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        updateHospitalResources(hospital.id, {
                          ventilators: Math.max(0, hospital.ventilators - 1),
                        })
                      }
                      className="w-8 h-8 rounded-lg border border-slate-300 bg-white font-bold cursor-pointer"
                    >
                      -
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateHospitalResources(hospital.id, {
                          ventilators: hospital.ventilators + 1,
                        })
                      }
                      className="w-8 h-8 rounded-lg border border-slate-300 bg-white font-bold cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
              <div className="flex items-center gap-1.5 text-slate-600">
                <Clock className="w-4 h-4" />
                {t.common.lastUpdated}: <strong>{hospital.lastUpdatedMins}m ago</strong>
              </div>
              <button
                type="button"
                onClick={() =>
                  updateHospitalResources(hospital.id, { verificationStatus: 'Verified' })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#16A36A] hover:bg-[#128758] text-white px-4 py-2 font-semibold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                {t.hospitalAdmin.updateTimestampBtn}
              </button>
            </div>
          </div>

          {/* Incoming Pre-Alerts */}
          <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4">
            <h2 className="font-display font-bold text-base text-[#101C35]">
              {t.hospitalAdmin.preAlertsTitle}
            </h2>

            {incomingAlerts.length === 0 ? (
              <div className="rounded-xl bg-slate-50 p-6 text-center text-xs text-slate-500">
                {t.common.noResults}
              </div>
            ) : (
              <div className="space-y-3">
                {incomingAlerts.map((em) => (
                  <div key={em.id} className="rounded-xl border border-slate-200 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#101C35]">{em.id}</span>
                      <span className="text-xs font-semibold text-[#16A36A] inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {em.preAlertStatus}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-[#101C35]">{em.category}</div>
                    <div className="text-xs text-slate-500">
                      {em.ambulanceId} • ETA {em.etaMins} {t.common.minutes}
                    </div>
                    <div className="grid grid-cols-3 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => respondToPreAlert(em.id, 'Confirmed')}
                        className="rounded-lg bg-[#16A36A] text-white py-1.5 text-[11px] font-semibold cursor-pointer"
                      >
                        {t.hospitalAdmin.acceptBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => respondToPreAlert(em.id, 'Pending')}
                        className="rounded-lg bg-[#E9A23B]/20 text-[#9A600C] py-1.5 text-[11px] font-semibold cursor-pointer"
                      >
                        {t.hospitalAdmin.pendingBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => respondToPreAlert(em.id, 'Unable to Accept')}
                        className="rounded-lg bg-[#D92D3F]/10 text-[#D92D3F] py-1.5 text-[11px] font-semibold cursor-pointer"
                      >
                        {t.hospitalAdmin.unableBtn}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
