import { Check, X } from 'lucide-react'
import { useData } from '../../context/DataContext'
import { useTranslation } from '../../context/LanguageContext'
import Avatar from '../communs/Avatar'
import { useToast } from '../ui/Toast'

export default function DemandesAmi({ demandes }) {
  const { t } = useTranslation()
  const { enfants, repondre } = useData()
  const toast = useToast()
  const trouver = (id) => enfants.find((e) => e.id === id)

  if (!demandes.length) return <p className="carte">{t('demandes.aucune')}</p>

  function decider(id, accepte) {
    repondre(id, accepte)
    toast(t(accepte ? 'demandes.approuvee' : 'demandes.refusee'))
  }

  return (
    <ul className="space-y-4">
      {demandes.map((d) => {
        const de = trouver(d.deEnfantId)
        const vers = trouver(d.versEnfantId)
        return (
          <li key={d.id} className="carte anim-apparaitre flex flex-wrap items-center gap-4">
            <Avatar nom={de.avatar} /><Avatar nom={vers.avatar} />
            <div className="flex-1">
              <p className="text-lg font-bold">{t('demandes.veutAmi', { de: de.prenom, vers: vers.prenom })}</p>
              <p className="text-sm">{t('demandes.pour', { vers: vers.prenom })}</p>
            </div>
            <button className="bouton bouton-sauge" onClick={() => decider(d.id, true)}><Check size={20} /> {t('demandes.approuver')}</button>
            <button className="bouton bouton-discret" onClick={() => decider(d.id, false)}><X size={20} /> {t('demandes.refuser')}</button>
          </li>
        )
      })}
    </ul>
  )
}
