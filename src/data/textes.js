export const LINKEDIN = 'https://linkedin.com/in/pablo-villegas-alvarez';
export const GITHUB = 'https://github.com/pablovgs';

export const t = {
  fr: {
    titre: 'Pablo, étudiant en informatique',
    description: 'Étudiant en informatique au CESI Pau, je cherche une alternance en data / IA pour septembre 2027.',
    changer: 'Changer de face', autreLangue: 'English', aller: 'Aller au contenu',
    retourner: { pablo: 'Retourner vers pablo', olbap: 'Retourner vers olbap' },
    pablo: { accroche: 'Étudiant en informatique au CESI Pau, je cherche une alternance en data / IA pour septembre 2027.', suite: 'En 2026, j’ai créé une application interne chez TotalEnergies. J’y retourne en stage au printemps 2027.' },
    olbap: { accroche: 'L’autre face : ce que je démonte, héberge et bricole quand personne ne me l’a demandé.', suite: 'Mes données restent chez moi, sur un serveur que j’administre.' },
    scent: {
      h: 'Quel parfum porter aujourd’hui ?', p: 'My Scent note chaque parfum sur quatre critères. Change la météo : le classement se recalcule ici, dans ton navigateur.', lien: 'Comment ça marche',
      temp: 'Température', ciel: 'Ciel', occasion: 'Occasion', fictif: 'Parfums fictifs.',
      ciels: [['soleil', 'Soleil'], ['doux', 'Doux'], ['pluie', 'Pluie'], ['froid', 'Froid']],
      occasions: [['cours', 'Cours'], ['daily', 'Quotidien'], ['date', 'Sortie'], ['special', 'Grande occasion']],
      parts: ['Occasion, 35 %', 'Préférences, 35 %', 'Température, 20 %', 'Ciel, 10 %'],
    },
    vie: { h: 'Dessine, ça vit.', p: 'Le jeu de la vie de Conway, que j’ai codé en C++ avec un camarade. Mon pseudo sert de point de départ : lance, ou ajoute tes cellules.', lien: 'Le projet', lancer: 'Lancer', pause: 'Pause', remettre: 'Remettre olbap', vider: 'Vider', alt: 'Grille du jeu de la vie, à dessiner à la souris ou au doigt' },
    projets: 'Projets', etabli: 'Sur l’établi', parcours: 'Parcours', voir: 'Voir le projet',
    etapes: [
      ['2027', 'Stage chez TotalEnergies, Pau', 'D’avril à juin : refonte d’un espace SharePoint.'],
      ['2026', 'Stage chez TotalEnergies, Pau', 'D’avril à juillet : développement d’une application interne, puis une mission Power BI.'],
      ['En cours', 'CESI École d’ingénieurs, Pau', 'Prépa intégrée informatique, 2ᵉ année. Certificat Cisco « CCNA : Présentation des réseaux ».'],
      ['Avant', 'Bac général', 'Spécialités mathématiques et NSI.'],
      ['Langues', 'Français, espagnol, anglais', 'Bilingue français et espagnol, anglais B2.'],
    ],
    retourAccueil: { pablo: 'Retour à pablo', olbap: 'Retour à olbap' }, suivant: 'Projet suivant',
    role: 'Mon rôle', cadre: 'Cadre', techno: 'Technologies', code: 'Voir le code sur GitHub',
    perdu: 'Cette page n’existe pas.', accueil: 'Retour à l’accueil',
  },
  en: {
    titre: 'Pablo, computer science student',
    description: 'Computer science student at CESI Pau, looking for a data / AI apprenticeship from September 2027.',
    changer: 'Switch side', autreLangue: 'Français', aller: 'Skip to content',
    retourner: { pablo: 'Flip back to pablo', olbap: 'Flip over to olbap' },
    pablo: { accroche: 'Computer science student at CESI Pau, France. I’m looking for a data / AI apprenticeship from September 2027.', suite: 'In 2026 I built an internal app at TotalEnergies. I’m going back as an intern in spring 2027.' },
    olbap: { accroche: 'The other side: what I take apart, host and tinker with when nobody asked me to.', suite: 'My data stays at home, on a server I run myself.' },
    scent: {
      h: 'Which perfume should I wear today?', p: 'My Scent rates each perfume on four criteria. Change the weather and the ranking is worked out again, right here in your browser.', lien: 'How it works',
      temp: 'Temperature', ciel: 'Sky', occasion: 'Occasion', fictif: 'Fictional perfumes.',
      ciels: [['soleil', 'Sunny'], ['doux', 'Mild'], ['pluie', 'Rain'], ['froid', 'Cold']],
      occasions: [['cours', 'Class'], ['daily', 'Everyday'], ['date', 'Going out'], ['special', 'Big occasion']],
      parts: ['Occasion, 35%', 'Preferences, 35%', 'Temperature, 20%', 'Sky, 10%'],
    },
    vie: { h: 'Draw it, it lives.', p: 'Conway’s Game of Life, which I wrote in C++ with a classmate. My nickname is the starting point: press play, or add your own cells.', lien: 'The project', lancer: 'Play', pause: 'Pause', remettre: 'Reset to olbap', vider: 'Clear', alt: 'Game of Life grid, draw with a mouse or finger' },
    projets: 'Projects', etabli: 'On the workbench', parcours: 'Background', voir: 'See the project',
    etapes: [
      ['2027', 'Internship at TotalEnergies, Pau', 'April to June: redesigning a SharePoint workspace.'],
      ['2026', 'Internship at TotalEnergies, Pau', 'April to July: building an internal app, then a Power BI assignment.'],
      ['Now', 'CESI engineering school, Pau', 'Second year of the integrated computer science programme. Cisco certificate “CCNA: Introduction to Networks”.'],
      ['Before', 'French baccalauréat', 'Majors in mathematics and computer science.'],
      ['Languages', 'French, Spanish, English', 'Bilingual in French and Spanish, B2 in English.'],
    ],
    retourAccueil: { pablo: 'Back to pablo', olbap: 'Back to olbap' }, suivant: 'Next project',
    role: 'My role', cadre: 'Context', techno: 'Technologies', code: 'See the code on GitHub',
    perdu: 'This page does not exist.', accueil: 'Back to the home page',
  },
};

export const accueil = (l) => (l === 'fr' ? '/' : '/en/');
export const lienProjet = (l, slug) => (l === 'fr' ? `/projets/${slug}/` : `/en/projects/${slug}/`);
