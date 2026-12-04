import { Shell } from 'lucide-react'
import { useTranslation } from '../../context/LanguageContext'
import ModeCalme from './ModeCalme'
import SelecteurLangue from './SelecteurLangue'

export default function Navigation({ children }) {
  const { t } = useTranslation()
  return (
    <header className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4">
      <span className="font-titre flex items-center gap-2 text-2xl font-semibold"><Shell className="text-corail" /> {t('app.nom')}</span>
      <div className="flex flex-wrap items-center gap-3">
        <ModeCalme />
        <SelecteurLangue />
        {children}
      </div>
    </header>
  )
}
