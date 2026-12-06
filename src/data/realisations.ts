// Réalisations des étudiants et diplômés du CPES (page /realisations).
// Pour en ajouter une : une entrée de plus dans `realisations`, dans l'ordre chronologique
// (de la plus récente à la plus ancienne). Les visuels vont dans static/assets/realisations/.
// Les membres d'une équipe qui ont une fiche dans etudiants.json y apparaissent avec leur photo.

export type TypeRealisation = 'projet' | 'publication' | 'distinction' | 'association';

type Bilingue = { fr: string; en: string };

/** Membre d'une équipe : `promo` pour un étudiant ou diplômé du CPES (nom complet affiché),
 *  `externe` pour une personne extérieure au CPES (affichée « Prénom N. », sans photo). */
/** Membre du CPES (rôle facultatif, affiché au survol : mandat, fonction) ou membre extérieur. */
export type Membre = { nom: string; promo: string; role?: Bilingue } | { nom: string; externe: true };

export interface Realisation {
  id: string;
  type: TypeRealisation;
  titre: Bilingue;
  /** Cadre : challenge, revue, programme… */
  cadre: Bilingue;
  /** Période ou date, si connue. */
  quand?: Bilingue;
  resume: Bilingue;
  /** Prix, sélection… affiché en badge sur le visuel. */
  distinction?: Bilingue;
  equipe?: Membre[];
  couverture: {
    /** Couleur de fond du visuel. */
    fond: string;
    /** Image : illustration ou logo (contain) ou photo (cover). */
    image?: string;
    ajustement?: 'contain' | 'cover';
    /** Sans image : icône et texte sur le fond. */
    icone?: string;
    texte?: Bilingue;
    /** Petit logo en bas à gauche du visuel. */
    logo?: string;
  };
  /** Liens externes, ou internes s'ils commencent par « / » (préfixés par /en en anglais). */
  liens: { libelle: Bilingue; href: string }[];
}

export const libellesTypes: Record<TypeRealisation, Bilingue> = {
  projet: { fr: 'Projet', en: 'Project' },
  publication: { fr: 'Publication', en: 'Publication' },
  distinction: { fr: 'Distinction', en: 'Award' },
  association: { fr: 'Association', en: 'Association' },
};

