import { useState } from 'react'
import { useData } from '../../context/DataContext'
import { useTranslation } from '../../context/LanguageContext'
import { BESOINS } from '../../data/listes'
import Icone from '../communs/Icone'

export default function JeVeuxDire({ enfant }) {
  const { t } = useTranslation()
  const { ajouter } = useData()
  const [choisi, setChoisi] = useState(null)
  const phrase = (b) => t(b === 'aide' ? 'dire.aide_moi' : `dire.${b}`)

  function dire(besoin) {
    setChoisi(besoin)
    ajouter(enfant.id, 'besoins', { besoin })
  }

  if (choisi) {
    return (
      <div className="anim-apparaitre space-y-6 text-center" role="status">
        <div className="galet space-y-4 bg-white p-8">
          <Icone nom={choisi} className="mx-auto !block text-9xl" />
          <p className="font-titre text-5xl font-semibold">{phrase(choisi)}</p>
        </div>
        <p className="text-xl">{t('dire.montre')}</p>
        <button className="bouton bouton-sauge" onClick={() => setChoisi(null)}>{t('commun.fermer')}</button>
      </div>
    )
  }

  return (
    <div className="space-y-5 text-center">
      <h1 className="text-4xl">{t('dire.titre')}</h1>
      <p className="text-xl">{t('dire.aide')}</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {BESOINS.map((b) => (
          <button key={b} onClick={() => dire(b)} className="galet cursor-pointer bg-white p-4">
            <Icone nom={b} className="mx-auto mb-2 !block text-6xl" />
            <span className="font-titre text-lg">{phrase(b)}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
