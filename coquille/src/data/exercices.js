import {
  Apple, Bed, Bike, Circle, CloudRain, Droplets, Glasses, Heart, IceCreamCone,
  Moon, Square, Star, Triangle, Umbrella, Utensils,
} from 'lucide-react'

export const DOMAINES = [
  { id: 'compter', style: 'bg-soleil coque' },
  { id: 'lettres', style: 'bg-corail galet' },
  { id: 'formes', style: 'bg-sauge text-white galet' },
  { id: 'quotidien', style: 'bg-white coque' },
]

const COULEURS = { jaune: '#F6C945', vert: '#4F9D8C', corail: '#F4A679', rouge: '#D9604C', bleu: '#6B9BD1' }

export function questionsDe(domaine, t) {
  const nombre = (n) => ({ id: String(n), texte: String(n) })
  const forme = (id, Icone) => ({ id, texte: t(`exercices.${id}`), Icone, cacherTexte: true })
  const couleur = (id) => ({ id, texte: t(`exercices.${id}`), couleur: COULEURS[id], cacherTexte: true })
  const objet = (id, Icone) => ({ id, texte: t(`exercices.${id}`), Icone })

  if (domaine === 'compter') {
    const liste = [[2, Star, [1, 2, 3]], [4, Apple, [4, 3, 5]], [3, Heart, [2, 4, 3]], [5, Star, [5, 6, 4]], [6, Apple, [7, 6, 8]]]
    return liste.map(([n, Dessin, choix]) => ({
      consigne: t('exercices.combien'), images: { Dessin, n }, choix: choix.map(nombre), bonne: String(n),
    }))
  }

  if (domaine === 'lettres') {
    // La bonne lettre vient du mot traduit : elle change avec la langue.
    return ['lion', 'lapin', 'tortue', 'renard', 'grenouille'].map((animal, i) => {
      const mot = t(`avatars.${animal}`)
      const bonne = mot[0].toUpperCase()
      const choix = ['M', 'P', 'S', 'B', 'A'].filter((l) => l !== bonne).slice(0, 2)
      choix.splice(i % 3, 0, bonne)
      return {
        consigne: t('exercices.commence', { mot }), animal,
        choix: choix.map((l) => ({ id: l, texte: l })), bonne,
      }
    })
  }

  if (domaine === 'formes') {
    const q = (bonne, choix) => ({ consigne: t(`exercices.trouve_${bonne}`), choix, bonne })
    return [
      q('rond', [forme('carre', Square), forme('rond', Circle), forme('triangle', Triangle)]),
      q('jaune', [couleur('jaune'), couleur('bleu'), couleur('rouge')]),
      q('triangle', [forme('rond', Circle), forme('etoile', Star), forme('triangle', Triangle)]),
      q('vert', [couleur('rouge'), couleur('corail'), couleur('vert')]),
      q('carre', [forme('carre', Square), forme('triangle', Triangle), forme('etoile', Star)]),
    ]
  }

  if (domaine === 'quotidien') {
    const q = (cle, bonne, choix, Dessin) => ({ consigne: t(`exercices.${cle}`), Dessin, choix, bonne })
    return [
      q('pluie', 'parapluie', [objet('lunettes', Glasses), objet('parapluie', Umbrella), objet('glace', IceCreamCone)], CloudRain),
      q('avantRepas', 'mains', [objet('mains', Droplets), objet('dormir', Bed), objet('velo', Bike)], Utensils),
      q('nuit', 'dormir', [objet('velo', Bike), objet('glace', IceCreamCone), objet('dormir', Bed)], Moon),
      q('traverser', 'vert', [couleur('rouge'), couleur('vert'), couleur('jaune')]),
      q('aide', 'merci', ['merci', 'non', 'aurevoir'].map((id) => objet(id)), Heart),
    ]
  }

  return []
}
