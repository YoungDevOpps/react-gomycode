// t('section.cle') : descend dans le dictionnaire, remplace les {variables}.
export function traduire(dictionnaire, cle, variables = {}) {
  const texte = cle.split('.').reduce((objet, partie) => objet?.[partie], dictionnaire)
  if (typeof texte !== 'string') return cle
  return texte.replace(/\{(\w+)\}/g, (tout, nom) => variables[nom] ?? tout)
}
