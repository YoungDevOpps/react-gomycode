import { ArrowLeft } from 'lucide-react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router'
import { useAuth } from '../../context/AuthContext'
import { useTranslation } from '../../context/LanguageContext'
import Navigation from '../communs/Navigation'
import Vague from '../communs/Vague'
import Accueil from './Accueil'
import Apprendre from './Apprendre'
import ChoixEnfant from './ChoixEnfant'
import CoinCalme from './CoinCalme'
import EspaceAmis from './EspaceAmis'
import Exercice from './Exercice'
import JeVeuxDire from './JeVeuxDire'
import JournalEmotions from './JournalEmotions'
import MonPlanning from './MonPlanning'
import QuizInterets from './QuizInterets'
import RetourEncadrant from './RetourEncadrant'
import RoutineVisuelle from './RoutineVisuelle'

export default function EspaceEnfant() {
  const { enfant } = useAuth()

  // Tant qu'aucun enfant n'est choisi, seule la page de choix existe.
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation><RetourEncadrant /></Navigation>
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-8">
        <Routes>
          <Route index element={<ChoixEnfant />} />
          {enfant && (
            <>
              <Route path="accueil" element={<Accueil enfant={enfant} />} />
              <Route path="dire" element={<Page><JeVeuxDire enfant={enfant} /></Page>} />
              <Route path="planning" element={<Page><MonPlanning enfant={enfant} /></Page>} />
              <Route path="calme" element={<Page><CoinCalme enfant={enfant} /></Page>} />
              <Route path="emotions" element={<Page><JournalEmotions enfant={enfant} /></Page>} />
              <Route path="routine" element={<Page><RoutineVisuelle enfant={enfant} /></Page>} />
              <Route path="gouts" element={<Page><QuizInterets enfant={enfant} /></Page>} />
              <Route path="amis" element={<Page><EspaceAmis enfant={enfant} /></Page>} />
              <Route path="apprendre" element={<Page><Apprendre /></Page>} />
              <Route path="apprendre/:domaine" element={<Page><Exercice enfant={enfant} /></Page>} />
            </>
          )}
          <Route path="*" element={<Navigate to="/enfant" replace />} />
        </Routes>
      </main>
      <Vague couleur="text-corail/30" />
    </div>
  )
}

function Page({ children }) {
  const { t } = useTranslation()
  const dansExercice = useLocation().pathname.startsWith('/enfant/apprendre/')

  return (
    <>
      <Link className="bouton bouton-discret mb-4" to={dansExercice ? '/enfant/apprendre' : '/enfant/accueil'}>
        <ArrowLeft size={22} /> {t('commun.retour')}
      </Link>
      {children}
    </>
  )
}
