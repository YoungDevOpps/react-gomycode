import { useState } from 'react'
import { Link } from 'react-router'
import { useData } from '../../context/DataContext'
import { useTranslation } from '../../context/LanguageContext'
import { EMOTIONS } from '../../data/listes'
import { formaterDate } from '../../lib/dates'
import { entreeDuJour } from '../../lib/regles'
import Visage from '../communs/Visage'

export default function JournalEmotions({ enfant }) {
  const { t, langue } = useTranslation()
  const { noter } = useData()
  const [touche, setTouche] = useState(null)
  const duJour = entreeDuJour(enfant.progression.emotions)?.humeur
  const historique = [...enfant.progression.emotions].sort((a, b) => a.date.localeCompare(b.date)).slice(-7)

  function choisir(humeur) {
    noter(enfant.id, 'emotions', { humeur })
    setTouche(humeur)
  }

  return (
    <div className="space-y-6 text-center">
      <h1 className="text-4xl">{t('emotions.titre')}</h1>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {EMOTIONS.map((e) => (
          <button key={e} onClick={() => choisir(e)} aria-pressed={duJour === e}
            className={`galet cursor-pointer border-4 bg-white p-4 odd:rotate-1 even:-rotate-1 ${duJour === e ? 'border-nuit' : 'border-transparent'}`}>
            <span key={touche === e ? 'anime' : 'fixe'} className={`block ${touche === e ? `anim-${e}` : ''}`}>
              <Visage humeur={e} className="mx-auto size-24" />
            </span>
            <span className="font-titre text-xl">{t(`emotions.${e}`)}</span>
          </button>
        ))}
      </div>
      <p className="min-h-8 text-xl font-bold" aria-live="polite">{touche && t('emotions.merci')}</p>
      {['colere', 'inquiet', 'triste'].includes(touche) && (
        <Link className="bouton bouton-soleil anim-apparaitre" to="/enfant/calme">{t('calme.proposer')}</Link>
      )}
      {historique.length > 0 && (
        <section>
          <h2 className="mb-2 text-2xl">{t('emotions.historique')}</h2>
          <ul className="flex flex-wrap justify-center gap-3">
            {historique.map((h) => (
              <li key={h.date} className="text-sm">
                <Visage humeur={h.humeur} className="mx-auto size-10" />
                <span className="sr-only">{t(`emotions.${h.humeur}`)} </span>
                {formaterDate(h.date, langue)}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
