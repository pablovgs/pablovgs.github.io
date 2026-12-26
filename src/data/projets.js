const gh = 'https://github.com/pablovgs/';

// techno : commun aux deux langues. sections : [titre, paragraphe].
export const projets = [
  {
    slug: 'my-scent', face: 'pablo', nom: 'My Scent', techno: 'Python, SQLite, JavaScript', demo: 'scent', code: gh + 'jarvis-satellite/tree/main/my_scent',
    fr: {
      resume: 'Un moteur qui choisit un parfum selon la météo et l’occasion.', cadre: 'Projet personnel', role: 'Modèle de données, calcul et démo',
      sections: [
        ['Le calcul', 'Chaque parfum a un profil : fraîcheur, sucrosité, tenue, prix, occasions. Le moteur en tire quatre notes sur 10 et les additionne avec des poids fixes. On peut donc toujours expliquer pourquoi un parfum arrive premier.'],
        ['La température change les règles', 'Quand il fait froid, les parfums sucrés et puissants gagnent des points. Au-dessus de 27 °C, la fraîcheur compte pour les trois quarts de la note de température.'],
        ['La place de l’IA', 'Dans la version Python, un modèle de langage formule la réponse et complète la fiche d’un nouveau parfum. Il ne choisit pas le classement : le calcul reste vérifiable.'],
        ['Cette démo', 'J’ai porté le calcul en JavaScript pour qu’il tourne dans le navigateur. La version Python retire aussi des points à un parfum porté récemment.'],
      ],
    },
    en: {
      resume: 'An engine that picks a perfume from the weather and the occasion.', cadre: 'Personal project', role: 'Data model, scoring and demo',
      sections: [
        ['The scoring', 'Each perfume has a profile: freshness, sweetness, longevity, price, occasions. The engine turns it into four marks out of 10 and adds them up with fixed weights. You can always explain why a perfume comes first.'],
        ['Temperature changes the rules', 'In the cold, sweet and powerful perfumes gain points. Above 27 °C, freshness makes up three quarters of the temperature mark.'],
        ['Where AI fits in', 'In the Python version, a language model words the answer and fills in the profile of a new perfume. It does not decide the ranking, so the result can be checked.'],
        ['This demo', 'I ported the scoring to JavaScript so it runs in the browser. The Python version also takes points off a perfume worn recently.'],
      ],
    },
  },
  {
    slug: 'compta-king', face: 'pablo', nom: 'Compta King', techno: 'Python, FastAPI, SQLite, React, TypeScript', code: gh + 'compta-king', image: 'compta-king.png', format: 'telephone',
    fr: {
      resume: 'Le suivi de mes achats et reventes, directement dans Telegram.', cadre: 'Projet personnel, terminé', role: 'Conception et développement', alt: 'Tableau de bord de Compta King avec des données fictives', legende: 'Données fictives.',
      sections: [
        ['Le besoin', 'Je voulais noter une vente en quelques secondes depuis mon téléphone et voir tout de suite le bénéfice du mois. L’application s’ouvre depuis une conversation Telegram, sans rien installer.'],
        ['Comment c’est fait', 'Une API FastAPI enregistre les transactions dans SQLite. L’interface React affiche le bénéfice, la marge et l’historique sur six mois. Chaque compte ne voit que ses propres données.'],
        ['Où ça en est', 'L’application a tourné sur mon serveur. Je ne m’en sers plus et je ne la maintiens plus, mais le code est propre et testé.'],
      ],
    },
    en: {
      resume: 'Tracking what I buy and resell, right inside Telegram.', cadre: 'Personal project, finished', role: 'Design and development', alt: 'Compta King dashboard with fictional data', legende: 'Fictional data.',
      sections: [
        ['The need', 'I wanted to log a sale in seconds from my phone and see the month’s profit straight away. The app opens from a Telegram chat, with nothing to install.'],
        ['How it works', 'A FastAPI service stores transactions in SQLite. The React interface shows profit, margin and a six-month history. Each account only sees its own data.'],
        ['Where it stands', 'The app ran on my own server. I no longer use or maintain it, but the code is clean and tested.'],
      ],
    },
  },
  {
    slug: 'thepiston', face: 'pablo', nom: 'thepiston.fr', techno: 'PHP, Twig, MySQL, JavaScript', code: 'https://github.com/Mitakode/Projet-Web-G2',
    fr: {
      resume: 'Une plateforme de recherche de stages et d’alternances.', cadre: 'Projet d’école en équipe, 2026', role: 'Offres, tableau de bord étudiant et pagination',
      sections: [
        ['Le projet', 'Les étudiants cherchent une offre, la gardent en favori et y répondent en ligne. Les pilotes de promotion suivent les candidatures. Le cahier des charges interdisait les frameworks complets, donc nous avons écrit notre propre structure MVC en PHP.'],
        ['Ma partie', 'J’ai travaillé sur la page des offres, de la base de données à l’affichage, puis sur le tableau de bord étudiant avec ses candidatures et ses favoris. J’ai aussi mis en place la pagination de ces listes.'],
        ['Ce que j’en retiens', 'Afficher deux listes paginées sur la même page paraît simple, jusqu’à ce que changer l’une remette l’autre à zéro. J’ai repris ce problème plusieurs fois avant d’avoir une solution propre.'],
      ],
    },
    en: {
      resume: 'A search platform for internships and apprenticeships.', cadre: 'School team project, 2026', role: 'Offers, student dashboard and pagination',
      sections: [
        ['The project', 'Students search for an offer, save it and apply online. Tutors follow the applications. The brief ruled out full frameworks, so we wrote our own MVC structure in PHP.'],
        ['My part', 'I worked on the offers page, from database to display, then on the student dashboard with its applications and saved offers. I also built the pagination for those lists.'],
        ['What I took from it', 'Two paginated lists on one page sound simple, until changing one resets the other. I went back to that problem several times before reaching a clean solution.'],
      ],
    },
  },
  {
    slug: 'homelab', face: 'olbap', nom: 'Homelab', techno: 'Debian, Docker, Nginx, WireGuard', code: gh + 'homelab',
    fr: {
      resume: 'Photos, fichiers, mots de passe et domotique sur mon propre serveur.', cadre: 'Projet personnel, en service depuis fin 2025', role: 'Installation et administration',
      sections: [
        ['Pourquoi', 'Je préfère savoir où sont mes données. Un petit ThinkCentre sous Debian remplace une partie des services en ligne que j’utilisais, et il reste allumé en permanence.'],
        ['Ce qui tourne dessus', 'Nextcloud pour les fichiers, Immich pour les photos, Vaultwarden pour les mots de passe, Home Assistant pour la domotique, AdGuard Home contre les publicités et Jellyfin pour les films. Chaque service a son conteneur Docker.'],
        ['La sécurité', 'La connexion à distance se fait par clé, jamais par mot de passe. Un pare-feu et fail2ban bloquent les tentatives répétées, et un VPN me donne accès au réseau depuis l’extérieur.'],
        ['Ce que j’ai appris', 'Une mise à jour automatique a cassé un de mes services en sautant une étape de migration. Depuis, je sais que tout ne doit pas se mettre à jour sans surveillance.'],
      ],
    },
    en: {
      resume: 'Photos, files, passwords and home automation on my own server.', cadre: 'Personal project, running since late 2025', role: 'Setup and administration',
      sections: [
        ['Why', 'I like knowing where my data is. A small ThinkCentre running Debian replaces some of the online services I used, and it stays on all the time.'],
        ['What runs on it', 'Nextcloud for files, Immich for photos, Vaultwarden for passwords, Home Assistant for home automation, AdGuard Home against ads and Jellyfin for films. Each service has its own Docker container.'],
        ['Security', 'Remote login uses keys, never passwords. A firewall and fail2ban block repeated attempts, and a VPN gives me access to the network from outside.'],
        ['What I learned', 'An automatic update broke one of my services by skipping a migration step. I now know that not everything should update unsupervised.'],
      ],
    },
  },
  {
    slug: 'jarvis-satellite', face: 'olbap', nom: 'Jarvis Satellite', techno: 'C++, ESP32-S3, WebSocket, OpenSCAD', code: gh + 'jarvis-satellite', image: 'jarvis-satellite.png',
    fr: {
      resume: 'Un terminal vocal ESP32 et son boîtier à imprimer en 3D.', cadre: 'Projet personnel, en pause', role: 'Firmware et boîtier', alt: 'Vue éclatée du boîtier : une coque inclinée avec sa grille de haut-parleur, au-dessus du socle', legende: 'Le boîtier, modélisé avec OpenSCAD.',
      sections: [
        ['L’idée', 'Un petit appareil posé sur le bureau pour parler à un assistant hébergé chez moi. Le serveur est le projet libre jarvis-assistant-vocal de sosoj92 ; j’ai fait le satellite qui s’y connecte.'],
        ['Ce qui marche', 'Le firmware se connecte au Wi-Fi, s’identifie auprès du serveur et suit la conversation. La couleur de la LED indique s’il écoute, réfléchit ou répond.'],
        ['Ce qui manque', 'Le micro et le haut-parleur ne sont pas encore intégrés au firmware principal. J’ai mis le projet en pause pour essayer une autre piste : réutiliser un Echo Dot, qui contient déjà tout le matériel.'],
      ],
    },
    en: {
      resume: 'An ESP32 voice terminal and its 3D-printable case.', cadre: 'Personal project, on hold', role: 'Firmware and case', alt: 'Exploded view of the case: a sloped shell with its speaker grille above the base', legende: 'The case, modelled in OpenSCAD.',
      sections: [
        ['The idea', 'A small device on my desk to talk to an assistant hosted at home. The server is sosoj92’s open source project jarvis-assistant-vocal; I made the satellite that connects to it.'],
        ['What works', 'The firmware joins the Wi-Fi, identifies itself to the server and follows the conversation. The LED colour shows whether it is listening, thinking or answering.'],
        ['What is missing', 'The microphone and speaker are not part of the main firmware yet. I put the project on hold to try another route: reusing an Echo Dot, which already has all the hardware.'],
      ],
    },
  },
  {
    slug: 'jeu-de-la-vie', face: 'olbap', nom: 'Jeu de la vie', nomEn: 'Game of Life', techno: 'C++, SFML', code: gh + 'jeu-de-la-vie', demo: 'vie',
    fr: {
      resume: 'L’automate de Conway, dans le terminal et en version graphique.', cadre: 'Projet d’école en binôme', role: 'Règles, interface graphique et tests',
      sections: [
        ['Les règles', 'Une cellule naît si elle a trois voisines et survit si elle en a deux ou trois. Avec seulement ça, des motifs se déplacent, clignotent ou se stabilisent.'],
        ['Ma partie', 'J’ai écrit les classes des cellules, des règles et de la grille, puis la fenêtre graphique avec la pause, la vitesse et l’avance pas à pas. J’ai aussi créé les tests automatisés.'],
        ['Cette démo', 'La version ci-dessus est réécrite en JavaScript pour le site. Comme dans une option du projet d’origine, les bords opposés de la grille se rejoignent.'],
      ],
    },
    en: {
      resume: 'Conway’s automaton, in the terminal and with a graphical interface.', cadre: 'School project, in a pair', role: 'Rules, graphical interface and tests',
      sections: [
        ['The rules', 'A cell is born with three neighbours and survives with two or three. From that alone, patterns move, blink or settle.'],
        ['My part', 'I wrote the classes for the cells, rules and grid, then the graphical window with pause, speed and step-by-step controls. I also created the automated tests.'],
        ['This demo', 'The version above is rewritten in JavaScript for this site. As in one option of the original project, opposite edges of the grid are joined.'],
      ],
    },
  },
  {
    slug: 'zip-ranker', face: 'olbap', nom: 'Zip Ranker', techno: 'Node.js, Discord.js, SQLite, Docker', code: gh + 'zip-ranker',
    fr: {
      resume: 'Un bot Discord qui classait ma promo sur un jeu quotidien.', cadre: 'Projet personnel, arrêté', role: 'Conception et développement',
      sections: [
        ['Le jeu', 'Chaque matin, le bot rappelait à la promo de jouer au Zip de LinkedIn. On entrait son temps avec un bouton, et le meilleur temps moyen gagnait.'],
        ['Ce que fait le bot', 'Il garde les records et les séries de jours joués dans SQLite. Il publie un classement chaque vendredi et chaque fin de mois.'],
      ],
    },
    en: {
      resume: 'A Discord bot that ranked my class on a daily puzzle.', cadre: 'Personal project, stopped', role: 'Design and development',
      sections: [
        ['The game', 'Every morning the bot reminded the class to play LinkedIn’s Zip puzzle. You entered your time with a button, and the best average time won.'],
        ['What the bot does', 'It keeps records and daily streaks in SQLite. It posts a ranking every Friday and at the end of each month.'],
      ],
    },
  },
];

export const etabliSansPage = {
  fr: ['Echo Dot', 'Remplacer le logiciel d’Amazon pour le relier à Home Assistant.', 'En cours'],
  en: ['Echo Dot', 'Replacing Amazon’s software to connect it to Home Assistant.', 'In progress'],
};
export const nomDe = (p, l) => (l === 'en' && p.nomEn) || p.nom;
