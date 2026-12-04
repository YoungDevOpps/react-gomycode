import { Mail } from 'lucide-react'
import { Link } from 'react-router'
import { useData } from '../../context/DataContext'
import { useTranslation } from '../../context/LanguageContext'
import { entreeDuJour, stadeMascotte } from '../../lib/regles'
import Icone from '../communs/Icone'
import Mascotte from '../communs/Mascotte'
import Message from '../communs/Message'

const entrees = [
  { id: 'dire', chemin: 'dire', style: 'bg-nuit text-creme galet' },
  { id: 'planning', chemin: 'planning', style: 'bg-sauge text-white coque' },
  { id: 'calme', chemin: 'calme', style: 'bg-soleil galet' },
  { id: 'apprendre', chemin: 'apprendre', style: 'bg-corail coque' },
  { id: 'emotions', chemin: 'emotions', style: 'bg-soleil coque' },
  { id: 'routine', chemin: 'routine', style: 'bg-sauge text-white galet' },
  { id: 'quiz', chemin: 'gouts', style: 'bg-corail galet' },
  { id: 'amis', chemin: 'amis', style: 'bg-white coque' },
]

export default function Accueil({ enfant }) {
  const { t } = useTranslation()
  const { messagesEncadrant } = useData()
  const humeur = entreeDuJour(enfant.progression.emotions)?.humeur
  const message = messagesEncadrant.filter((m) => m.enfantId === enfant.id).at(-1)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-center gap-4">
        <Mascotte stade={stadeMascotte(enfant)} humeur={humeur ?? 'joyeux'} className="w-28" />
        <h1 className="mb-5 text-4xl">{t('enfant.salut', { prenom: enfant.prenom })}</h1>
      </div>
      {message && (
        <div className="galet anim-apparaitre bg-white px-5 py-3">
          <h2 className="flex items-center gap-2 text-lg"><Mail size={20} /> {t('enfant.message')}</h2>
          <p className="text-2xl break-words"><Message message={message} /></p>
        </div>
      )}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {entrees.map((e) => (
          <Link key={e.id} to={`/enfant/${e.chemin}`}
            className={`font-titre p-3 text-center text-lg font-semibold transition-transform hover:-translate-y-1 ${e.style}`}>
            <Icone nom={e.id} className="mx-auto mb-1 !block text-4xl" />
            {t(`enfant.${e.id}`)}
          </Link>
        ))}
      </div>
    </div>
  )
}
