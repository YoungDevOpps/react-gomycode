import { Hourglass } from 'lucide-react'
import { useData } from '../../context/DataContext'
import { useTranslation } from '../../context/LanguageContext'
import { INTERETS } from '../../data/listes'
import { suggestions } from '../../lib/regles'
import Avatar from '../communs/Avatar'
import Icone from '../communs/Icone'
import { useToast } from '../ui/Toast'

export default function EspaceAmis({ enfant }) {
  const { t } = useTranslation()
  const { enfants, demandesAmi, demanderAmi } = useData()
  const toast = useToast()
  const trouver = (id) => enfants.find((e) => e.id === id)

  const proposes = suggestions(enfant.id, enfants, demandesAmi)
  const enAttente = demandesAmi
    .filter((d) => d.deEnfantId === enfant.id && d.statut === 'en_attente')
    .map((d) => trouver(d.versEnfantId))
  const amis = enfant.amisIds.map(trouver)

  function demander(id) {
    demanderAmi(enfant.id, id)
    toast(t('ami.demandeEnvoyee'))
  }

  return (
    <div className="space-y-8 text-center">
      {amis.length > 0 && (
        <section>
          <h2 className="mb-3 text-3xl">{t('ami.mesAmis')}</h2>
          <ul className="flex flex-wrap justify-center gap-4">
            {amis.map((a) => (
              <li key={a.id} className="coque anim-apparaitre w-36 bg-soleil/40 p-4">
                <Avatar nom={a.avatar} />
                <span className="font-titre block text-xl">{a.prenom}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section>
        <h1 className="mb-3 text-3xl">{t('ami.titre')}</h1>
        {!proposes.length && !enAttente.length && <p>{t('ami.aucun')}</p>}
        <ul className="flex flex-wrap justify-center gap-4">
          {proposes.map((autre) => (
            <li key={autre.id} className="carte w-60">
              <Avatar nom={autre.avatar} className="size-20 text-5xl" />
              <p className="font-titre text-2xl">{autre.prenom}</p>
              <p className="text-sm">{t('ami.commun')}</p>
              <p className="mb-3 flex justify-center gap-2 text-3xl">
                {INTERETS.filter((i) => autre.centresInteret.includes(i.id) && enfant.centresInteret.includes(i.id))
                  .map((i) => <span key={i.id} role="img" aria-label={t(`interets.${i.id}`)} title={t(`interets.${i.id}`)}><Icone nom={i.id} /></span>)}
              </p>
              <button className="bouton bouton-sauge" onClick={() => demander(autre.id)}>{t('ami.devenir')}</button>
            </li>
          ))}
          {enAttente.map((autre) => (
            <li key={autre.id} className="carte w-60">
              <Avatar nom={autre.avatar} className="size-20 text-5xl" />
              <p className="font-titre text-2xl">{autre.prenom}</p>
              <p className="erreur mt-2"><Hourglass size={18} className="mr-1 inline" /> {t('ami.attente')}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
