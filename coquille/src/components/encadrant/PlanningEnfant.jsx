import { X } from 'lucide-react'
import { useData } from '../../context/DataContext'
import { useTranslation } from '../../context/LanguageContext'
import { ACTIVITES } from '../../data/listes'
import { nouvelId } from '../../lib/regles'
import Icone from '../communs/Icone'

export default function PlanningEnfant({ enfant }) {
  const { t } = useTranslation()
  const { changerPlanning } = useData()
  const { planning } = enfant

  return (
    <section className="carte space-y-3">
      <h3 className="text-xl">{t('planning.modifier')}</h3>
      <p className="text-sm">{t('planning.prevenu')}</p>
      <ol className="space-y-2">
        {planning.map((etape) => (
          <li key={etape.id} className="flex items-center gap-3 rounded-full bg-creme py-1 pr-1 pl-4">
            <Icone nom={etape.activite} size={22} />
            <span className="flex-1 font-bold">{t(`activites.${etape.activite}`)}</span>
            <button className="cursor-pointer p-2"
              aria-label={t('planning.retirer', { nom: t(`activites.${etape.activite}`) })}
              onClick={() => changerPlanning(enfant.id, planning.filter((e) => e.id !== etape.id))}>
              <X size={18} />
            </button>
          </li>
        ))}
      </ol>
      <h4 className="font-bold">{t('planning.ajouter')}</h4>
      <div className="flex flex-wrap gap-2">
        {ACTIVITES.map((a) => (
          <button key={a} className="flex cursor-pointer items-center gap-1 rounded-full bg-nuit/5 px-3 py-2"
            onClick={() => changerPlanning(enfant.id, [...planning, { id: nouvelId(), activite: a }])}>
            <Icone nom={a} /> {t(`activites.${a}`)}
          </button>
        ))}
      </div>
    </section>
  )
}
