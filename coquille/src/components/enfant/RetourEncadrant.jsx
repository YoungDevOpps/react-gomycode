import { useState } from 'react'
import { Lock } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTranslation } from '../../context/LanguageContext'
import Dialog from '../ui/Dialog'

export default function RetourEncadrant() {
  const { t } = useTranslation()
  const { encadrant, revenirEncadrant } = useAuth()
  const [ouvert, setOuvert] = useState(false)
  const [motDePasse, setMotDePasse] = useState('')
  const [erreur, setErreur] = useState(false)

  function changer(valeur) {
    setOuvert(valeur)
    setMotDePasse('')
    setErreur(false)
  }

  function valider(event) {
    event.preventDefault()
    if (motDePasse !== encadrant.motDePasse) return setErreur(true)
    revenirEncadrant()
  }

  return (
    <>
      <button className="flex cursor-pointer items-center gap-1 text-sm underline opacity-70" onClick={() => changer(true)}>
        <Lock size={14} /> {t('enfant.adulte')}
      </button>
      <Dialog ouvert={ouvert} onChange={changer} titre={t('adulte.titre')}>
        <form onSubmit={valider} className="space-y-3">
          <label className="block">
            {t('adulte.aide')}
            <input type="password" autoFocus className="champ mt-1" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} />
          </label>
          {erreur && <p className="erreur" role="alert">{t('erreurs.motDePasse')}</p>}
          <button className="bouton bouton-sauge w-full">{t('adulte.valider')}</button>
        </form>
      </Dialog>
    </>
  )
}
