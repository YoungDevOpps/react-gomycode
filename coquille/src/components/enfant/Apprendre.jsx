import { Link } from 'react-router'
import { useTranslation } from '../../context/LanguageContext'
import { DOMAINES } from '../../data/exercices'
import Icone from '../communs/Icone'

export default function Apprendre() {
  const { t } = useTranslation()

  return (
    <div className="space-y-5 text-center">
      <h1 className="text-4xl">{t('apprendre.choisir')}</h1>
      <div className="grid grid-cols-2 gap-4">
        {DOMAINES.map((d) => (
          <Link key={d.id} to={d.id} className={`font-titre p-6 text-xl font-semibold ${d.style}`}>
            <Icone nom={d.id} className="mx-auto mb-2 !block text-5xl" />
            {t(`apprendre.${d.id}`)}
          </Link>
        ))}
      </div>
    </div>
  )
}
