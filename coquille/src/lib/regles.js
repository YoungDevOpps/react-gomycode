import { PLANNING_DEPART } from '../data/listes'

// Date locale au format AAAA-MM-JJ.
export function aujourdhui(date = new Date()) {
  const mois = String(date.getMonth() + 1).padStart(2, '0')
  const jour = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${mois}-${jour}`
}

export function nouvelId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

// Une seule entrée par jour : la nouvelle remplace l'ancienne.
export function enregistrerDuJour(liste, entree) {
  return [...liste.filter((e) => e.date !== entree.date), entree]
}

// Un résultat par jour et par domaine d'apprentissage.
export function enregistrerResultat(liste, resultat) {
  const autres = liste.filter((r) => r.date !== resultat.date || r.domaine !== resultat.domaine)
  return [...autres, resultat]
}

export function entreeDuJour(liste) {
  return liste.find((e) => e.date === aujourdhui())
}

export function demandeEntre(demandes, a, b) {
  return demandes.find(
    (d) =>
      (d.deEnfantId === a && d.versEnfantId === b) ||
      (d.deEnfantId === b && d.versEnfantId === a),
  )
}

export function suggestions(enfantId, enfants, demandes) {
  const moi = enfants.find((e) => e.id === enfantId)
  return enfants.filter(
    (autre) =>
      autre.id !== enfantId &&
      !moi.amisIds.includes(autre.id) &&
      !demandeEntre(demandes, enfantId, autre.id) &&
      autre.centresInteret.some((i) => moi.centresInteret.includes(i)),
  )
}

export function demanderAmi(demandes, enfants, deId, versId) {
  const dejaAmis = enfants.find((e) => e.id === deId).amisIds.includes(versId)
  if (dejaAmis || demandeEntre(demandes, deId, versId)) return demandes
  return [...demandes, { id: nouvelId(), deEnfantId: deId, versEnfantId: versId, statut: 'en_attente' }]
}

export function repondreDemande(base, demandeId, accepte) {
  const demande = base.demandesAmi.find((d) => d.id === demandeId)
  if (!demande || demande.statut !== 'en_attente') return base

  const demandesAmi = base.demandesAmi.map((d) =>
    d.id === demandeId ? { ...d, statut: accepte ? 'approuvee' : 'refusee' } : d,
  )
  if (!accepte) return { ...base, demandesAmi }

  const { deEnfantId, versEnfantId } = demande
  const enfants = base.enfants.map((e) => {
    if (e.id === deEnfantId) return { ...e, amisIds: [...e.amisIds, versEnfantId] }
    if (e.id === versEnfantId) return { ...e, amisIds: [...e.amisIds, deEnfantId] }
    return e
  })
  return { ...base, demandesAmi, enfants }
}

// Les fonctions "valider" renvoient la clé du message d'erreur, ou null.
export function validerEnfant({ prenom, age }) {
  if (!prenom.trim()) return 'erreurs.champVide'
  const n = Number(age)
  if (!Number.isInteger(n) || n < 5 || n > 15) return 'erreurs.age'
  return null
}

export function validerInscription({ nom, email, motDePasse }, encadrants) {
  if (!nom.trim() || !email.trim() || !motDePasse) return 'erreurs.champVide'
  const propre = email.trim().toLowerCase()
  if (encadrants.some((e) => e.email.toLowerCase() === propre)) return 'erreurs.emailPris'
  return null
}

// 0 : cachée, 1 : elle regarde, 2 : elle est sortie.
export function stadeMascotte(enfant) {
  const { emotions, routine, quiz, apprentissage = [] } = enfant.progression
  const total = emotions.length + routine.length + quiz.length + apprentissage.length
  if (total < 3) return 0
  return total < 8 ? 1 : 2
}

// Ajoute à un enfant les informations qui lui manquent (anciennes données, nouvel enfant).
export function completerEnfant(enfant) {
  return {
    planning: PLANNING_DEPART,
    planningChange: false,
    planningFait: { date: '', ids: [] },
    ...enfant,
    progression: {
      emotions: [], routine: [], quiz: [], apprentissage: [], besoins: [], calmes: [],
      ...enfant.progression,
    },
  }
}

// Les étapes du planning pas encore terminées ce jour-là.
export function etapesRestantes(enfant, date = aujourdhui()) {
  const faites = enfant.planningFait.date === date ? enfant.planningFait.ids : []
  return enfant.planning.filter((etape) => !faites.includes(etape.id))
}
