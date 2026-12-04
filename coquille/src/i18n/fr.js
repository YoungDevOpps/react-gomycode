export default {
  app: { nom: 'Coquille', slogan: 'Grandir à son rythme, bien à l’abri.' },
  commun: {
    retour: 'Retour', fermer: 'Fermer', deconnexion: 'Se déconnecter', langue: 'Langue',
    modeCalme: 'Mode calme', ans: '{age} ans', aucun: 'Rien pour le moment.',
  },
  connexion: {
    titreConnexion: 'Bonjour !', titreInscription: 'Créer un compte', nom: 'Votre prénom',
    email: 'Email', motDePasse: 'Mot de passe', seConnecter: 'Se connecter', sInscrire: 'Créer mon compte',
    pasDeCompte: 'Pas encore de compte ? S’inscrire', dejaCompte: 'J’ai déjà un compte',
    demo: 'Compte de démo : {email} / {motDePasse}', reinitialiser: 'Réinitialiser la démo',
    reinitialisee: 'La démo est réinitialisée.',
  },
  erreurs: {
    champVide: 'Remplissez tous les champs.', age: 'L’âge doit être entre 5 et 15 ans.',
    emailPris: 'Cet email a déjà un compte.', identifiants: 'Email ou mot de passe incorrect.',
    motDePasse: 'Mot de passe incorrect.',
  },
  encadrant: {
    bonjour: 'Bonjour {nom}', versEnfant: 'Espace enfant', tableau: 'Mes enfants',
    demandes: 'Demandes d’amis', messages: 'Messages', ajouter: 'Ajouter un enfant',
    humeur: 'Humeur du jour', routine: 'Routine', 
    apprentissage: 'Dernier exercice', faite: 'Terminée', pasFaite: 'Pas encore', voir: 'Voir le détail',
    sansEnfant: 'Ajoutez un premier enfant pour commencer.',
  },
  formulaire: {
    prenom: 'Prénom', age: 'Âge', avatar: 'Avatar', interets: 'Ce qu’il ou elle aime',
    enregistrer: 'Enregistrer', ajoute: '{prenom} a rejoint Coquille.',
  },
  fiche: {
    emotions: 'Émotions', routine: 'Routine', quiz: 'Mes goûts', apprentissage: 'Apprentissage', amis: 'Amis',
    interets: 'Centres d’intérêt', taches: '{n} tâches sur {total}',
  },
  demandes: {
    veutAmi: '{de} aimerait être ami avec {vers}', pour: 'À approuver pour {vers}',
    approuver: 'Approuver', refuser: 'Refuser', approuvee: 'Amitié approuvée.',
    refusee: 'Demande refusée.', aucune: 'Aucune demande en attente.',
  },
  messagerie: {
    choisir: 'Pour qui ?', reactions: 'Réactions rapides', libre: 'Ou écrivez un mot doux',
    envoyer: 'Envoyer', envoye: 'Message envoyé à {prenom}.', historique: 'Déjà envoyés',
  },
  reactions: {
    bravo: 'Bravo, tu as bien travaillé !', fier: 'Je suis fier de toi',
    courage: 'Courage, tu vas y arriver', calin: 'Un gros câlin',
  },
  enfant: {
    quiEsTu: 'Qui es-tu ?', salut: 'Salut {prenom} !', message: 'Un mot pour toi',
    dire: 'Je veux dire', planning: 'Mon planning', calme: 'Coin calme', apprendre: 'Apprendre', emotions: 'Mes émotions', routine: 'Ma routine', quiz: 'Mes goûts', amis: 'Mes amis',
    adulte: 'Espace adulte',
  },
  adulte: { titre: 'Pour les adultes', aide: 'Tapez votre mot de passe.', valider: 'Entrer' },
  emotions: {
    titre: 'Comment tu te sens ?', joyeux: 'Joyeux', calme: 'Calme', triste: 'Triste',
    colere: 'En colère', inquiet: 'Inquiet', fatigue: 'Fatigué', merci: 'Merci de me l’avoir dit.',
    historique: 'Mes derniers jours',
  },
  routine: { titre: 'Aujourd’hui', aide: 'Touche une image quand c’est fait.', fini: 'Tu as tout fait. Bravo !' },
  taches: {
    lever: 'Se lever', dents: 'Les dents', habiller: 'S’habiller', manger: 'Manger', ranger: 'Ranger',
  },
  quiz: {
    titre: 'Tu aimes ?', oui: 'J’aime', non: 'J’aime pas', fini: 'C’est noté !',
    resultat: 'Tu aimes {score} choses sur {total}.', recommencer: 'Recommencer',
  },
  avatars: {
    tortue: 'Tortue', renard: 'Renard', pieuvre: 'Pieuvre', lapin: 'Lapin', lion: 'Lion', grenouille: 'Grenouille',
  },
  apprendre: {
    titre: 'Apprendre', choisir: 'Que veux-tu apprendre ?', compter: 'Compter', lettres: 'Les lettres',
    formes: 'Couleurs et formes', quotidien: 'Tous les jours', bravo: 'Bravo !', encore: 'Essaie encore.',
    suivant: 'Suivant', fini: 'Exercice terminé !', resultat: '{score} sur {total} du premier coup.',
    autre: 'Choisir un autre exercice',
  },
  exercices: {
    combien: 'Combien y en a-t-il ?', commence: 'Par quelle lettre commence « {mot} » ?',
    trouve_rond: 'Trouve le rond', trouve_carre: 'Trouve le carré', trouve_triangle: 'Trouve le triangle',
    trouve_jaune: 'Trouve le jaune', trouve_vert: 'Trouve le vert',
    rond: 'Rond', carre: 'Carré', triangle: 'Triangle', etoile: 'Étoile',
    jaune: 'Jaune', bleu: 'Bleu', rouge: 'Rouge', vert: 'Vert', corail: 'Orange',
    pluie: 'Il pleut. Je prends…', parapluie: 'Un parapluie', lunettes: 'Des lunettes', glace: 'Une glace',
    avantRepas: 'Avant de manger, je…', mains: 'Me lave les mains', dormir: 'Vais dormir', velo: 'Fais du vélo',
    nuit: 'Il fait nuit. Je…', traverser: 'Je traverse quand le petit bonhomme est…',
    aide: 'On m’aide. Je dis…', merci: 'Merci', non: 'Non', aurevoir: 'Au revoir',
  },
  dire: {
    titre: 'Je veux dire…', aide: 'Touche une image.', montre: 'Montre ce message à un adulte.',
    soif: 'J’ai soif', faim: 'J’ai faim', toilettes: 'Je veux aller aux toilettes', bruit: 'Il y a trop de bruit',
    pause: 'Je veux une pause', aide_moi: 'Aide-moi', mal: 'J’ai mal', calin: 'Je veux un câlin',
  },
  planning: {
    titre: 'Mon planning', dabord: 'D’abord', ensuite: 'Ensuite', fini: 'C’est fini', toutFini: 'Le planning est fini.',
    recommencer: 'Recommencer', change: 'Le programme a changé.', compris: 'J’ai compris', rien: 'Après, rien d’autre.',
    minuteur: 'Minuteur', min_titre: 'Minutes', sec_titre: 'Secondes', minutes: '{n} min', arreter: 'Arrêter', pause: 'Pause', reprendre: 'Reprendre', temps: 'Le temps est fini.',
    modifier: 'Planning', ajouter: 'Ajouter une activité', retirer: 'Retirer {nom}',
    prevenu: 'Si vous changez le planning, votre enfant sera prévenu.',
  },
  activites: {
    ecole: 'École', repas: 'Repas', jeu: 'Jeu', devoirs: 'Devoirs', bain: 'Bain', dodo: 'Dodo',
    medecin: 'Médecin', sortie: 'Sortie', repos: 'Repos',
  },
  calme: {
    titre: 'Mon coin calme', combien: 'C’est fort comment, ce que tu ressens ?', maintenant: 'Et maintenant ?',
    niveau: 'Niveau {n} sur 5', petit: 'Un peu', grand: 'Très fort', inspire: 'J’inspire', souffle: 'Je souffle',
    stop: 'J’ai fini', merci: 'Merci. Tu as pris soin de toi.', proposer: 'Aller au coin calme',
  },
  suivi: { besoins: 'Ce qu’il ou elle a exprimé', calmes: 'Coin calme', avantApres: 'avant {avant}, après {apres}' },
  interets: {
    animaux: 'Les animaux', dessin: 'Le dessin', musique: 'La musique', espace: 'L’espace',
    trains: 'Les trains', nature: 'La nature', cuisine: 'La cuisine', lecture: 'La lecture',
  },
  ami: {
    titre: 'Des amis à découvrir', devenir: 'Devenir ami', attente: 'On attend un adulte',
    demandeEnvoyee: 'Ta demande est envoyée.', mesAmis: 'Mes amis', aucun: 'Pas de nouvelle suggestion.',
    commun: 'Vous aimez tous les deux :',
  },
  mascotte: { alt: 'Coco, la petite créature de la coquille' },
}
