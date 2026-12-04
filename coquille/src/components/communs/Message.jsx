import { useTranslation } from '../../context/LanguageContext'
import Icone from './Icone'

export default function Message({ message }) {
  const { t } = useTranslation()
  if (!message.cle) return message.contenu
  return (
    <>
      {t(message.contenu)} <Icone nom={message.contenu.split('.')[1]} />
    </>
  )
}
