import { useEffect, useState } from 'react'
import { useData } from '../../context/DataContext'
import { useTranslation } from '../../context/LanguageContext'
import Mascotte from '../communs/Mascotte'

const PHASES = 8
const SECONDES = 4

export default function CoinCalme({ enfant }) {
  const { t } = useTranslation()
  const { ajouter } = useData()
  const [avant, setAvant] = useState(null)
  const [phase, setPhase] = useState(0)
  const [fini, setFini] = useState(false)
  const respire = avant !== null && phase < PHASES

  useEffect(() => {
    if (!respire) return
    const attente = setTimeout(() => setPhase(phase + 1), SECONDES * 1000)
    return () => clearTimeout(attente)
  }, [respire, phase])

  function terminer(apres) {
    ajouter(enfant.id, 'calmes', { avant, apres })
    setFini(true)
  }

  if (fini) {
    return (
      <div className="anim-apparaitre text-center" role="status">
        <Mascotte stade={2} humeur="calme" className="mx-auto w-44" />
        <p className="font-titre text-3xl">{t('calme.merci')}</p>
      </div>
    )
  }

  if (avant === null) return <Echelle question={t('calme.combien')} choisir={setAvant} />
  if (!respire) return <Echelle question={t('calme.maintenant')} choisir={terminer} />

  const inspire = phase % 2 === 0
  return (
    <div className="space-y-4 text-center">
      <div className="relative mx-auto flex size-72 items-center justify-center">
        <Rond inspire={inspire} key="rond" />
        <Mascotte stade={2} humeur="calme" className="relative w-32" />
      </div>
      <p className="font-titre text-4xl" aria-live="polite">{t(inspire ? 'calme.inspire' : 'calme.souffle')}</p>
      <button className="bouton bouton-discret" onClick={() => setPhase(PHASES)}>{t('calme.stop')}</button>
    </div>
  )
}

function Rond({ inspire }) {
  const [grand, setGrand] = useState(false)
  useEffect(() => {
    const attente = setTimeout(() => setGrand(inspire), 50)
    return () => clearTimeout(attente)
  }, [inspire])

  return (
    <span aria-hidden="true" className="goutte absolute inset-0 bg-sauge/25"
      style={{ transform: `scale(${grand ? 1 : 0.55})`, transition: `transform ${SECONDES}s ease-in-out` }} />
  )
}

function Echelle({ question, choisir }) {
  const { t } = useTranslation()
  const tailles = ['size-10', 'size-12', 'size-14', 'size-16', 'size-20']

  return (
    <div className="space-y-6 text-center">
      <h1 className="text-3xl">{question}</h1>
      <div className="flex items-end justify-center gap-2">
        {tailles.map((taille, i) => (
          <button key={taille} onClick={() => choisir(i + 1)} aria-label={t('calme.niveau', { n: i + 1 })}
            className="flex cursor-pointer flex-col items-center gap-2">
            <span className={`goutte block bg-corail ${taille}`} />
            <span className="font-titre text-2xl">{i + 1}</span>
          </button>
        ))}
      </div>
      <p className="flex justify-between px-6 text-lg"><span>{t('calme.petit')}</span><span>{t('calme.grand')}</span></p>
    </div>
  )
}
