import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useTranslation } from '../../context/LanguageContext'
import { MINUTEURS } from '../../data/listes'

// Un compte à rebours façon tableau de score. Sans son.
export default function Minuteur() {
  const { t } = useTranslation()
  const [secondes, setSecondes] = useState(null)

  const [enPause, setEnPause] = useState(false)

  useEffect(() => {
    if (!secondes || enPause) return
    const attente = setTimeout(() => setSecondes(secondes - 1), 1000)
    return () => clearTimeout(attente)
  }, [secondes, enPause])

  // Lance un nouveau décompte (ou l'arrête avec null) : on n'est plus en pause.
  function regler(valeur) {
    setSecondes(valeur)
    setEnPause(false)
  }

  const reste = secondes ?? 0
  const minutes = Math.floor(reste / 60)

  return (
    <section className="galet space-y-4 bg-white p-4">
      <h2 className="text-xl">{t('planning.minuteur')}</h2>

      <div className="mx-auto flex w-fit items-start gap-3 rounded-lg border-4 border-soleil bg-nuit p-4" role="timer">
        <Chiffres nombre={minutes} titre={t('planning.min_titre')} />
        <span className="font-titre text-5xl leading-[4.5rem] text-soleil">:</span>
        <Chiffres nombre={reste % 60} titre={t('planning.sec_titre')} />
      </div>

      <p className="min-h-7 text-lg font-bold" aria-live="polite">{secondes === 0 && t('planning.temps')}</p>

      <div className="flex flex-wrap justify-center gap-2">
        {MINUTEURS.map((n) => (
          <button key={n} className="bouton bouton-discret" onClick={() => regler(n * 60)}>
            {t('planning.minutes', { n })}
          </button>
        ))}
        {secondes > 0 && (
          <button className="bouton bouton-soleil" onClick={() => setEnPause(!enPause)}>
            {enPause ? <Play size={20} /> : <Pause size={20} />}
            {t(enPause ? 'planning.reprendre' : 'planning.pause')}
          </button>
        )}
        {secondes !== null && (
          <button className="bouton bouton-discret" onClick={() => regler(null)}>{t('planning.arreter')}</button>
        )}
      </div>
    </section>
  )
}

function Chiffres({ nombre, titre }) {
  const [dizaine, unite] = String(nombre).padStart(2, '0')
  return (
    <div className="text-center">
      <div className="flex gap-1">
        {[dizaine, unite].map((chiffre, i) => (
          <span key={i} className="font-titre w-12 rounded-sm bg-creme text-5xl leading-[4.5rem] font-semibold tabular-nums">
            {chiffre}
          </span>
        ))}
      </div>
      <p className="mt-1 text-sm font-bold text-creme uppercase">{titre}</p>
    </div>
  )
}
