import { describe, expect, it, vi } from 'vitest'
import fr from '../src/i18n/fr'
import en from '../src/i18n/en'
import { traduire } from '../src/i18n/traduire'
import { DOMAINES, questionsDe } from '../src/data/exercices'
import { enregistrerResultat } from '../src/lib/regles'
import { chargerBase } from '../src/lib/storage'
import { creerSeed } from '../src/data/seed'

describe('exercices', () => {
  for (const [langue, dico] of [['fr', fr], ['en', en]]) {
    it(`5 questions par domaine, 3 choix distincts dont la bonne réponse (${langue})`, () => {
      const t = (cle, v) => traduire(dico, cle, v)
      for (const { id } of DOMAINES) {
        const questions = questionsDe(id, t)
        expect(questions).toHaveLength(5)
        for (const q of questions) {
          const ids = q.choix.map((c) => c.id)
          expect(new Set(ids).size).toBe(3)
          expect(ids).toContain(q.bonne)
          expect(q.consigne).not.toContain('exercices.')
          for (const c of q.choix) expect(c.texte).not.toContain('exercices.')
        }
      }
    })
  }

  it('garde un résultat par jour ET par domaine', () => {
    const liste = [{ date: 'j', domaine: 'compter', score: 1 }, { date: 'j', domaine: 'lettres', score: 2 }]
    const suite = enregistrerResultat(liste, { date: 'j', domaine: 'compter', score: 5 })
    expect(suite.map((r) => r.score)).toEqual([2, 5])
  })

  it('ajoute la liste "apprentissage" aux données déjà enregistrées', () => {
    const base = creerSeed()
    for (const e of base.enfants) delete e.progression.apprentissage
    const memoire = Object.fromEntries(Object.entries(base).map(([n, v]) => [`coquille.${n}`, JSON.stringify(v)]))
    vi.stubGlobal('localStorage', { getItem: (c) => memoire[c] ?? null })
    expect(chargerBase().enfants[0].progression.apprentissage).toEqual([])
  })
})
