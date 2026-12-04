import { describe, expect, it, vi } from 'vitest'
import { creerSeed } from '../src/data/seed'
import { completerEnfant, etapesRestantes } from '../src/lib/regles'
import { chargerBase } from '../src/lib/storage'

describe('planning, besoins, coin calme', () => {
  it('complète un ancien enfant sans toucher à ses données', () => {
    const ancien = { id: 'x', progression: { emotions: [1], routine: [], quiz: [] } }
    const e = completerEnfant(ancien)
    expect(e.progression).toMatchObject({ emotions: [1], apprentissage: [], besoins: [], calmes: [] })
    expect(e.planning.length).toBeGreaterThan(1)
    expect(e.planningChange).toBe(false)
  })
  it('garde un planning vidé par l’adulte', () => {
    expect(completerEnfant({ planning: [], progression: {} }).planning).toEqual([])
  })
  it('le chargement complète les données déjà enregistrées', () => {
    const base = creerSeed()
    for (const e of base.enfants) { delete e.planning; delete e.progression.besoins }
    const memoire = Object.fromEntries(Object.entries(base).map(([n, v]) => [`coquille.${n}`, JSON.stringify(v)]))
    vi.stubGlobal('localStorage', { getItem: (c) => memoire[c] ?? null })
    expect(chargerBase().enfants[0].progression.besoins).toEqual([])
    expect(chargerBase().enfants[0].planning.length).toBeGreaterThan(1)
  })
  it('retire les étapes faites aujourd’hui, pas celles d’hier', () => {
    const enfant = { planning: [{ id: 'a' }, { id: 'b' }], planningFait: { date: 'J', ids: ['a'] } }
    expect(etapesRestantes(enfant, 'J')).toEqual([{ id: 'b' }])
    expect(etapesRestantes(enfant, 'K')).toHaveLength(2)
  })
})
