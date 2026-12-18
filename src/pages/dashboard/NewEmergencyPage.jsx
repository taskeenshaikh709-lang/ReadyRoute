import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, CheckCircle2, ShieldCheck, UserCheck } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { useReadyRoute } from '../../context/ReadyRouteContext'
import { RiskBadge, VerificationBadge } from '../../components/common/StatusBadge'

export default function NewEmergencyPage() {
  const { t } = useLanguage()
  const { hospitals, ambulances, createEmergencyDispatch } = useReadyRoute()
  const navigate = useNavigate()

  const [step, setStep] = useState(0)
  const [caseId] = useState(`EMR-2026-${Math.floor(850 + Math.random() * 140)}`)
  const [category, setCategory] = useState('Acute Cardiac / Respiratory Failure')
  const [patientLocation, setPatientLocation] = useState('Kurla West – LBS Marg, Mumbai')
  const [ambulanceId, setAmbulanceId] = useState(ambulances[2]?.id || 'AMB-MMR-312')
  const [priority, setPriority] = useState('Critical')
  const [selectedResources, setSelectedResources] = useState(['icu', 'ventilator', 'cardiologist'])
  const [chosenHospitalId, setChosenHospitalId] = useState(hospitals[0].id)
  const [dispatched, setDispatched] = useState(false)

  const toggleResource = (key) => {
    setSelectedResources((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    )
  }

  const rankedHospitals = [...hospitals].sort((a, b) => b.readinessScore - a.readinessScore)
  const recommendedHospital =
    hospitals.find((h) => h.id === chosenHospitalId) || rankedHospitals[0]

  const handleConfirmDispatch = () => {
    createEmergencyDispatch({
      id: caseId,
      category,
      patientLocation,
      ambulanceId,
      ambulanceStatus: 'Dispatched • En Route',
      selectedHospitalId: recommendedHospital.id,
      selectedRouteId: 'route-b',
      etaMins: recommendedHospital.etaMins,
      priority,
      requiredResources: selectedResources.map((k) => t.dashboard.newEmergency.resources[k]),
      preAlertStatus: 'Confirmed',
      createdAt: 'Just now (Demo)',
    })
    setDispatched(true)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#101C35]">
          {t.dashboard.newEmergency.title}
        </h1>
        <p className="text-sm text-slate-600 mt-1">{t.dashboard.newEmergency.subtitle}</p>
      </div>

      {/* Stepper */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 overflow-x-auto">
        <div className="flex items-center justify-between min-w-[540px] gap-2">
          {t.dashboard.newEmergency.steps.map((label, idx) => {
            const isDone = idx < step || dispatched
            const isCurrent = idx === step && !dispatched
            return (
              <div key={idx} className="flex items-center gap-2 flex-1">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    isDone
                      ? 'bg-[#16A36A] text-white'
                      : isCurrent
                      ? 'bg-[#101C35] text-white'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {isDone ? <Check className="w-4 h-4" /> : idx + 1}
                </div>
                <span
                  className={`text-xs font-semibold ${
                    isCurrent ? 'text-[#101C35]' : 'text-slate-500'
                  }`}
                >
                  {label}
                </span>
                {idx < 4 && <div className="flex-1 h-px bg-slate-200 mx-1" />}
              </div>
            )
          })}
        </div>
      </div>

      {/* Step Content */}
      <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
        {dispatched ? (
          <div className="text-center py-8 max-w-md mx-auto">
            <div className="mx-auto w-14 h-14 rounded-full bg-[#16A36A]/10 text-[#16A36A] flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-[#101C35]">
              {t.dashboard.newEmergency.dispatchedSuccess}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              {caseId} → {recommendedHospital.name} ({recommendedHospital.etaMins}{' '}
              {t.common.minutes})
            </p>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="mt-6 rounded-xl bg-[#101C35] text-white px-6 py-2.5 text-sm font-semibold cursor-pointer"
            >
              {t.dashboard.sidebar.overview}
            </button>
          </div>
        ) : (
          <>
            {step === 0 && (
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#101C35] mb-1.5">
                    {t.dashboard.newEmergency.caseId}
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={caseId}
                    className="w-full rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-sm font-mono text-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#101C35] mb-1.5">
                    {t.dashboard.newEmergency.priorityLevel}
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm"
                  >
                    <option value="Critical">{t.common.critical}</option>
                    <option value="Urgent">{t.common.urgent}</option>
                    <option value="Standard">{t.common.standard}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#101C35] mb-1.5">
                    {t.dashboard.newEmergency.category}
                  </label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#101C35] mb-1.5">
                    {t.dashboard.newEmergency.patientLocation}
                  </label>
                  <input
                    type="text"
                    value={patientLocation}
                    onChange={(e) => setPatientLocation(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#101C35] mb-1.5">
                    {t.dashboard.newEmergency.ambulanceLocation}
                  </label>
                  <select
                    value={ambulanceId}
                    onChange={(e) => setAmbulanceId(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm"
                  >
                    {ambulances.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.id} — {a.unitName} ({a.location})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <p className="text-sm font-semibold text-[#101C35] mb-4">
                  {t.dashboard.newEmergency.clinicalPrompt}
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {Object.entries(t.dashboard.newEmergency.resources).map(([key, label]) => {
                    const active = selectedResources.includes(key)
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleResource(key)}
                        className={`flex items-center justify-between rounded-xl border-2 px-4 py-3 text-sm font-semibold transition-all cursor-pointer ${
                          active
                            ? 'border-[#101C35] bg-[#EAF1FA] text-[#101C35]'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        <span>{label}</span>
                        {active && <CheckCircle2 className="w-4 h-4 text-[#16A36A]" />}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[#101C35]">
                  {t.dashboard.newEmergency.matchingTitle}
                </h3>
                {rankedHospitals.map((h) => (
                  <div
                    key={h.id}
                    onClick={() => setChosenHospitalId(h.id)}
                    className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-4 cursor-pointer transition-all ${
                      chosenHospitalId === h.id
                        ? 'border-[#101C35] bg-[#EAF1FA]/50'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-[#101C35]">{h.name}</span>
                        <VerificationBadge status={h.verificationStatus} />
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {h.area} • {h.lastUpdatedMins}m ago
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <div>
                        <span className="text-slate-500">Score: </span>
                        <span className="font-bold text-[#101C35]">{h.readinessScore}%</span>
                      </div>
                      <div>
                        <span className="text-slate-500">ICU/Vent: </span>
                        <span className="font-bold text-[#101C35]">
                          {h.icuBeds}/{h.ventilators}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500">ETA: </span>
                        <span className="font-bold text-[#16A36A]">
                          {h.etaMins} {t.common.minutes}
                        </span>
                      </div>
                      <RiskBadge level={h.routeRisk} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <div className="rounded-2xl bg-[#EAF1FA] border border-[#101C35]/15 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-[#16A36A]" />
                      <span className="font-display font-bold text-lg text-[#101C35]">
                        {recommendedHospital.name}
                      </span>
                    </div>
                    <VerificationBadge status={recommendedHospital.verificationStatus} />
                  </div>
                  <div className="mt-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {t.dashboard.newEmergency.whyRecommended}
                    </div>
                    <ul className="mt-2 space-y-1.5 text-sm text-[#101C35]">
                      {recommendedHospital.recommendationReasons.map((reason, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#16A36A] shrink-0 mt-0.5" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    {t.dashboard.newEmergency.alternativesTitle}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {rankedHospitals
                      .filter((h) => h.id !== recommendedHospital.id)
                      .slice(0, 2)
                      .map((alt) => (
                        <div
                          key={alt.id}
                          className="rounded-xl border border-slate-200 p-3.5 flex items-center justify-between"
                        >
                          <div>
                            <div className="font-semibold text-sm text-[#101C35]">{alt.name}</div>
                            <div className="text-xs text-slate-500">
                              {alt.etaMins} {t.common.minutes} • {alt.readinessScore}%
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setChosenHospitalId(alt.id)}
                            className="text-xs font-semibold text-[#101C35] underline cursor-pointer"
                          >
                            Select
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <div className="flex items-start gap-3 rounded-xl bg-[#16A36A]/10 border border-[#16A36A]/30 p-4">
                  <UserCheck className="w-5 h-5 text-[#16A36A] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-sm text-[#101C35]">
                      {t.dashboard.newEmergency.confirmTitle}
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {t.dashboard.newEmergency.confirmDesc}
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 text-sm border border-slate-200 rounded-xl p-4">
                  <div>
                    <span className="text-slate-500">Case: </span>
                    <span className="font-mono font-bold">{caseId}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Ambulance: </span>
                    <span className="font-semibold">{ambulanceId}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Destination: </span>
                    <span className="font-bold text-[#101C35]">{recommendedHospital.name}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">ETA: </span>
                    <span className="font-bold text-[#16A36A]">
                      {recommendedHospital.etaMins} {t.common.minutes}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleConfirmDispatch}
                  className="w-full rounded-xl bg-[#D92D3F] hover:bg-[#B71F30] text-white font-semibold py-3 text-sm shadow-sm cursor-pointer"
                >
                  {t.dashboard.newEmergency.confirmDispatchBtn}
                </button>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-[#101C35] disabled:opacity-40 cursor-pointer"
              >
                {t.common.back}
              </button>
              {step < 4 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(4, s + 1))}
                  className="rounded-xl bg-[#101C35] text-white px-5 py-2 text-xs font-semibold cursor-pointer"
                >
                  {t.common.next}
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
