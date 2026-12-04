import { aujourdhui, completerEnfant } from '../lib/regles'

function ilYA(jours, date) {
  const d = new Date(date)
  d.setDate(d.getDate() - jours)
  return aujourdhui(d)
}

export function creerSeed(date = new Date()) {
  const j = (n) => ilYA(n, date)
  const toutes = ['lever', 'dents', 'habiller', 'manger', 'ranger']

  const enfant = (id, prenom, age, avatar, centresInteret, emotions, routine, quiz, apprentissage = []) => completerEnfant({
    id, prenom, age, avatar, encadrantId: 'demo', centresInteret,
    progression: { emotions, routine, quiz, apprentissage }, amisIds: [],
  })

  const enfants = [
    enfant('lina', 'Lina', 9, 'tortue', ['animaux', 'dessin', 'espace'],
      [{ date: j(2), humeur: 'calme' }, { date: j(1), humeur: 'joyeux' }],
      [{ date: j(2), tachesFaites: toutes.slice(0, 3) }, { date: j(1), tachesFaites: toutes }],
      [{ date: j(1), score: 5, total: 8 }],
      [{ date: j(1), domaine: 'compter', score: 4, total: 5 }]),
    enfant('noah', 'Noah', 7, 'renard', ['trains', 'animaux', 'musique'],
      [{ date: j(1), humeur: 'inquiet' }, { date: j(0), humeur: 'calme' }],
      [{ date: j(0), tachesFaites: toutes }],
      [{ date: j(2), score: 4, total: 8 }],
      [{ date: j(0), domaine: 'formes', score: 5, total: 5 }]),
    enfant('sami', 'Sami', 12, 'pieuvre', ['espace', 'dessin', 'lecture'],
      [{ date: j(0), humeur: 'fatigue' }],
      [{ date: j(1), tachesFaites: toutes.slice(0, 2) }],
      []),
  ]

  return {
    encadrants: [{
      id: 'demo', nom: 'Camille', email: 'demo@coquille.app', motDePasse: 'demo1234',
      enfantsIds: enfants.map((e) => e.id),
    }],
    enfants,
    demandesAmi: [],
    messagesEncadrant: [
      { id: 'm1', enfantId: 'lina', expediteur: 'encadrant', contenu: 'reactions.fier', cle: true, date: j(0) },
    ],
  }
}
