import { createContext, useContext, useEffect, useState } from 'react'
import {
  INITIAL_AMBULANCES,
  INITIAL_EMERGENCIES,
  INITIAL_HISTORY,
  INITIAL_HOSPITALS,
} from '../data/mockMMRData'

const ReadyRouteContext = createContext(null)

const AUTH_STORAGE_KEY = 'readyroute_demo_user'

export function ReadyRouteProvider({ children }) {
  const [hospitals, setHospitals] = useState(INITIAL_HOSPITALS)
  const [ambulances, setAmbulances] = useState(INITIAL_AMBULANCES)
  const [emergencies, setEmergencies] = useState(INITIAL_EMERGENCIES)
  const [history, setHistory] = useState(INITIAL_HISTORY)
  const [selectedCaseId, setSelectedCaseId] = useState(INITIAL_EMERGENCIES[0].id)
  const [selectedRouteId, setSelectedRouteId] = useState('route-b')

  // Readiness Change Alert Simulation state
  const [readinessAlert, setReadinessAlert] = useState({
    active: false,
    affectedHospitalId: 'hosp-sahyadri',
    affectedResource: 'Ventilator',
    confirmedNewHospitalId: null,
    ambulanceAcknowledged: false,
  })

  // Simulated frontend-only auth state
  const [demoUser, setDemoUser] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY)
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (demoUser) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(demoUser))
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY)
    }
  }, [demoUser])

  const loginDemoUser = (user) => setDemoUser(user)
  const logoutDemoUser = () => setDemoUser(null)

  // Simulate Hospital Status Change (Feature 3)
  const triggerReadinessChange = () => {
    setHospitals((prev) =>
      prev.map((h) =>
        h.id === 'hosp-sahyadri'
          ? {
              ...h,
              ventilators: 0,
              readinessScore: 52,
              edStatus: 'Busy',
              lastUpdatedMins: 0,
              acceptanceStatus: 'Unable to Accept',
            }
          : h
      )
    )
    setReadinessAlert({
      active: true,
      affectedHospitalId: 'hosp-sahyadri',
      affectedResource: 'Ventilator',
      confirmedNewHospitalId: null,
      ambulanceAcknowledged: false,
    })
  }

  const confirmNewDestination = (newHospitalId) => {
    const target = hospitals.find((h) => h.id === newHospitalId)
    if (!target) return

    setEmergencies((prev) =>
      prev.map((em) =>
        em.id === selectedCaseId
          ? {
              ...em,
              selectedHospitalId: newHospitalId,
              etaMins: target.etaMins,
              preAlertStatus: 'Confirmed',
            }
          : em
      )
    )

    setReadinessAlert((prev) => ({
      ...prev,
      confirmedNewHospitalId: newHospitalId,
      ambulanceAcknowledged: false,
    }))
  }

  const acknowledgeAmbulanceUpdate = () => {
    setReadinessAlert((prev) => ({
      ...prev,
      ambulanceAcknowledged: true,
    }))
  }

  const updateHospitalResources = (hospitalId, updates) => {
    setHospitals((prev) =>
      prev.map((h) =>
        h.id === hospitalId
          ? {
              ...h,
              ...updates,
              lastUpdatedMins: 0,
            }
          : h
      )
    )
  }

  const respondToPreAlert = (caseId, status) => {
    setEmergencies((prev) =>
      prev.map((em) => (em.id === caseId ? { ...em, preAlertStatus: status } : em))
    )
  }

  const createEmergencyDispatch = (newCase) => {
    setEmergencies((prev) => [newCase, ...prev])
    setSelectedCaseId(newCase.id)
  }

  const resetDemoState = () => {
    setHospitals(INITIAL_HOSPITALS)
    setAmbulances(INITIAL_AMBULANCES)
    setEmergencies(INITIAL_EMERGENCIES)
    setHistory(INITIAL_HISTORY)
    setSelectedCaseId(INITIAL_EMERGENCIES[0].id)
    setSelectedRouteId('route-b')
    setReadinessAlert({
      active: false,
      affectedHospitalId: 'hosp-sahyadri',
      affectedResource: 'Ventilator',
      confirmedNewHospitalId: null,
      ambulanceAcknowledged: false,
    })
  }

  return (
    <ReadyRouteContext.Provider
      value={{
        hospitals,
        ambulances,
        emergencies,
        history,
        selectedCaseId,
        setSelectedCaseId,
        selectedRouteId,
        setSelectedRouteId,
        readinessAlert,
        triggerReadinessChange,
        confirmNewDestination,
        acknowledgeAmbulanceUpdate,
        updateHospitalResources,
        respondToPreAlert,
        createEmergencyDispatch,
        resetDemoState,
        demoUser,
        loginDemoUser,
        logoutDemoUser,
      }}
    >
      {children}
    </ReadyRouteContext.Provider>
  )
}

export function useReadyRoute() {
  const ctx = useContext(ReadyRouteContext)
  if (!ctx) {
    throw new Error('useReadyRoute must be used within a ReadyRouteProvider')
  }
  return ctx
}
