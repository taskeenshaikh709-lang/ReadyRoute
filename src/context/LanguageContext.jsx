import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from '../i18n/translations'

const STORAGE_KEY = 'readyroute_lang'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved && ['en', 'mr', 'hi'].includes(saved) ? saved : 'en'
  })

  const [showFirstVisitModal, setShowFirstVisitModal] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return !saved || !['en', 'mr', 'hi'].includes(saved)
  })

  const setLanguage = (lang) => {
    if (!['en', 'mr', 'hi'].includes(lang)) return
    setLanguageState(lang)
    localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang
  }

  const confirmFirstVisitLanguage = (lang) => {
    setLanguage(lang)
    setShowFirstVisitModal(false)
  }

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const t = translations[language] || translations.en

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        showFirstVisitModal,
        setShowFirstVisitModal,
        confirmFirstVisitLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
