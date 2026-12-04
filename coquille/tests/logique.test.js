import { beforeEach, describe, expect, it, vi } from 'vitest'
import fr from '../src/i18n/fr'
import en from '../src/i18n/en'
import { traduire } from '../src/i18n/traduire'
import { chargerBase } from '../src/lib/storage'
import {
  aujourdhui, demanderAmi, enregistrerDuJour, repondreDemande,
  stadeMascotte, suggestions, validerEnfant, validerInscription,
} from '../src/lib/regles'
import { creerSeed } from '../src/data/seed'

let memoire = {}
beforeEach(() => {
  memoire = {}
  vi.stubGlobal('localStorage', {
    getItem: (c) => memoire[c] ?? null,
    setItem: (c, v) => { memoire[c] = String(v) },
    removeItem: (c) => { delete memoire[c] },
  })
})

describe('amitiés', () => {
  const base = creerSeed()
  const [a, b] = base.enfants

  it('un double clic ne crée qu’une demande', () => {
    const une = demanderAmi([], base.enfants, a.id, b.id)
    expect(demanderAmi(une, base.enfants, a.id, b.id)).toHaveLength(1)
  })
  it('une demande dans l’autre sens ne crée pas de doublon', () => {
    const une = demanderAmi([], base.enfants, a.id, b.id)
    expect(demanderAmi(une, base.enfants, b.id, a.id)).toHaveLength(1)
  })
  it('approuver inscrit l’amitié des deux côtés, une seule fois', () => {
    let etat = { ...base, demandesAmi: demanderAmi([], base.enfants, a.id, b.id) }
    const id = etat.demandesAmi[0].id
    etat = repondreDemande(repondreDemande(etat, id, true), id, true)
    expect(etat.enfants[0].amisIds).toEqual([b.id])
    expect(etat.enfants[1].amisIds).toEqual([a.id])
    expect(suggestions(a.id, etat.enfants, etat.demandesAmi).map((e) => e.id)).not.toContain(b.id)
  })
  it('un refus retire la suggestion sans créer d’amitié', () => {
    let etat = { ...base, demandesAmi: demanderAmi([], base.enfants, a.id, b.id) }
    etat = repondreDemande(etat, etat.demandesAmi[0].id, false)
    expect(etat.enfants[0].amisIds).toEqual([])
    expect(suggestions(a.id, etat.enfants, etat.demandesAmi).map((e) => e.id)).not.toContain(b.id)
  })
  it('suggère seulement des enfants avec un goût commun', () => {
    const enfants = [
      { id: '1', centresInteret: ['trains'], amisIds: [] },
      { id: '2', centresInteret: ['trains'], amisIds: [] },
      { id: '3', centresInteret: ['musique'], amisIds: [] },
    ]
    expect(suggestions('1', enfants, []).map((e) => e.id)).toEqual(['2'])
  })
})

describe('activités et formulaires', () => {
  it('utilise la date locale', () => {
    expect(aujourdhui(new Date(2026, 11, 3, 0, 30))).toBe('2026-12-03')
  })
  it('remplace l’entrée du même jour', () => {
    const liste = [{ date: '2026-12-03', humeur: 'triste' }]
    expect(enregistrerDuJour(liste, { date: '2026-12-03', humeur: 'joyeux' }))
      .toEqual([{ date: '2026-12-03', humeur: 'joyeux' }])
  })
  it('refuse prénom vide et âge hors 5-15', () => {
    expect(validerEnfant({ prenom: '  ', age: '8' })).toBe('erreurs.champVide')
    expect(validerEnfant({ prenom: 'Zoé', age: '4' })).toBe('erreurs.age')
    expect(validerEnfant({ prenom: 'Zoé', age: '16' })).toBe('erreurs.age')
    expect(validerEnfant({ prenom: 'Zoé', age: '7.5' })).toBe('erreurs.age')
    expect(validerEnfant({ prenom: 'Zoé', age: '15' })).toBeNull()
  })
  it('refuse un email déjà pris, quelle que soit la casse', () => {
    const inscrit = { nom: 'A', email: ' Demo@Coquille.app ', motDePasse: 'x' }
    expect(validerInscription(inscrit, creerSeed().encadrants)).toBe('erreurs.emailPris')
  })
  it('fait sortir la mascotte à 3 puis 8 activités', () => {
    const avec = (n) => ({ progression: { emotions: Array(n).fill({}), routine: [], quiz: [] } })
    expect([2, 3, 7, 8].map((n) => stadeMascotte(avec(n)))).toEqual([0, 1, 1, 2])
  })
})

describe('stockage et traduction', () => {
  it('repart des données de démo si localStorage est illisible', () => {
    memoire['coquille.enfants'] = '{pas du json'
    expect(chargerBase().enfants).toHaveLength(3)
  })
  it('convertit les anciens avatars emoji déjà enregistrés', () => {
    const base = creerSeed()
    base.enfants[0].avatar = '\u{1F981}'
    for (const [nom, valeur] of Object.entries(base)) memoire[`coquille.${nom}`] = JSON.stringify(valeur)
    expect(chargerBase().enfants[0].avatar).toBe('lion')
  })
  it('remplace les variables et affiche la clé absente', () => {
    expect(traduire({ a: { b: 'Salut {nom}' } }, 'a.b', { nom: 'Lina' })).toBe('Salut Lina')
    expect(traduire({}, 'a.b')).toBe('a.b')
  })
  it('a les mêmes clés en français et en anglais', () => {
    const cles = (o, p = '') => Object.entries(o).flatMap(([c, v]) =>
      typeof v === 'object' ? cles(v, `${p}${c}.`) : [`${p}${c}`])
    expect(cles(en).sort()).toEqual(cles(fr).sort())
  })
})
