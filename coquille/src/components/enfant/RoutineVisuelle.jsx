import { Check } from 'lucide-react'
import { useData } from '../../context/DataContext'
import { useTranslation } from '../../context/LanguageContext'
import { TACHES } from '../../data/listes'
import { entreeDuJour } from '../../lib/regles'
import Icone from '../communs/Icone'
import Recompense from './Recompense'

export default function RoutineVisuelle({ enfant }) {
  const { t } = useTranslation()
  const { noter } = useData()
  const faites = entreeDuJour(enfant.progression.routine)?.tachesFaites ?? []
  const fini = faites.length === TACHES.length

  function basculer(id) {
    const tachesFaites = faites.includes(id) ? faites.filter((f) => f !== id) : [...faites, id]
    noter(enfant.id, 'routine', { tachesFaites })
  }

  return (
    <div className="space-y-5 text-center">
      <h1 className="text-4xl">{t('routine.titre')}</h1>
      <p className="text-xl">{t('routine.aide')}</p>
      {fini && <Recompense texte={t('routine.fini')} />}
      <ol className="space-y-3">
        {TACHES.map(({ id }, i) => {
          const ok = faites.includes(id)
          return (
            <li key={id} className={i % 2 ? 'sm:pl-16' : 'sm:pr-16'}>
              <button onClick={() => basculer(id)} aria-pressed={ok}
                className={`galet flex w-full cursor-pointer items-center gap-4 p-4 text-left ${ok ? 'bg-sauge text-white' : 'bg-white'}`}>
                <span className="goutte bg-creme p-3 text-4xl text-nuit"><Icone nom={id} /></span>
                <span className="font-titre flex-1 text-2xl">{t(`taches.${id}`)}</span>
                {ok && <Check size={36} strokeWidth={3} aria-hidden="true" />}
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
