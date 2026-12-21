/**
 * Présentations pédagogiques des pages de séquence (phase 2 de l'audit AdSense).
 *
 * Chaque entrée est rédigée à partir des activités publiées de la séquence : situations de départ,
 * intertitres, définitions « Ce que je dois retenir » et compétences citées dans les activités.
 * Aucune notion ni compétence absente des activités n'y figure.
 *
 * - intro       : introduction (1er paragraphe mis en avant).
 * - objectifs   : ce que l'élève saura faire à la fin de la séquence.
 * - etapes      : ce que l'élève fait dans chaque activité, dans l'ordre de la progression
 *                 (même ordre et même nombre que les activités de la page).
 * - notions     : notions clés, définitions reprises des activités.
 * - competences : compétences du programme telles qu'elles sont citées dans les activités
 *                 (libellé seulement quand l'activité le donne ; details = sous-codes cités).
 */
export interface SequenceGuide {
  intro: string[];
  objectifs: string[];
  etapes: string[];
  notions: { terme: string; definition: string }[];
  competences: { code: string; libelle?: string; details?: string[] }[];
}

export const sequenceGuides: Record<string, SequenceGuide> = {
  '5eme-1': {
    intro: [
      "Quand tu ouvres un document sur un ordinateur du collège, il n'est pas rangé dans la machine posée devant toi : il est enregistré sur le serveur du collège, puis il voyage jusqu'à ton écran. Comment est-ce possible ?",
      "Cette séquence part de cette situation bien réelle, afficher sur ton poste la page de garde stockée sur le serveur, pour te faire découvrir ce qu'est un réseau informatique, quels matériels le composent et comment les informations y circulent. Pour finir, tu crées ta propre page de garde à partir d'une trame.",
    ],
    objectifs: [
      "Expliquer ce qu'est un réseau informatique et la différence entre un réseau local et Internet.",
      "Décrire le dialogue entre un client et un serveur : la requête, puis la réponse.",
      "Reconnaître le switch, le câble RJ45, la carte réseau et le routeur, et dire à quoi ils servent.",
      "Comparer une liaison filaire et une liaison Wi-Fi.",
      "Comprendre le rôle de l'adresse IP et le découpage des données en paquets.",
      "Créer une page de garde claire pour identifier tes documents.",
    ],
    etapes: [
      "À partir du réseau du collège, tu découvres le modèle client-serveur : ton ordinateur envoie une requête, le serveur lui répond.",
      "Tu identifies le matériel qui relie les postes entre eux et tu compares le filaire et le Wi-Fi.",
      "Tu suis le trajet des données découpées en paquets, tu découvres le protocole TCP/IP et l'adresse IP, puis tu dessines le schéma d'un réseau.",
      "Tu retrouves l'essentiel à retenir sur le réseau local, Internet, le rôle des composants et l'adresse IP.",
      "Tu mets en pratique en créant une page de garde à partir d'une trame.",
    ],
    notions: [
      { terme: "Réseau informatique", definition: "Ensemble d'équipements reliés entre eux pour partager des ressources et communiquer." },
      { terme: "Réseau local et Internet", definition: "Le réseau local relie les équipements d'un même lieu, comme le collège ; Internet relie des milliards de réseaux locaux dans le monde." },
      { terme: "Client et serveur", definition: "Le client envoie une requête ; le serveur stocke les données et les lui renvoie." },
      { terme: "Commutateur (switch)", definition: "Il relie les appareils du réseau local et dirige les données vers le bon destinataire." },
      { terme: "Adresse IP", definition: "Identifiant numérique unique de chaque équipement sur le réseau, par exemple 192.168.1.5." },
      { terme: "Paquet de données", definition: "Petit morceau de données envoyé sur le réseau, puis réassemblé à l'arrivée." },
    ],
    competences: [
      { code: "SFC1n", libelle: "Un réseau local, le réseau mondial (Internet)" },
      { code: "SFC1o", libelle: "Le rôle des composants d'un réseau" },
      { code: "SFC1p", libelle: "Le rôle et la structure d'une adresse IP, les tables de routage" },
    ],
  },

  '5eme-2': {
    intro: [
      "Un élève doit rendre son devoir de technologie sur l'ENT, mais il ne retrouve plus son fichier, perdu quelque part entre « truc.doc », « test123.docx » et « doc_final1.docx ». Comment ranger ses données pour les retrouver, et comment les protéger ?",
      "Dans cette séquence, tu apprends à organiser tes fichiers dans une arborescence, à reconnaître une extension, à choisir le bon format et à comprendre les droits de lecture et d'écriture sur un fichier partagé. Tu découvres aussi comment réagir face à la cyberviolence et comment construire ton propre bouclier numérique : mot de passe solide, pseudo, cookies et traces de navigation.",
    ],
    objectifs: [
      "Ranger tes fichiers dans des dossiers et sous-dossiers, et leur donner des noms qui disent ce qu'ils contiennent.",
      "Reconnaître le type d'un fichier grâce à son extension et choisir le format adapté à l'usage : modifier, partager, imprimer.",
      "Distinguer le droit de lecture et le droit d'écriture sur un fichier partagé.",
      "Repérer une situation de cyberviolence et proposer des actions responsables pour y faire face.",
      "Créer un mot de passe sécurisé et limiter les traces que tu laisses en naviguant sur Internet.",
    ],
    etapes: [
      "Tu aides l'élève qui a perdu son devoir : tu crées sur ton espace personnel un dossier et des sous-dossiers pour tes matières, puis tu proposes des noms de fichiers plus clairs.",
      "Tu retrouves les propriétés de plusieurs fichiers (nom, extension, taille, date de modification), tu choisis le format qui convient à chaque situation et tu expliques les droits d'accès sur un fichier partagé.",
      "À partir d'une photo diffusée sans l'accord d'un élève, tu apprends à reconnaître la cyberviolence, tu proposes au moins trois actions pour réagir et tu réalises avec un camarade une affiche de sensibilisation.",
      "Tu transformes un mot de passe fragile en mot de passe solide, tu découvres les quatre conseils du bouclier de protection et tu effaces tes cookies et ton historique sur Firefox.",
    ],
    notions: [
      { terme: "Arborescence", definition: "Organisation des fichiers en dossiers et sous-dossiers, du dossier principal vers les sous-dossiers, comme les branches d'un arbre." },
      { terme: "Extension de fichier", definition: "Les caractères placés après le point, à la fin du nom d'un fichier (.docx, .jpg…) : elle indique le type de fichier." },
      { terme: "Droit de lecture et droit d'écriture", definition: "Le droit de lecture permet d'ouvrir et de consulter un fichier sans le modifier ; le droit d'écriture permet d'en modifier le contenu." },
      { terme: "Cyberviolence", definition: "Actes malveillants commis avec les outils numériques : insultes, moqueries, diffusion de contenus sans accord…" },
      { terme: "Donnée personnelle", definition: "Toute information qui concerne une personne : son nom, son adresse, son numéro de téléphone ou ses photos privées." },
      { terme: "Trace numérique", definition: "Information laissée sur Internet, comme l'historique de navigation, les cookies ou les messages sur les réseaux sociaux." },
    ],
    competences: [
      { code: "OST1", libelle: "Décrire les liens entre usages et évolutions technologiques des OST", details: ["OST14 — Recenser des données, les identifier, les classer, les représenter, les stocker dans des fichiers, les retrouver dans une arborescence", "OST15 — Identifier les règles permettant de sécuriser un environnement numérique", "OST16 — Appréhender la responsabilité de chacun dans les dérives (cyberviolence, atteinte à la vie privée, aux données personnelles, usurpation d'identité)", "OST1g — Fichiers informatiques (texte, image, tableur/CSV) et dossiers, arborescence", "OST1h — Extension et format de fichiers, droits d'écriture et de lecture", "OST1l — Cybersécurité : protection des données personnelles, traces numériques, identification, authentification, respect de la propriété intellectuelle", "OST1m — Cyberviolence : usurpation d'identité, usage détourné"] },
      { code: "CPS C3", libelle: "Prendre des décisions responsables · C3.1 Analyser une situation" },
      { code: "CPS", libelle: "Prendre des décisions constructives · Capacité à faire des choix responsables" },
    ],
  },

  '5eme-3': {
    intro: [
      "Au Musée d'Aquitaine, à Bordeaux, le conservateur a reçu un carton d'outils d'écriture de plusieurs époques : un calame, une plume d'oie, un porte-plume et un stylo-bille. Mais les étiquettes ont été égarées. Comment classer ces objets et expliquer leur évolution aux visiteurs ?",
      "Pour l'aider, tu apprends à distinguer la fonction technique du principe technique, et la famille de la lignée d'objets. Tu compares la façon dont chaque outil stocke et régule l'encre, tu relèves des dates sur une frise chronologique, puis tu réalises le panneau d'exposition du musée.",
    ],
    objectifs: [
      "Indiquer la fonction d'usage commune à tous les outils d'écriture.",
      "Distinguer une fonction technique d'un principe technique, avec l'exemple du stockage de l'encre dans le porte-plume et le stylo-plume.",
      "Différencier une famille d'objets et une lignée d'objets.",
      "Comparer le crayon et le stylo-bille selon leur principe technique, leur précision et leurs usages.",
      "Justifier que l'évolution technique cherche à simplifier la vie de l'utilisateur, du stylo-plume au stylo numérique.",
      "Présenter une explication claire et structurée sur un panneau d'exposition.",
    ],
    etapes: [
      "Tu enquêtes pour le musée : tu ranges les outils en famille et en lignée, tu compares leurs principes techniques à l'aide de trois documents, puis tu réalises un panneau d'exposition qui explique le passage d'une technique d'écriture à une autre.",
    ],
    notions: [
      { terme: "Fonction technique", definition: "Action qui réalise tout ou partie de la fonction d'usage ; elle s'écrit avec un verbe à l'infinitif, par exemple « stocker l'encre »." },
      { terme: "Principe technique", definition: "Il explique comment fonctionne l'objet : le phénomène ou la technique utilisés, comme le dépôt d'encre par capillarité ou par bille tournante." },
      { terme: "Famille d'objets", definition: "Tous les objets qui répondent au même besoin avec la même fonction d'usage, comme la famille des outils d'écriture." },
      { terme: "Lignée d'objets", definition: "Objets d'une même famille qui fonctionnent avec le même principe technique, rangés du plus ancien au plus récent." },
    ],
    competences: [
      { code: "OST1", libelle: "Décrire les liens entre usages et évolutions technologiques des objets et des systèmes techniques", details: ["OST11 — Collecter, trier et analyser des données", "OST12 — Comparer des principes techniques pour une même fonction technique", "OST1b — La fonction technique, le principe technique", "OST1c — La famille et la lignée d'OST"] },
      { code: "CPS", libelle: "Communiquer de façon constructive" },
    ],
  },

  '5eme-4': {
    intro: [
      "Léo passe beaucoup de temps sur son ordinateur et commence à ressentir des fourmillements et une douleur au poignet droit. Sa souris n'est peut-être pas adaptée à sa main ni à son environnement de travail. Comment choisir ou concevoir une souris qui ne le blessera pas ?",
      "Dans cette séquence, tu repères tout ce qui est en interaction avec une souris, tu cherches d'où viennent les contraintes qu'elle doit respecter et tu découvres ce qu'est l'ergonomie. Tu réalises ensuite le croquis d'une souris adaptée, puis tu vérifies qu'elle respecte le cahier des charges.",
    ],
    objectifs: [
      "Lister les interacteurs extérieurs d'une souris et les classer en quatre catégories : usagers, données, autres objets, éléments de l'environnement.",
      "Compléter un diagramme des exigences à partir d'un cahier des charges.",
      "Expliquer pourquoi une souris verticale est plus ergonomique pour le poignet.",
      "Représenter une idée de solution par un croquis à main levée.",
      "Vérifier et justifier qu'une solution respecte les contraintes de fonctionnement, d'esthétique, d'environnement, d'économie et d'ergonomie.",
    ],
    etapes: [
      "Tu analyses l'environnement de la souris de Léo, tu complètes le diagramme des exigences de son cahier des charges, puis tu réalises le croquis d'une souris ergonomique et tu vérifies qu'elle répond à chaque contrainte.",
    ],
    notions: [
      { terme: "Interacteur extérieur", definition: "Usager, donnée, autre objet ou élément de l'environnement qui interagit avec un objet technique pendant son fonctionnement." },
      { terme: "Contrainte", definition: "Exigence que l'objet doit respecter ; elle vient des normes, d'un cahier des charges, de labels ou de certifications." },
      { terme: "Cahier des charges", definition: "Il regroupe les contraintes à respecter : fonctionnement, esthétique, environnement, économie, ergonomie." },
      { terme: "Ergonomie", definition: "Adaptation d'un objet à son utilisateur, pour son confort et sa sécurité quand il s'en sert." },
      { terme: "Croquis", definition: "Mode de représentation rapide, à main levée, qui sert à partager une idée de solution." },
    ],
    competences: [
      { code: "OST2", libelle: "Décrire les interactions entre un objet ou un système technique, son environnement et les utilisateurs", details: ["OST2a", "OST2b", "OST2c"] },
      { code: "CPS", libelle: "Prendre des décisions responsables" },
    ],
  },

  '5eme-5': {
    intro: [
      "C'est la rentrée et tes parents veulent t'acheter une lampe de bureau. En magasin, certaines sont en plastique brillant, d'autres en bois recyclé, avec des logos « écologiques » et une notice pleine de symboles. Comment savoir si une lampe respecte vraiment l'environnement, du début à la fin de sa vie ?",
      "Tu découvres les grandes étapes du cycle de vie d'un objet et tu apprends à lire une notice pour y repérer les matériaux et la source d'énergie. Tu compares ensuite les fiches techniques de deux lampes pour le CDI, puis tu t'appuies sur des critères de performance pour choisir une ampoule et un téléphone.",
    ],
    objectifs: [
      "Citer les étapes du cycle de vie d'un objet technique, de l'extraction des matières premières à la fin de vie.",
      "Retrouver les rubriques d'une notice : caractéristiques techniques, consignes de sécurité, entretien, recyclage, garantie…",
      "Repérer dans une documentation la source d'énergie et les matériaux d'une lampe.",
      "Comparer deux fiches techniques pour justifier un choix éco-responsable avec des données précises.",
      "Expliquer ce qu'est la performance d'un objet et choisir les critères qui permettent de la mesurer.",
    ],
    etapes: [
      "Tu étudies le cycle de vie et la notice de la lampe BUBBLE, tu repères l'énergie et les matériaux de la lampe LEDEÏKA, puis tu compares deux lampes pour aider le professeur à équiper le CDI.",
      "L'ampoule du plafonnier de la classe ne fonctionne plus : tu choisis des critères de performance pour la remplacer à l'aide d'un tableau comparatif, puis tu réutilises la méthode pour comparer des téléphones portables.",
    ],
    notions: [
      { terme: "Cycle de vie d'un OST", definition: "Les grandes étapes de la vie d'un objet : extraction des matières premières, fabrication, distribution/transport, utilisation, fin de vie / recyclage." },
      { terme: "Notice / documentation technique", definition: "Document fourni avec l'objet, organisé en rubriques (caractéristiques, sécurité, entretien, recyclage, garantie…), pour savoir l'utiliser et l'entretenir." },
      { terme: "Développement durable", definition: "Concevoir, produire et utiliser les objets en limitant leur impact sur l'environnement, du début à la fin de leur cycle de vie." },
      { terme: "Performance d'un OST", definition: "Capacité d'un objet ou d'un système technique à répondre à un besoin." },
      { terme: "Critère de performance", definition: "Grandeur mesurable pour évaluer un objet : vitesse, autonomie, fiabilité, confort, consommation électrique, performance lumineuse, impact environnemental…" },
    ],
    competences: [
      { code: "OST3", libelle: "Caractériser et choisir un objet ou un système technique selon différents critères", details: ["OST31 — Repérer pour un OST les matériaux, les sources et les formes d'énergie, le traitement de l'information", "OST32 — Identifier les étapes du cycle de vie d'un OST influencées par les choix de matériaux et d'énergie", "OST33 — Choisir un OST parmi plusieurs propositions en vue de répondre à un besoin", "OST3a — Les composantes d'une notice et d'une documentation technique et leur organisation", "OST3d — Les piliers du développement durable et les différentes étapes du cycle de vie d'un OST", "OST3f — Les critères de performance d'un OST (grandeurs mesurables : vitesse, autonomie énergétique…)"] },
      { code: "CPS", details: ["C31 — Capacité à faire des choix responsables", "S22 — Développer des attitudes et comportements"] },
    ],
  },

  '5eme-6': {
    intro: [
      "L'ampoule de ton salon s'est éteinte et ne se rallume plus : elle a grillé. Au magasin, entre incandescentes, halogènes, fluocompactes et LED, le choix est vaste, et un bac t'attend pour recycler l'ancienne. Laquelle racheter, et que devient celle que tu jettes ?",
      "Tu apprends à comparer des ampoules avec des critères fonctionnels, économiques, environnementaux, de durabilité et de sécurité, et à calculer ce qu'elles coûtent sur toute leur durée de vie. Tu suis ensuite ton ampoule jusqu'au recyclage pour découvrir l'analyse du cycle de vie et l'éco-conception, puis tu apprends à lire les grandeurs d'une lampe : flux lumineux, efficacité lumineuse, IRC.",
    ],
    objectifs: [
      "Comparer des ampoules selon des critères fonctionnels, économiques, environnementaux, de durabilité et de sécurité.",
      "Calculer le coût total d'une ampoule en ajoutant à son prix d'achat le coût de l'énergie qu'elle consomme.",
      "Décrire les cinq étapes du cycle de vie d'un produit et expliquer à quoi sert une analyse du cycle de vie.",
      "Expliquer comment l'éco-conception réduit l'impact d'un objet dès sa conception.",
      "Lire et interpréter les grandeurs d'une lampe : puissance, flux lumineux, efficacité lumineuse, durée de vie, IRC.",
      "Argumenter un choix en comparant les objets critère par critère, avec des valeurs dans la même unité.",
    ],
    etapes: [
      "Tu cherches comment remplacer ton ampoule grillée : tu compares quatre technologies d'éclairage selon cinq familles de critères et tu calcules ce que chacune coûte sur toute sa durée de vie.",
      "Tu suis ton ampoule après le bac de recyclage : tu découvres les cinq étapes du cycle de vie, l'analyse du cycle de vie (ACV) et l'éco-conception.",
      "Tu découvres le luxmètre et le wattmètre, les grandeurs qui caractérisent une lampe, puis une méthode pour comparer des ampoules dans un tableau et trouver le meilleur compromis.",
      "Tu y trouves la planche ressource de l'activité 3 (étiquettes énergie, indices de réparabilité, tableaux de durée de vie et d'autonomie, logos de recyclage) et des conseils pour lire et comparer des valeurs.",
    ],
    notions: [
      { terme: "Critère de choix", definition: "Caractéristique que l'on peut lire ou mesurer pour comparer plusieurs objets et choisir le plus adapté." },
      { terme: "ACV (analyse du cycle de vie)", definition: "Méthode scientifique qui évalue l'impact environnemental d'un produit sur toutes les étapes de sa vie, pour agir d'abord sur la plus polluante." },
      { terme: "Éco-conception", definition: "Démarche qui intègre des critères environnementaux dès la conception, pour réduire l'impact à chaque étape du cycle de vie." },
      { terme: "Flux lumineux", definition: "Quantité totale de lumière émise par une source, en lumens (lm) : plus il est élevé, plus la lampe éclaire." },
      { terme: "Efficacité lumineuse", definition: "Rapport entre les lumens émis et les watts consommés (lm/W) : plus il est élevé, plus la lampe est efficace." },
      { terme: "IRC (indice de rendu de couleur)", definition: "Note de 0 à 100 qui indique si les couleurs restent fidèles sous la lumière d'une source ; au-dessus de 80, c'est bon." },
    ],
    competences: [
    ],
  },

  '5eme-7': {
    intro: [
      "Sur ta fiche, pas de texte : une maison, puis deux lampes, chacune avec son interrupteur, et un personnage qui se pose une question. Cette habitation n'a pas d'énergie électrique pour allumer ses lumières. Comment l'alimenter ?",
      "Dans cette séquence, tu reconnais les formes d'énergie et tu repères ce qui entre et ce qui sort d'un constituant. Avec une carte micro:bit, un panneau solaire et un voltmètre, tu mets en évidence une conversion d'énergie. Tu suis enfin le trajet de l'énergie dans une installation photovoltaïque, puis dans une porte de garage automatisée.",
    ],
    objectifs: [
      "Passer d'une situation observée à un problème formulé par « Comment… ? », puis à des idées à tester.",
      "Reconnaître les formes d'énergie : électrique, cinétique, potentielle, thermique, lumineuse.",
      "Indiquer l'énergie d'entrée et l'énergie de sortie d'un constituant.",
      "Mettre en évidence une conversion d'énergie par une manipulation et une mesure de tension.",
      "Associer chaque élément d'une installation à sa fonction technique : capter, stocker, distribuer, convertir, transmettre.",
      "Compléter la chaîne d'énergie d'un objet technique.",
    ],
    etapes: [
      "Tu observes la situation illustrée, tu formules avec ton groupe le problème à résoudre et tu notes les idées que la classe choisit de tester.",
      "Tu relies des formes d'énergie à des objets, tu indiques l'énergie d'entrée et de sortie de plusieurs constituants, puis tu testes un panneau solaire avec une carte micro:bit et un voltmètre.",
      "Tu identifies les éléments d'une installation photovoltaïque, tu associes chacun à sa fonction technique, tu complètes sa chaîne d'énergie, puis tu appliques la méthode à une porte de garage automatisée.",
      "Tu y trouves les deux images utilisées dans l'activité 3 : la définition de la chaîne d'énergie avec son diagramme, et le schéma légendé de la porte de garage.",
    ],
    notions: [
      { terme: "Conversion d'énergie", definition: "Un constituant reçoit de l'énergie sous une forme, l'énergie d'entrée, et la restitue sous une autre, l'énergie de sortie." },
      { terme: "Énergie cinétique", definition: "Énergie que possède un objet en mouvement." },
      { terme: "Énergie potentielle", definition: "Réserve d'énergie stockée dans un objet immobile, libérée quand il bouge ou change de position." },
      { terme: "Chaîne d'énergie", definition: "Suite de blocs fonctionnels constitués d'éléments qui permettent de faire fonctionner un objet technique." },
      { terme: "Fonction technique", definition: "Ce que doit faire un élément de l'objet avec l'énergie : capter, stocker, distribuer, convertir, transmettre…" },
      { terme: "Solution technique", definition: "L'élément concret, le composant, choisi pour réaliser une fonction technique." },
    ],
    competences: [
      { code: "SFC11", libelle: "Associer solutions et fonctions techniques" },
      { code: "SFC12", libelle: "Identifier les constituants de la chaîne d'énergie" },
      { code: "SFC13", libelle: "Énergies en entrée et en sortie des constituants" },
      { code: "SFC1a", libelle: "Les formes d'énergie" },
      { code: "SFC1b", libelle: "Les conversions d'énergie" },
      { code: "SFC1c", libelle: "Fonctions de la batterie, du relais / interrupteur" },
    ],
  },

  '4eme-1': {
    intro: [
      "Un élève a fait rédiger tout son devoir par ChatGPT ; un autre a cherché et comparé des informations sur Internet. Le professeur propose d'apprendre à bien utiliser ces outils : comment une IA peut-elle t'aider à progresser, sans faire le travail à ta place ?",
      "Dans cette séquence, tu découvres ce qu'est une intelligence artificielle générative, ce qu'elle sait faire et pourquoi elle peut se tromper. Tu apprends à lui écrire une consigne claire avec la méthode ACTIF, puis tu repères les risques du numérique au quotidien (traces laissées en ligne, objets communicants, cyberviolence) et les bons réflexes pour t'en protéger.",
    ],
    objectifs: [
      "Expliquer ce qu'est une IA générative et en quoi elle diffère d'un moteur de recherche.",
      "Écrire un prompt complet avec la méthode ACTIF : identité, contexte, action, tonalité, format.",
      "Repérer une hallucination, puis vérifier et reformuler une réponse d'IA avant de l'utiliser.",
      "Identifier les traces numériques que tu laisses et distinguer identification et authentification.",
      "Reconnaître les formes de cyberviolence et savoir comment réagir si tu en es victime ou témoin.",
      "Conseiller un camarade pour protéger ses données personnelles et ses comptes.",
    ],
    etapes: [
      "Tu compares ce qu'ont fait deux élèves face à ChatGPT, tu découvres ce qu'est une IAG et ses limites, puis tu écris ton propre prompt avec la méthode ACTIF.",
      "Tu repères les risques liés à Internet, aux IA génératives et aux objets communicants, puis tu analyses des situations à risque pour trouver la règle qui permet de les éviter.",
      "Tu relis ici les fiches de connaissances OST1w, OST1l et OST1m (IAG et biais, cybersécurité, cyberviolence), dont le vocabulaire sert à rédiger tes synthèses.",
    ],
    notions: [
      { terme: "IAG (Intelligence Artificielle Générative)", definition: "Intelligence artificielle qui génère du contenu (texte, image, son…) à partir d'une consigne, grâce à des algorithmes entraînés sur de grandes quantités de données." },
      { terme: "Prompt", definition: "Consigne donnée à l'IA pour orienter précisément la réponse qu'elle doit produire." },
      { terme: "Hallucination", definition: "Information inventée par une IAG, qui semble vraie mais ne l'est pas." },
      { terme: "Biais", definition: "Déséquilibre dans les données d'entraînement d'une IA, qui se retrouve ensuite dans ses réponses." },
      { terme: "Traces numériques", definition: "Informations laissées sur Internet : historique de navigation, cookies, messages sur les réseaux sociaux." },
      { terme: "Cyberviolence", definition: "Actes malveillants commis avec le numérique : insultes, menaces, harcèlement, diffusion de photos ou de vidéos privées." },
    ],
    competences: [
      { code: "OST10", libelle: "Usage raisonné des IA" },
      { code: "OST14", libelle: "Usage raisonné des objets communicants" },
      { code: "OST1w", libelle: "IAG, prompts, avantages et biais" },
      { code: "OST1l", libelle: "Cybersécurité" },
      { code: "OST1m", libelle: "Cyberviolence" },
    ],
  },

  '4eme-2': {
    intro: [
      "Le CDI du collège demande à ta classe de préparer une exposition numérique sur les drones et leurs évolutions. Des premiers aéronefs sans pilote aux modèles d'aujourd'hui, les drones ont pris des formes très différentes : pourquoi les objets évoluent-ils ainsi à travers le temps ?",
      "Dans cette séquence, tu observes des drones de plusieurs époques, tu relies chacun à son usage et tu apprends à distinguer une invention d'une innovation. Tu justifies ensuite une évolution par le besoin auquel elle répond, en pesant ses avantages, ses inconvénients et les contraintes du développement durable.",
    ],
    objectifs: [
      "Formuler, à partir du diaporama sur les drones, un problème sous forme de question.",
      "Distinguer une invention d'une innovation, et expliquer ce qu'est le développement durable.",
      "Relier un drone à son usage en observant sa forme, sa taille et ce qu'il porte.",
      "Justifier l'évolution d'un objet en la reliant au besoin auquel elle répond.",
      "Chercher, pour chaque évolution, un avantage et un inconvénient.",
      "Imaginer un objet à partir d'un besoin précis et justifier chacune de ses caractéristiques.",
    ],
    etapes: [
      "Tu regardes le diaporama « Un monde en évolution », tu notes ce qui change d'un drone à l'autre et tu en tires, avec ton groupe, la question que la séquence va traiter.",
      "Tu caractérises des drones, tu classes leurs étapes d'évolution entre invention et innovation, tu analyses un type de drone du besoin jusqu'aux conséquences, puis tu imagines le drone qui répond le mieux à un besoin précis.",
      "Tu retrouves le diaporama de lancement, la vidéo de l'activité 2 et la fiche de connaissances OST1a, qui t'aide à vérifier tes définitions.",
    ],
    notions: [
      { terme: "Besoin", definition: "Ce que les personnes ou la société attendent : se nourrir, se loger, communiquer, se déplacer…" },
      { terme: "Invention", definition: "Idée nouvelle ou découverte qui permet de créer une solution technique qui n'existait pas auparavant." },
      { terme: "Innovation", definition: "Amélioration de l'existant ; une innovation réussie est commercialisée et adoptée par les utilisateurs." },
      { terme: "Développement durable", definition: "Répondre aux besoins du présent sans compromettre ceux des générations futures, en respectant l'environnement et l'équité sociale et économique." },
      { terme: "Contrainte de développement durable", definition: "Exigence qui peut concerner l'environnement (énergie, matières premières, recyclage), la société (sécurité, vie privée, emploi) ou l'économie (coût)." },
    ],
    competences: [
      { code: "OST11", libelle: "Relier les OST à leurs usages" },
      { code: "OST12", libelle: "Avantages et inconvénients des évolutions" },
      { code: "OST13", libelle: "Justifier l'évolution d'un OST" },
      { code: "OST1a", libelle: "Invention, innovation, développement durable" },
    ],
  },

  '4eme-3': {
    intro: [
      "M. Machin a quitté sa maison en laissant l'éclairage allumé. Pour l'éteindre, il devrait rentrer chez lui… à moins que ses lampes soient connectées.",
      "Dans cette séquence, tu découvres comment on pilote des ampoules et des prises connectées avec le système domotique Tapo, depuis la maison ou à distance. Tu apprends à représenter ce fonctionnement par un schéma, puis tu aides M. Machin à choisir une ampoule compatible avec son installation, en tenant compte des normes, des exigences et de l'ergonomie.",
    ],
    objectifs: [
      "Expliquer comment on pilote un éclairage connecté, en local par le Wi-Fi ou à distance grâce à la box Internet.",
      "Repérer tout ce qui agit sur une lampe : usagers, données, autres objets, environnement.",
      "Distinguer un croquis d'un schéma, et représenter un fonctionnement par un schéma.",
      "Lire un diagramme d'exigences pour vérifier qu'un produit convient.",
      "Tenir compte des normes, du cahier des charges, des labels et de l'ergonomie pour faire un choix.",
    ],
    etapes: [
      "Tu analyses la situation de M. Machin et tu formules avec ton groupe le problème que la séquence va résoudre.",
      "Tu découvres comment commander une lampe sans la toucher, tu repères ses interacteurs et tu représentes son fonctionnement par un schéma.",
      "Tu compares des ampoules avec un diagramme d'exigences, tu vérifies leur compatibilité et tu réfléchis à l'ergonomie du pilotage.",
      "Tu retrouves les quatre fiches de la séquence : interacteurs, modes de représentation, contraintes et ergonomie.",
      "Tu disposes des documents et des vidéos utilisés en classe, dont l'installation d'une ampoule Tapo.",
    ],
    notions: [
      { terme: "Éclairage connecté", definition: "Éclairage que l'on pilote depuis une application, sans toucher l'interrupteur ; ici, le système Tapo." },
      { terme: "Interacteurs extérieurs", definition: "Les usagers, les données, les autres objets et les éléments de l'environnement avec lesquels un objet est en interaction." },
      { terme: "Croquis et schéma", definition: "Le croquis est un dessin rapide à main levée ; le schéma est une représentation simplifiée, symbolique et normalisée." },
      { terme: "Norme et cahier des charges", definition: "La norme fixe les caractéristiques minimales pour vendre un produit ; le cahier des charges décrit les exigences d'un client." },
      { terme: "Diagramme d'exigences", definition: "Il décompose ce que le système doit faire en contraintes précises, que l'on peut vérifier sur un produit." },
      { terme: "Ergonomie", definition: "Adapter l'objet à l'utilisateur pour qu'il soit plus facile et plus sûr à utiliser." },
    ],
    competences: [
      { code: "OST21", libelle: "Décrire l'expérience de l'utilisateur" },
      { code: "OST22", libelle: "Repérer et expliquer les contraintes" },
      { code: "OST2a", libelle: "Les interacteurs extérieurs" },
      { code: "OST2b", libelle: "Les modes de représentation" },
      { code: "OST2c", libelle: "Normes, cahier des charges, labels" },
      { code: "OST2d", libelle: "L'ergonomie liée à l'usage" },
    ],
  },

  '4eme-4': {
    intro: [
      "En hiver, il fait très froid dans le laboratoire de technologie. Le professeur veut installer un chauffage d'appoint dans la réserve, à la fois pilotable à distance avec le système Tapo et respectueux de l'environnement. Parmi les modèles proposés, lequel choisir ?",
      "Dans cette séquence, tu compares cinq appareils de chauffage : d'où vient leur énergie, ce qu'ils consomment, ce qu'ils rejettent et s'ils peuvent être pilotés avec Tapo. Tu arrêtes un choix à l'aide d'un diagramme d'exigences, puis tu mesures la performance d'un chauffage en suivant un protocole, avec une prise et un capteur de température Tapo.",
    ],
    objectifs: [
      "Distinguer une source d'énergie d'une forme d'énergie, et décrire un appareil comme un convertisseur d'énergie.",
      "Retrouver les caractéristiques d'un appareil dans sa notice et lire sa classe sur l'étiquette énergie.",
      "Comparer les rejets de gaz à effet de serre de plusieurs appareils en kg CO₂e.",
      "Confronter chaque appareil aux contraintes d'un diagramme d'exigences pour arrêter un choix justifié.",
      "Choisir les appareils de mesure adaptés et suivre un protocole pour évaluer une performance.",
      "Calculer une énergie consommée avec E = P × t.",
    ],
    etapes: [
      "Tu découvres la situation du laboratoire trop froid et tu définis avec ton groupe ce que le futur chauffage doit permettre : fonctionner avec Tapo et avoir peu d'impact sur l'environnement.",
      "Tu compares cinq appareils de chauffage à l'aide de leurs notices et du simulateur de l'ADEME, puis tu retiens celui qui respecte toutes les contraintes du diagramme d'exigences.",
      "Tu mesures le temps nécessaire pour faire monter la température de 5 °C avec un projecteur halogène branché sur une prise Tapo, tu calcules l'énergie consommée et tu compares tes résultats avec ceux des autres groupes.",
      "Tu y trouves les documents à consulter pendant les activités 2 et 3 : sources et formes d'énergie, vidéo sur la conversion d'énergie, descriptif des appareils de mesure et protocole de test.",
      "Tu retrouves les cinq fiches de connaissances de la séquence (OST3a, OST3b, OST3e, OST3f, SFC1i), utiles pour vérifier tes réponses et rédiger tes synthèses.",
    ],
    notions: [
      { terme: "Chauffage d'appoint", definition: "Appareil utilisé en complément du chauffage principal, pour chauffer une pièce qui en manque." },
      { terme: "Source d'énergie", definition: "Ressource dont on tire l'énergie (le Soleil, le vent, le charbon…), à ne pas confondre avec sa forme : électrique, thermique, lumineuse…" },
      { terme: "Indice énergétique", definition: "Note sur une échelle de A à G qui indique la consommation d'énergie d'un appareil et permet de comparer les appareils entre eux." },
      { terme: "CO₂e (équivalent CO₂)", definition: "Quantité de gaz à effet de serre rejetée, exprimée comme s'il s'agissait de dioxyde de carbone, pour comparer des appareils différents." },
      { terme: "Performance d'un OST", definition: "Capacité d'un objet technique à répondre efficacement à un besoin, évaluée à partir de critères, généralement des grandeurs mesurables." },
      { terme: "Protocole de mesure", definition: "Suite d'étapes précises, avec le matériel et les conditions de l'essai, qui permet de refaire la même mesure et de comparer les résultats." },
    ],
    competences: [
      { code: "OST31", libelle: "Identifier les caractéristiques pour choisir un OST" },
      { code: "OST32", libelle: "Comparer plusieurs OST et arrêter un choix" },
      { code: "OST33", libelle: "Choisir les appareils de mesure à partir d'un protocole" },
      { code: "OST3a", libelle: "Les composantes d'une notice et d'une documentation technique" },
      { code: "OST3b", libelle: "Indice énergétique" },
      { code: "OST3e", libelle: "Les critères de choix" },
      { code: "OST3f", libelle: "Les critères de performance" },
      { code: "SFC1i", libelle: "Capteurs, microcontrôleur, IHM" },
      { code: "CCRI18", libelle: "Interfacer un objet technique avec un réseau" },
    ],
  },

  '4eme-5': {
    intro: [
      "Léo et sa sœur Mila viennent d'emménager dans une maison où les volets s'ouvrent seuls le matin, où le chauffage se règle d'après la température extérieure et où la lumière s'allume quand quelqu'un entre. Comment cette maison peut-elle agir toute seule ?",
      "Pour mener l'enquête avec eux, tu travailles sur une maquette de maison domotique équipée de cartes micro:bit, de capteurs et de servomoteurs. Tu suis le trajet de l'information, puis celui de l'énergie qui fait bouger les volets, et tu choisis le procédé de fabrication qui permet de refaire une pièce cassée de la maquette.",
    ],
    objectifs: [
      "Décrire une chaîne d'information avec ses trois fonctions : acquérir, traiter, communiquer.",
      "Identifier sur un système réel les capteurs, le microcontrôleur et les composants de l'IHM.",
      "Reconnaître les formes d'énergie et expliquer une conversion, en repérant les pertes.",
      "Remonter le trajet de l'énergie dans la maquette, de l'effet observé jusqu'à sa source.",
      "Relier la forme d'une pièce à un procédé de mise en forme du laboratoire et justifier ce choix.",
    ],
    etapes: [
      "Tu lis le récit de Léo et Mila, tu repères pour chaque action automatique de leur maison ce qui se passe, à quel moment et ce qui a pu la provoquer, puis tu retiens avec ton groupe les idées à vérifier.",
      "Tu suis le trajet d'une information, d'abord dans des vidéos (une alarme, un store automatique), puis sur la maquette, pour retrouver les capteurs, le microcontrôleur et l'IHM.",
      "Tu complètes un tableau de conversions d'énergie, puis tu cherches sur la maquette d'où vient l'énergie qui fait bouger un volet et pourquoi tout s'arrête sans électricité.",
      "Pour remplacer la pièce de fixation cassée d'un volet, tu découvres les procédés de mise en forme du laboratoire, puis tu choisis et justifies le procédé adapté à des pièces modélisées en 3D.",
      "Tu as sous la main les quatre fiches de connaissances de la séquence : formes d'énergie (SFC1a), conversions (SFC1b), procédés de mise en forme (SFC1f) et chaîne d'information (SFC1i).",
    ],
    notions: [
      { terme: "Capteur", definition: "Constituant qui transforme une grandeur physique (température, présence, distance, lumière…) en signal électrique transmis au microcontrôleur." },
      { terme: "Microcontrôleur", definition: "Circuit électronique programmable : il reçoit les signaux des capteurs, les exploite selon sa programmation et envoie des ordres aux actionneurs." },
      { terme: "IHM (interface humain-machine)", definition: "Boutons, afficheurs, écrans tactiles, haut-parleurs, LED : ce qui permet à l'utilisateur d'envoyer ou de recevoir des informations." },
      { terme: "Conversion d'énergie", definition: "L'énergie ne peut être ni créée ni détruite : elle se transforme d'une forme en une autre." },
      { terme: "Pertes d'énergie", definition: "Énergies produites pendant une conversion mais inutiles au fonctionnement de l'objet, souvent de la chaleur." },
      { terme: "Procédés de mise en forme", definition: "Techniques qui donnent une forme à un matériau ; au laboratoire, par déformation, par enlèvement de matière ou par ajout de matière." },
    ],
    competences: [
      { code: "SFC1", libelle: "Décrire l'organisation interne d'un objet technique", details: ["SFC11 — Constituants de la chaîne d'énergie et leurs fonctions", "SFC12 — Transformations et flux d'énergie", "SFC13 — Relier la forme d'une pièce à son procédé", "SFC14 — Identifier les constituants de la chaîne d'information", "SFC1a — Les formes d'énergie", "SFC1b — Les conversions d'énergie", "SFC1f — Les procédés du laboratoire", "SFC1i — Capteurs, microcontrôleur, IHM"] },
    ],
  },

  '4eme-6': {
    intro: [
      "Lors de la dernière réunion du CVC, des élèves ont proposé de créer un club jardin pendant la pause méridienne. Ils aimeraient suivre la croissance de leurs cultures en fonction de la météo. Comment capter, collecter, analyser et interpréter ces données ?",
      "Pour les aider, tu utilises la station météo Weather:bit. Tu identifies ses capteurs et le trajet de l'information jusqu'à l'utilisateur, puis tu découvres comment un système numérique code les données en binaire. Tu finis par organiser des relevés météo dans un tableur et par tracer des graphiques qui montrent comment les mesures évoluent.",
    ],
    objectifs: [
      "Classer des instruments de mesure selon la grandeur qu'ils mesurent.",
      "Représenter la chaîne d'information de la station : acquérir, traiter, communiquer.",
      "Classer les données d'un relevé météo selon leur type : texte, nombre ou booléen.",
      "Coder un mot avec le code ASCII étendu, puis écrire un nombre en binaire sur un octet.",
      "Se repérer dans une table de données et distinguer entrées, sorties et paramètres.",
      "Importer des relevés dans un tableur et tracer un graphique en ligne avec un titre et des unités.",
    ],
    etapes: [
      "Tu découvres la demande du club jardin et tu la transformes avec ton groupe en problème, en t'appuyant sur quatre verbes : capter, collecter, analyser, interpréter.",
      "Tu identifies les éléments de la station Weather:bit grâce à sa nomenclature, tu donnes la fonction de chaque capteur et tu représentes sa chaîne d'information.",
      "Tu lis les données relevées par la station, tu trouves leur type, tu codes un mot en ASCII puis en binaire, et tu traces une courbe en temps réel avec Vittascience.",
      "Tu analyses la structure de tables de données météo, puis tu importes les relevés de la station dans LibreOffice Calc pour en tirer un graphique.",
      "Tu disposes ici des fichiers tableur de données météo et du livret « La station météo » de Vittascience, à ouvrir quand ton activité te le demande.",
    ],
    notions: [
      { terme: "Bit", definition: "Élément minimum d'information numérique ; il ne peut prendre que deux valeurs, symbolisées par 0 et 1." },
      { terme: "Octet", definition: "Groupe de 8 bits, qui permet d'écrire 256 valeurs différentes : les nombres entiers de 0 à 255." },
      { terme: "Booléen", definition: "Donnée qui ne peut être que vraie ou fausse." },
      { terme: "Code ASCII étendu", definition: "Système qui attribue un nombre à chaque caractère : par exemple, la lettre « A » est codée par 65." },
      { terme: "Tableur", definition: "Logiciel qui organise et traite des données en tableau ; chaque cellule contient une information : texte, nombre, date…" },
      { terme: "Entrées, sorties, paramètres", definition: "Ce que l'on donne au système, ce qu'il produit, et les règles qui influencent le calcul des sorties sans figurer sur chaque ligne." },
    ],
    competences: [
      { code: "SFC1", libelle: "Organisation interne d'un OST et échanges avec son environnement", details: ["SFC1i — Capteurs, microcontrôleur, IHM", "SFC1k — Le bit", "SFC1l — Booléens, code ASCII étendu, entiers", "SFC1m — Traitement des données dans un tableur"] },
    ],
  },

  '4eme-7': {
    intro: [
      "Une session de certification PIX est prévue la semaine prochaine, mais la salle de technologie n'a pas assez de postes connectés. Le principal demande à la classe une solution : comment relier les ordinateurs portables de la classe mobile au réseau de la salle, sans que le réseau existant cesse de fonctionner ?",
      "Dans cette séquence, tu testes tes idées dans le simulateur Filius. Tu analyses le réseau de la salle, tu y ajoutes des postes en leur donnant une adresse IP, un masque et une passerelle, puis tu relies la classe mobile en Wi-Fi et tu vérifies avec la commande ping que tout communique.",
    ],
    objectifs: [
      "Lire un message d'erreur pour chercher les causes possibles d'un problème de connexion.",
      "Construire un réseau dans Filius en mode conception, puis le faire fonctionner en mode simulation.",
      "Configurer un poste : adresse IP, masque de sous-réseau, adresse MAC et passerelle.",
      "Expliquer pourquoi deux appareils d'un même réseau ne doivent jamais avoir la même adresse IP.",
      "Régler un réseau Wi-Fi avec un SSID et une clé WPA2 pour obtenir un réseau mixte.",
      "Tester une liaison avec la commande ping et corriger un paramètre à la fois.",
    ],
    etapes: [
      "Tu découvres la demande du principal, tu repères ce qui manque, ce qui est déjà disponible et le délai, puis tu retiens avec ton groupe les idées réalisables à temps.",
      "Tu révises les notions de 5ème sur les réseaux, tu analyses le réseau de la salle dans Filius et tu y ajoutes deux postes, que tu configures pour qu'ils soient reconnus.",
      "Tu fais l'inventaire du matériel, tu donnes une adresse aux portables de la classe mobile, tu règles le Wi-Fi, puis tu testes et corriges ton réseau mixte.",
      "Tu télécharges ici les deux fichiers Filius des activités et le tutoriel du logiciel, tu retrouves les fiches de 5ème sur les réseaux et la marche à suivre pour ouvrir un fichier .fls.",
    ],
    notions: [
      { terme: "Masque de sous-réseau", definition: "Valeur associée à l'adresse IP qui indique quelle partie de l'adresse désigne le réseau et quelle partie désigne l'appareil." },
      { terme: "Adresse MAC", definition: "Identifiant de la carte réseau, inscrit par le fabricant : on ne la choisit pas, on la relève." },
      { terme: "Passerelle", definition: "Adresse du routeur, dans le réseau de l'appareil, à laquelle l'appareil confie les données destinées à un autre réseau." },
      { terme: "SSID", definition: "Nom d'un réseau Wi-Fi, diffusé par l'équipement sans fil, qui permet aux appareils de reconnaître ce réseau." },
      { terme: "WPA2", definition: "Mode de sécurité d'un réseau Wi-Fi : l'accès est protégé par une clé et les échanges sont chiffrés." },
      { terme: "Commande ping", definition: "Commande qui envoie de petits messages à une adresse IP et attend la réponse, pour vérifier que deux appareils communiquent." },
    ],
    competences: [
      { code: "SFC1", libelle: "Décrire l'organisation d'un système et ses échanges de données", details: ["SFC1n — Réseau local et Internet", "SFC1o — Les composants d'un réseau", "SFC1p — Rôle et structure d'une adresse IP"] },
    ],
  },

  '4eme-8': {
    intro: [
      "Un jouet électronique ne s'allume plus, ne répond plus ou fait un bruit anormal. Faut-il le jeter ? Dans Toy Rescue, tu prends la place d'un technicien de maintenance : à toi de trouver ce qui ne va pas et de lui redonner vie.",
      "Tu apprends une démarche de diagnostic en quatre étapes, tu démontes le jouet avec méthode pour identifier ses composants et tu localises la panne avec un multimètre. Tu le répares ensuite, en remplaçant le composant défectueux ou en refaisant une soudure, puis tu rédiges un compte-rendu d'intervention. Réparer allonge la durée de vie des objets et réduit les déchets électroniques.",
    ],
    objectifs: [
      "Décrire précisément les symptômes d'une panne avant d'intervenir.",
      "Mener un diagnostic : observer, formuler des hypothèses, tester, conclure.",
      "Situer une panne dans la chaîne d'énergie ou dans la chaîne d'information.",
      "Démonter un jouet avec méthode et reconnaître ses principaux composants électroniques.",
      "Utiliser un multimètre en mode continuité et en mode tension.",
      "Réaliser une soudure correcte et rédiger un compte-rendu d'intervention.",
    ],
    etapes: [
      "Tu observes le comportement d'un jouet en panne, tu notes ses symptômes, tu formules des hypothèses, des plus simples aux plus complexes, et tu rédiges une fiche de diagnostic.",
      "Tu démontes le jouet en suivant un protocole, tu identifies chaque composant sur un schéma annoté et tu localises le composant défectueux à l'aide du multimètre.",
      "Tu remplaces le composant défectueux ou tu refais une soudure, tu remontes et testes le jouet, puis tu rédiges le compte-rendu de ton intervention.",
    ],
    notions: [
      { terme: "Diagnostic de panne", definition: "Démarche méthodique : observer les symptômes, émettre des hypothèses et les tester pour trouver la cause d'un dysfonctionnement." },
      { terme: "Symptôme", definition: "Manifestation observable d'un défaut, comme une LED qui ne s'allume pas ou un moteur qui ne tourne plus." },
      { terme: "Circuit imprimé (PCB)", definition: "Plaque sur laquelle sont soudés les composants électroniques, reliés par des pistes conductrices gravées." },
      { terme: "Multimètre", definition: "Appareil de mesure qui permet de mesurer une tension, une intensité, une résistance et la continuité d'un circuit." },
      { terme: "Soudure froide", definition: "Défaut de soudure, d'aspect terne et granuleux, qui provoque une connexion intermittente ou un circuit ouvert." },
      { terme: "Indice de réparabilité", definition: "Note de 1 à 10 qui indique si un produit est facilement réparable : pièces détachées, facilité de démontage, documentation technique." },
    ],
    competences: [
    ],
  },

  '4eme-9': {
    intro: [
      "De Pong, en 1972, aux jeux en réalité virtuelle, le jeu vidéo a énormément changé. Et si tu créais à ton tour un jeu rétro, avec des pixels bien visibles et des sons 8-bit ?",
      "Dans cette séquence, tu remontes l'histoire du jeu vidéo pour comprendre comment les progrès techniques ont transformé les jeux. Tu conçois ensuite ton propre jeu sur papier (règles, niveaux, interface) avant de le programmer, de le tester et de le faire essayer aux autres groupes.",
    ],
    objectifs: [
      "Situer les grandes générations de jeux vidéo et relier leur évolution aux progrès techniques.",
      "Expliquer ce que sont un pixel et la résolution d'une image.",
      "Rédiger un document de game design : concept, personnages, mécaniques, règles, niveaux, interface.",
      "Représenter le déroulement d'une partie avec un storyboard et des croquis d'écrans.",
      "Programmer des déplacements, des collisions, un score et des conditions de fin.",
      "Tester et déboguer ton programme après chaque nouvelle fonctionnalité.",
    ],
    etapes: [
      "Tu explores l'histoire du jeu vidéo, des bornes d'arcade aux jeux mobiles et en réalité virtuelle, et tu réalises une frise chronologique de ses grandes étapes.",
      "Tu définis le concept de ton jeu dans un document de game design, puis tu dessines ses écrans principaux et le storyboard d'une partie.",
      "Tu programmes ton jeu, par exemple avec Scratch ou avec Python et Pygame, tu le testes et le débogues, puis tu le présentes : chaque groupe joue au jeu des autres et donne un retour constructif.",
    ],
    notions: [
      { terme: "Pixel", definition: "Plus petite unité d'affichage d'une image numérique ; un écran en compte des millions." },
      { terme: "Résolution", definition: "Nombre de pixels qui composent une image ; plus il est élevé, plus l'image est détaillée." },
      { terme: "Game design", definition: "Conception des règles, des mécaniques de jeu, des niveaux et des interfaces qui définissent l'expérience du joueur." },
      { terme: "Interface utilisateur (UI)", definition: "Éléments visuels avec lesquels le joueur interagit : score, vies restantes, carte, menus…" },
      { terme: "Boucle de jeu (game loop)", definition: "Structure centrale d'un jeu vidéo, répétée sans fin : afficher, lire les entrées, mettre à jour, recommencer." },
      { terme: "Collision", definition: "Détection du contact entre deux éléments du jeu, par exemple un joueur qui attrape un bonus." },
    ],
    competences: [
    ],
  },

  '4eme-10': {
    intro: [
      "Un robot mobile doit réussir une mission : parcourir un labyrinthe, transporter un objet ou éviter des obstacles. Tel qu'il est, en est-il capable ? Et comment l'adapter, puis le programmer, pour qu'il y arrive tout seul ?",
      "Dans cette séquence, tu analyses d'abord le robot : ses capteurs, ses actionneurs, son microcontrôleur et son alimentation. Tu le modifies ensuite pour sa mission, une modification à la fois, puis tu écris l'algorithme qui lui permet de lire ses capteurs, de décider et d'agir. Tout se termine par une démonstration ou une compétition en conditions réelles.",
    ],
    objectifs: [
      "Identifier les capteurs, les actionneurs, le microcontrôleur et la source d'énergie d'un robot mobile.",
      "Expliquer comment la motorisation différentielle permet d'avancer, de tourner et de pivoter sur place.",
      "Choisir une modification adaptée à la mission et la tester avant de passer à la suivante.",
      "Documenter chaque modification : ce qui a changé, pourquoi, et le résultat observé.",
      "Décomposer une mission en sous-tâches et écrire un algorithme de navigation.",
      "Expliquer le principe de l'asservissement, quand le robot se corrige grâce à ses capteurs.",
    ],
    etapes: [
      "Tu découvres le robot de la séquence, tu identifies ses capteurs, ses actionneurs, son microcontrôleur et sa source d'énergie, et tu remplis sa fiche technique.",
      "Tu repères ce qui manque au robot pour sa mission, puis tu ajoutes un capteur, modifies sa structure ou son câblage, en testant après chaque changement.",
      "Tu programmes le robot pour qu'il accomplisse sa mission en autonomie, tu le présentes lors d'une démonstration ou d'une compétition, puis tu fais le bilan des difficultés et des améliorations possibles.",
    ],
    notions: [
      { terme: "Robot mobile", definition: "Robot capable de se déplacer dans son environnement, équipé de roues, de pattes ou de chenilles." },
      { terme: "Motorisation différentielle", definition: "Locomotion à deux moteurs indépendants : en faisant varier leurs vitesses, le robot avance, recule ou tourne." },
      { terme: "Test unitaire", definition: "Test d'un seul composant ou module à la fois, pour vérifier son fonctionnement avant de l'intégrer." },
      { terme: "Câblage", definition: "Ensemble des connexions électriques qui relient les composants entre eux : fils, connecteurs, broches." },
      { terme: "Algorithme de navigation", definition: "Ensemble d'instructions qui permet au robot de se déplacer dans son environnement." },
      { terme: "Asservissement", definition: "Correction automatique : le robot compare son état actuel à l'objectif et ajuste ses actionneurs en continu." },
    ],
    competences: [
    ],
  },

  '3eme-1': {
    intro: [
      "Une fois le programme choisi, un lave-linge mesure la température de l'eau, décide de chauffer et fait tourner son tambour sans que personne n'intervienne. Que se passe-t-il à l'intérieur pour qu'il agisse tout seul ?",
      "Dans cette séquence, tu découvres les deux chaînes qui font fonctionner un système technique : la chaîne d'information, qui décide, et la chaîne d'énergie, qui agit. Tu apprends à les repérer bloc par bloc sur un ventilateur automatique puis sur un portail automatique, jusqu'à savoir compléter seul un schéma fonctionnel.",
    ],
    objectifs: [
      "Identifier la matière d'œuvre d'un système et la valeur ajoutée qu'il lui apporte.",
      "Décrire les quatre blocs de la chaîne d'énergie : alimenter, distribuer, convertir, transmettre.",
      "Décrire les trois blocs de la chaîne d'information : acquérir, traiter, communiquer.",
      "Repérer l'effecteur, puis remonter la chaîne d'énergie jusqu'à la source.",
      "Expliquer comment la chaîne d'information commande la chaîne d'énergie.",
      "Compléter un schéma fonctionnel à partir d'un système réel.",
    ],
    etapes: [
      "Tu découvres, avec l'exemple du lave-linge, ce qu'est la matière d'œuvre et comment la chaîne d'information donne ses ordres à la chaîne d'énergie.",
      "Tu analyses chaque bloc des deux chaînes à l'aide d'exemples de composants, puis tu les appliques à un ventilateur qui se met en marche au-dessus de 25 °C.",
      "Tu pars de la matière d'œuvre et de l'effecteur pour remonter les chaînes d'un portail automatique qui s'ouvre avec une télécommande.",
      "Tu révises l'essentiel, tu t'entraînes sur le lave-linge, l'aspirateur robot et le vélo électrique, et tu repères les erreurs fréquentes avant l'évaluation.",
    ],
    notions: [
      { terme: "Matière d'œuvre", definition: "Ce sur quoi le système agit : de l'énergie, de la matière ou de l'information." },
      { terme: "Valeur ajoutée", definition: "Ce que le système apporte à la matière d'œuvre : la différence entre ce qui en sort et ce qui y entre." },
      { terme: "Chaîne d'énergie", definition: "Suite de blocs (Alimenter, Distribuer, Convertir, Transmettre) qui amène l'énergie jusqu'à l'effecteur." },
      { terme: "Chaîne d'information", definition: "Suite de blocs (Acquérir, Traiter, Communiquer) qui recueille les informations, les analyse et envoie les ordres." },
      { terme: "Effecteur", definition: "Dernier élément de la chaîne d'énergie : il agit directement sur la matière d'œuvre, comme une roue ou une hélice." },
      { terme: "Chaîne fonctionnelle", definition: "Association de la chaîne d'énergie et de la chaîne d'information pour réaliser une fonction." },
    ],
    competences: [
    ],
  },

  '3eme-2': {
    intro: [
      "Le téléphone de ton grand-père était un gros boîtier relié par un fil, posé dans l'entrée et partagé par toute la famille. Le tien tient dans ta main, te géolocalise, traduit tes messages et reconnaît ton visage. Comment un appareil fait pour téléphoner est-il devenu tout ça ?",
      "Tu retraces la lignée qui va du télégraphe au smartphone pour repérer les ruptures et les besoins de la société qui ont guidé son évolution. Tu t'intéresses ensuite à l'IA cachée dans ton téléphone, avec LexIA, une messagerie dont les traductions et les filtres ne sont pas toujours justes.",
    ],
    objectifs: [
      "Distinguer une invention d'une innovation.",
      "Construire la frise de la famille du téléphone, du télégraphe au smartphone.",
      "Relier chaque rupture technologique au besoin de la société auquel elle répond.",
      "Expliquer comment des contraintes sociétales ont orienté l'évolution des objets de communication.",
      "Différencier les trois grands types d'apprentissage d'une IA et citer ses usages dans le smartphone.",
      "Repérer un biais algorithmique et proposer des pistes pour rendre une application plus responsable.",
    ],
    etapes: [
      "Tu compares le téléphone fixe d'autrefois et le smartphone d'aujourd'hui, tu formules le problème à résoudre et tu proposes des pistes pour la suite.",
      "Tu construis la frise de la famille du téléphone, tu distingues invention et innovation, puis tu imagines un smartphone pour 2030 qui réponde à trois enjeux de société.",
      "Tu découvres comment une IA apprend et ce qu'elle fait dans ton smartphone, puis tu analyses les biais de LexIA et tu débats de leurs effets sur ses utilisateurs.",
    ],
    notions: [
      { terme: "Invention", definition: "Création d'un dispositif ou d'un procédé nouveau, souvent protégée par un brevet, pas encore adoptée par la société." },
      { terme: "Innovation", definition: "Invention adoptée avec succès sur le marché ou dans les usages : le passage de l'idée à l'usage réel." },
      { terme: "Lignée d'OST", definition: "Suite d'objets qui se succèdent dans le temps, chacun améliorant ou remplaçant la génération précédente." },
      { terme: "Rupture technologique", definition: "Innovation qui bouleverse les usages existants et rend les générations précédentes obsolètes." },
      { terme: "Apprentissage supervisé", definition: "L'IA s'entraîne sur des exemples étiquetés, données et bonnes réponses, comme un filtre anti-spam." },
      { terme: "Biais algorithmique", definition: "Erreur systématique d'une IA, due à des données d'entraînement non représentatives ou à des choix de conception." },
    ],
    competences: [
      { code: "OST11" },
      { code: "OST12" },
      { code: "OST13" },
      { code: "OST14" },
      { code: "OST1a", libelle: "Les éléments qui participent à l'évolution des besoins : invention, innovation, développement durable" },
      { code: "OST1c", libelle: "La famille et la lignée d'OST" },
      { code: "OST1d", libelle: "Les contraintes sociétales" },
      { code: "OST1e", libelle: "Les grands types d'apprentissage des intelligences artificielles et leurs usages possibles" },
      { code: "OST1f", libelle: "Les incidences sociétales, notamment l'étude du biais et de l'effet de l'usage d'une intelligence artificielle" },
    ],
  },

  '3eme-3': {
    intro: [
      "Il y a 40 ans, on préparait son trajet en voiture sur une carte routière papier. Aujourd'hui, une application recalcule l'itinéraire en temps réel pour éviter les bouchons, quitte à envoyer les voitures dans des rues résidentielles. Comment a-t-elle appris à le faire, et qui fixe ses limites ?",
      "Tu suis l'évolution de la carte papier au GPS, puis à l'application connectée, et tu découvres comment l'intelligence artificielle apprend des données de ses utilisateurs. Tu étudies ensuite un quartier qui obtient de sa mairie un arrêté limitant la circulation de transit : une règle de la société qui oblige l'application à changer.",
    ],
    objectifs: [
      "Repérer les innovations de rupture entre la carte routière, le GPS des années 2000 et l'application connectée.",
      "Relier le positionnement par satellite au développement des applications de navigation.",
      "Expliquer comment une IA de navigation apprend à partir des données de trafic.",
      "Distinguer une loi, une norme et une valeur ou attente de la société.",
      "Argumenter sur les effets positifs et négatifs d'une application de navigation, pour ses utilisateurs comme pour les riverains.",
      "Proposer une évolution de l'algorithme qui réduise un biais sans faire perdre son utilité à l'application.",
    ],
    etapes: [
      "Tu compares la carte routière, le GPS des années 2000 et l'application actuelle, tu découvres les types d'apprentissage de l'IA et, pour aller plus loin, le principe de la trilatération.",
      "Tu analyses l'arrêté obtenu par les riverains, tu identifies la contrainte sociétale et le biais de l'algorithme, puis tu rédiges un court argumentaire et proposes une évolution de l'application.",
    ],
    notions: [
      { terme: "Intelligence artificielle (IA)", definition: "Capacité d'un système informatique à réaliser des tâches qui demandent habituellement l'intelligence humaine, comme calculer un itinéraire selon le trafic." },
      { terme: "Apprentissage par renforcement", definition: "L'IA apprend par essais et erreurs : elle reçoit une récompense quand elle propose un trajet vraiment plus rapide." },
      { terme: "Trilatération", definition: "Principe qui permet au smartphone de calculer sa position à partir des signaux d'au moins trois satellites." },
      { terme: "Contrainte sociétale", definition: "Exigence de la société (loi, norme, valeur ou attente) qui oriente l'évolution d'un objet technique, comme l'arrêté municipal." },
      { terme: "Norme", definition: "Standard technique ou de qualité établi par consensus, qui peut être obligatoire ou volontaire." },
      { terme: "Incidence sociétale", definition: "Effet, positif ou négatif, qu'un objet ou un système technique produit sur la société dans son ensemble." },
    ],
    competences: [
      { code: "OST11" },
      { code: "OST12" },
      { code: "OST13" },
      { code: "OST14" },
      { code: "OST1d", libelle: "Les contraintes sociétales" },
      { code: "OST1e", libelle: "Les grands types d'apprentissage des IA et leurs usages possibles" },
      { code: "OST1f", libelle: "Les incidences sociétales, notamment l'étude du biais et de l'effet de l'usage d'une IA" },
    ],
  },

  '3eme-4': {
    intro: [
      "En 1995, Marcel livrait ses colis avec des bons papier, une carte routière et une cabine téléphonique. Aujourd'hui, Inès, qui travaille dans la même entreprise, utilise une application, une tablette et un camion connecté. Qu'est-ce que le numérique a changé dans ce métier ?",
      "En comparant ces deux portraits, tu découvres les outils numériques du livreur et le parcours de ses données, de leur collecte jusqu'à la décision. Tu étudies aussi TransLog, un robot qui livre seul sur les trottoirs, puis tu réfléchis à ce que ces évolutions changent pour les travailleurs, en pesant avantages et inconvénients.",
    ],
    objectifs: [
      "Comparer les outils et les méthodes de travail d'un livreur en 1995 et aujourd'hui.",
      "Distinguer une application, un objet connecté, une base de données et un logiciel.",
      "Décrire le parcours des données : recueillir, transmettre, stocker, traiter, puis décider ou agir.",
      "Expliquer comment capteurs, microcontrôleur et IA permettent à un robot livreur de se déplacer sans conducteur.",
      "Comprendre pourquoi une entreprise fait des choix numériques pour rester compétitive.",
      "Argumenter de façon critique et équilibrée sur la transformation des métiers.",
    ],
    etapes: [
      "Tu compares les journées de Marcel et d'Inès, tu suis le parcours des données jusqu'au robot TransLog, puis tu argumentes sur ce que le numérique change pour les livreurs et pour l'entreprise.",
    ],
    notions: [
      { terme: "Application (logiciel)", definition: "Programme installé ou accessible sur un appareil pour réaliser une tâche précise." },
      { terme: "Objet connecté", definition: "Objet équipé de capteurs, capable d'échanger des données par un réseau, comme le smartphone qui transmet la position du livreur." },
      { terme: "Base de données", definition: "Ensemble organisé d'informations enregistrées, qu'un système informatique peut réutiliser." },
      { terme: "Microcontrôleur", definition: "Composant programmable qui reçoit et traite des données, puis pilote les actionneurs du système." },
      { terme: "Intelligence artificielle (IA)", definition: "Système informatique qui analyse des données pour identifier des éléments et participer à la prise de décision." },
      { terme: "Stratégie numérique", definition: "Ensemble des choix technologiques d'une organisation pour rester compétitive grâce au numérique." },
    ],
    competences: [
      { code: "OST1", libelle: "Liens entre usages et évolutions technologiques", details: ["OST15 — Argumentation sur la stratégie numérique"] },
      { code: "CPS C1.2", libelle: "Penser de façon critique" },
    ],
  },

  '3eme-5': {
    intro: [
      "Léa rentre d'un concert et envoie à ses amis une vidéo de 2 minutes, 15 photos et un message vocal. Ces fichiers tiennent dans son téléphone, mais dès qu'elle appuie sur « Envoyer », ils partent dans des réseaux et des serveurs. Que pèsent-ils vraiment pour la société ?",
      "Tu apprends à mesurer la quantité d'information, du bit au téraoctet, et à comprendre ce qui rend un fichier plus ou moins lourd. Tu estimes la taille des envois de Léa et leur temps de transmission, puis tu analyses ce que le stockage et la circulation massive des données entraînent pour les réseaux, la sécurité, les coûts et l'énergie.",
    ],
    objectifs: [
      "Convertir une quantité d'information entre le bit, l'octet et ses multiples.",
      "Expliquer ce qui fait varier la taille d'un fichier : format, résolution, compression, durée.",
      "Estimer la taille d'un ensemble de fichiers et le temps nécessaire pour les transmettre.",
      "Décrire le parcours d'un fichier, du smartphone aux serveurs puis au destinataire.",
      "Analyser les incidences du stockage, du flux des données et des réseaux sur la société.",
    ],
    etapes: [
      "Tu suis le trajet des fichiers de Léa, tu calcules leur taille et le temps qu'il faut pour les envoyer, puis tu pèses les avantages et les inconvénients de la circulation massive des données.",
    ],
    notions: [
      { terme: "Bit", definition: "La plus petite unité d'information numérique ; il ne prend que deux valeurs, 0 ou 1." },
      { terme: "Octet", definition: "Unité de base pour mesurer une quantité d'information : un octet vaut 8 bits." },
      { terme: "Compression", definition: "Moyen de réduire la taille d'un fichier ; plus elle est forte, plus la qualité peut baisser." },
      { terme: "Bande passante", definition: "Quantité maximale de données qui peut circuler sur un réseau par unité de temps." },
      { terme: "Stockage", definition: "Conservation des données numériques sur un support numérique." },
      { terme: "Centre de données (data center)", definition: "Infrastructure physique qui regroupe des serveurs et des systèmes de stockage pour héberger des données." },
    ],
    competences: [
      { code: "OST1", libelle: "Liens entre usages et évolutions technologiques", details: ["OST15 — Argumentation sur la stratégie numérique", "OST1i — Bit, octet et multiples", "OST1j — Taille des fichiers", "OST1k — Incidences du stockage et des réseaux"] },
      { code: "CPS", libelle: "Choix responsables · Décisions constructives" },
    ],
  },

  '3eme-6': {
    intro: [
      "Un lycéen veut équiper sa maison de capteurs et d'un écran, et tout piloter avec un petit ordinateur : le Raspberry Pi 5. Avant de se lancer, il doit répondre à deux questions. Avec quoi son système va-t-il échanger ? Et quel modèle choisir parmi les quatre versions proposées ?",
      "C'est le fil de cette séquence. Tu commences par recenser tout ce qui interagit avec le Raspberry Pi : l'utilisateur, les données des capteurs, les autres appareils et l'environnement. Tu compares ensuite les quatre modèles, de 1 à 8 Go de mémoire vive, avec une démarche multicritère, pour comprendre que le plus puissant n'est pas forcément le meilleur choix.",
    ],
    objectifs: [
      "Identifier les interacteurs extérieurs d'un système et les classer en quatre catégories.",
      "Expliquer l'intérêt de la supervision : afficher des mesures, envoyer des alertes, enregistrer des données, piloter à distance.",
      "Choisir des critères adaptés à un besoin : performance, coût, consommation, réparabilité, polyvalence, durabilité.",
      "Mener une comparaison multicritère pondérée dans un tableur.",
      "Argumenter un choix sans se fier à un seul critère.",
    ],
    etapes: [
      "Tu dresses la carte des interacteurs du Raspberry Pi 5 dans un projet de maison connectée, puis tu en déduis les composants et les caractéristiques nécessaires.",
      "Tu compares les quatre versions en suivant une démarche en sept étapes, du besoin au score pondéré, puis tu rédiges une recommandation argumentée que tu présentes à la classe.",
    ],
    notions: [
      { terme: "Interacteur extérieur", definition: "Tout élément qui échange avec un objet technique depuis l'extérieur : usager, données, autre objet technique ou élément de l'environnement." },
      { terme: "Supervision", definition: "Capacité d'un système à collecter, traiter et transmettre des informations en temps réel pour surveiller et piloter." },
      { terme: "Critère", definition: "Caractéristique retenue pour comparer des solutions : coût, performance, consommation, durée de vie…" },
      { terme: "Pondération", definition: "Coefficient qui donne plus de poids aux critères les plus importants dans la décision." },
      { terme: "Choix multicritère", definition: "Comparer plusieurs solutions en tenant compte de plusieurs critères à la fois, et non d'un seul." },
      { terme: "RAM (mémoire vive)", definition: "Mémoire de travail du système : plus elle est grande, plus il gère de tâches en même temps." },
    ],
    competences: [
      { code: "OST2", libelle: "Analyser l'environnement d'un OST", details: ["OST21", "OST2a — Les interacteurs extérieurs"] },
      { code: "OST3", libelle: "Caractériser et choisir un OST selon différents critères", details: ["OST31", "OST32", "OST33", "OST34", "OST3a", "OST3b", "OST3e", "OST3f"] },
      { code: "CPS", libelle: "Penser de façon critique" },
    ],
  },

  '3eme-7': {
    intro: [
      "Un matin de forte pluie, un élève remarque que l'autonomie de sa trottinette électrique baisse plus vite que d'habitude, pendant que son smartphone l'alerte d'une chaussée glissante. Pourquoi l'objet ne se comporte-t-il pas toujours de la même façon, et d'où viennent ces informations ?",
      "Tu identifies d'abord l'usager, les données, les objets et les conditions extérieures qui influencent la trottinette. Une municipalité te confie ensuite une mission : choisir, parmi quatre vélos à assistance électrique, celui à mettre en libre-service. Documentation technique, cycle de vie, notes et coefficients dans LibreOffice Calc te mènent à une proposition pour le conseil municipal.",
    ],
    objectifs: [
      "Expliquer comment la météo, la route ou l'application mobile influencent l'utilisation d'une trottinette électrique.",
      "Associer un besoin de l'utilisateur à l'interacteur concerné et à une caractéristique du comparatif.",
      "Lire une documentation technique et une notice pour comparer des modèles.",
      "Remettre dans l'ordre les étapes du cycle de vie d'un VAE.",
      "Noter des modèles sur 5 et calculer un score avec coefficients dans LibreOffice Calc.",
      "Présenter au conseil municipal un choix justifié par plusieurs critères, pas seulement par l'autonomie.",
    ],
    etapes: [
      "Tu pars du trajet sous la pluie pour classer les interacteurs de la trottinette, tu observes les données affichées par l'application, puis tu t'appuies sur un comparatif de quatre modèles pour répondre à des besoins précis.",
      "Tu exploites le comparatif des quatre VAE, tu notes chaque critère, tu appliques les coefficients de la municipalité dans LibreOffice Calc, puis tu prépares un diaporama Impress pour le conseil municipal.",
    ],
    notions: [
      { terme: "Élément de l'environnement", definition: "Grandeur ou condition du milieu extérieur qui agit sur le système, comme la météo ou la route." },
      { terme: "Autre objet technique", definition: "Dispositif qui échange des informations ou de l'énergie avec le système étudié, comme le smartphone et son application." },
      { terme: "Documentation technique", definition: "Ensemble des documents qui décrivent les caractéristiques, l'usage et l'entretien d'un objet technique." },
      { terme: "Indice de réparabilité", definition: "Note qui indique dans quelle mesure un produit peut être réparé : pièces disponibles, facilité de démontage…" },
      { terme: "Cycle de vie", definition: "Étapes de la vie d'un VAE, de l'extraction des matières premières jusqu'à la fin de vie et au recyclage, pas seulement son utilisation." },
      { terme: "Coefficient (pondération)", definition: "Valeur attribuée à un critère pour indiquer son importance dans la décision finale." },
    ],
    competences: [
      { code: "OST2", libelle: "Analyser l'environnement d'un OST", details: ["OST21 — Décrire l'expérience de l'utilisateur d'un OST", "OST2a — Les interacteurs extérieurs"] },
      { code: "OST3", libelle: "Caractériser et choisir un OST selon différents critères", details: ["OST31", "OST32", "OST33", "OST34", "OST3a", "OST3b", "OST3e", "OST3f"] },
      { code: "CPS C3.2", libelle: "Résolution de problèmes : identifier des solutions et choisir la plus adaptée" },
      { code: "CPS", libelle: "Savoir penser de façon critique" },
    ],
  },

  '3eme-8': {
    intro: [
      "Une vidéo le rappelle : nos objets du quotidien sont fabriqués, utilisés, puis un jour jetés. Comment fonctionnent-ils, et comment limiter l'accumulation des déchets ? Pour le comprendre, tu vas étudier de près un petit robot mobile, le mBot.",
      "Avec un mBot démonté et sa notice, tu découvres comment il transforme une information, comme une distance ou une ligne noire au sol, en mouvement de ses roues. Tu compares ensuite trois matériaux envisagés pour son châssis, l'aluminium, l'acier et le carbone, et tu évalues leur incidence sur l'environnement.",
    ],
    objectifs: [
      "Formuler un problème technique et proposer plusieurs idées pour le résoudre.",
      "Reconnaître un engrenage, une courroie et une chaîne, et expliquer le rôle d'un mécanisme de transmission.",
      "Décrire la chaîne d'information et la chaîne d'énergie du mBot, et le lien entre les deux.",
      "Identifier le rôle des capteurs, du microcontrôleur et des actionneurs.",
      "Comparer des matériaux selon leur masse volumique, leur résistance, leur coût, leur recyclabilité et leur impact CO₂.",
      "Proposer une action pour réduire l'impact d'un matériau lors de l'extraction, du transport ou de la fin de vie.",
    ],
    etapes: [
      "Tu regardes une vidéo sur la vie et la fin de vie des objets, puis tu notes tes constats, tu formules le problème et tu choisis les idées à creuser avec le mBot.",
      "Tu reconnais les mécanismes de transmission, tu repères les capteurs et tu reconstitues les deux chaînes du robot pour comprendre comment il réagit seul à son environnement.",
      "Tu compares l'aluminium, l'acier et le carbone pour le châssis, puis tu cherches comment réduire l'impact de chaque matériau sur son cycle de vie.",
    ],
    notions: [
      { terme: "Mécanisme de transmission", definition: "Élément qui transmet, et parfois transforme, un mouvement d'une pièce à une autre, par exemple du moteur aux roues." },
      { terme: "Capteur", definition: "Constituant qui mesure une grandeur physique, comme une distance ou une lumière, et la transforme en information." },
      { terme: "Microcontrôleur", definition: "Constituant qui traite les informations des capteurs et élabore les ordres envoyés à la chaîne d'énergie." },
      { terme: "Masse volumique", definition: "Masse d'un matériau par unité de volume, en g/cm³ : plus elle est faible, plus le matériau est léger." },
      { terme: "Recyclabilité", definition: "Capacité d'un matériau à être collecté puis transformé en nouveaux produits en fin de vie." },
      { terme: "Incidence environnementale", definition: "Ensemble des effets d'un matériau ou d'un objet sur l'environnement, à toutes les étapes de son cycle de vie." },
    ],
    competences: [
      { code: "SFC1", libelle: "Décrire la structure et le comportement d'un OST", details: ["SFC11 — Chaîne d'énergie (schéma bloc)", "SFC12 — Justifier le choix d'un matériau et de son procédé de mise en forme", "SFC13 — Chaîne d'information", "SFC1d — Mécanismes de transmission", "SFC1h — L'incidence environnementale", "SFC1i — Fonctions des constituants"] },
      { code: "CPS C3", libelle: "Prendre des décisions constructives", details: ["C32 — Résoudre un problème de façon créative"] },
    ],
  },

  '3eme-9': {
    intro: [
      "Pendant chaque trajet, un vélo à assistance électrique connecté enregistre des données que personne ne voit : kilomètres parcourus, pics de vitesse, usure de la batterie, habitudes de recharge. Que peut-on apprendre de ce vélo en lisant le fichier qu'il produit ?",
      "Tu découvres le vocabulaire des données (objet, descripteur, collection) et les types de valeurs du fichier exporté par le VAE. Tu convertis des nombres en binaire, tu codes des caractères en ASCII, puis tu nettoies, tries et représentes le tableau de mesures dans LibreOffice Calc, sans oublier la question de la vie privée.",
    ],
    objectifs: [
      "Décrire un fichier de données avec le bon vocabulaire : objet, descripteur, collection.",
      "Dire si chaque donnée enregistrée par le VAE est un texte, un nombre ou un booléen.",
      "Convertir un nombre décimal en binaire par divisions successives par 2.",
      "Coder des caractères en ASCII et calculer la taille d'une chaîne de caractères.",
      "Repérer les valeurs manquantes ou impossibles, puis trier, filtrer et représenter des données dans LibreOffice Calc.",
      "Identifier les données personnelles d'un trajet et réfléchir aux risques de leur stockage.",
    ],
    etapes: [
      "Tu identifies les descripteurs et les types de données du fichier du VAE, tu passes en binaire et en ASCII, puis tu repères les valeurs suspectes et exploites le tableau dans LibreOffice Calc avant de réfléchir à la vie privée.",
    ],
    notions: [
      { terme: "Mesure horodatée", definition: "Mesure enregistrée avec l'instant précis où elle a été prise." },
      { terme: "Objet", definition: "Information que l'on peut stocker et traiter ; dans le fichier du VAE, chaque mesure est un objet." },
      { terme: "Descripteur", definition: "Nom d'une caractéristique mesurée, par exemple la vitesse ou la température." },
      { terme: "Collection", definition: "Ensemble d'objets du même type, comme toutes les mesures d'un trajet." },
      { terme: "Booléen", definition: "Donnée qui n'a que deux valeurs possibles, Vrai ou Faux, souvent notées 1 ou 0." },
      { terme: "Code ASCII", definition: "Système qui associe un code numérique à chaque caractère ; un caractère ASCII occupe 1 octet, soit 8 bits." },
    ],
    competences: [
      { code: "SFC1", libelle: "Décrire et caractériser l'organisation interne d'un OST (énergies, données)", details: ["SFC15 — Représenter sous forme de données les informations d'un OST", "SFC16 — Mise en forme, transmission, stockage des données", "SFC1j — Vocabulaire des données", "SFC1k — Le bit et la représentation binaire", "SFC1l — Booléens, ASCII et nombres entiers", "SFC1m — Traitement des données avec un tableur"] },
      { code: "CPS", libelle: "Esprit critique : évaluer la fiabilité et la qualité des données" },
    ],
  },

  '3eme-10': {
    intro: [
      "Le jour de l'épreuve de technologie du Brevet, tu reçois un dossier technique sur un système réel, une maison connectée ou un robot par exemple, et des questions qui mélangent plusieurs thèmes de l'année. Comment t'y préparer sans réviser au hasard ?",
      "Cette séquence t'aide à faire le point sur les grands thèmes du programme de 3e, à repérer tes points fragiles et à les retravailler en priorité. Tu apprends une méthode pour chaque type de question, puis tu t'entraînes sur des sujets des années précédentes, que tu corriges toi-même avec la grille officielle.",
    ],
    objectifs: [
      "Faire le point sur les grands thèmes du programme et repérer tes points faibles grâce aux quiz.",
      "Lire tout le dossier technique avant de répondre et y chercher les informations utiles.",
      "Répondre à chaque type de question : identifier, compléter un schéma, justifier, proposer une solution, calculer.",
      "Organiser ton temps pendant l'épreuve et garder un moment pour vérifier tes réponses.",
      "T'entraîner sur des annales et analyser tes erreurs pour cibler tes révisions.",
    ],
    etapes: [
      "Tu passes en revue les grands thèmes du programme, tu découvres comment l'épreuve est construite et tu repères les notions à consolider en priorité.",
      "Tu apprends à lire le dossier technique, à répondre à chaque type de question, à gérer ton temps et à éviter les erreurs les plus fréquentes.",
      "Tu traites des sujets des années précédentes en conditions réelles, tu te corriges avec la grille officielle et tu classes tes erreurs par thème.",
      "Tu y retrouves un mémo des notions incontournables par thème, la liste des ressources du site (quiz de séquence, page Brevet, glossaire) et des conseils pour la veille et le jour J.",
    ],
    notions: [
      { terme: "Dossier technique", definition: "Document fourni pendant l'épreuve, qui décrit le système technique réel à analyser." },
      { terme: "Analyse de document", definition: "Savoir extraire les informations utiles d'un schéma, d'un tableau ou d'un texte technique." },
      { terme: "Justification", definition: "Explication courte et précise, appuyée sur le dossier technique, qui valide une réponse." },
      { terme: "Annale", definition: "Sujet d'examen d'une année précédente, utilisé pour s'entraîner dans les conditions réelles." },
      { terme: "Grille de correction", definition: "Document officiel qui indique les réponses attendues pour chaque question." },
      { terme: "Fiche de révision", definition: "Document court qui résume les notions essentielles d'un thème pour les mémoriser rapidement." },
    ],
    competences: [
    ],
  },
};

export function getSequenceGuide(level: string, n: number): SequenceGuide | undefined {
  return sequenceGuides[`${level}-${n}`];
}
