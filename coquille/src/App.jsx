import { Navigate, Route, Routes } from 'react-router'
import { useAuth } from './context/AuthContext'
import Connexion from './components/Connexion'
import EspaceEncadrant from './components/encadrant/EspaceEncadrant'
import EspaceEnfant from './components/enfant/EspaceEnfant'

// Chaque situation n'ouvre qu'une partie du site. Toute autre adresse y ramène.
// Ainsi un enfant ne peut pas atteindre /encadrant avec "retour" ou en tapant l'adresse.
export default function App() {
  const { encadrant, mode } = useAuth()

  let accueil = '/connexion'
  if (encadrant) accueil = mode === 'enfant' ? '/enfant' : '/encadrant'
  const Espace = { '/connexion': Connexion, '/enfant': EspaceEnfant, '/encadrant': EspaceEncadrant }[accueil]

  return (
    <Routes>
      <Route path={`${accueil}/*`} element={<Espace />} />
      <Route path="*" element={<Navigate to={accueil} replace />} />
    </Routes>
  )
}
