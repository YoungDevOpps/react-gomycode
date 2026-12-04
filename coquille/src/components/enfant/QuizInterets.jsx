import { useState } from 'react'
import { ThumbsDown, ThumbsUp } from 'lucide-react'
import { useData } from '../../context/DataContext'
import { useTranslation } from '../../context/LanguageContext'
import { INTERETS } from '../../data/listes'
import Icone from '../communs/Icone'
import Recompense from './Recompense'

const fonds = ['bg-soleil/50', 'bg-corail/40', 'bg-sauge/30']

export default function QuizInterets({ enfant }) {
  const { t } = useTranslation()
  const { noter, changerInterets } = useData()
  const [reponses, setReponses] = useState([])
  const numero = reponses.length
  const carte = INTERETS[numero]

  function repondre(aime) {
    const autres = enfant.centresInteret.filter((i) => i !== carte.id)
    changerInterets(enfant.id, aime ? [...autres, carte.id] : autres)

    const suite = [...reponses, aime]
    setReponses(suite)
    if (suite.length === INTERETS.length) {
      noter(enfant.id, 'quiz', { score: suite.filter(Boolean).length, total: suite.length })
    }
  }

  if (!carte) {
    return (
      <div className="space-y-4 text-center">
        <Recompense texte={t('quiz.fini')} />
        <p className="text-xl">{t('quiz.resultat', { score: reponses.filter(Boolean).length, total: INTERETS.length })}</p>
        <button className="bouton bouton-discret" onClick={() => setReponses([])}>{t('quiz.recommencer')}</button>
      </div>
    )
  }

  return (
    <div className="space-y-6 text-center">
      <h1 className="text-4xl">{t('quiz.titre')}</h1>
      <p aria-hidden="true">{numero + 1} / {INTERETS.length}</p>
      <div key={carte.id} className="anim-apparaitre">
        <div className={`goutte mx-auto flex size-52 items-center justify-center text-8xl ${fonds[numero % 3]}`} aria-hidden="true">
          <Icone nom={carte.id} />
        </div>
        <p className="font-titre mt-3 text-3xl">{t(`interets.${carte.id}`)}</p>
      </div>
      <div className="flex justify-center gap-4">
        <button className="bouton bouton-sauge !text-2xl" onClick={() => repondre(true)}><ThumbsUp /> {t('quiz.oui')}</button>
        <button className="bouton bouton-corail !text-2xl" onClick={() => repondre(false)}><ThumbsDown /> {t('quiz.non')}</button>
      </div>
    </div>
  )
}
