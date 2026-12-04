import { creerSeed } from '../data/seed'
import { completerEnfant } from './regles'

const PREFIXE = 'coquille.'
const COLLECTIONS = ['encadrants', 'enfants', 'demandesAmi', 'messagesEncadrant']

export function lire(cle, defaut) {
  try {
    const texte = localStorage.getItem(PREFIXE + cle)
    return texte === null ? defaut : JSON.parse(texte)
  } catch {
    return defaut
  }
}

export function ecrire(cle, valeur) {
  try {
    localStorage.setItem(PREFIXE + cle, JSON.stringify(valeur))
  } catch {
    // Stockage plein ou bloqué : l'application continue sans sauvegarder.
  }
}

const ANCIENS_AVATARS = { '🐢': 'tortue', '🦊': 'renard', '🐙': 'pieuvre', '🐰': 'lapin', '🦁': 'lion', '🐸': 'grenouille' }

export function chargerBase() {
  const base = {}
  for (const nom of COLLECTIONS) base[nom] = lire(nom, null)
  const complete = COLLECTIONS.every((nom) => Array.isArray(base[nom]))
  if (!complete) return creerSeed()
  base.enfants = base.enfants.map((e) =>
    completerEnfant({ ...e, avatar: ANCIENS_AVATARS[e.avatar] ?? e.avatar }))
  return base
}

export function sauverBase(base) {
  for (const nom of COLLECTIONS) ecrire(nom, base[nom])
}
