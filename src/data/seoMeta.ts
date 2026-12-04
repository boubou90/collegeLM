/**
 * Métadonnées SEO (balise <title> et meta description) de chaque page, indexées par URL canonique.
 *
 * - Rédigées à partir du contenu réellement présent sur chaque page (titre, problématique,
 *   notions « Ce que je dois retenir », documents) : aucune information inventée.
 * - Le suffixe « | La technologie au collège » est ajouté automatiquement par SEO.astro
 *   uniquement si le title complet reste ≤ 65 caractères.
 * - Si une page n'est pas listée ici, ce sont les props `title` / `description` de la page
 *   qui s'appliquent (comportement historique).
 * - Le titre visible (h1) des pages n'est pas modifié par ce fichier.
 */
export interface SeoMeta {
  title: string;
  description: string;
}

export const seoMeta: Record<string, SeoMeta> = {
  // ── Pages générales ──────────────────────────────────────────────
  '/': {
    title: 'Cours de technologie 5ème, 4ème, 3ème – Collège Louise Michel',
    description: 'Cours de technologie gratuits pour les collégiens : 5ème, 4ème, 3ème. Séquences, activités, quiz et préparation au Brevet — Collège Louise Michel Paris.',
  },
  '/glossaire/': {
    title: 'Glossaire de technologie au collège : 16 termes clés',
    description: 'Les 16 termes essentiels du cours de technologie au collège expliqués simplement : algorithme, chaîne d\'énergie, logigramme, capteur, domotique, IA…',
  },
  '/materiel-recommande/': {
    title: 'Matériel recommandé pour la technologie au collège',
    description: 'Calculatrice, câbles RJ45, kit micro:bit, Arduino, annales du Brevet : le matériel conseillé en technologie au collège, et les ressources gratuites du site.',
  },
  '/politique-confidentialite/': {
    title: 'Politique de confidentialité',
    description: 'Politique de confidentialité de collegelouisemichel.net : responsable du traitement, données collectées, cookies et publicités, et vos droits RGPD.',
  },

  // ── Niveaux ──────────────────────────────────────────────────────
  '/5eme/': {
    title: 'Cours de technologie 5ème : réseaux, numérique, énergie',
    description: 'Les 7 séquences de technologie en 5ème : réseau du collège, usage du numérique, outils d\'écriture, souris, choix d\'objets techniques et énergie de l\'habitat.',
  },
  '/4eme/': {
    title: 'Cours de technologie 4ème : IA, domotique, robotique',
    description: 'Les 10 séquences de technologie en 4ème : IA générative, drones, maison connectée, station météo, réseau WiFi, réparation de jouet, jeu vidéo rétro et robot.',
  },
  '/3eme/': {
    title: 'Cours de technologie 3ème : séquences et Brevet',
    description: 'Les 10 séquences de technologie en 3ème : chaînes d\'énergie et d\'information, smartphone, navigation, données, mBot, VAE, et les révisions du Brevet.',
  },

  // ── 5ème : séquences ─────────────────────────────────────────────
  '/5eme/sequence-1/': {
    title: 'Séquence 1 : le réseau informatique du collège – 5ème',
    description: 'Comment les ordinateurs d\'un réseau local communiquent-ils ? Composants du réseau, rôle du serveur, adresses IP et simulation de la circulation des données.',
  },
  '/5eme/sequence-2/': {
    title: 'Séquence 2 : bon usage des outils numériques – 5ème',
    description: 'Organiser ses fichiers, choisir le bon format, gérer les droits d\'accès, réagir face aux usages dangereux du numérique et protéger ses données personnelles.',
  },
  '/5eme/sequence-3/': {
    title: 'Séquence 3 : l\'évolution des outils d\'écriture – 5ème',
    description: 'Comment classer les outils d\'écriture et expliquer leur évolution ? Fonctions et principes techniques, familles et lignées d\'objets, autour d\'une exposition.',
  },
  '/5eme/sequence-4/': {
    title: 'Séquence 4 : la souris informatique – 5ème',
    description: 'Comment l\'environnement et l\'utilisateur influencent-ils la conception d\'une souris ? Interacteurs, contraintes, ergonomie et modes de représentation.',
  },
  '/5eme/sequence-5/': {
    title: 'Séquence 5 : choisir un objet technique durable – 5ème',
    description: 'Comment choisir un objet technique performant et respectueux de l\'environnement ? Cycle de vie, critères de performance et choix d\'une lampe et d\'une ampoule.',
  },
  '/5eme/sequence-6/': {
    title: 'Séquence 6 : critères de choix d\'une ampoule – 5ème',
    description: 'Comment comparer des objets techniques selon leurs performances et leur impact environnemental ? Critères de choix, cycle de vie et mesures sur des ampoules.',
  },
  '/5eme/sequence-7/': {
    title: 'Séquence 7 : alimenter un habitat en énergie – 5ème',
    description: 'Formes d\'énergie, conversions et chaîne d\'énergie d\'un habitat : test d\'un panneau solaire avec une carte micro:bit, onduleur et compteur bidirectionnel.',
  },

  // ── 5ème : activités ─────────────────────────────────────────────
  '/5eme/sequence-1/activite-1/': {
    title: 'Découvrir le réseau informatique – 5ème',
    description: 'Comment afficher sur son ordinateur une page stockée sur le serveur du collège ? Découverte du réseau informatique, du serveur et du poste client. Activité 1.',
  },
  '/5eme/sequence-1/activite-2/': {
    title: 'Les composants d\'un réseau informatique – 5ème',
    description: 'Comment se connecter au réseau du collège ? Rôle du commutateur (switch), du câble Ethernet RJ45 et de la carte réseau. Activité 2 de la séquence 1 en 5ème.',
  },
  '/5eme/sequence-1/activite-3/': {
    title: 'Simuler la circulation des données – 5ème',
    description: 'Comment les informations circulent-elles dans un réseau local ? Simulation, protocole TCP/IP, adresses IP et paquets de données. Activité 3 de la séquence 1.',
  },
  '/5eme/sequence-1/activite-4/': {
    title: 'Fiches de connaissances sur les réseaux – 5ème',
    description: 'Fiches de connaissances qui résument l\'essentiel sur les réseaux informatiques : réseau local et Internet, composants d\'un réseau, adresses IP et adresse MAC.',
  },
  '/5eme/sequence-1/activite-5/': {
    title: 'Créer une page de garde – 5ème',
    description: 'Comment créer une page de garde pour présenter son travail ? Rôle de la page de garde et réalisation à partir de la trame fournie. Activité 5 de la séquence 1.',
  },
  '/5eme/sequence-2/activite-1/': {
    title: 'Organiser ses fichiers et dossiers – 5ème',
    description: 'Un élève ne retrouve plus le devoir qu\'il doit rendre sur l\'ENT : apprendre à organiser ses données avec des fichiers, des dossiers et une arborescence claire.',
  },
  '/5eme/sequence-2/activite-2/': {
    title: 'Formats de fichiers et droits d\'accès – 5ème',
    description: 'Pourquoi un fichier reçu refuse-t-il de s\'ouvrir ? Extensions et formats de fichiers, droits de lecture et d\'écriture. Activité 2 de la séquence 2 en 5ème.',
  },
  '/5eme/sequence-2/activite-3/': {
    title: 'Réagir aux usages dangereux du numérique – 5ème',
    description: 'Une photo d\'élève diffusée sans son accord : reconnaître la cyberviolence, l\'usurpation d\'identité et les usages détournés du numérique, et savoir comment agir.',
  },
  '/5eme/sequence-2/activite-4/': {
    title: 'Protéger ses données personnelles – 5ème',
    description: 'Construire son bouclier numérique : données personnelles, traces numériques, identification et authentification. Activité 4 de la séquence 2 en 5ème.',
  },
  '/5eme/sequence-3/activite-1/': {
    title: 'Classer les outils d\'écriture – 5ème',
    description: 'Pour une exposition sur l\'histoire de l\'écriture, classer des outils d\'écriture selon leur fonction, leur principe technique, leur famille et leur lignée.',
  },
  '/5eme/sequence-4/activite-1/': {
    title: 'La souris : interactions et ergonomie – 5ème',
    description: 'Analyser une souris informatique à partir du cas de Léo, passionné d\'informatique : interacteurs extérieurs, modes de représentation, contraintes et ergonomie.',
  },
  '/5eme/sequence-5/activite-1/': {
    title: 'Choisir une lampe de bureau durable – 5ème',
    description: 'Choisir une lampe de bureau performante et respectueuse de l\'environnement : cycle de vie d\'un objet, documentation technique et développement durable.',
  },
  '/5eme/sequence-5/activite-2/': {
    title: 'Choisir une ampoule performante – 5ème',
    description: 'L\'ampoule du plafonnier de la classe est grillée : comparer plusieurs ampoules selon leurs critères de performance et leur impact sur la planète. Activité 2.',
  },
  '/5eme/sequence-6/activite-1/': {
    title: 'Choisir un objet technique selon des critères – 5ème',
    description: 'L\'ampoule du salon est grillée : définir des critères de choix, comme la consommation énergétique et l\'impact environnemental, pour choisir un objet technique.',
  },
  '/5eme/sequence-6/activite-2/': {
    title: 'Le cycle de vie d\'une ampoule – 5ème',
    description: 'Après le recyclage d\'une ampoule : identifier les étapes du cycle de vie d\'un objet technique, comprendre l\'analyse du cycle de vie (ACV) et l\'éco-conception.',
  },
  '/5eme/sequence-6/activite-3/': {
    title: 'Mesurer les performances d\'une ampoule – 5ème',
    description: 'Comparer des ampoules avec le luxmètre et le wattmètre : flux lumineux en lumens, efficacité lumineuse (lm/W), indice de rendu des couleurs et durée de vie.',
  },
  '/5eme/sequence-6/activite-4/': {
    title: 'Fiche ressource : critères de choix – 5ème',
    description: 'Fiche ressource pour caractériser et choisir un objet technique selon différents critères : lecture d\'une fiche technique et du label énergie. Séquence 6, 5ème.',
  },
  '/5eme/sequence-7/activite-1/': {
    title: 'Alimenter un habitat isolé en énergie – 5ème',
    description: 'Lancement de séquence : comment alimenter un habitat en énergie ? Formes d\'énergie, panneau solaire photovoltaïque, autonomie énergétique et réseau électrique.',
  },
  '/5eme/sequence-7/activite-2/': {
    title: 'Tester un panneau solaire avec micro:bit – 5ème',
    description: 'Tester un panneau solaire avec une carte micro:bit pour mettre en évidence une conversion d\'énergie : énergies solaire et éolienne, conservation de l\'énergie.',
  },
  '/5eme/sequence-7/activite-3/': {
    title: 'La chaîne d\'énergie d\'un habitat – 5ème',
    description: 'Découvrir les fonctions et solutions techniques de la chaîne d\'énergie d\'une installation solaire : onduleur, compteur bidirectionnel et puissance en kWc.',
  },
  '/5eme/sequence-7/activite-4/': {
    title: 'Ressources sur les énergies renouvelables – 5ème',
    description: 'Ressources de la séquence 7 sur l\'énergie de l\'habitat en 5ème : fiche ressource sur les énergies renouvelables et informations publiées par l\'ADEME.',
  },

  // ── 4ème : séquences ─────────────────────────────────────────────
  '/4eme/sequence-1/': {
    title: 'Séquence 1 : utiliser l\'IA générative – 4ème',
    description: 'Comment utiliser l\'intelligence artificielle générative de façon efficace et critique ? Prompts, hallucinations, biais algorithmiques et usages sûrs.',
  },
  '/4eme/sequence-2/': {
    title: 'Séquence 2 : l\'évolution du drone – 4ème',
    description: 'Pourquoi les objets techniques évoluent-ils ? Étude du drone : invention, innovation, besoins de la société, frise chronologique et principes de solution.',
  },
  '/4eme/sequence-3/': {
    title: 'Séquence 3 : l\'éclairage d\'une maison connectée – 4ème',
    description: 'Comment piloter et optimiser l\'éclairage d\'une maison connectée ? Lampe connectée, application TAPO, scénarios domotiques et choix d\'une ampoule compatible.',
  },
  '/4eme/sequence-4/': {
    title: 'Séquence 4 : chauffage et domotique – 4ème',
    description: 'Comment choisir et gérer un chauffage d\'appoint compatible avec la domotique ? Prise connectée TAPO, puissance, inertie et mesure des performances énergétiques.',
  },
  '/4eme/sequence-5/': {
    title: 'Séquence 5 : fonctionnement d\'une maison domotique – 4ème',
    description: 'Analyser une maison domotique : éclairage automatique, chaîne d\'information, chaîne d\'énergie des volets roulants et choix d\'un procédé de fabrication.',
  },
  '/4eme/sequence-6/': {
    title: 'Séquence 6 : station météo et données – 4ème',
    description: 'Comment exploiter les données d\'un objet connecté ? Station météo Weather:bit avec micro:bit, relevés, analyse des mesures et exploitation au tableur.',
  },
  '/4eme/sequence-7/': {
    title: 'Séquence 7 : créer un réseau local WiFi – 4ème',
    description: 'Comment faire communiquer plusieurs équipements ? Constituants d\'un réseau, plan d\'adressage IP, borne WiFi, classe mobile et test de connexion avec ping.',
  },
  '/4eme/sequence-8/': {
    title: 'Séquence 8 : Toy Rescue, réparer un jouet – 4ème',
    description: 'Projet Toy Rescue : diagnostiquer la panne d\'un jouet électronique, identifier ses composants puis le réparer par soudure et contrôle au multimètre.',
  },
  '/4eme/sequence-9/': {
    title: 'Séquence 9 : créer un jeu vidéo rétro – 4ème',
    description: 'Histoire du jeu vidéo, game design puis programmation d\'un jeu rétro : boucle de jeu, sprites et collisions, en suivant les étapes de la démarche de projet.',
  },
  '/4eme/sequence-10/': {
    title: 'Séquence 10 : programmer un robot mobile – 4ème',
    description: 'Comment programmer un robot mobile pour qu\'il réalise des missions en autonomie ? Analyse du robot, adaptations mécaniques et algorithme de navigation.',
  },

  // ── 4ème : activités ─────────────────────────────────────────────
  '/4eme/sequence-1/activite-1/': {
    title: 'Bien utiliser l\'IA générative – 4ème',
    description: 'Comment faire bon usage de l\'IA générative comme assistant personnel ? Rédiger un prompt efficace, repérer les hallucinations et garder un regard critique.',
  },
  '/4eme/sequence-1/activite-2/': {
    title: 'Utiliser le numérique sans danger – 4ème',
    description: 'Le numérique au quotidien sans danger : cybersécurité, hameçonnage (phishing) et protection des données avec le RGPD. Activité 2 de la séquence 1 en 4ème.',
  },
  '/4eme/sequence-1/activite-3/': {
    title: 'Ressources IA générative : biais et LLM – 4ème',
    description: 'Fiches ressources sur les intelligences artificielles génératives : grands modèles de langage (LLM), prompts, avantages et biais algorithmiques.',
  },
  '/4eme/sequence-2/activite-1/': {
    title: 'Comment le drone a-t-il évolué ? – 4ème',
    description: 'Dans quelles circonstances le drone a-t-il évolué à travers le temps ? Distinguer invention, innovation et évolution technologique. Activité 1 de la séquence 2.',
  },
  '/4eme/sequence-2/activite-2/': {
    title: 'Pourquoi les drones évoluent-ils ? – 4ème',
    description: 'Identifier les éléments qui font évoluer les besoins et les drones : besoins de la société, développement durable et justification des évolutions techniques.',
  },
  '/4eme/sequence-2/activite-3/': {
    title: 'Ressources : la frise chronologique du drone – 4ème',
    description: 'Ressources sur l\'évolution des objets techniques : frise chronologique du drone et principes de solution. Compléments de la séquence 2 de technologie en 4ème.',
  },
  '/4eme/sequence-3/activite-1/': {
    title: 'Lancement : l\'éclairage connecté – 4ème',
    description: 'M. Machin a laissé la lumière allumée chez lui : dans quelles situations une lampe connectée est-elle utile ? Domotique, objet connecté et application mobile.',
  },
  '/4eme/sequence-3/activite-2/': {
    title: 'Piloter une ampoule à distance – 4ème',
    description: 'Identifier les interacteurs et représenter le fonctionnement d\'un éclairage connecté piloté à distance : WiFi, application TAPO et scénarios domotiques.',
  },
  '/4eme/sequence-3/activite-3/': {
    title: 'Choisir et installer une ampoule connectée – 4ème',
    description: 'Vérifier qu\'une ampoule connectée est compatible avec le système domotique puis l\'installer : flux lumineux, température de couleur et type de culot.',
  },
  '/4eme/sequence-3/activite-4/': {
    title: 'Fiches de connaissances : l\'éclairage – 4ème',
    description: 'Fiches de connaissances de la séquence 3 sur les objets et systèmes techniques de l\'éclairage : technologie LED et efficacité lumineuse. Documents en PDF.',
  },
  '/4eme/sequence-3/activite-5/': {
    title: 'Documents ressources : l\'éclairage connecté – 4ème',
    description: 'Documents ressources de la séquence 3 pour répondre aux questions des activités sur l\'éclairage connecté : bilan de puissance et économies d\'énergie.',
  },
  '/4eme/sequence-4/activite-1/': {
    title: 'Lancement : chauffer le labo de technologie – 4ème',
    description: 'Le laboratoire de technologie est froid en hiver : quel chauffage d\'appoint installer ? Prise connectée TAPO et thermostat intelligent. Lancement de séquence.',
  },
  '/4eme/sequence-4/activite-2/': {
    title: 'Choisir un chauffage compatible TAPO – 4ème',
    description: 'Choisir un chauffage d\'appoint programmable compatible avec le système domotique TAPO : puissance nominale, inertie thermique et compatibilité. Activité 2.',
  },
  '/4eme/sequence-4/activite-3/': {
    title: 'Mesurer les performances d\'un chauffage – 4ème',
    description: 'Le chauffage d\'appoint du laboratoire est-il performant ? Établir un protocole de mesure et exploiter des données expérimentales de performance énergétique.',
  },
  '/4eme/sequence-4/activite-4/': {
    title: 'Documents ressources : le chauffage – 4ème',
    description: 'Documents ressources de la séquence 4 pour répondre aux questions des activités sur le chauffage d\'appoint et la domotique TAPO. Fiches ressources en PDF.',
  },
  '/4eme/sequence-4/activite-5/': {
    title: 'Fiches de connaissances : le chauffage – 4ème',
    description: 'Fiches de connaissances de la séquence 4 pour approfondir l\'essentiel à retenir sur le chauffage : effet Joule et énergie consommée en kilowattheures (kWh).',
  },
  '/4eme/sequence-5/activite-1/': {
    title: 'Lancement : la maison domotique – 4ème',
    description: 'Léo et Mila emménagent dans une maison domotique : comment gère-t-elle automatiquement l\'éclairage ? Système automatisé et capteur de présence. Lancement.',
  },
  '/4eme/sequence-5/activite-2/': {
    title: 'La chaîne d\'information – 4ème',
    description: 'La lumière du couloir s\'allume toute seule : identifier les constituants d\'une chaîne d\'information, acquérir et traiter, et leur rôle dans la maison domotique.',
  },
  '/4eme/sequence-5/activite-3/': {
    title: 'La chaîne d\'énergie des volets roulants – 4ème',
    description: 'Les volets s\'ouvrent tout seuls : analyser les flux et les conversions d\'énergie dans une chaîne d\'énergie, avec ses fonctions convertir et transmettre.',
  },
  '/4eme/sequence-5/activite-4/': {
    title: 'Choisir un procédé de fabrication – 4ème',
    description: 'Un battant de volet ne ferme plus : choisir un procédé de fabrication adapté à la forme d\'une pièce, comme le moulage ou l\'usinage. Activité 4 de la séquence 5.',
  },
  '/4eme/sequence-5/activite-5/': {
    title: 'Fiches de connaissances : maison domotique – 4ème',
    description: 'Fiches de connaissances de la séquence 5 pour approfondir l\'essentiel sur la maison domotique et la mise en forme des matériaux. Documents en PDF.',
  },
  '/4eme/sequence-6/activite-1/': {
    title: 'Lancement : la station météo connectée – 4ème',
    description: 'Lancement de la séquence sur la station météo connectée Weather:bit : faire émerger la problématique générale et découvrir la notion de donnée brute.',
  },
  '/4eme/sequence-6/activite-2/': {
    title: 'Faire fonctionner la station Weather:bit – 4ème',
    description: 'Rappel sur les constituants de la maquette météo Weather:bit et mise en fonctionnement avec la carte micro:bit et MakeCode, sans oublier la calibration.',
  },
  '/4eme/sequence-6/activite-3/': {
    title: 'Relever et analyser des données météo – 4ème',
    description: 'Décrire et analyser la transformation des données issues de la station météo : tableau de données, variables mesurées et unités de mesure. Activité 3.',
  },
  '/4eme/sequence-6/activite-4/': {
    title: 'Exploiter une table de données – 4ème',
    description: 'Comprendre ce qu\'est une table de données et l\'exploiter avec un tableur : formules, graphiques et analyse des relevés de la station météo. Activité 4.',
  },
  '/4eme/sequence-6/activite-5/': {
    title: 'Documents ressources : station météo – 4ème',
    description: 'Documents ressources de la séquence 6 pour répondre aux questions des activités sur la station météo, dont des fichiers de données au format CSV.',
  },
  '/4eme/sequence-7/activite-1/': {
    title: 'Lancement : agrandir le réseau du collège – 4ème',
    description: 'Pas assez d\'ordinateurs pour la certification PIX : pourquoi ajouter des postes au réseau ? Réseau local, classe mobile et borne WiFi. Lancement de séquence.',
  },
  '/4eme/sequence-7/activite-2/': {
    title: 'Diagnostiquer un réseau en panne – 4ème',
    description: 'Les portables de la classe mobile ne se connectent pas au réseau : analyser le réseau existant, son plan d\'adressage IP et repérer un conflit d\'adresses.',
  },
  '/4eme/sequence-7/activite-3/': {
    title: 'Configurer un réseau filaire et WiFi – 4ème',
    description: 'Faire communiquer les ordinateurs d\'un réseau mixte filaire et sans fil : adresse IP statique, masque de sous-réseau et test avec la commande ping.',
  },
  '/4eme/sequence-7/activite-4/': {
    title: 'Documents ressources : le réseau WiFi – 4ème',
    description: 'Documents ressources de la séquence 7 pour répondre aux questions des activités sur le réseau local et la borne WiFi : documentation réseau en PDF.',
  },
  '/4eme/sequence-8/activite-1/': {
    title: 'Toy Rescue : diagnostiquer la panne – 4ème',
    description: 'Lancement du projet Toy Rescue : observer les symptômes d\'un jouet électronique en panne et étudier sa chaîne d\'énergie pour poser un diagnostic.',
  },
  '/4eme/sequence-8/activite-2/': {
    title: 'Toy Rescue : démonter et identifier – 4ème',
    description: 'Démonter un jouet électronique, identifier ses composants (circuit imprimé, résistances, condensateurs) et localiser la panne. Activité 2 du projet Toy Rescue.',
  },
  '/4eme/sequence-8/activite-3/': {
    title: 'Toy Rescue : réparer le jouet – 4ème',
    description: 'Réparer et remettre en état de marche un jouet en panne : soudure, repérage d\'une soudure froide et contrôles au multimètre. Activité 3 du projet Toy Rescue.',
  },
  '/4eme/sequence-9/activite-1/': {
    title: 'Histoire du jeu vidéo – 4ème',
    description: 'Comment le jeu vidéo a-t-il évolué depuis ses débuts ? Pixels, résolution et grandes étapes de son histoire, avant de créer son propre jeu rétro. Activité 1.',
  },
  '/4eme/sequence-9/activite-2/': {
    title: 'Game design d\'un jeu vidéo rétro – 4ème',
    description: 'Concevoir les règles, les niveaux et l\'interface d\'un jeu vidéo rétro : game design, scénario de jeu et interface utilisateur. Activité 2 de la séquence 9.',
  },
  '/4eme/sequence-9/activite-3/': {
    title: 'Programmer son jeu vidéo rétro – 4ème',
    description: 'Coder et tester son propre jeu vidéo rétro : boucle de jeu, sprites et gestion des collisions. Étape de réalisation de la séquence 9 de technologie en 4ème.',
  },
  '/4eme/sequence-10/activite-1/': {
    title: 'Analyser un robot mobile – 4ème',
    description: 'Découvrir et analyser les caractéristiques techniques d\'un robot mobile : motorisation différentielle et microcontrôleur embarqué. Activité 1 de la séquence 10.',
  },
  '/4eme/sequence-10/activite-2/': {
    title: 'Modifier le robot pour sa mission – 4ème',
    description: 'Adapter un robot mobile aux contraintes de sa mission : modifications mécaniques, câblage et tests unitaires. Activité 2 de la séquence 10 de technologie 4ème.',
  },
  '/4eme/sequence-10/activite-3/': {
    title: 'Programmer les missions du robot – 4ème',
    description: 'Programmer un robot pour qu\'il réalise des missions précises en autonomie : algorithme de navigation et asservissement. Activité 3 de la séquence 10 en 4ème.',
  },

  // ── 3ème : séquences ─────────────────────────────────────────────
  '/3eme/sequence-1/': {
    title: 'Séquence 1 : chaînes d\'énergie et d\'information – 3ème',
    description: 'Comment un système technique transforme-t-il l\'énergie et l\'information ? Découverte et analyse des chaînes fonctionnelles, étude de cas et évaluation.',
  },
  '/3eme/sequence-2/': {
    title: 'Séquence 2 : le smartphone et l\'innovation – 3ème',
    description: 'Du téléphone fixe au smartphone : lignée d\'objets, inventions et innovations, assistants vocaux et intelligence artificielle, et responsabilité numérique.',
  },
  '/3eme/sequence-3/': {
    title: 'Séquence 3 : le système de navigation – 3ème',
    description: 'Comment une application de navigation utilise-t-elle le numérique tout en respectant les règles de la société ? Évolution des objets, IA, lois et normes.',
  },
  '/3eme/sequence-4/': {
    title: 'Séquence 4 : le numérique et les métiers – 3ème',
    description: 'Comment l\'informatique et Internet ont-ils transformé le métier de chauffeur-livreur ? Applications, objets connectés et bases de données.',
  },
  '/3eme/sequence-5/': {
    title: 'Séquence 5 : le poids caché des données – 3ème',
    description: 'Comment des fichiers qui ne pèsent presque rien dans un téléphone peuvent-ils peser lourd pour la société ? Bits, octets, compression et stockage des fichiers.',
  },
  '/3eme/sequence-6/': {
    title: 'Séquence 6 : choisir un Raspberry Pi – 3ème',
    description: 'Identifier les interacteurs d\'un objet technique et choisir le modèle le mieux adapté à un besoin : étude du Raspberry Pi 5 et comparaison multicritère.',
  },
  '/3eme/sequence-7/': {
    title: 'Séquence 7 : trottinette électrique et VAE – 3ème',
    description: 'Interacteurs d\'une trottinette électrique et d\'un VAE, puis choix du vélo à assistance électrique le plus adapté au libre-service : critères et réparabilité.',
  },
  '/3eme/sequence-8/': {
    title: 'Séquence 8 : les secrets du robot mBot – 3ème',
    description: 'Comment fonctionne le robot mBot et comment limiter les déchets ? Analyse fonctionnelle, chaînes d\'énergie et d\'information, puis analyse environnementale.',
  },
  '/3eme/sequence-9/': {
    title: 'Séquence 9 : les données d\'un VAE – 3ème',
    description: 'Comment un vélo à assistance électrique connecté collecte, représente et traite ses données ? Objets, descripteurs et collections de données. Séquence 9.',
  },
  '/3eme/sequence-10/': {
    title: 'Séquence 10 : révisions du Brevet – 3ème',
    description: 'Préparer l\'épreuve de technologie du Brevet : bilan des notions clés, méthode pour l\'épreuve écrite, entraînement sur annales et ressources de révision.',
  },

  // ── 3ème : activités ─────────────────────────────────────────────
  '/3eme/sequence-1/activite-1/': {
    title: 'Découvrir les chaînes d\'énergie et d\'information – 3ème',
    description: 'Comment fonctionnent les chaînes d\'énergie et d\'information ? Découverte des notions de chaîne d\'énergie, de chaîne d\'information et de matière d\'œuvre.',
  },
  '/3eme/sequence-1/activite-2/': {
    title: 'Analyser les chaînes fonctionnelles – 3ème',
    description: 'Identifier et analyser les constituants des chaînes d\'énergie et d\'information d\'un système : fonctions alimenter, distribuer, convertir… Activité 2.',
  },
  '/3eme/sequence-1/activite-3/': {
    title: 'Étude de cas : chaînes d\'énergie – 3ème',
    description: 'Mettre en pratique ses connaissances sur un système technique réel : matière d\'œuvre d\'entrée et de sortie, valeur ajoutée et chaînes fonctionnelles.',
  },
  '/3eme/sequence-1/activite-4/': {
    title: 'Évaluation : chaînes d\'énergie et d\'information – 3ème',
    description: 'Évaluation des compétences sur les chaînes d\'énergie et d\'information : analyse et compréhension de la chaîne fonctionnelle d\'un système technique.',
  },
  '/3eme/sequence-2/activite-1/': {
    title: 'Lancement : du téléphone au smartphone – 3ème',
    description: 'Lancement de séquence : de l\'ancien téléphone fixe du grand-père au smartphone, découvrir l\'innovation et la responsabilité liées aux objets de communication.',
  },
  '/3eme/sequence-2/activite-2/': {
    title: 'La lignée du téléphone : inventions et innovations – 3ème',
    description: 'Du téléphone au smartphone : identifier les inventions et les innovations qui jalonnent la lignée du téléphone. Thématique de l\'évolution des objets techniques.',
  },
  '/3eme/sequence-2/activite-3/': {
    title: 'L\'IA des assistants vocaux – 3ème',
    description: 'Comment l\'intelligence artificielle des assistants vocaux transforme-t-elle nos usages ? Apprentissage supervisé et non supervisé expliqués à partir d\'un cas.',
  },
  '/3eme/sequence-3/activite-1/': {
    title: 'Le système de navigation et l\'IA – 3ème',
    description: 'Comment l\'IA a-t-elle transformé les systèmes de navigation ? Innovation de rupture et apprentissage supervisé, à partir d\'un trajet en voiture.',
  },
  '/3eme/sequence-3/activite-2/': {
    title: 'Navigation et règles de la société – 3ème',
    description: 'Une application de navigation détourne le trafic dans un quartier résidentiel : contraintes sociétales, lois et normes qui encadrent les objets techniques.',
  },
  '/3eme/sequence-4/activite-1/': {
    title: 'Le numérique transforme les métiers – 3ème',
    description: 'Comment l\'informatique et Internet ont-ils transformé le métier de chauffeur-livreur ? Applications, objets connectés et bases de données. Activité 1.',
  },
  '/3eme/sequence-5/activite-1/': {
    title: 'Bits, octets et poids des fichiers – 3ème',
    description: 'Comment des fichiers presque sans poids dans un téléphone pèsent-ils lourd pour la société ? Bits, octets, taille des fichiers et compression des données.',
  },
  '/3eme/sequence-6/activite-1/': {
    title: 'Le Raspberry Pi 5 et ses interacteurs – 3ème',
    description: 'Identifier les interacteurs extérieurs du Raspberry Pi 5, ses usagers et les données échangées, puis analyser l\'environnement d\'utilisation de cet ordinateur.',
  },
  '/3eme/sequence-6/activite-2/': {
    title: 'Comparer des modèles de Raspberry Pi – 3ème',
    description: 'Comment choisir entre plusieurs modèles d\'un même objet technique ? Choix multicritère, critères et pondération appliqués aux modèles de Raspberry Pi.',
  },
  '/3eme/sequence-7/activite-1/': {
    title: 'Trottinette, VAE et leurs interacteurs – 3ème',
    description: 'Comment les interacteurs extérieurs influencent-ils l\'utilisation d\'une trottinette électrique ou d\'un VAE ? Usagers, données échangées et choix raisonné.',
  },
  '/3eme/sequence-7/activite-2/': {
    title: 'Choisir un VAE en libre-service – 3ème',
    description: 'Choisir le vélo à assistance électrique le plus adapté au libre-service : documentation technique, notice et indice de réparabilité pour comparer les modèles.',
  },
  '/3eme/sequence-8/activite-1/': {
    title: 'Découvrir le robot mBot – 3ème',
    description: 'Activité de lancement : découvrir le robot mBot, l\'objet technique étudié pendant la séquence, et formuler le problème technique à résoudre ensemble.',
  },
  '/3eme/sequence-8/activite-2/': {
    title: 'Analyse fonctionnelle du robot mBot – 3ème',
    description: 'Comment le mBot détecte-t-il son environnement et se déplace-t-il seul ? Chaîne d\'information, chaîne d\'énergie et mécanismes de transmission du robot.',
  },
  '/3eme/sequence-8/activite-3/': {
    title: 'Analyse environnementale du mBot – 3ème',
    description: 'Le mBot réunit de nombreuses pièces et matériaux : évaluer leur incidence environnementale à partir de la masse volumique et de la résistance à la traction.',
  },
  '/3eme/sequence-9/activite-1/': {
    title: 'Collecter et traiter les données d\'un VAE – 3ème',
    description: 'Comment un VAE connecté collecte et traite ses données ? Objets, descripteurs et collections : représenter et exploiter les données d\'un vélo électrique.',
  },
  '/3eme/sequence-10/activite-1/': {
    title: 'Brevet : bilan des notions clés – 3ème',
    description: 'Quelles notions maîtriser pour l\'épreuve de technologie du Brevet ? Bilan des notions clés, du dossier technique et des compétences évaluées au DNB.',
  },
  '/3eme/sequence-10/activite-2/': {
    title: 'Brevet : méthode pour l\'épreuve écrite – 3ème',
    description: 'Comment aborder l\'épreuve écrite de technologie du Brevet ? Lire le barème, analyser les documents et justifier ses réponses. Activité 2 de la séquence 10.',
  },
  '/3eme/sequence-10/activite-3/': {
    title: 'Brevet : s\'entraîner sur les annales – 3ème',
    description: 'S\'entraîner efficacement avec les sujets de technologie des années précédentes : méthode de travail sur les annales et utilisation d\'une grille de correction.',
  },
  '/3eme/sequence-10/activite-4/': {
    title: 'Ressources pour réviser le Brevet – 3ème',
    description: 'Ressources pour préparer l\'épreuve de technologie du Brevet : fiches de révision, glossaire et liens utiles pour réviser efficacement en fin de 3ème.',
  },

  // ── Ressources et évaluations de séquence ─────────────────────────
  '/5eme/sequence-1/resources/': {
    title: 'Ressources : les réseaux informatiques – 5ème',
    description: 'Fiches de cours de la séquence 1 de 5ème : réseau local et Internet, composants d\'un réseau (commutateur, routeur, serveur), adresses IP et routage.',
  },
  '/5eme/sequence-1/evaluation/': {
    title: 'Évaluation : les réseaux informatiques – 5ème',
    description: 'Fiches de connaissances pour préparer l\'évaluation de la séquence 1 de 5ème : réseau local et Internet, composants d\'un réseau, adresses IP et routage.',
  },
  '/4eme/sequence-1/resources/': {
    title: 'Ressources : intelligences artificielles génératives – 4ème',
    description: 'Document de synthèse de la séquence 1 de 4ème sur les intelligences artificielles génératives (IAG) : prompts, avantages et biais. Fiche en PDF.',
  },
  '/4eme/sequence-2/resources/': {
    title: 'Ressources : analyse fonctionnelle – 4ème',
    description: 'Documents de cours de 4ème sur l\'analyse fonctionnelle : synthèse des outils, guide du diagramme bête à cornes et guide du diagramme pieuvre.',
  },
  '/3eme/sequence-1/resources/': {
    title: 'Ressources : chaînes d\'énergie et d\'information – 3ème',
    description: 'Documents de cours de la séquence 1 de 3ème : synthèses sur les chaînes d\'énergie et d\'information et guide méthodologique pour analyser un système.',
  },

  // ── 3ème : cours, révisions, Brevet ──────────────────────────────
  '/3eme/cours/adressage-IP/': {
    title: 'Cours : l\'adressage IP sur un réseau – 3ème',
    description: 'Identifier un poste sur un réseau, structure et codage binaire d\'une adresse IP, masque de sous-réseau et limites d\'IPv4 : le cours de technologie de 3ème.',
  },
  '/3eme/cours/cours-chaine-energie-information/': {
    title: 'Cours : chaînes d\'énergie et d\'information – 3ème',
    description: 'Cours de 3ème : rôle et fonctions de la chaîne d\'énergie et de la chaîne d\'information, avec un exemple intégré de chauffage pour relier les deux chaînes.',
  },
  '/3eme/cours/la-bete-a-cornes/': {
    title: 'Cours : exprimer un besoin, la bête à cornes – 3ème',
    description: 'Identifier un besoin et l\'exprimer avec la bête à cornes, l\'outil graphique d\'analyse du besoin : méthode pas à pas et exemples. Cours de technologie 3ème.',
  },
  '/3eme/cours/les-formes-d-energies/': {
    title: 'Cours : formes et sources d\'énergie – 3ème',
    description: 'Qu\'est-ce que l\'énergie ? Les différentes formes d\'énergie et leurs conversions, les sources d\'énergie et l\'utilisation de l\'énergie au quotidien. Cours 3ème.',
  },
  '/3eme/cours/les-logigrammes/': {
    title: 'Cours : organigrammes et logigrammes – 3ème',
    description: 'Lire et construire un organigramme : symboles normalisés, boîtes d\'action et de test, gestion des sous-programmes. Cours de programmation de technologie 3ème.',
  },
  '/3eme/revisions/': {
    title: 'Fiches de révision du Brevet de technologie – 3ème',
    description: 'Fiches de révision en PDF pour le Brevet de technologie : adressage IP, objets connectés, chaînes d\'énergie et d\'information, bête à cornes, énergies…',
  },
  '/3eme/brevet/': {
    title: 'Brevet de technologie : sujets corrigés – 3ème',
    description: '21 sujets de technologie du Brevet corrigés (gyropode, ascenseur, hydrolienne, robot…), présentation de l\'épreuve, fiches de révision et quiz d\'entraînement.',
  },
  '/3eme/brevet/sujet-2019/': {
    title: 'Sujet Brevet technologie 2019 corrigé – 3ème',
    description: 'Corrigé détaillé du sujet de technologie du Brevet 2019 : maison connectée, domotique, chaîne d\'énergie et programmation, avec méthode et points de cours.',
  },
  '/3eme/brevet/sujet-2022/': {
    title: 'Sujet Brevet technologie 2022 corrigé – 3ème',
    description: 'Corrigé détaillé du sujet de technologie du Brevet 2022 : robotique, capteurs, chaîne d\'information et programmation Python, avec méthode et points de cours.',
  },
  '/3eme/brevet/sujet-2023/': {
    title: 'Sujet Brevet technologie 2023 corrigé – 3ème',
    description: 'Corrigé détaillé du sujet de technologie du Brevet 2023 : chaîne d\'énergie, programmation et développement durable, avec méthode et points de cours à revoir.',
  },

  // ── 3ème : orientation ───────────────────────────────────────────
  '/3eme/orientation/': {
    title: 'Orientation après la 3ème : voies et lycées',
    description: 'Orientation après la 3ème : découvrir les lycées parisiens, l\'affectation en seconde, les portes ouvertes et mini-stages, et la voie de l\'apprentissage.',
  },
  '/3eme/orientation/affectation/': {
    title: 'Affectation en seconde générale à Paris',
    description: 'Affectation en 2de générale et technologique : carte interactive des lycées de l\'académie de Paris, secteurs de recrutement et ressources pour bien choisir.',
  },
  '/3eme/orientation/apprentissage/': {
    title: 'L\'apprentissage après la 3ème',
    description: 'L\'apprentissage après la 3ème : formation en alternance entre entreprise et centre de formation, diplômes accessibles, démarches et avantages.',
  },
  '/3eme/orientation/calculateur-brevet/': {
    title: 'Calculateur de moyenne du Brevet',
    description: 'Entre tes notes sur 100 en français, mathématiques, histoire-géographie-EMC, sciences et à l\'oral : le calculateur affiche ta moyenne sur 20 et ta mention.',
  },
  '/3eme/orientation/lycee-general/': {
    title: 'Lycées généraux et technologiques de Paris',
    description: 'Les lycées généraux et technologiques de Paris classés par secteur géographique : adresse, spécialités proposées et lien vers le site de chaque lycée.',
  },
  '/3eme/orientation/lycee-professionnel/': {
    title: 'Lycées professionnels de Paris',
    description: 'Les lycées professionnels de Paris, leurs formations et spécialités, avec les dates de portes ouvertes et de mini-stages pour préparer son orientation.',
  },
  '/3eme/orientation/lycees-parisiens/': {
    title: 'Lycées de Paris : généraux et professionnels',
    description: 'Découvrir les lycées de Paris selon son projet d\'orientation : accès aux lycées généraux et technologiques et aux lycées professionnels, avec leurs spécialités.',
  },
  '/3eme/orientation/recherche-lycees/': {
    title: 'Rechercher un lycée à Paris par spécialité',
    description: 'Moteur de recherche des lycées parisiens : filtrer par spécialités et sections européennes pour trouver les établissements adaptés à son projet d\'orientation.',
  },
  '/3eme/orientation/recherche-lycees-pro/': {
    title: 'Rechercher un lycée professionnel à Paris',
    description: 'Moteur de recherche des lycées professionnels de Paris : filtrer par type d\'établissement, spécialité et niveau de formation pour préparer son orientation.',
  },

  // ── Actualités (dates de publication affichées sur chaque article) ─
  '/actualites/': {
    title: 'Actualités du site de technologie',
    description: 'Les articles du site : guide du Brevet de technologie pour les parents et article d\'archive 2024 sur la compétition de robotique RoboCup.',
  },
  '/actualites/preparer-brevet-technologie/': {
    title: 'Préparer le Brevet de technologie avec son enfant',
    description: 'Guide pour les parents : comprendre l\'épreuve de technologie du Brevet, les notions clés à réviser, un planning de révision et les ressources gratuites du site.',
  },
  '/actualites/projet-robotique-2024/': {
    title: 'La RoboCup, compétition de robotique (2024)',
    description: 'Article d\'octobre 2024 sur la RoboCup : chiffres clés, communauté, participation de la France et présentation des différentes ligues de la compétition.',
  },
};

