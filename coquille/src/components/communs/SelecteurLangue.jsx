import { useTranslation } from '../../context/LanguageContext'

export default function SelecteurLangue() {
  const { langue, setLangue, t } = useTranslation()
  return (
    <div className="flex rounded-full bg-nuit/5 p-1" role="group" aria-label={t('commun.langue')}>
      {['fr', 'en'].map((code) => (
        <button key={code} onClick={() => setLangue(code)} aria-pressed={langue === code}
          className={`cursor-pointer rounded-full px-3 py-1 text-sm font-bold uppercase ${langue === code ? 'bg-nuit text-creme' : ''}`}>
          {code}
        </button>
      ))}
    </div>
  )
}
