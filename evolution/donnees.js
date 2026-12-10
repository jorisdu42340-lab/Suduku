// Données du jeu « Évolution ».
// Pour enrichir le jeu, il suffit d'ajouter des stades à ETAPES : la puissance
// et le prix des mutations se calculent tout seuls selon la profondeur du stade.

// ADN à dépenser pour atteindre un stade, selon sa profondeur dans l'arbre.
const COUTS = [0, 50, 400, 3000, 20000, 150000, 1e6, 8e6, 6e7, 5e8, 5e9];

// Puissance des mutations selon la profondeur du stade qui les apporte.
// clic : ADN gagné par clic ; auto : ADN produit par seconde.
const PUISSANCE = [
  { clic: [1, 15],        auto: [0.5, 25] },
  { clic: [5, 300],       auto: [3, 150] },
  { clic: [25, 2500],     auto: [15, 1500] },
  { clic: [120, 20000],   auto: [80, 12000] },
  { clic: [500, 150000],  auto: [400, 90000] },
  { clic: [700, 6e5],     auto: [1500, 4e5] },
  { clic: [3000, 4e6],    auto: [6000, 2.5e6] },
  { clic: [5000, 1.5e7],  auto: [40000, 3e7] },
  { clic: [40000, 1.5e8], auto: [2e5, 2e8] },
  { clic: [5e5, 3e9],     auto: [1.5e6, 2e9] },
  { clic: [5e6, 5e10],    auto: [1.5e7, 3e10] },
];

// Époques, affichées sur les cartes de choix, dans l'habitat et dans l'arbre.
// (La clé `type` de chaque stade renvoie à l'une d'elles.)
const MILIEUX = {
  prehistoire: { nom: "Préhistoire", emoji: "🦴" },
  antiquite: { nom: "Antiquité", emoji: "🏛️" },
  "moyen-age": { nom: "Moyen Âge", emoji: "🏰" },
  moderne: { nom: "Ère moderne", emoji: "🏭" },
  futur: { nom: "Futur", emoji: "🚀" },
};