export const realisations: Realisation[] = [
  {
    id: 'hickathon-2026',
    type: 'distinction',
    titre: {
      fr: 'La « fièvre parlementaire » dépend-elle du thème abordé ou de la culture de chaque parlement ?',
      en: 'Does “parliamentary fever” depend on the topic or on each parliament’s culture?',
    },
    cadre: { fr: 'Hi!ckathon #7 de Hi! PARIS', en: 'Hi! PARIS Hi!ckathon #7' },
    quand: { fr: 'Novembre 2026', en: 'November 2026' },
    distinction: { fr: 'Prix du public Schneider Electric', en: 'Schneider Electric Public Prize' },
    resume: {
      fr: 'Au Hi!ckathon « IA & démocratie » (400 étudiants, 12 équipes finalistes), l’équipe a étudié la « fièvre parlementaire », c’est-à-dire les débats marqués par des émotions intenses et majoritairement négatives, dans 372 812 discours de quatre parlements. Les résultats suggèrent une tendance : les thèmes pèseraient surtout sur l’intensité des débats, et la culture de chaque parlement sur leur négativité.',
      en: 'At the “AI & Democracy” Hi!ckathon (400 students, 12 finalist teams), the team studied “parliamentary fever”, meaning debates marked by intense and mostly negative emotions, across 372,812 speeches from four parliaments. The results point to a trend: topics seem to mainly shape how intense debates are, and each parliament’s culture how negative they are.',
    },
    equipe: [
      { nom: 'Danaé Deleest', promo: 'CPES27' },
      { nom: 'Ludivine Quartier', promo: 'CPES27' },
      { nom: 'Jérôme Lin', externe: true },
      { nom: 'Olivier Chen', externe: true },
      { nom: 'Fatimetou Narjah', externe: true },
    ],
    couverture: {
      fond: '#fde8ef',
      image: '/assets/realisations/hi-paris.webp',
      ajustement: 'contain',
    },
    liens: [{ libelle: { fr: 'Le Hi!ckathon', en: 'The Hi!ckathon' }, href: 'https://hi-paris.fr/education/hickathon/' }],
  },
  {
    id: 'quadrant',
    type: 'association',
    titre: { fr: 'Quadrant CPES', en: 'Quadrant CPES' },
    cadre: { fr: 'Association étudiante, cercle tech & IA', en: 'Student association, tech & AI circle' },
    quand: { fr: 'Novembre 2026', en: 'November 2026' },
    resume: {
      fr: 'Créé par des étudiants du CPES, le cercle tech & IA organise des visites d’entreprises et de laboratoires, des dîners et déjeuners avec des chercheurs, des dirigeants et des fondateurs, des conférences et des hackathons, pour comprendre la tech et l’IA au contact de ceux qui les font et passer de la théorie au prototype.',
      en: 'Founded by CPES students, the tech & AI circle organises company and lab visits, dinners and lunches with researchers, executives and founders, talks and hackathons, to understand tech and AI alongside the people who build them and go from theory to prototype.',
    },
    equipe: [
      { nom: 'Adonis Frem-Mardanli', promo: 'CPES28' },
      { nom: 'Auréva Tagand-Baud', promo: 'CPES27' },
      { nom: 'Maxence Sylvestre', promo: 'CPES28' },
      { nom: 'Adam Dan Sebih', promo: 'CPES28' },
      { nom: 'Aminata Sarr', promo: 'CPES29' },
      { nom: 'Elisa Du Souich', promo: 'CPES29' },
      { nom: 'Lyna Noor Lamri', promo: 'CPES29' },
      { nom: 'Margot Guillot', promo: 'CPES29' },
      { nom: 'Maxence Pauzies', promo: 'CPES28' },
      { nom: 'Noham Hamouda', promo: 'CPES28' },
      { nom: 'Rayan Alachari', promo: 'CPES28' },
      { nom: 'Tharushan Uthayakumar', promo: 'CPES26' },
    ],
    couverture: {
      fond: '#111216',
      image: '/assets/realisations/quadrant.webp',
      ajustement: 'cover',
    },
    liens: [{ libelle: { fr: 'Site de Quadrant CPES', en: 'Quadrant CPES website' }, href: 'https://quadrantcpes.com/' }],
  },
  {
    id: 'cop-tech',
    type: 'distinction',
    titre: {
      fr: 'COP Tech : repenser la sécurité internationale à l’heure des conflits hybrides',
      en: 'COP Tech: rethinking international security in the age of hybrid conflict',
    },
    cadre: { fr: 'Entente Cordiale Day Challenge', en: 'Entente Cordiale Day Challenge' },
    quand: { fr: '2025-2026', en: '2025-2026' },
    distinction: { fr: '5e prix, Prix George Grosz', en: '5th prize, George Grosz Prize' },
    resume: {
      fr: 'Finaliste du challenge « Conflits, technologies et sécurité mondiale », l’équipe signe un rapport de politique publique. Il montre comment drones, IA et cyberguerre transforment les conflits, tant militaires que civils. Pour y répondre, l’équipe propose une gouvernance mondiale des technologies, une « COP Tech » réunissant États, entreprises et société civile. Elle encadrerait les armes autonomes et les cyberattaques, et protégerait les citoyens contre la désinformation et les dérives algorithmiques.',
      en: 'A finalist in the “Conflicts, technologies and global security” challenge, the team wrote a public policy report. It shows how drones, AI and cyberwarfare are transforming conflict, both military and civilian. In response, the team proposes global governance of technology: a “COP Tech” bringing together states, businesses and civil society. It would regulate autonomous weapons and cyberattacks, and protect citizens from disinformation and algorithmic harms.',
    },
    equipe: [
      { nom: 'Danaé Deleest', promo: 'CPES27' },
      { nom: 'Maud Archer', externe: true },
      { nom: 'Alice Faure', externe: true },
    ],
    couverture: {
      fond: '#0b1f3a',
      image: '/assets/realisations/entente-cordiale-day.webp',
      ajustement: 'contain',
    },
    liens: [
      { libelle: { fr: 'Entente Cordiale Day', en: 'Entente Cordiale Day' }, href: 'https://ententecordialeday.org/' },
      { libelle: { fr: 'Le challenge au CPES', en: 'The challenge at the CPES' }, href: '/initiation-a-la-recherche' },
    ],
  },
  {
    id: 'masculinisme',
    type: 'publication',
    titre: {
      fr: 'Réseaux sociaux : comment le masculinisme se diffuse-t-il en Europe ?',
      en: 'Social media: how is masculinism spreading in Europe?',
    },
    cadre: { fr: 'Newsletter Conférence, Sciences Po', en: 'Conférence newsletter, Sciences Po (in French)' },
    quand: { fr: 'Octobre 2026', en: 'October 2026' },
    resume: {
      fr: 'À l’issue de son stage, Evaëlle Chomard signe un article qui fait la synthèse de ses recherches sur le masculinisme en France sur les réseaux sociaux, notamment ses liens avec l’extrême droite et ses ressorts structurels.',
      en: 'Following her internship, Evaëlle Chomard wrote an article summarising her research on masculinism on French social media, in particular its links with the far right and its structural drivers.',
    },
    equipe: [
      { nom: 'Evaëlle Chomard', promo: 'CPES27' },
    ],
    couverture: {
      fond: '#000000',
      icone: 'ri:quill-pen-line',
      texte: { fr: 'Masculinisme, réseaux sociaux et extrême droite', en: 'Masculinism, social media and the far right' },
    },
    liens: [
      {
        libelle: { fr: 'Lire l’article', en: 'Read the article' },
        href: 'https://conference.sciencespo.fr/content/2026-10-01/reseaux-sociaux-comment-le-masculinisme-se-diffuse-t-il-en-europe_UT5Xcsbx2X2xvSLxCxHm',
      },
    ],
  },
  {
    id: 'alumni',
    type: 'association',
    titre: { fr: 'Alumni CPES Paris-Saclay', en: 'Alumni CPES Paris-Saclay' },
    cadre: { fr: 'Association des alumni', en: 'Alumni association' },
    quand: { fr: 'Juillet 2026', en: 'July 2026' },
    resume: {
      fr: 'Créée par les diplômés de la première promotion, l’association rassemble les anciens étudiants du CPES Paris-Saclay pour garder le lien entre les promotions, entre anciens comme avec les étudiants actuels.',
      en: 'Founded by graduates of the first cohort, the association brings together former CPES Paris-Saclay students to keep the cohorts connected, among alumni and with current students.',
    },
    equipe: [
      { nom: 'Lia Biscafé-Park', promo: 'CPES26' },
      { nom: 'Tharushan Uthayakumar', promo: 'CPES26' },
    ],
    couverture: {
      fond: '#0D0057',
      image: '/assets/realisations/alumni.webp',
      ajustement: 'contain',
    },
    liens: [
      { libelle: { fr: 'LinkedIn des alumni', en: 'Alumni LinkedIn' }, href: 'https://www.linkedin.com/company/alumni-cpes-paris-saclay' },
      { libelle: { fr: 'Instagram des alumni', en: 'Alumni Instagram' }, href: 'https://www.instagram.com/alumni_cpesparissaclay/' },
    ],
  },
  {
    id: 'wattaboutyou',
    type: 'projet',
    titre: { fr: 'WattAboutYou', en: 'WattAboutYou' },
    cadre: { fr: 'Projet Capstone, défi DPE', en: 'Capstone project, energy performance challenge' },
    quand: { fr: '2025-2026', en: '2025-2026' },
    resume: {
      fr: "Un jeu de données inédit qui croise la consommation d'électricité résidentielle (Enedis) et les diagnostics de performance énergétique (ADEME) en Essonne. Les logements sont regroupés en 27 profils aux caractéristiques proches, et un site interactif permet de comparer la consommation et le DPE d'un logement à ceux de logements similaires.",
      en: 'A new dataset cross-referencing residential electricity consumption (Enedis) with energy performance certificates (ADEME) in Essonne. Homes are grouped into 27 clusters with similar characteristics, and an interactive website compares a home’s consumption and energy rating with those of similar homes.',
    },
    equipe: [
      { nom: 'Meyline Pires-Antunes', promo: 'CPES26' },
      { nom: 'Julie Duperron', promo: 'CPES26' },
      { nom: 'Martine Quach', promo: 'CPES26' },
      { nom: 'Rémi Fraisse', promo: 'CPES26' },
      { nom: 'Tomasz Evesque', promo: 'CPES26' },
    ],
    couverture: {
      fond: '#eef2ff',
      image: '/assets/realisations/wattaboutyou-illustration.webp',
      ajustement: 'contain',
      logo: '/assets/realisations/wattaboutyou-logo.webp',
    },
    liens: [
      { libelle: { fr: 'Sur l’open data Enedis', en: 'On Enedis open data' }, href: 'https://opendata.enedis.fr/reuses/wattaboutyou-energeeks' },
      { libelle: { fr: 'Le projet Capstone', en: 'The Capstone project' }, href: '/capstone' },
    ],
  },
  {
    id: 'cardiaura',
    type: 'projet',
    titre: { fr: 'CardiAURA', en: 'CardiAURA' },
    cadre: { fr: 'Projet Capstone, défi « Santé & Territoires »', en: 'Capstone project, “Health & Territories” challenge' },
    quand: { fr: '2025-2026', en: '2025-2026' },
    resume: {
      fr: 'Un tableau de bord d’aide à la décision publique sur la santé cardio-neuro-vasculaire en Auvergne-Rhône-Alpes. Il croise mortalité, incidence et prévalence avec la précarité, la pollution ou l’offre de soins à l’échelle des intercommunalités, pour cibler les leviers d’action. Finaliste du défi parmi une trentaine de diagnostics territoriaux, le projet a été présenté le 9 juin 2026 au Lieu de la Transformation Publique, à Paris.',
      en: 'A public decision-support dashboard on cardio-neuro-vascular health in Auvergne-Rhône-Alpes. It cross-references mortality, incidence and prevalence with deprivation, pollution and healthcare provision at inter-municipal level to target policy levers. A finalist among some thirty territorial diagnoses, the project was presented on 9 June 2026 at the Lieu de la Transformation Publique in Paris.',
    },
    equipe: [
      { nom: 'Lia Biscafé-Park', promo: 'CPES26' },
      { nom: 'Z. Ndiaye', promo: 'CPES26' },
      { nom: 'Violette Marin', promo: 'CPES26' },
      { nom: 'Cléo Gollin', promo: 'CPES26' },
      { nom: 'Raphaël Contri', promo: 'CPES26' },
    ],
    couverture: {
      fond: '#ff3300',
      icone: 'ri:heart-pulse-line',
      texte: { fr: 'Santé cardiovasculaire en Auvergne-Rhône-Alpes', en: 'Cardiovascular health in Auvergne-Rhône-Alpes' },
    },
    liens: [
      { libelle: { fr: 'Sur data.gouv.fr', en: 'On data.gouv.fr' }, href: 'https://www.data.gouv.fr/reuses/cardiaura' },
      { libelle: { fr: 'Le projet Capstone', en: 'The Capstone project' }, href: '/capstone' },
    ],
  },
  {
    id: 'des-ptites-economies',
    type: 'projet',
    titre: { fr: 'Des P’tites Économies', en: 'Des P’tites Économies' },
    cadre: { fr: 'Projet Capstone, défi DPE', en: 'Capstone project, energy performance challenge' },
    quand: { fr: '2025-2026', en: '2025-2026' },
    resume: {
      fr: 'Un simulateur de diagnostic de performance énergétique : des modèles d’IA exécutés dans le navigateur estiment la consommation théorique et réelle d’un logement, son étiquette énergie, son coût et ses émissions de CO2, puis proposent un plan de travaux chiffré avec la nouvelle note et les économies obtenues.',
      en: 'An energy performance certificate simulator: AI models running in the browser estimate a home’s theoretical and actual consumption, energy label, cost and CO2 emissions, then suggest a costed renovation plan with the new rating and the savings achieved.',
    },
    equipe: [
      { nom: 'Eléana Tran', promo: 'CPES26' },
      { nom: 'Lily-Mei Thibault', promo: 'CPES26' },
      { nom: 'Tristan Paillot', promo: 'CPES26' },
      { nom: 'Clément Fritsch-Vidal', promo: 'CPES26' },
      { nom: 'Nathan Baudron', promo: 'CPES26' },
    ],
    couverture: {
      fond: '#0026ff',
      icone: 'ri:home-4-line',
      texte: { fr: 'Performance énergétique des logements', en: 'Home energy performance' },
    },
    liens: [
      { libelle: { fr: 'Sur data.gouv.fr', en: 'On data.gouv.fr' }, href: 'https://www.data.gouv.fr/reuses/des-ptites-economies' },
      { libelle: { fr: 'Le projet Capstone', en: 'The Capstone project' }, href: '/capstone' },
    ],
  },
  {
    id: 'tourisme-train',
    type: 'projet',
    titre: { fr: 'Moteur de recherche de destinations ferroviaires par le prix', en: 'Price-based rail destination search engine' },
    cadre: { fr: 'Projet Capstone, défi tourisme en train', en: 'Capstone project, rail tourism challenge' },
    quand: { fr: '2025-2026', en: '2025-2026' },
    resume: {
      fr: 'Un moteur de recherche inversé : depuis un lieu de départ et un budget, il propose les destinations accessibles en train à petit prix. Un second site présente sur place les transports en commun, les sentiers de grande randonnée, les pistes cyclables et les points d’intérêt. Le projet doit être repris par Mollow, plateforme dédiée au tourisme en train.',
      en: 'A reverse search engine: from a departure point and a budget, it suggests destinations reachable cheaply by train. A second site shows local public transport, long-distance hiking trails, cycle paths and points of interest. The project is due to be taken over by Mollow, a platform dedicated to rail tourism.',
    },
    equipe: [
      { nom: 'Raphaël Deversin', promo: 'CPES26' },
      { nom: 'Thibaud Dubrulle', promo: 'CPES26' },
      { nom: 'Margot Lesage', promo: 'CPES26' },
      { nom: 'Nadia Simon', promo: 'CPES26' },
      { nom: 'Orla Yvon', promo: 'CPES26' },
    ],
    couverture: {
      fond: '#111216',
      icone: 'ri:train-line',
      texte: { fr: 'Tourisme en train', en: 'Rail tourism' },
    },
    liens: [
      { libelle: { fr: 'Sur data.gouv.fr', en: 'On data.gouv.fr' }, href: 'https://www.data.gouv.fr/reuses/moteur-de-recherche-de-destinations-ferroviaires-par-le-prix' },
      { libelle: { fr: 'Le projet Capstone', en: 'The Capstone project' }, href: '/capstone' },
    ],
  },
  {
    id: 'mapsentor',
    type: 'projet',
    titre: { fr: 'Mapsentor', en: 'Mapsentor' },
    cadre: { fr: 'Projet Capstone, défi « Santé & Territoires »', en: 'Capstone project, “Health & Territories” challenge' },
    quand: { fr: '2025-2026', en: '2025-2026' },
    resume: {
      fr: 'Une carte interactive des vulnérabilités des seniors en France : elle croise des indicateurs sanitaires, sociaux et économiques pour repérer les départements les plus fragiles, illustre la situation de chacun par des graphiques et suggère des leviers d’action adaptés aux territoires en difficulté.',
      en: 'An interactive map of the vulnerabilities of older people in France: it cross-references health, social and economic indicators to identify the most fragile départements, illustrates each one’s situation with charts and suggests levers for action tailored to struggling areas.',
    },
    equipe: [
      { nom: 'Hanae Benrabh', promo: 'CPES26' },
      { nom: 'Charlotte Ravelomanana Gonzalo', promo: 'CPES26' },
      { nom: 'Charlotte Gaspalou', promo: 'CPES26' },
      { nom: 'Tristan Joly', promo: 'CPES26' },
      { nom: 'Othmane Nammous', promo: 'CPES26' },
    ],
    couverture: {
      fond: '#0b1f3a',
      icone: 'ri:map-pin-user-line',
      texte: { fr: 'Vulnérabilités des seniors', en: 'Vulnerabilities of older people' },
    },
    liens: [
      { libelle: { fr: 'Sur data.gouv.fr', en: 'On data.gouv.fr' }, href: 'https://www.data.gouv.fr/reuses/mapsentor-cartographie-departementale-des-vulnerabilites-des-seniors' },
      { libelle: { fr: 'Le projet Capstone', en: 'The Capstone project' }, href: '/capstone' },
    ],
  },
  {
    id: 'hi-paris-bootcamp',
    type: 'distinction',
    titre: {
      fr: 'Prédire la durée de vie restante des moteurs d’avion',
      en: 'Predicting the remaining useful life of aircraft engines',
    },
    cadre: { fr: 'Data Boot Camp de Hi! PARIS', en: 'Hi! PARIS Data Boot Camp' },
    quand: { fr: 'Août 2025', en: 'August 2025' },
    distinction: { fr: 'Prix de l’approche scientifique', en: 'Best Scientific Approach Award' },
    resume: {
      fr: 'Au Data Boot Camp de Hi! PARIS, cinq jours intensifs en IA et science des données organisés par HEC Paris et l’Institut Polytechnique de Paris, l’équipe a travaillé sur les données de capteurs de moteurs d’avion du jeu NASA C‑MAPSS. À partir de ces séries temporelles, ses modèles estiment la durée de vie restante d’un moteur avant défaillance. Le prix récompense la rigueur et la profondeur de sa méthode.',
      en: 'At the Hi! PARIS Data Boot Camp, five intensive days of AI and data science run by HEC Paris and Institut Polytechnique de Paris, the team worked on aircraft engine sensor data from NASA’s C‑MAPSS dataset. From these time series, its models estimate how long an engine can run before it fails. The award recognises the rigour and depth of its methodology.',
    },
    equipe: [
      { nom: 'Tharushan Uthayakumar', promo: 'CPES26' },
      { nom: 'Raphaël Contri', promo: 'CPES26' },
      { nom: 'Rémi Malapert', promo: 'CPES26' },
      { nom: 'Othmane Nammous', promo: 'CPES26' },
    ],
    couverture: {
      fond: '#fde8ef',
      image: '/assets/realisations/hi-paris.webp',
      ajustement: 'contain',
    },
    liens: [{ libelle: { fr: 'Le Data Boot Camp', en: 'The Data Boot Camp' }, href: 'https://hi-paris.fr/education/databootcamp/' }],
  },
  {
    id: 'bde',
    type: 'association',
    titre: { fr: 'BDE CPES Paris-Saclay', en: 'BDE CPES Paris-Saclay' },
    cadre: { fr: 'Association étudiante, bureau des étudiants', en: 'Student association, student union' },
    quand: { fr: 'Juillet 2024', en: 'July 2024' },
    resume: {
      fr: 'Créé par les étudiants de la première promotion, le bureau des étudiants anime la vie étudiante du CPES Paris-Saclay : week-end d’intégration, sweats de promo, parrainage entre promotions et bien plus encore.',
      en: 'Founded by students of the first cohort, the student union runs student life at the CPES Paris-Saclay: welcome weekend, cohort sweatshirts, a buddy scheme between cohorts and much more.',
    },
    equipe: [
      { nom: 'Lia Biscafé-Park', promo: 'CPES26', role: { fr: 'mandat 2024-2025', en: '2024-2025 term' } },
      { nom: 'Tharushan Uthayakumar', promo: 'CPES26', role: { fr: 'mandat 2024-2025', en: '2024-2025 term' } },
      { nom: 'Sarra Damak', promo: 'CPES27', role: { fr: 'mandat 2026-2027', en: '2026-2027 term' } },
    ],
    couverture: {
      fond: '#70020F',
      image: '/assets/realisations/bde.webp',
      ajustement: 'contain',
    },
    liens: [
      { libelle: { fr: 'LinkedIn du BDE', en: 'BDE LinkedIn' }, href: 'https://www.linkedin.com/company/bde-cpes-paris-saclay' },
      { libelle: { fr: 'Instagram du BDE', en: 'BDE Instagram' }, href: 'https://www.instagram.com/cpes_parissaclay/' },
    ],
  },
];
