import { AlertTriangle, CheckCircle2, Clock, ShieldAlert } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

export function VerificationBadge({ status }) {
  const { t } = useLanguage()

  if (status === 'Verified') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#16A36A]/10 text-[#16A36A] border border-[#16A36A]/25 px-2.5 py-0.5 text-xs font-semibold">
        <CheckCircle2 className="w-3.5 h-3.5" />
        {t.common.verified}
      </span>
    )
  }

  if (status === 'Pending') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#E9A23B]/15 text-[#B57414] border border-[#E9A23B]/35 px-2.5 py-0.5 text-xs font-semibold">
        <Clock className="w-3.5 h-3.5" />
        {t.common.pending}
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 text-slate-600 border border-slate-300 px-2.5 py-0.5 text-xs font-semibold">
      <AlertTriangle className="w-3.5 h-3.5" />
      {t.common.outdated}
    </span>
  )
}

export function RiskBadge({ level }) {
  const { t } = useLanguage()

  if (level === 'Elevated' || level === 'High') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#D92D3F]/10 text-[#D92D3F] border border-[#D92D3F]/25 px-2.5 py-0.5 text-xs font-semibold">
        <ShieldAlert className="w-3.5 h-3.5" />
        {level === 'Elevated' ? t.common.elevated : t.common.high}
      </span>
    )
  }

  if (level === 'Moderate') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#E9A23B]/15 text-[#B57414] border border-[#E9A23B]/35 px-2.5 py-0.5 text-xs font-semibold">
        {t.common.moderate}
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#16A36A]/10 text-[#16A36A] border border-[#16A36A]/25 px-2.5 py-0.5 text-xs font-semibold">
      {level === 'Lower' ? t.common.lower : t.common.low}
    </span>
  )
}

export function PriorityBadge({ priority }) {
  const { t } = useLanguage()

  if (priority === 'Critical') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D92D3F] text-white px-2.5 py-0.5 text-xs font-semibold">
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        {t.common.critical}
      </span>
    )
  }

  if (priority === 'Urgent') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9A23B]/20 text-[#9A600C] border border-[#E9A23B]/40 px-2.5 py-0.5 text-xs font-semibold">
        {t.common.urgent}
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF1FA] text-[#101C35] px-2.5 py-0.5 text-xs font-semibold">
      {t.common.standard}
    </span>
  )
}
