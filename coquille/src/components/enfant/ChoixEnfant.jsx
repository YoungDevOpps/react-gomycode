import { useNavigate } from 'react-router'
import { useAuth } from '../../context/AuthContext'
import { useTranslation } from '../../context/LanguageContext'
import Avatar from '../communs/Avatar'

export default function ChoixEnfant() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { mesEnfants, choisirEnfant } = useAuth()

  return (
    <div className="text-center">
      <h1 className="my-6 text-4xl">{t('enfant.quiEsTu')}</h1>
      <div className="flex flex-wrap justify-center gap-6">
        {mesEnfants.map((e) => (
          <button key={e.id} className="coque bouton-discret w-40 cursor-pointer p-5 odd:translate-y-4"
            onClick={() => { choisirEnfant(e.id); navigate('/enfant/accueil') }}>
            <Avatar nom={e.avatar} className="size-24 text-6xl" />
            <span className="font-titre mt-2 block text-2xl">{e.prenom}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