// Arbre de l'évolution humaine. Chaque stade indique ses `suivantes` possibles :
// quand il y en a plusieurs, le joueur choisit sa branche.
// Les premières branches suivent les vraies espèces humaines ; ensuite, chaque
// lignée imagine ce qu'elle serait devenue si elle avait traversé l'Histoire.
// `atout` (facultatif) : bonus permanent gagné en choisissant ce stade,
// qui multiplie l'ADN par clic (`clic`) ou par seconde (`auto`).
// `type` : époque (clé de MILIEUX) ; `milieu` : lieu de vie affiché.
// `mutations` : [id, nom, emoji, type] où type vaut "clic" ou "auto".
const ETAPES = [
  // ---- Tronc commun : les premiers pas de l'Homme ----
  { id: "toumai", type: "prehistoire", nom: "Toumaï", emoji: "🐒", milieu: "Forêt du Tchad",
    ciel: "#15803d", sol: "#3f2d1a", decor: ["🌴", "🍃", "🌳"],
    texte: "Il y a 7 millions d'années, en Afrique, un petit primate se redresse. L'aventure humaine commence.",
    suivantes: ["lucy"],
    mutations: [["redressement", "Se redresser", "🧍", "clic"], ["cueillette", "Cueillette de fruits", "🍎", "auto"]] },
  { id: "lucy", type: "prehistoire", nom: "Australopithèque", emoji: "🦧", milieu: "Savane de l'Afar",
    ciel: "#d97706", sol: "#78350f", decor: ["🌾", "🌳", "🦓"],
    texte: "Comme Lucy, tu marches debout dans la savane, il y a 3 millions d'années.",
    suivantes: ["habilis", "paranthrope"],
    mutations: [["bipedie", "Bipédie", "🦶", "clic"], ["racines", "Racines et tubercules", "🥔", "auto"]] },

  // ---- Branche du paranthrope : la voie de la forêt ----
  { id: "paranthrope", type: "prehistoire", nom: "Paranthrope", emoji: "🦍", milieu: "Prairies d'Afrique australe",
    ciel: "#65a30d", sol: "#3f6212", decor: ["🌿", "🌾", "🪨"],
    texte: "Mâchoires puissantes, molaires géantes : tu choisis de vivre en harmonie avec les plantes.",
    atout: { clic: 1.3, texte: "Mâchoires de fer : +30 % d'ADN par clic" },
    suivantes: ["geant-foret"],
    mutations: [["molaires", "Molaires géantes", "🦷", "clic"], ["graines", "Mangeur de graines", "🌰", "auto"]] },
  { id: "geant-foret", type: "prehistoire", nom: "Géant des forêts", emoji: "🌳", milieu: "Forêt tropicale",
    ciel: "#166534", sol: "#14532d", decor: ["🌳", "🍌", "🦜"],
    texte: "Tu as survécu ! Ta famille s'installe au cœur de la grande forêt.",
    suivantes: ["canopee"],
    mutations: [["force-douce", "Force tranquille", "💪", "clic"], ["foret-nourriciere", "Forêt nourricière", "🍌", "auto"]] },
  { id: "canopee", type: "prehistoire", nom: "Peuple de la canopée", emoji: "🌴", milieu: "Cime des arbres",
    ciel: "#22c55e", sol: "#166534", decor: ["🍃", "🦜", "🐒"],
    texte: "Ton peuple vit dans les arbres et connaît chaque plante de la forêt.",
    suivantes: ["jardiniers"],
    mutations: [["lianes", "Ponts de lianes", "🪢", "clic"], ["plantes-medicinales", "Plantes médicinales", "🌿", "auto"]] },
  { id: "jardiniers", type: "prehistoire", nom: "Jardiniers de la forêt", emoji: "🍌", milieu: "Forêt-jardin",
    ciel: "#4ade80", sol: "#15803d", decor: ["🍌", "🥭", "🌺"],
    texte: "Sans couper un arbre, ton peuple transforme la forêt en immense garde-manger.",
    suivantes: ["druides"],
    mutations: [["boutures", "Boutures", "🌱", "clic"], ["arbres-fruitiers", "Arbres fruitiers", "🥭", "auto"]] },
  { id: "druides", type: "antiquite", nom: "Druides", emoji: "🍃", milieu: "Bois sacré",
    ciel: "#4d7c0f", sol: "#365314", decor: ["🌳", "🌕", "🍄"],
    texte: "Tes sages parlent aux arbres et gardent les secrets de la nature.",
    suivantes: ["cites-arbres"],
    mutations: [["gui", "Cueillette du gui", "🌿", "clic"], ["potions", "Potions", "🧪", "auto"]] },
  { id: "cites-arbres", type: "moyen-age", nom: "Cités-arbres", emoji: "🌲", milieu: "Ville dans les branches",
    ciel: "#15803d", sol: "#422006", decor: ["🌲", "🏠", "🏮"],
    texte: "Des villes entières poussent dans les arbres géants, sans abattre une seule branche.",
    suivantes: ["botanistes"],
    mutations: [["greffes", "Greffes vivantes", "✂️", "clic"], ["vergers", "Vergers suspendus", "🍐", "auto"]] },
  { id: "botanistes", type: "moderne", nom: "Botanistes", emoji: "🌿", milieu: "Serres géantes",
    ciel: "#10b981", sol: "#064e3b", decor: ["🌱", "🌺", "🪴"],
    texte: "Tes savants créent des plantes qui nourrissent, soignent et éclairent les villes.",
    suivantes: ["jardin"],
    mutations: [["hybridation", "Hybridation", "🌺", "clic"], ["serres", "Serres solaires", "🏡", "auto"]] },
  { id: "jardin", type: "futur", nom: "Planète-jardin", emoji: "🌍", milieu: "Monde reverdi",
    ciel: "#34d399", sol: "#065f46", decor: ["🌳", "🦋", "🌸"],
    texte: "La Terre tout entière est devenue un jardin où l'Homme et la nature ne font qu'un.",
    suivantes: ["cosmique"],
    mutations: [["symbiose", "Symbiose", "🤝", "clic"], ["photosynthese-humaine", "Peau chlorophyllienne", "☀️", "auto"]] },

  // ---- Le genre Homo ----
  { id: "habilis", type: "prehistoire", nom: "Homo habilis", emoji: "🪨", milieu: "Gorges d'Olduvai",
    ciel: "#ca8a04", sol: "#713f12", decor: ["🪨", "🦴", "🌾"],
    texte: "« L'homme habile » taille les premiers outils de pierre. Ton cerveau grandit.",
    atout: { auto: 1.3, texte: "Outils de pierre : +30 % d'ADN par seconde" },
    suivantes: ["erectus"],
    mutations: [["galets", "Galets taillés", "🪨", "clic"], ["charognard", "Charognard", "🦴", "auto"]] },
  { id: "erectus", type: "prehistoire", nom: "Homo erectus", emoji: "🔥", milieu: "Campement au feu de bois",
    ciel: "#ea580c", sol: "#431407", decor: ["🔥", "🪵", "🌙"],
    texte: "Tu maîtrises le feu et pars à la conquête du monde, bien au-delà de l'Afrique.",
    suivantes: ["sapiens", "neandertal", "floresiensis"],
    mutations: [["biface", "Biface", "🔺", "clic"], ["feu", "Maîtrise du feu", "🔥", "auto"]] },

  // ---- Branche de Néandertal : la voie du froid ----
  { id: "neandertal", type: "prehistoire", nom: "Néandertalien", emoji: "🧔", milieu: "Vallées glaciaires d'Europe",
    ciel: "#64748b", sol: "#e2e8f0", decor: ["🏔️", "❄️", "🌲"],
    texte: "Trapu et robuste, tu affrontes le froid de l'Europe glaciaire.",
    atout: { clic: 1.3, texte: "Force colossale : +30 % d'ADN par clic" },
    suivantes: ["mammouths"],
    mutations: [["epieu", "Épieu", "🗡️", "clic"], ["fourrures", "Vêtements de fourrure", "🧥", "auto"]] },
  { id: "mammouths", type: "prehistoire", nom: "Chasseurs de mammouths", emoji: "🦣", milieu: "Steppe glacée",
    ciel: "#94a3b8", sol: "#cbd5e1", decor: ["🦣", "❄️", "🦴"],
    texte: "Néandertal ne disparaît pas : ton clan règne sur la steppe glacée.",
    suivantes: ["royaume-neiges"],
    mutations: [["chasse-groupe", "Chasse en groupe", "🏹", "clic"], ["huttes-os", "Huttes en os", "🛖", "auto"]] },
  { id: "royaume-neiges", type: "antiquite", nom: "Royaume des neiges", emoji: "🏔️", milieu: "Montagnes enneigées",
    ciel: "#7dd3fc", sol: "#f1f5f9", decor: ["🏔️", "⛺", "❄️"],
    texte: "Tes villes de pierre et de glace s'accrochent aux montagnes.",
    suivantes: ["forgerons"],
    mutations: [["traineaux", "Traîneaux", "🛷", "clic"], ["greniers-glace", "Greniers de glace", "🧊", "auto"]] },
  { id: "forgerons", type: "moyen-age", nom: "Forgerons du Nord", emoji: "⚒️", milieu: "Forges des fjords",
    ciel: "#475569", sol: "#1e293b", decor: ["⚒️", "🔥", "🛡️"],
    texte: "Tes forges brûlent jour et nuit : personne ne travaille le métal comme ton peuple.",
    suivantes: ["cites-banquise"],
    mutations: [["marteau", "Marteau de forge", "🔨", "clic"], ["mines", "Mines de fer", "⛏️", "auto"]] },
  { id: "cites-banquise", type: "moderne", nom: "Cités de la banquise", emoji: "🧊", milieu: "Pôle Nord",
    ciel: "#38bdf8", sol: "#e0f2fe", decor: ["🧊", "🐻‍❄️", "🏭"],
    texte: "Tes ingénieurs bâtissent des villes chauffées au cœur des glaces éternelles.",
    suivantes: ["colons-mars"],
    mutations: [["brise-glace", "Brise-glace", "🚢", "clic"], ["geothermie", "Géothermie", "♨️", "auto"]] },
  { id: "colons-mars", type: "futur", nom: "Colons de Mars", emoji: "🔴", milieu: "Planète rouge",
    ciel: "#b91c1c", sol: "#7f1d1d", decor: ["🪐", "⛰️", "🛰️"],
    texte: "Habitué aux mondes hostiles, ton peuple s'installe sur Mars.",
    suivantes: ["cosmique"],
    mutations: [["domes", "Dômes pressurisés", "🫧", "clic"], ["terraformation", "Terraformation", "🌋", "auto"]] },

  // ---- Branche de l'homme de Florès : la voie des mers ----
  { id: "floresiensis", type: "prehistoire", nom: "Homme de Florès", emoji: "🧝", milieu: "Île de Florès",
    ciel: "#0891b2", sol: "#166534", decor: ["🏝️", "🌊", "🦎"],
    texte: "Petit par la taille, grand par l'audace : tu vis sur une île d'Indonésie.",
    atout: { auto: 1.3, texte: "Débrouillard : +30 % d'ADN par seconde" },
    suivantes: ["pirogues"],
    mutations: [["agilite", "Agilité", "🤸", "clic"], ["peche", "Pêche à pied", "🦀", "auto"]] },
  { id: "pirogues", type: "prehistoire", nom: "Peuple des pirogues", emoji: "🛶", milieu: "Archipels",
    ciel: "#06b6d4", sol: "#0e7490", decor: ["🛶", "🐟", "🌊"],
    texte: "Ton peuple creuse des troncs et saute d'île en île.",
    suivantes: ["navigateurs"],
    mutations: [["pagaies", "Pagaies", "🛶", "clic"], ["filets", "Filets de pêche", "🕸️", "auto"]] },
  { id: "navigateurs", type: "antiquite", nom: "Navigateurs des étoiles", emoji: "⭐", milieu: "Grand océan",
    ciel: "#1e40af", sol: "#0c4a6e", decor: ["⭐", "🌊", "🌙"],
    texte: "Guidés par les étoiles, tes marins traversent des océans entiers.",
    suivantes: ["royaume-iles"],
    mutations: [["voiles", "Voiles tressées", "⛵", "clic"], ["cartes-etoiles", "Cartes des étoiles", "🗺️", "auto"]] },
  { id: "royaume-iles", type: "moyen-age", nom: "Royaume des îles", emoji: "🏝️", milieu: "Mille îles",
    ciel: "#0ea5e9", sol: "#a16207", decor: ["🏝️", "🐚", "🥥"],
    texte: "Mille îles réunies sous une seule couronne de coquillages.",
    suivantes: ["cites-flottantes"],
    mutations: [["conques", "Conques d'appel", "🐚", "clic"], ["perles", "Perles", "🦪", "auto"]] },
  { id: "cites-flottantes", type: "moderne", nom: "Cités flottantes", emoji: "🛳️", milieu: "Pleine mer",
    ciel: "#0284c7", sol: "#075985", decor: ["🛳️", "⚓", "🌊"],
    texte: "Tes villes flottent sur l'océan et suivent les courants.",
    suivantes: ["oceanautes"],
    mutations: [["helices", "Hélices", "⚙️", "clic"], ["energie-marees", "Énergie des marées", "🌊", "auto"]] },
  { id: "oceanautes", type: "futur", nom: "Océanautes", emoji: "🤿", milieu: "Cités des abysses",
    ciel: "#1e3a8a", sol: "#020617", decor: ["🐙", "🫧", "💡"],
    texte: "Ton peuple vit désormais sous les mers et explore les abysses.",
    suivantes: ["cosmique"],
    mutations: [["branchies-artificielles", "Branchies artificielles", "🫧", "clic"], ["fermes-algues", "Fermes d'algues", "🌿", "auto"]] },

  // ---- Homo sapiens ----
  { id: "sapiens", type: "prehistoire", nom: "Homo sapiens", emoji: "🧑", milieu: "Grotte ornée",
    ciel: "#9a3412", sol: "#431407", decor: ["🎨", "🖐️", "🦬"],
    texte: "Tu parles, tu peins les parois des grottes, tu racontes des histoires. Te voilà Homo sapiens !",
    atout: { auto: 1.3, texte: "Langage : +30 % d'ADN par seconde" },
    suivantes: ["paysans", "nomades"],
    mutations: [["propulseur", "Propulseur", "🏹", "clic"], ["peintures", "Peintures rupestres", "🎨", "auto"]] },

  // ---- Les premiers paysans ----
  { id: "paysans", type: "prehistoire", nom: "Premiers paysans", emoji: "🌾", milieu: "Croissant fertile",
    ciel: "#eab308", sol: "#854d0e", decor: ["🌾", "🐑", "🛖"],
    texte: "Tu sèmes, tu récoltes, tu élèves des animaux : les premiers villages apparaissent.",
    atout: { auto: 1.3, texte: "Récoltes : +30 % d'ADN par seconde" },
    suivantes: ["batisseurs", "philosophes"],
    mutations: [["faucille", "Faucille", "🌙", "clic"], ["elevage", "Élevage", "🐑", "auto"]] },

  // ---- Branche des bâtisseurs ----
  { id: "batisseurs", type: "antiquite", nom: "Bâtisseurs de pyramides", emoji: "🔺", milieu: "Vallée du Nil",
    ciel: "#f59e0b", sol: "#92400e", decor: ["🔺", "🐪", "☀️"],
    texte: "Pierre après pierre, tu élèves des monuments qui défieront les millénaires.",
    atout: { clic: 1.3, texte: "Grands chantiers : +30 % d'ADN par clic" },
    suivantes: ["cathedrales"],
    mutations: [["leviers", "Leviers", "🪵", "clic"], ["irrigation", "Irrigation", "💧", "auto"]] },
  { id: "cathedrales", type: "moyen-age", nom: "Bâtisseurs de cathédrales", emoji: "⛪", milieu: "Ville fortifiée",
    ciel: "#6366f1", sol: "#312e81", decor: ["⛪", "🏰", "🔔"],
    texte: "Tes artisans dressent des voûtes vertigineuses et des vitraux de lumière.",
    suivantes: ["industrie"],
    mutations: [["voutes", "Voûtes gothiques", "🏛️", "clic"], ["moulins", "Moulins à vent", "🌬️", "auto"]] },
  { id: "industrie", type: "moderne", nom: "Révolution industrielle", emoji: "🏭", milieu: "Ville ouvrière",
    ciel: "#57534e", sol: "#292524", decor: ["🏭", "🚂", "⚙️"],
    texte: "La machine à vapeur change tout : usines, trains et grandes villes.",
    suivantes: ["megapoles"],
    mutations: [["vapeur", "Machine à vapeur", "🚂", "clic"], ["usines", "Usines", "🏭", "auto"]] },
  { id: "megapoles", type: "futur", nom: "Mégapoles du futur", emoji: "🌆", milieu: "Ville-monde",
    ciel: "#7c3aed", sol: "#1e1b4b", decor: ["🏙️", "🚁", "💡"],
    texte: "Des tours de verre touchent les nuages et des voitures volantes les traversent.",
    suivantes: ["cosmique"],
    mutations: [["voitures-volantes", "Voitures volantes", "🚁", "clic"], ["fusion", "Fusion nucléaire", "⚛️", "auto"]] },

  // ---- Branche des penseurs ----
  { id: "philosophes", type: "antiquite", nom: "Philosophes", emoji: "📜", milieu: "Agora d'Athènes",
    ciel: "#0ea5e9", sol: "#e7e5e4", decor: ["🏛️", "📜", "🫒"],
    texte: "L'écriture est née : tes sages débattent de l'univers et de la vérité.",
    atout: { auto: 1.3, texte: "Écriture : +30 % d'ADN par seconde" },
    suivantes: ["savants"],
    mutations: [["debats", "Débats", "🗣️", "clic"], ["ecoles", "Écoles", "🏫", "auto"]] },
  { id: "savants", type: "moyen-age", nom: "Savants et copistes", emoji: "📚", milieu: "Grande bibliothèque",
    ciel: "#a16207", sol: "#422006", decor: ["📚", "🕯️", "🪶"],
    texte: "Tes savants recopient, traduisent et inventent : l'algèbre, l'astronomie, la médecine…",
    suivantes: ["scientifiques"],
    mutations: [["astrolabe", "Astrolabe", "🧭", "clic"], ["imprimerie", "Imprimerie", "📰", "auto"]] },
  { id: "scientifiques", type: "moderne", nom: "Scientifiques", emoji: "🔬", milieu: "Laboratoire",
    ciel: "#0d9488", sol: "#134e4a", decor: ["🔬", "🧪", "💡"],
    texte: "Électricité, vaccins, ordinateurs : la science transforme le monde.",
    suivantes: ["ia"],
    mutations: [["experiences", "Expériences", "⚗️", "clic"], ["electricite", "Électricité", "💡", "auto"]] },
  { id: "ia", type: "futur", nom: "Humanité numérique", emoji: "🤖", milieu: "Réseau mondial",
    ciel: "#2563eb", sol: "#0f172a", decor: ["💻", "📡", "🧠"],
    texte: "Ton esprit fusionne avec les machines : tu penses à la vitesse de la lumière.",
    suivantes: ["cosmique"],
    mutations: [["implants", "Implants cérébraux", "🧠", "clic"], ["intelligence-artificielle", "Intelligence artificielle", "🤖", "auto"]] },

  // ---- Branche des nomades ----
  { id: "nomades", type: "prehistoire", nom: "Cavaliers des steppes", emoji: "🐎", milieu: "Grande steppe",
    ciel: "#84cc16", sol: "#a16207", decor: ["🐎", "⛺", "🌾"],
    texte: "Tu domptes le cheval et parcours la steppe à toute allure.",
    atout: { clic: 1.3, texte: "Galop : +30 % d'ADN par clic" },
    suivantes: ["marchands"],
    mutations: [["cheval", "Domestication du cheval", "🐎", "clic"], ["yourtes", "Yourtes", "⛺", "auto"]] },
  { id: "marchands", type: "antiquite", nom: "Marchands de la route de la soie", emoji: "🐫", milieu: "Caravansérail",
    ciel: "#f97316", sol: "#7c2d12", decor: ["🐫", "🏜️", "🧵"],
    texte: "Tes caravanes relient l'Orient et l'Occident : soie, épices et idées voyagent.",
    suivantes: ["explorateurs"],
    mutations: [["monnaie", "Monnaie", "🪙", "clic"], ["caravanes", "Caravanes", "🐫", "auto"]] },
  { id: "explorateurs", type: "moyen-age", nom: "Grands explorateurs", emoji: "⛵", milieu: "Caravelle",
    ciel: "#0369a1", sol: "#082f49", decor: ["⛵", "🗺️", "🧭"],
    texte: "Boussole en main, tu pars découvrir les terres au-delà de l'horizon.",
    suivantes: ["aviateurs"],
    mutations: [["boussole", "Boussole", "🧭", "clic"], ["comptoirs", "Comptoirs", "🏪", "auto"]] },
  { id: "aviateurs", type: "moderne", nom: "Aviateurs", emoji: "✈️", milieu: "Ciel ouvert",
    ciel: "#38bdf8", sol: "#e0f2fe", decor: ["✈️", "☁️", "🎈"],
    texte: "L'Homme vole enfin ! Tu fais le tour du monde en quelques heures.",
    suivantes: ["astronautes"],
    mutations: [["helices-avion", "Hélices", "🛩️", "clic"], ["lignes-aeriennes", "Lignes aériennes", "🛫", "auto"]] },
  { id: "astronautes", type: "futur", nom: "Astronautes", emoji: "🧑‍🚀", milieu: "Station spatiale",
    ciel: "#312e81", sol: "#0f172a", decor: ["🛰️", "🌍", "⭐"],
    texte: "Tu as marché sur la Lune. Prochaine étape : les étoiles.",
    suivantes: ["cosmique"],
    mutations: [["fusees", "Fusées", "🚀", "clic"], ["panneaux-solaires", "Panneaux solaires", "🔆", "auto"]] },

  // ---- Toutes les branches se rejoignent ----
  { id: "cosmique", type: "futur", nom: "Être cosmique", emoji: "🌌", milieu: "Espace infini",
    ciel: "#1e1b4b", sol: "#020617", decor: ["⭐", "🪐", "☄️"],
    texte: "L'Homme n'a plus besoin de corps. Il est devenu l'univers qui se contemple lui-même.",
    suivantes: [],
    mutations: [["gravite", "Maîtrise de la gravité", "🕳️", "clic"], ["energie-stellaire", "Énergie stellaire", "⭐", "auto"]] },
];

