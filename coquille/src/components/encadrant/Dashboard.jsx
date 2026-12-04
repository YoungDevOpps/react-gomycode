import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Link } from 'react-router'
import { useAuth } from '../../context/AuthContext'
import { useTranslation } from '../../context/LanguageContext'
import { TACHES } from '../../data/listes'
import { entreeDuJour } from '../../lib/regles'
import Avatar from '../communs/Avatar'
import Visage from '../communs/Visage'
import AjoutEnfant from './AjoutEnfant'

export default function Dashboard() {
  const { t } = useTranslation()
  const { mesEnfants } = useAuth()
  const [ajout, setAjout] = useState(false)

  return (
    <div className="space-y-5">
      {!mesEnfants.length && <p>{t('encadrant.sansEnfant')}</p>}
      <div className="grid items-start gap-5 md:grid-cols-2">
        {mesEnfants.map((enfant) => {
          const humeur = entreeDuJour(enfant.progression.emotions)?.humeur
          const faites = entreeDuJour(enfant.progression.routine)?.tachesFaites.length ?? 0
          const exercice = enfant.progression.apprentissage.at(-1)
          return (
            <article key={enfant.id} className="carte anim-apparaitre">
              <div className="flex items-center gap-4">
                <Avatar nom={enfant.avatar} />
                <div>
                  <h2 className="text-2xl">{enfant.prenom}</h2>
                  <p>{t('commun.ans', { age: enfant.age })}</p>
                </div>
                {humeur && <Visage humeur={humeur} className="ml-auto size-14" />}
              </div>
              <dl className="my-4 space-y-1">
                <Ligne titre={t('encadrant.humeur')} valeur={humeur ? t(`emotions.${humeur}`) : '—'} />
                <Ligne titre={t('encadrant.routine')}
                  valeur={faites === TACHES.length ? t('encadrant.faite') : t('encadrant.pasFaite')} />
                <Ligne titre={t('encadrant.apprentissage')}
                  valeur={exercice ? `${t(`apprendre.${exercice.domaine}`)} ${exercice.score}/${exercice.total}` : '—'} />
              </dl>
              <Link className="bouton bouton-discret" to={`/encadrant/enfants/${enfant.id}`}>{t('encadrant.voir')}</Link>
            </article>
          )
        })}
      </div>
      <button className="bouton bouton-corail" onClick={() => setAjout(true)}>
        <Plus size={20} /> {t('encadrant.ajouter')}
      </button>
      <AjoutEnfant ouvert={ajout} onChange={setAjout} />
    </div>
  )
}

function Ligne({ titre, valeur }) {
  return (
    <div className="flex justify-between gap-3 border-b-2 border-dotted border-nuit/10 py-1">
      <dt>{titre}</dt>
      <dd className="font-bold">{valeur}</dd>
    </div>
  )
}
