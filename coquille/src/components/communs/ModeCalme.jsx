import { useEffect, useState } from 'react'
import { useTranslation } from '../../context/LanguageContext'
import { ecrire, lire } from '../../lib/storage'
import Switch from '../ui/Switch'

export default function ModeCalme() {
  const { t } = useTranslation()
  const [calme, setCalme] = useState(() => lire('modeCalme', false) === true)

  useEffect(() => {
    document.documentElement.classList.toggle('calme', calme)
    ecrire('modeCalme', calme)
  }, [calme])

  return <Switch actif={calme} onChange={setCalme} label={t('commun.modeCalme')} />
}
