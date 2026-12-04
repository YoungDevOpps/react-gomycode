import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { useTranslation } from '../../context/LanguageContext'
import { AVATARS, INTERETS } from '../../data/listes'
import { validerEnfant } from '../../lib/regles'
import Avatar from '../communs/Avatar'
import Icone from '../communs/Icone'
import Dialog from '../ui/Dialog'
import { useToast } from '../ui/Toast'

const vide = { prenom: '', age: '', avatar: AVATARS[3], centresInteret: [] }

export default function AjoutEnfant({ ouvert, onChange }) {
  const { t } = useTranslation()
  const { encadrant } = useAuth()
  const { ajouterEnfant } = useData()
  const toast = useToast()
  const [form, setForm] = useState(vide)
  const [erreur, setErreur] = useState(null)

  function basculer(id) {
    const liste = form.centresInteret
    setForm({ ...form, centresInteret: liste.includes(id) ? liste.filter((i) => i !== id) : [...liste, id] })
  }

  function envoyer(event) {
    event.preventDefault()
    const probleme = validerEnfant(form)
    if (probleme) return setErreur(probleme)
    ajouterEnfant(encadrant.id, form)
    toast(t('formulaire.ajoute', { prenom: form.prenom.trim() }))
    setForm(vide)
    setErreur(null)
    onChange(false)
  }

  return (
    <Dialog ouvert={ouvert} onChange={onChange} titre={t('encadrant.ajouter')}>
      <form onSubmit={envoyer} noValidate className="space-y-4">
        <label className="block font-bold">
          {t('formulaire.prenom')}
          <input className="champ mt-1" maxLength={20} value={form.prenom}
            onChange={(e) => setForm({ ...form, prenom: e.target.value })} />
        </label>
        <label className="block font-bold">
          {t('formulaire.age')}
          <input className="champ mt-1" type="number" min="5" max="15" value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })} />
        </label>
        <fieldset>
          <legend className="mb-2 font-bold">{t('formulaire.avatar')}</legend>
          <div className="flex flex-wrap gap-2">
            {AVATARS.map((a) => (
              <button type="button" key={a} aria-pressed={form.avatar === a} aria-label={t(`avatars.${a}`)}
                onClick={() => setForm({ ...form, avatar: a })}
                className={`goutte cursor-pointer border-4 ${form.avatar === a ? 'border-nuit' : 'border-transparent'}`}>
                <Avatar nom={a} className="size-12 text-2xl" />
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 font-bold">{t('formulaire.interets')}</legend>
          <div className="flex flex-wrap gap-2">
            {INTERETS.map(({ id }) => (
              <button type="button" key={id} aria-pressed={form.centresInteret.includes(id)} onClick={() => basculer(id)}
                className={`cursor-pointer rounded-full px-3 py-2 ${form.centresInteret.includes(id) ? 'bg-sauge font-bold text-white' : 'bg-nuit/5'}`}>
                <Icone nom={id} /> {t(`interets.${id}`)}
              </button>
            ))}
          </div>
        </fieldset>
        {erreur && <p className="erreur" role="alert">{t(erreur)}</p>}
        <button className="bouton bouton-sauge w-full">{t('formulaire.enregistrer')}</button>
      </form>
    </Dialog>
  )
}
