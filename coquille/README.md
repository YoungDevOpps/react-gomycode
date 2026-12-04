# Coquille

Démo : plateforme d'apprentissage et d'interaction pour enfants autistes (5-15 ans).
Tout est enregistré dans le navigateur (localStorage).

## Lancer

    npm install
    npm run dev

Compte de démo : `demo@coquille.app` / `demo1234`.
Pour repartir de zéro : « Réinitialiser la démo » sur l'écran de connexion.

## Parcours du pitch

1. Se connecter, ajouter un enfant (avec des goûts).
2. « Espace enfant » : choisir un avatar, je veux dire, mon planning, coin calme, apprendre, émotion, routine, mes goûts, « Devenir ami ».
3. « Espace adulte » (mot de passe), onglet « Demandes d'amis », approuver.
4. Changer de langue à tout moment avec FR / EN.

## Où est quoi

- `src/App.jsx` : les adresses du site (React Router)
- `src/data/exercices.js` : les questions de « Apprendre »
- `src/components/` : les écrans (enfant, encadrant, communs, ui)
- `src/context/` : langue, données, session
- `src/lib/regles.js` : les règles (testées avec `npm test`)
- `src/i18n/` : les textes français et anglais
