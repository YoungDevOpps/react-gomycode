import { useState } from 'react'
import { Send } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { useTranslation } from '../../context/LanguageContext'
import { REACTIONS } from '../../data/listes'
import { formaterDate } from '../../lib/dates'
import Avatar from '../communs/Avatar'
import Icone from '../communs/Icone'
import Message from '../communs/Message'
import { useToast } from '../ui/Toast'

export default function Messagerie() {
  const { t, langue } = useTranslation()
  const { mesEnfants } = useAuth()
  const { messagesEncadrant, envoyerMessage } = useData()
  const toast = useToast()
  const [choisi, setChoisi] = useState(null)
  const [texte, setTexte] = useState('')
  const enfant = mesEnfants.find((e) => e.id === choisi) ?? mesEnfants[0]

  if (!enfant) return <p className="carte">{t('encadrant.sansEnfant')}</p>

  const historique = messagesEncadrant.filter((m) => m.enfantId === enfant.id).reverse().slice(0, 5)

  function envoyer(contenu, cle) {
    envoyerMessage(enfant.id, contenu, cle)
    toast(t('messagerie.envoye', { prenom: enfant.prenom }))
  }

  function envoyerTexte(event) {
    event.preventDefault()
    if (!texte.trim()) return
    envoyer(texte.trim(), false)
    setTexte('')
  }

  return (
    <div className="carte space-y-5">
      <div>
        <h2 className="mb-2 text-xl">{t('messagerie.choisir')}</h2>
        <div className="flex flex-wrap gap-2">
          {mesEnfants.map((e) => (
            <button key={e.id} aria-pressed={e.id === enfant.id} onClick={() => setChoisi(e.id)}
              className={`flex cursor-pointer items-center gap-2 rounded-full py-1 pr-4 pl-1 font-bold ${e.id === enfant.id ? 'bg-soleil' : 'bg-nuit/5'}`}>
              <Avatar nom={e.avatar} className="size-10 text-2xl" /> {e.prenom}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h2 className="mb-2 text-xl">{t('messagerie.reactions')}</h2>
        <div className="flex flex-wrap gap-2">
          {REACTIONS.map((r) => (
            <button key={r} className="bouton bouton-discret" onClick={() => envoyer(`reactions.${r}`, true)}>
              {t(`reactions.${r}`)} <Icone nom={r} />
            </button>
          ))}
        </div>
      </div>
      <form onSubmit={envoyerTexte} className="space-y-2">
        <label className="font-titre block text-xl font-semibold" htmlFor="message">{t('messagerie.libre')}</label>
        <textarea id="message" className="champ" rows={2} maxLength={140} value={texte} onChange={(e) => setTexte(e.target.value)} />
        <button className="bouton bouton-sauge" disabled={!texte.trim()}><Send size={20} /> {t('messagerie.envoyer')}</button>
      </form>
      {historique.length > 0 && (
        <div>
          <h2 className="mb-2 text-xl">{t('messagerie.historique')}</h2>
          <ul className="space-y-1">
            {historique.map((m) => (
              <li key={m.id}>{formaterDate(m.date, langue)} · <Message message={m} /></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
