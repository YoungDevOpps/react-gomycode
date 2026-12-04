import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { useTranslation } from '../context/LanguageContext'
import { validerInscription } from '../lib/regles'
import Mascotte from './communs/Mascotte'
import Navigation from './communs/Navigation'
import Vague from './communs/Vague'
import { useToast } from './ui/Toast'

export default function Connexion() {
  const { t } = useTranslation()
  const { encadrants, inscrire, reinitialiser } = useData()
  const { connecter } = useAuth()
  const toast = useToast()
  const [inscription, setInscription] = useState(false)
  const [form, setForm] = useState({ nom: '', email: '', motDePasse: '' })
  const [erreur, setErreur] = useState(null)

  function envoyer(event) {
    event.preventDefault()
    if (inscription) {
      const probleme = validerInscription(form, encadrants)
      if (probleme) return setErreur(probleme)
      return connecter(inscrire(form).id)
    }
    const trouve = encadrants.find(
      (p) => p.email.toLowerCase() === form.email.trim().toLowerCase() && p.motDePasse === form.motDePasse)
    if (!trouve) return setErreur('erreurs.identifiants')
    connecter(trouve.id)
  }

  const champ = (nom, type) => (
    <label className="block font-bold">
      {t(`connexion.${nom}`)}
      <input type={type} className="champ mt-1" value={form[nom]}
        onChange={(e) => setForm({ ...form, [nom]: e.target.value })} />
    </label>
  )

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="mx-auto grid w-full max-w-5xl flex-1 items-center gap-10 px-4 py-6 md:grid-cols-[3fr_2fr]">
        <section className="text-center md:text-left">
          <h1 className="text-5xl leading-tight">{t('app.slogan')}</h1>
          <Mascotte humeur="joyeux" className="mx-auto mt-8 w-56 md:ml-12" />
        </section>

        <form onSubmit={envoyer} noValidate className="coque space-y-4 bg-white p-7">
          <h2 className="text-3xl">{t(inscription ? 'connexion.titreInscription' : 'connexion.titreConnexion')}</h2>
          {inscription && champ('nom', 'text')}
          {champ('email', 'email')}
          {champ('motDePasse', 'password')}
          {erreur && <p className="erreur" role="alert">{t(erreur)}</p>}
          <button className="bouton bouton-sauge w-full">
            {t(inscription ? 'connexion.sInscrire' : 'connexion.seConnecter')}
          </button>
          <button type="button" className="w-full cursor-pointer underline"
            onClick={() => { setInscription(!inscription); setErreur(null) }}>
            {t(inscription ? 'connexion.dejaCompte' : 'connexion.pasDeCompte')}
          </button>
          <p className="text-sm">{t('connexion.demo', { email: 'demo@coquille.app', motDePasse: 'demo1234' })}</p>
          <button type="button" className="cursor-pointer text-sm underline opacity-70"
            onClick={() => { reinitialiser(); toast(t('connexion.reinitialisee')) }}>
            {t('connexion.reinitialiser')}
          </button>
        </form>
      </main>
      <Vague />
    </div>
  )
}
