export type SeqInfo = { emoji: string; title: string; desc: string };

export const sequenceDescriptions: Record<string, SeqInfo[]> = {
  // Chaque entrée correspond à la page /5eme/sequence-N/ (N = position + 1).
  // Titres et descriptions repris du contenu réel des pages (h1, problématique). Vérifié LOT 3.
  '5eme': [
    { emoji: '🌐', title: 'Le réseau informatique',      desc: "Comment les ordinateurs d'un réseau local communiquent-ils entre eux pour partager des informations ?" },
    { emoji: '💻', title: 'Faire bon usage des outils numériques', desc: 'Organiser ses fichiers, choisir le bon format, agir face aux usages dangereux du numérique et protéger ses données personnelles.' },
    { emoji: '⚙️', title: 'Comprendre l’évolution des outils d’écriture', desc: 'Comprendre l’évolution des outils d’écriture en étudiant leurs fonctions, leurs principes techniques, leurs familles et leurs lignées.' },
    { emoji: '🖱️', title: 'La souris informatique',     desc: "Comment l'environnement et l'utilisateur influencent-ils la conception d'une souris : interactions, contraintes et ergonomie." },
    { emoji: '🌱', title: 'Choisir un objet technique durable', desc: "Choisir un objet technique performant et respectueux de l'environnement, à partir de l'étude de lampes de bureau." },
    { emoji: '💡', title: 'Choisir un OST — Lampes',     desc: "Comparer des objets techniques selon des critères de performance et d'impact environnemental pour faire le meilleur choix." },
    { emoji: '⚡', title: 'Énergie et habitat',           desc: "Identifier et analyser les conversions d'énergie dans une chaîne d'énergie pour alimenter un habitat en énergie." },
  ],
  '4eme': [
    { emoji: '🤖', title: "L'Intelligence Artificielle", desc: "Utiliser l'IA générative comme assistant personnel pour travailler plus efficacement." },
    { emoji: '🚁', title: 'Les drones',                  desc: "Comprendre l'évolution des drones en réponse aux besoins de la société." },
    { emoji: '🏠', title: 'Maison connectée — Éclairage',desc: "Comprendre et gérer l'éclairage automatique d'une maison connectée." },
    { emoji: '🌡️', title: 'Gestion du chauffage',       desc: 'Programmer un système domotique pour réguler le chauffage intelligemment.' },
    { emoji: '🔌', title: 'Structure maison connectée',  desc: "Analyser la structure complète d'une maison connectée et ses composants." },
    { emoji: '☁️', title: 'Station météo & données',    desc: 'Concevoir une station météo et traiter les données collectées.' },
    { emoji: '📡', title: 'Réseau local & Wifi',         desc: 'Créer et configurer un réseau local associé à une borne Wifi.' },
    { emoji: '🎮', title: 'Toy Rescue',                  desc: "Réaliser un projet technique de récupération d'un jouet en panne." },
    { emoji: '👾', title: 'Rétro gaming — Jeu vidéo',   desc: 'Explorer le rétro gaming en créant et programmant son propre jeu vidéo.' },
    { emoji: '🦾', title: 'Robot et missions',           desc: 'Modifier et programmer un robot pour lui faire réaliser des missions précises.' },
  ],
  // Chaque entrée correspond à la page /3eme/sequence-N/ (N = position + 1). Vérifié LOT 3.
  '3eme': [
    { emoji: '🔗', title: "Chaînes d'énergie et d'information",                              desc: "Comment un système technique transforme-t-il l'énergie et l'information pour rendre service à l'utilisateur ?" },
    { emoji: '📱', title: 'Le smartphone, entre innovation et responsabilité',             desc: "Comment les innovations technologiques transforment-elles les objets de communication et quelles conséquences ont-elles sur la société ?" },
    { emoji: '🧭', title: 'Le système de navigation',                                         desc: "Comment un système de navigation utilise-t-il le numérique pour rendre service tout en respectant les règles de la société ?" },
    { emoji: '🌐', title: "Comprendre l'impact du numérique sur la société et les métiers", desc: "Comment l'informatique et Internet ont-ils transformé le métier de chauffeur-livreur ?" },
    { emoji: '💾', title: 'Datas : Le poids caché de nos vies numériques',                desc: 'Comment des fichiers qui ne pèsent (presque) rien dans nos téléphones peuvent-ils avoir un poids énorme pour la société ?' },
    { emoji: '🍓', title: "L'OST idéal : L'ordinateur Raspberry Pi",                     desc: "Identifier les interacteurs d'un objet technique et choisir le modèle le mieux adapté à un besoin : le Raspberry Pi." },
    { emoji: '🛴', title: "L'OST idéal : Trottinette électrique et VAE",                 desc: "Identifier les interacteurs d'une trottinette électrique et d'un VAE, puis choisir le modèle le mieux adapté à un besoin." },
    { emoji: '🤖', title: 'Les secrets du mBot',                                          desc: "Comment fonctionne le robot mBot et comment limiter l'accumulation des déchets ?" },
    { emoji: '📊', title: 'La vie du VAE racontée par ses données',                      desc: "Comment un VAE collecte-t-il, représente-t-il et traite-t-il ses données pour rendre compte de son fonctionnement ?" },
    { emoji: '🎓', title: 'Révisions Brevet',                                             desc: "Consolider l'ensemble du programme de technologie pour réussir l'épreuve du Brevet des collèges." },
  ],
};
