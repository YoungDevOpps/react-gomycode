import { createContext, useContext, useEffect, useState } from 'react'
import { ecrire, lire } from '../lib/storage'
import { useData } from './DataContext'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const { encadrants, enfants } = useData()
  const [session, setSession] = useState(() => lire('session', null))

  useEffect(() => ecrire('session', session), [session])

  const encadrant = encadrants.find((p) => p.id === session?.encadrantId)
  const mesEnfants = enfants.filter((e) => e.encadrantId === encadrant?.id)
  const enfant = mesEnfants.find((e) => e.id === session?.enfantId)

  const valeur = {
    encadrant,
    mesEnfants,
    enfant,
    mode: session?.mode,
    connecter: (id) => setSession({ encadrantId: id, mode: 'encadrant', enfantId: null }),
    deconnecter: () => setSession(null),
    ouvrirEspaceEnfant: () => setSession((s) => ({ ...s, mode: 'enfant', enfantId: null })),
    choisirEnfant: (enfantId) => setSession((s) => ({ ...s, enfantId })),
    revenirEncadrant: () => setSession((s) => ({ ...s, mode: 'encadrant', enfantId: null })),
  }

  return <AuthContext.Provider value={valeur}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