/** Quiz : métadonnées construites à partir du titre réel du quiz et de son nombre de questions. */
export const quizTopics: Record<string, Record<number, string>> = {
  '5eme': {
    1: 'les réseaux informatiques', 2: 'la sécurité numérique et le bon usage', 3: 'l\'évolution des objets techniques',
    4: 'la souris informatique', 5: 'le choix d\'un objet technique durable', 6: 'les critères de performance', 7: 'les chaînes d\'énergie',
  },
  '4eme': {
    1: 'l\'IA générative et le numérique', 2: 'l\'évolution du drone', 3: 'l\'éclairage de la maison connectée',
    4: 'le chauffage et la domotique TAPO', 5: 'la maison connectée', 6: 'la station météo et les données',
    // LOT 3 ter : la séquence 8 n'a plus de quiz (déplacé en second quiz de la séquence 1) ;
    // le quiz 9 ne garde que ses 12 questions de programmation (8 questions déplacées en séquence 10).
    7: 'le réseau local et la borne WiFi',
    9: 'la programmation', 10: 'les robots et leurs missions',
  },
  // LOT 3 bis : les quiz 2 à 9 de 3ème sont un questionnaire commun de révision générale ;
  // le quiz 10 porte le même questionnaire sous le titre « Révisions générales pour le Brevet ».
  '3eme': {
    1: 'les chaînes d\'énergie et d\'information',
    2: 'révisions générales (séquence 2)', 3: 'révisions générales (séquence 3)',
    4: 'révisions générales (séquence 4)', 5: 'révisions générales (séquence 5)',
    6: 'révisions générales (séquence 6)', 7: 'révisions générales (séquence 7)',
    8: 'révisions générales (séquence 8)', 9: 'révisions générales (séquence 9)',
    10: 'révisions générales pour le Brevet',
  },
};

