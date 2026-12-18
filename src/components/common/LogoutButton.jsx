import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { useReadyRoute } from '../../context/ReadyRouteContext'

export default function LogoutButton({ className = '' }) {
  const { logoutDemoUser } = useReadyRoute()
  const navigate = useNavigate()
  const [confirmOpen, setConfirmOpen] = useState(false)

  const handleConfirmLogout = () => {
    logoutDemoUser()
    setConfirmOpen(false)
    navigate('/login')
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setConfirmOpen(true)}
        className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[#E5484D] hover:bg-[#E5484D]/10 transition-colors cursor-pointer ${className}`}
      >
        <LogOut className="w-4 h-4" />
        <span>Logout</span>
      </button>

      {confirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/45 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm rounded-3xl glass-panel bg-white/95 p-6 shadow-2xl">
            <h3 className="font-display text-lg font-bold text-[#111827]">Confirm Logout</h3>
            <p className="mt-1.5 text-sm text-[#64708A]">
              Are you sure you want to end your current ReadyRoute demo session?
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#111827] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmLogout}
                className="rounded-full bg-[#E5484D] hover:bg-[#d13b40] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
