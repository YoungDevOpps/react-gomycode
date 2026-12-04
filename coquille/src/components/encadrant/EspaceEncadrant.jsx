import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router'
import { LogOut, Shell } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { useTranslation } from '../../context/LanguageContext'
import Navigation from '../communs/Navigation'
import { Tabs, TabsContent, TabsList } from '../ui/Tabs'
import Dashboard from './Dashboard'
import DemandesAmi from './DemandesAmi'
import FicheEnfant from './FicheEnfant'
import Messagerie from './Messagerie'

export default function EspaceEncadrant() {
  const { t } = useTranslation()
  const { encadrant, mesEnfants, deconnecter, ouvrirEspaceEnfant } = useAuth()
  const { demandesAmi } = useData()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  // L'onglet actif se lit dans l'adresse : /encadrant/demandes -> "demandes"
  const partie = pathname.split('/')[2]
  const onglet = partie === 'demandes' || partie === 'messages' ? partie : 'tableau'

  // On approuve les demandes reçues par ses propres enfants.
  const enAttente = demandesAmi.filter(
    (d) => d.statut === 'en_attente' && mesEnfants.some((e) => e.id === d.versEnfantId))

  const onglets = [
    { id: 'tableau', texte: t('encadrant.tableau') },
    { id: 'demandes', texte: `${t('encadrant.demandes')}${enAttente.length ? ` (${enAttente.length})` : ''}` },
    { id: 'messages', texte: t('encadrant.messages') },
  ]

  return (
    <>
      <Navigation>
        <button className="bouton bouton-discret" onClick={deconnecter} aria-label={t('commun.deconnexion')}>
          <LogOut size={20} />
        </button>
      </Navigation>
      <main className="mx-auto max-w-5xl px-4 pb-16">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-4xl">{t('encadrant.bonjour', { nom: encadrant.nom })}</h1>
          <button className="bouton bouton-soleil" onClick={ouvrirEspaceEnfant} disabled={!mesEnfants.length}>
            <Shell size={20} /> {t('encadrant.versEnfant')}
          </button>
        </div>
        <Tabs value={onglet} onValueChange={(o) => navigate(o === 'tableau' ? '/encadrant' : `/encadrant/${o}`)}>
          <TabsList onglets={onglets} />
          <TabsContent value={onglet}>
            <Routes>
              <Route index element={<Dashboard />} />
              <Route path="enfants/:id" element={<PageFiche />} />
              <Route path="demandes" element={<DemandesAmi demandes={enAttente} />} />
              <Route path="messages" element={<Messagerie />} />
              <Route path="*" element={<Navigate to="/encadrant" replace />} />
            </Routes>
          </TabsContent>
        </Tabs>
      </main>
    </>
  )
}

function PageFiche() {
  const { id } = useParams()
  const { mesEnfants } = useAuth()
  const enfant = mesEnfants.find((e) => e.id === id)
  return enfant ? <FicheEnfant enfant={enfant} /> : <Navigate to="/encadrant" replace />
}
