import { createContext, useContext, useEffect, useState } from 'react'
import { chargerBase, sauverBase } from '../lib/storage'
import { creerSeed } from '../data/seed'
import { aujourdhui, completerEnfant, demanderAmi, etapesRestantes, enregistrerDuJour, enregistrerResultat, nouvelId, repondreDemande } from '../lib/regles'

const DataContext = createContext(null)

export function DataProvider({ children }) {
  const [base, setBase] = useState(chargerBase)

  useEffect(() => sauverBase(base), [base])

  const changerEnfant = (id, modifier) =>
    setBase((b) => ({ ...b, enfants: b.enfants.map((e) => (e.id === id ? modifier(e) : e)) }))

  const noter = (id, type, valeurs) =>
    changerEnfant(id, (e) => ({
      ...e,
      progression: {
        ...e.progression,
        [type]: enregistrerDuJour(e.progression[type], { date: aujourdhui(), ...valeurs }),
      },
    }))

  const actions = {
    noter,

    ajouter: (id, type, valeurs) =>
      changerEnfant(id, (e) => ({
        ...e,
        progression: {
          ...e.progression,
          [type]: [...e.progression[type], { id: nouvelId(), date: aujourdhui(), ...valeurs }],
        },
      })),

    // L'adulte modifie le planning : l'enfant en sera prévenu.
    changerPlanning: (id, planning) => changerEnfant(id, (e) => ({ ...e, planning, planningChange: true })),
    changementVu: (id) => changerEnfant(id, (e) => ({ ...e, planningChange: false })),

    terminerEtape: (id) =>
      changerEnfant(id, (e) => {
        const [courante] = etapesRestantes(e)
        if (!courante) return e
        const dejaFaites = e.planningFait.date === aujourdhui() ? e.planningFait.ids : []
        return { ...e, planningFait: { date: aujourdhui(), ids: [...dejaFaites, courante.id] } }
      }),
    recommencerPlanning: (id) => changerEnfant(id, (e) => ({ ...e, planningFait: { date: '', ids: [] } })),

    noterExercice: (id, domaine, score, total) =>
      changerEnfant(id, (e) => ({
        ...e,
        progression: {
          ...e.progression,
          apprentissage: enregistrerResultat(e.progression.apprentissage, { date: aujourdhui(), domaine, score, total }),
        },
      })),
    changerInterets: (id, centresInteret) => changerEnfant(id, (e) => ({ ...e, centresInteret })),

    inscrire({ nom, email, motDePasse }) {
      const encadrant = { id: nouvelId(), nom: nom.trim(), email: email.trim(), motDePasse, enfantsIds: [] }
      setBase((b) => ({ ...b, encadrants: [...b.encadrants, encadrant] }))
      return encadrant
    },

    ajouterEnfant(encadrantId, { prenom, age, avatar, centresInteret }) {
      const enfant = completerEnfant({
        id: nouvelId(), prenom: prenom.trim(), age: Number(age), avatar, encadrantId, centresInteret, amisIds: [],
      })
      setBase((b) => ({
        ...b,
        enfants: [...b.enfants, enfant],
        encadrants: b.encadrants.map((p) =>
          p.id === encadrantId ? { ...p, enfantsIds: [...p.enfantsIds, enfant.id] } : p),
      }))
    },

    demanderAmi: (deId, versId) =>
      setBase((b) => ({ ...b, demandesAmi: demanderAmi(b.demandesAmi, b.enfants, deId, versId) })),

    repondre: (demandeId, accepte) => setBase((b) => repondreDemande(b, demandeId, accepte)),

    envoyerMessage(enfantId, contenu, cle = false) {
      const message = { id: nouvelId(), enfantId, expediteur: 'encadrant', contenu, cle, date: aujourdhui() }
      setBase((b) => ({ ...b, messagesEncadrant: [...b.messagesEncadrant, message] }))
    },

    reinitialiser: () => setBase(creerSeed()),
  }

  return <DataContext.Provider value={{ ...base, ...actions }}>{children}</DataContext.Provider>
}

export const useData = () => useContext(DataContext)