// Événements aléatoires. Ils surviennent de temps en temps, selon la profondeur
// atteinte (`profondeurMin` / `profondeurMax`, à partir de 0 pour la cellule).
//
// Un effet peut contenir :
//   clic, auto : multiplicateurs temporaires de l'ADN par clic / par seconde
//   duree      : durée de ces multiplicateurs, en secondes
//   perte      : part de l'ADN actuel perdue (0.3 = 30 %)
//   gain       : ADN gagné, en secondes de production
//   texte      : ce qui est raconté au joueur
// `variantes` remplace l'effet selon les stades de la lignée : c'est le stade
// le plus récent du chemin qui l'emporte (par ex. « oiseau » avant « dinosaure »).
// `defi` (facultatif) : le joueur doit cliquer `clics` fois en `secondes` secondes ;
// s'il y arrive, il obtient `reussite`, sinon l'effet (ou sa variante) s'applique.
// `teinte` colore l'habitat et `particules` y fait tomber un emoji pendant l'effet.
const EVENEMENTS = [
  { id: "meteorite", nom: "Météorite", emoji: "☄️", profondeurMin: 4, teinte: "impact", particules: "🌑",
    annonce: "Une météorite fonce vers la Terre ! Clique dessus pour la dévier.",
    defi: { clics: 10, secondes: 8 },
    reussite: { gain: 30, texte: "Météorite déviée ! Ses fragments riches en métaux te rapportent de l'ADN." },
    effet: { perte: 0.3, auto: 0.5, duree: 60, texte: "Impact ! Un hiver d'impact s'installe : production ×0,5." },
    variantes: {
      philosophes: { perte: 0.15, auto: 0.8, duree: 45, texte: "Tes astronomes l'avaient prévue : la population s'est mise à l'abri." },
      astronautes: { gain: 60, texte: "Tes fusées pulvérisent la météorite en plein vol et rapportent ses métaux précieux !" },
      neandertal: { perte: 0.2, auto: 0.7, duree: 45, texte: "Habitué aux hivers sans fin, ton peuple encaisse le choc." },
      floresiensis: { perte: 0.5, auto: 0.5, duree: 60, texte: "Un raz-de-marée frappe tes îles de plein fouet…" },
      canopee: { perte: 0.15, auto: 0.8, duree: 45, texte: "La forêt amortit le souffle : tes arbres te protègent." },
    } },
  { id: "glaciation", nom: "Ère glaciaire", emoji: "🧊", profondeurMin: 3, teinte: "glace", particules: "❄️",
    annonce: "Le climat se refroidit : une ère glaciaire commence.",
    effet: { auto: 0.6, duree: 90, texte: "Le froid ralentit ta production : ×0,6." },
    variantes: {
      neandertal: { auto: 1.5, duree: 90, texte: "Ton corps trapu garde la chaleur : production +50 % pendant que les autres grelottent !" },
      floresiensis: { texte: "Sous les tropiques, le froid n'arrive pas jusqu'à ton île : rien ne change." },
      industrie: { texte: "Le chauffage de tes villes tourne à plein régime : aucun effet." },
      scientifiques: { texte: "Le chauffage de tes villes tourne à plein régime : aucun effet." },
      nomades: { auto: 0.8, duree: 60, texte: "Tu pousses tes troupeaux vers le sud : production ×0,8 seulement." },
    } },
  { id: "eruption", nom: "Éruption volcanique", emoji: "🌋", profondeurMin: 2, teinte: "volcan", particules: "🪨",
    annonce: "Un volcan se réveille et crache ses cendres.",
    effet: { auto: 0.5, duree: 40, texte: "Les cendres voilent le soleil : production ×0,5." },
    variantes: {
      erectus: { auto: 1.2, duree: 40, texte: "Tu rapportes des braises du volcan pour ton foyer : production +20 %." },
      forgerons: { auto: 2, clic: 2, duree: 40, texte: "La lave alimente tes forges ! Tous tes gains doublent." },
      floresiensis: { perte: 0.2, auto: 0.5, duree: 40, texte: "Ton île est volcanique : il faut fuir en pirogue !" },
      "cites-banquise": { auto: 1.5, duree: 40, texte: "Tes centrales géothermiques s'emballent : production +50 %." },
    } },
  { id: "pluie", nom: "Saison des pluies", emoji: "🌧️", profondeurMin: 0, teinte: "pluie", particules: "💧",
    annonce: "De douces pluies tombent sur le monde.",
    effet: { auto: 2, duree: 30, texte: "La nature foisonne : production ×2." },
    variantes: {
      paysans: { auto: 3, duree: 30, texte: "Tes champs débordent de récoltes : production ×3 !" },
      paranthrope: { auto: 2.5, duree: 30, texte: "La forêt donne mille fruits : production ×2,5 !" },
      marchands: { auto: 1.2, duree: 30, texte: "Les caravanes s'embourbent un peu : production +20 % seulement." },
    } },
  { id: "diversite", nom: "Bouillonnement d'idées", emoji: "💡", profondeurMin: 1, profondeurMax: 3, particules: "✨",
    annonce: "Les idées fusent : chacun invente quelque chose !",
    effet: { clic: 3, duree: 30, texte: "Chaque clic rapporte ×3." } },
  { id: "eclipse", nom: "Éclipse", emoji: "🌑", profondeurMin: 0, teinte: "nuit",
    annonce: "La lune cache le soleil. Tout devient silencieux…",
    effet: { auto: 0.5, clic: 2, duree: 20, texte: "Production ×0,5 mais clics ×2 : à toi de jouer !" },
    variantes: {
      philosophes: { auto: 1.5, duree: 20, texte: "Tes savants l'avaient calculée : grande fête sur l'agora, production +50 % !" },
    } },
  { id: "epidemie", nom: "Épidémie", emoji: "🤒", profondeurMin: 5, teinte: "maladie",
    annonce: "Une épidémie se propage. Clique sur l'ADN pour développer des anticorps !",
    defi: { clics: 15, secondes: 10, emoji: "🧬" },
    reussite: { clic: 1.5, duree: 60, texte: "Anticorps développés ! Ton peuple en sort plus fort : clics +50 %." },
    effet: { auto: 0.6, duree: 60, texte: "La maladie affaiblit ton peuple : production ×0,6." },
    variantes: {
      cathedrales: { perte: 0.2, auto: 0.4, duree: 60, texte: "La peste noire ravage tes villes surpeuplées : production ×0,4." },
      nomades: { auto: 0.9, duree: 30, texte: "Tu lèves le camp pour fuir la maladie : production ×0,9." },
      scientifiques: { texte: "Tes vaccins arrêtent l'épidémie avant qu'elle ne commence." },
      ia: { texte: "Tes nanorobots détruisent le virus en un instant." },
      druides: { auto: 0.9, duree: 30, texte: "Les potions de tes druides soignent la plupart des malades : production ×0,9." },
    } },
  { id: "tempete-solaire", nom: "Tempête solaire", emoji: "🌞", profondeurMin: 8, teinte: "aurore",
    annonce: "Une éruption du Soleil bombarde la Terre de particules.",
    effet: { auto: 1.5, duree: 40, texte: "Des aurores magnifiques et une énergie abondante : production +50 %." },
    variantes: {
      ia: { auto: 0.3, duree: 40, texte: "Tes circuits grillent ! Production ×0,3 le temps des réparations." },
      megapoles: { auto: 0.5, duree: 40, texte: "Panne géante dans tes mégapoles : production ×0,5." },
      astronautes: { auto: 2.5, duree: 40, texte: "Tes panneaux solaires tournent à plein : production ×2,5 !" },
      jardin: { auto: 2, duree: 40, texte: "Plus de lumière, plus de photosynthèse : production ×2 !" },
    } },
  { id: "comete", nom: "Comète porteuse de vie", emoji: "🌠", profondeurMin: 7,
    annonce: "Une comète frôle la Terre et sème des molécules organiques.",
    effet: { gain: 120, texte: "Tu récoltes l'équivalent de 2 minutes de production !" } },
];

