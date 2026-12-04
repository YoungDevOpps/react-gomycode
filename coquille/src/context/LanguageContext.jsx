import { createContext, useContext, useEffect, useState } from 'react'
import fr from '../i18n/fr'
import en from '../i18n/en'
import { traduire } from '../i18n/traduire'
import { ecrire, lire } from '../lib/storage'

const dictionnaires = { fr, en }
const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [langue, setLangue] = useState(() => (lire('preferenceLangue', 'fr') === 'en' ? 'en' : 'fr'))

  useEffect(() => {
    ecrire('preferenceLangue', langue)
    document.documentElement.lang = langue
  }, [langue])

  const t = (cle, variables) => traduire(dictionnaires[langue], cle, variables)

  return <LanguageContext.Provider value={{ langue, setLangue, t }}>{children}</LanguageContext.Provider>
}

export const useTranslation = () => useContext(LanguageContext)