export const LEVEL_LABEL: Record<string, string> = { '5eme': '5ème', '4eme': '4ème', '3eme': '3ème' };

/** Métadonnées d'un quiz : `Quiz : <thème> – <niveau>` et description factuelle (nombre de questions réel). */
export function quizMeta(level: string, seq: number, questionCount: number): SeoMeta {
  const topic = quizTopics[level]?.[seq] ?? 'la séquence';
  const niveau = LEVEL_LABEL[level] ?? level;
  const cap = topic.charAt(0).toUpperCase() + topic.slice(1);
  return {
    title: `Quiz : ${topic} – ${niveau}`,
    description: `${cap} : ${questionCount} questions à choix multiples pour vérifier tes acquis en technologie ${niveau}. Ton score s'affiche à la fin.`,
  };
}

/** Seconds quiz de séquence (/<niveau>/sequence-N/quiz-2/), LOT 3 ter. */
export const extraQuizTopics: Record<string, Record<number, { title: string; topic: string }>> = {
  '4eme': {
    1: { title: 'Quiz 2 : usages numériques et IA – 4ème', topic: 'Sécurité des données, cybersécurité et IA' },
    10: { title: 'Quiz 2 : électronique et microcontrôleurs du robot – 4ème', topic: 'Électronique et microcontrôleurs du robot' },
  },
};

export function extraQuizMeta(level: string, seq: number, questionCount: number): SeoMeta {
  const t = extraQuizTopics[level]?.[seq];
  const niveau = LEVEL_LABEL[level] ?? level;
  return {
    title: t?.title ?? `Quiz 2 – Séquence ${seq} – ${niveau}`,
    description: `${t?.topic ?? 'Second quiz'} : ${questionCount} questions à choix multiples, second quiz de la séquence ${seq} de technologie ${niveau}. Ton score s'affiche à la fin.`,
  };
}

/** Normalise un chemin (slash final) et renvoie les métadonnées connues, sinon undefined. */
export function getSeoMeta(pathname: string): SeoMeta | undefined {
  const p = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return seoMeta[p];
}