// Succès à débloquer. Chacun ajoute +2 % à tous les gains, pour toujours
// (ils sont conservés après une extinction).
// `test` reçoit un résumé de la progression :
//   clics, adn        : clics et ADN récoltés depuis le tout début (toutes parties)
//   parSeconde        : production actuelle
//   profondeur, stade : stade atteint dans la partie en cours (0 = Toumaï)
//   chemin            : identifiants des stades traversés dans la partie en cours
//   mutations         : mutations achetées dans la partie ; maxMutation : record sur une seule
//   decouvertes       : étapes découvertes ; sommets : lignées menées jusqu'à l'Être cosmique
//   evenements        : types d'événements vécus ; meteorites : météorites déviées ; bonus : ✨ attrapés
//   extinctions       : extinctions provoquées ; fossiles : fossiles accumulés
//   menaces           : dangers repoussés (mode difficile)
//   fait(x)           : vrai si x est arrivé. Pour un événement : "id:reussite" (défi gagné)
//                       ou "id:stade" (variante subie, par ex. "glaciation:neandertal")
// `secret: true` cache le succès tant qu'il n'est pas débloqué.
const SUCCES = [
  { id: "premier-pas", nom: "Premiers pas", emoji: "🐒", description: "Clique une première fois sur ton ancêtre.", test: (s) => s.clics >= 1 },
  { id: "cent-clics", nom: "Ça chatouille", emoji: "👆", description: "Clique 100 fois.", test: (s) => s.clics >= 100 },
  { id: "mille-clics", nom: "Doigt de fer", emoji: "🖱️", description: "Clique 1 000 fois.", test: (s) => s.clics >= 1000 },
  { id: "dix-mille-clics", nom: "Infatigable", emoji: "🦾", description: "Clique 10 000 fois.", test: (s) => s.clics >= 10000 },
  { id: "adn-1k", nom: "Double hélice", emoji: "🧬", description: "Récolte 1 000 ADN au total.", test: (s) => s.adn >= 1e3 },
  { id: "adn-1m", nom: "Laboratoire vivant", emoji: "🧪", description: "Récolte 1 million d'ADN au total.", test: (s) => s.adn >= 1e6 },
  { id: "adn-1md", nom: "Génome géant", emoji: "🧫", description: "Récolte 1 milliard d'ADN au total.", test: (s) => s.adn >= 1e9 },
  { id: "adn-1bn", nom: "Code de l'univers", emoji: "💫", description: "Récolte 1 billion d'ADN au total.", test: (s) => s.adn >= 1e12 },
  { id: "prod-100", nom: "Petite tribu", emoji: "⚙️", description: "Produis 100 ADN par seconde.", test: (s) => s.parSeconde >= 100 },
  { id: "prod-1m", nom: "Grande civilisation", emoji: "🏭", description: "Produis 1 million d'ADN par seconde.", test: (s) => s.parSeconde >= 1e6 },
  { id: "mutant", nom: "Premier progrès", emoji: "🌀", description: "Achète ta première mutation.", test: (s) => s.mutations >= 1 },
  { id: "patchwork", nom: "Touche-à-tout", emoji: "🧩", description: "Achète 50 mutations dans une même partie.", test: (s) => s.mutations >= 50 },
  { id: "specialiste", nom: "Spécialiste", emoji: "🎯", description: "Possède 25 exemplaires d'une même mutation.", test: (s) => s.maxMutation >= 25 },
  { id: "croisee", nom: "À la croisée des chemins", emoji: "🔀", description: "Choisis ta première branche.", test: (s) => s.profondeur >= 2 },
  { id: "stade-5", nom: "Ça grandit", emoji: "📈", description: "Atteins le stade 5.", test: (s) => s.profondeur >= 4 },
  { id: "cosmique", nom: "Transcendance", emoji: "🌌", description: "Deviens un Être cosmique.", test: (s) => s.stade === "cosmique" },
  { id: "deux-lignees", nom: "Une autre voie", emoji: "🛤️", description: "Atteins l'Être cosmique par 2 lignées différentes.", test: (s) => s.sommets >= 2 },
  { id: "quatre-lignees", nom: "Toutes les voies mènent aux étoiles", emoji: "👑", description: "Atteins l'Être cosmique par 4 lignées différentes.", test: (s) => s.sommets >= 4 },
  { id: "six-lignees", nom: "Maître de l'histoire humaine", emoji: "🌐", description: "Atteins l'Être cosmique par les 6 lignées.", test: (s) => s.sommets >= 6 },
  { id: "survivant", nom: "Survivant", emoji: "💀", description: "Deviens un Être cosmique en mode difficile.", test: (s) => s.fait("cosmique-difficile") },
  { id: "chasseur", nom: "Protecteur", emoji: "🛡️", description: "Repousse 20 dangers en mode difficile.", test: (s) => s.menaces >= 20 },
  { id: "homo-sapiens", nom: "Homme sage", emoji: "🧑", description: "Deviens Homo sapiens.", test: (s) => s.chemin.includes("sapiens") },
  { id: "autre-humanite", nom: "Une autre humanité", emoji: "🧔", description: "Atteins le stade 6 avec une autre espèce humaine que sapiens.", test: (s) => s.profondeur >= 5 && !s.chemin.includes("sapiens") },
  { id: "main-verte", nom: "Main verte", emoji: "🌻", secret: true, description: "Deviens la Planète-jardin.", test: (s) => s.stade === "jardin" },
  { id: "naturaliste", nom: "Anthropologue", emoji: "📖", description: "Découvre 15 étapes de l'évolution.", test: (s) => s.decouvertes >= 15 },
  { id: "arbre-complet", nom: "Mémoire de l'humanité", emoji: "🌳", description: "Découvre toutes les étapes.", test: (s) => s.decouvertes >= ETAPES.length },
  { id: "premier-evenement", nom: "Ça secoue", emoji: "🌦️", description: "Vis ton premier événement.", test: (s) => s.evenements >= 1 },
  { id: "tous-evenements", nom: "Témoin de l'histoire", emoji: "📜", description: "Vis tous les types d'événements.", test: (s) => s.evenements >= EVENEMENTS.length },
  { id: "bouclier", nom: "Bouclier planétaire", emoji: "🛡️", description: "Dévie une météorite.", test: (s) => s.meteorites >= 1 },
  { id: "gardien", nom: "Gardien du ciel", emoji: "🚀", description: "Dévie 5 météorites.", test: (s) => s.meteorites >= 5 },
  { id: "immunite", nom: "Immunité", emoji: "💉", description: "Vaincs une épidémie grâce aux anticorps.", test: (s) => s.fait("epidemie:reussite") },
  { id: "etincelles", nom: "Chasseur d'étincelles", emoji: "✨", description: "Attrape 10 bonus ✨.", test: (s) => s.bonus >= 10 },
  { id: "eternel-retour", nom: "Éternel retour", emoji: "🔄", description: "Provoque une extinction après être devenu un Être cosmique.", test: (s) => s.fait("renaissance") },
  { id: "grande-extinction", nom: "Grande extinction", emoji: "🌋", description: "Provoque ta première extinction.", test: (s) => s.extinctions >= 1 },
  { id: "cycle", nom: "Le cycle de la vie", emoji: "♻️", description: "Provoque 5 extinctions.", test: (s) => s.extinctions >= 5 },
  { id: "paleontologue", nom: "Paléontologue", emoji: "🦴", description: "Accumule 100 fossiles.", test: (s) => s.fossiles >= 100 },
  { id: "extinction", nom: "L'âge de glace", emoji: "🦣", secret: true, description: "Profite d'une ère glaciaire en étant Néandertalien.", test: (s) => s.fait("glaciation:neandertal") },
  { id: "opportuniste", nom: "Armageddon", emoji: "🚀", secret: true, description: "Pulvérise une météorite avec tes astronautes.", test: (s) => s.fait("meteorite:astronautes") },
  { id: "court-circuit", nom: "Court-circuit", emoji: "⚡", secret: true, description: "Subis une tempête solaire en étant une humanité numérique.", test: (s) => s.fait("tempete-solaire:ia") },
  { id: "peste", nom: "Peste noire", emoji: "🐀", secret: true, description: "Subis une épidémie au temps des cathédrales.", test: (s) => s.fait("epidemie:cathedrales") },
  { id: "frenesie", nom: "Frénésie", emoji: "🔥", secret: true, description: "Clique 15 fois en moins de 2 secondes.", test: (s) => s.fait("frenesie") },
  { id: "sieste", nom: "Pendant ton sommeil", emoji: "💤", secret: true, description: "Récolte de l'ADN pendant ton absence.", test: (s) => s.fait("absence") },
];

// Mode difficile : dangers qui menacent ton peuple pendant un temps limité.
// Un danger « général » ou propre à l'époque du stade actuel est tiré au hasard.
const MENACES = {
  tous: [["Famine", "🥀"], ["Maladie", "🤒"]],
  prehistoire: [["Tigre à dents de sabre", "🐅"], ["Ours des cavernes", "🐻"]],
  antiquite: [["Barbares", "🏹"]],
  "moyen-age": [["Brigands", "🗡️"], ["Rats porteurs de peste", "🐀"]],
  moderne: [["Pollution", "🌫️"]],
  futur: [["IA rebelle", "👾"]],
};
