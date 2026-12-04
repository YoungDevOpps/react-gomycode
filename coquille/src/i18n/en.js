export default {
  app: { nom: 'Coquille', slogan: 'Growing at your own pace, safe and sound.' },
  commun: {
    retour: 'Back', fermer: 'Close', deconnexion: 'Log out', langue: 'Language',
    modeCalme: 'Calm mode', ans: '{age} years old', aucun: 'Nothing yet.',
  },
  connexion: {
    titreConnexion: 'Hello!', titreInscription: 'Create an account', nom: 'Your first name',
    email: 'Email', motDePasse: 'Password', seConnecter: 'Log in', sInscrire: 'Create my account',
    pasDeCompte: 'No account yet? Sign up', dejaCompte: 'I already have an account',
    demo: 'Demo account: {email} / {motDePasse}', reinitialiser: 'Reset the demo',
    reinitialisee: 'The demo has been reset.',
  },
  erreurs: {
    champVide: 'Please fill in every field.', age: 'Age must be between 5 and 15.',
    emailPris: 'This email already has an account.', identifiants: 'Wrong email or password.',
    motDePasse: 'Wrong password.',
  },
  encadrant: {
    bonjour: 'Hello {nom}', versEnfant: 'Child space', tableau: 'My children',
    demandes: 'Friend requests', messages: 'Messages', ajouter: 'Add a child',
    humeur: 'Today’s mood', routine: 'Routine', 
    apprentissage: 'Latest exercise', faite: 'Done', pasFaite: 'Not yet', voir: 'See details',
    sansEnfant: 'Add a first child to get started.',
  },
  formulaire: {
    prenom: 'First name', age: 'Age', avatar: 'Avatar', interets: 'What they like',
    enregistrer: 'Save', ajoute: '{prenom} joined Coquille.',
  },
  fiche: {
    emotions: 'Feelings', routine: 'Routine', quiz: 'My likes', apprentissage: 'Learning', amis: 'Friends',
    interets: 'Interests', taches: '{n} of {total} tasks',
  },
  demandes: {
    veutAmi: '{de} would like to be friends with {vers}', pour: 'To approve for {vers}',
    approuver: 'Approve', refuser: 'Decline', approuvee: 'Friendship approved.',
    refusee: 'Request declined.', aucune: 'No pending requests.',
  },
  messagerie: {
    choisir: 'Who is it for?', reactions: 'Quick reactions', libre: 'Or write a kind note',
    envoyer: 'Send', envoye: 'Message sent to {prenom}.', historique: 'Already sent',
  },
  reactions: {
    bravo: 'Well done, great work!', fier: 'I am proud of you',
    courage: 'Keep going, you can do it', calin: 'A big hug',
  },
  enfant: {
    quiEsTu: 'Who are you?', salut: 'Hi {prenom}!', message: 'A note for you',
    dire: 'I want to say', planning: 'My schedule', calme: 'Calm corner', apprendre: 'Learn', emotions: 'My feelings', routine: 'My routine', quiz: 'My likes', amis: 'My friends',
    adulte: 'Grown-up area',
  },
  adulte: { titre: 'For grown-ups', aide: 'Type your password.', valider: 'Enter' },
  emotions: {
    titre: 'How do you feel?', joyeux: 'Happy', calme: 'Calm', triste: 'Sad',
    colere: 'Angry', inquiet: 'Worried', fatigue: 'Tired', merci: 'Thank you for telling me.',
    historique: 'My last days',
  },
  routine: { titre: 'Today', aide: 'Tap a picture when it is done.', fini: 'You did it all. Well done!' },
  taches: {
    lever: 'Get up', dents: 'Brush teeth', habiller: 'Get dressed', manger: 'Eat', ranger: 'Tidy up',
  },
  quiz: {
    titre: 'Do you like it?', oui: 'I like', non: 'I don’t like', fini: 'Got it!',
    resultat: 'You like {score} things out of {total}.', recommencer: 'Start again',
  },
  avatars: {
    tortue: 'Turtle', renard: 'Fox', pieuvre: 'Octopus', lapin: 'Rabbit', lion: 'Lion', grenouille: 'Frog',
  },
  apprendre: {
    titre: 'Learn', choisir: 'What do you want to learn?', compter: 'Counting', lettres: 'Letters',
    formes: 'Colours and shapes', quotidien: 'Every day', bravo: 'Well done!', encore: 'Try again.',
    suivant: 'Next', fini: 'Exercise finished!', resultat: '{score} out of {total} on the first try.',
    autre: 'Choose another exercise',
  },
  exercices: {
    combien: 'How many are there?', commence: 'Which letter does “{mot}” start with?',
    trouve_rond: 'Find the circle', trouve_carre: 'Find the square', trouve_triangle: 'Find the triangle',
    trouve_jaune: 'Find yellow', trouve_vert: 'Find green',
    rond: 'Circle', carre: 'Square', triangle: 'Triangle', etoile: 'Star',
    jaune: 'Yellow', bleu: 'Blue', rouge: 'Red', vert: 'Green', corail: 'Orange',
    pluie: 'It is raining. I take…', parapluie: 'An umbrella', lunettes: 'Glasses', glace: 'An ice cream',
    avantRepas: 'Before eating, I…', mains: 'Wash my hands', dormir: 'Go to sleep', velo: 'Ride my bike',
    nuit: 'It is night. I…', traverser: 'I cross when the little walking figure is…',
    aide: 'Someone helps me. I say…', merci: 'Thank you', non: 'No', aurevoir: 'Goodbye',
  },
  dire: {
    titre: 'I want to say…', aide: 'Tap a picture.', montre: 'Show this message to a grown-up.',
    soif: 'I am thirsty', faim: 'I am hungry', toilettes: 'I need the toilet', bruit: 'It is too noisy',
    pause: 'I want a break', aide_moi: 'Help me', mal: 'It hurts', calin: 'I want a hug',
  },
  planning: {
    titre: 'My schedule', dabord: 'First', ensuite: 'Then', fini: 'It is done', toutFini: 'The schedule is done.',
    recommencer: 'Start again', change: 'The plan has changed.', compris: 'I understand', rien: 'Nothing else after.',
    minuteur: 'Timer', min_titre: 'Minutes', sec_titre: 'Seconds', minutes: '{n} min', arreter: 'Stop', pause: 'Pause', reprendre: 'Resume', temps: 'Time is up.',
    modifier: 'Schedule', ajouter: 'Add an activity', retirer: 'Remove {nom}',
    prevenu: 'If you change the schedule, your child will be told.',
  },
  activites: {
    ecole: 'School', repas: 'Meal', jeu: 'Play', devoirs: 'Homework', bain: 'Bath', dodo: 'Bedtime',
    medecin: 'Doctor', sortie: 'Outing', repos: 'Rest',
  },
  calme: {
    titre: 'My calm corner', combien: 'How strong is what you feel?', maintenant: 'And now?',
    niveau: 'Level {n} of 5', petit: 'A little', grand: 'Very strong', inspire: 'Breathe in', souffle: 'Breathe out',
    stop: 'I am done', merci: 'Thank you. You took care of yourself.', proposer: 'Go to the calm corner',
  },
  suivi: { besoins: 'What they expressed', calmes: 'Calm corner', avantApres: 'before {avant}, after {apres}' },
  interets: {
    animaux: 'Animals', dessin: 'Drawing', musique: 'Music', espace: 'Space',
    trains: 'Trains', nature: 'Nature', cuisine: 'Cooking', lecture: 'Reading',
  },
  ami: {
    titre: 'Friends to discover', devenir: 'Be friends', attente: 'Waiting for a grown-up',
    demandeEnvoyee: 'Your request is sent.', mesAmis: 'My friends', aucun: 'No new suggestions.',
    commun: 'You both like:',
  },
  mascotte: { alt: 'Coco, the little shell creature' },
}
