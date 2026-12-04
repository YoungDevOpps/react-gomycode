import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { useData } from '../../context/DataContext'
import { useTranslation } from '../../context/LanguageContext'
import { questionsDe } from '../../data/exercices'
import Icone from '../communs/Icone'
import Recompense from './Recompense'

export default function Exercice({ enfant }) {
  const { domaine } = useParams()
  const { t } = useTranslation()
  const { noterExercice } = useData()
  const [numero, setNumero] = useState(0)
  const [erreurs, setErreurs] = useState([])
  const [trouve, setTrouve] = useState(false)
  const [score, setScore] = useState(0)

  const questions = questionsDe(domaine, t)
  if (!questions.length) return <Navigate to="/enfant/apprendre" replace />

  if (numero === questions.length) {
    return (
      <div className="space-y-4 text-center">
        <Recompense texte={t('apprendre.fini')} />
        <p className="text-xl">{t('apprendre.resultat', { score, total: questions.length })}</p>
        <Link className="bouton bouton-sauge" to="/enfant/apprendre">{t('apprendre.autre')}</Link>
      </div>
    )
  }

  const question = questions[numero]

  function repondre(id) {
    if (id !== question.bonne) return setErreurs([...erreurs, id])
    setTrouve(true)
    if (!erreurs.length) setScore(score + 1)
  }

  function suivant() {
    // "score" contient déjà la dernière réponse : on enregistre à la fin.
    if (numero + 1 === questions.length) noterExercice(enfant.id, domaine, score, questions.length)
    setNumero(numero + 1)
    setErreurs([])
    setTrouve(false)
  }

  return (
    <div className="space-y-6 text-center">
      <p>{numero + 1} / {questions.length}</p>
      <h1 className="text-3xl">{question.consigne}</h1>
      <Illustration question={question} />

      <div className="grid grid-cols-3 gap-3">
        {question.choix.map((c) => (
          <button key={c.id} onClick={() => repondre(c.id)} aria-label={c.texte}
            disabled={trouve || erreurs.includes(c.id)}
            className={`galet flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 border-4 bg-white p-3 disabled:cursor-default
              ${trouve && c.id === question.bonne ? 'border-sauge' : 'border-transparent disabled:opacity-40'}`}>
            {c.Icone && <c.Icone size={48} aria-hidden="true" />}
            {c.couleur && <span className="goutte block size-16" style={{ background: c.couleur }} />}
            {!c.cacherTexte && <span className="font-titre text-2xl">{c.texte}</span>}
          </button>
        ))}
      </div>

      <div className="min-h-24 space-y-3" aria-live="polite">
        {trouve ? (
          <>
            <p className="anim-apparaitre font-titre text-3xl">{t('apprendre.bravo')}</p>
            <button className="bouton bouton-sauge" onClick={suivant}>{t('apprendre.suivant')}</button>
          </>
        ) : (
          erreurs.length > 0 && <p className="text-2xl">{t('apprendre.encore')}</p>
        )}
      </div>
    </div>
  )
}

function Illustration({ question }) {
  const { images, animal, Dessin } = question
  if (images) {
    return (
      <div className="flex flex-wrap justify-center gap-3" aria-hidden="true">
        {Array.from({ length: images.n }, (_, i) => <images.Dessin key={i} size={56} className="text-sauge" />)}
      </div>
    )
  }
  if (animal) return <Icone nom={animal} className="mx-auto !block text-8xl" />
  if (Dessin) return <Dessin size={96} className="mx-auto" aria-hidden="true" />
  return null
}
