window.SITE = {
  name: "Aurèle Manelfe",
  linkedin: "https://www.linkedin.com/in/aur%C3%A8le-manelfe-58170a209/",
  cv: { en: "CV_Aurele_MANELFE_EN.pdf", fr: "CV_Aurele_MANELFE_FR.pdf" },

  ui: {
    en: {
      role: "Level designer", resume: "Resume (PDF)", about: "About me", list: "All projects", open: "Open the project",
      hint: "Click a photo, or follow the red path", back: "Back to the map", next: "Next project", close: "Close",
      myRole: "My role", docs: "Documents", gallery: "Screenshots", fig: "Fig.", video: "Gameplay video", play: "Play on itch.io",
      roleH: "Role", features: "Key features", controls: "Controls", contact: "Contact", contactLine: "Want to build something together? Write to me.",
      aboutLine: "Who I am, where I've worked and what I use.", experience: "Experience", tools: "Tools",
      level: "Level design", game: "Game design", code: "Programming",
      missing: "too large for this online preview, kept in the site folder", lang: "Français",
      follow: "Follow the path", notes: "Designer notes", lgGold: "Golden path (my route)", lgSide: "Side path (optional)", legend: "Legend",
      lgSeen: "Visited", lgNote: "Designer note: why it's built so", side: "Side path · optional", nextStop: "Next stop",
      backPath: "Back to the path", begin: "Start the path", startLine: "This is where the visit begins. The red path takes you through my best work, in the order I'd show it to you in person.",
      exitTag: "Exit", note: "Designer note", nextNote: "Next note", you: "You are here", home: "Home",
      stop: (i, n) => `Stop ${i} of ${n} on the golden path`, done: "You've reached the exit. Thanks for walking the path!"
    },
    fr: {
      role: "Level designer", resume: "CV (PDF)", about: "À propos", list: "Tous les projets", open: "Ouvrir le projet",
      hint: "Cliquez sur une photo, ou suivez le chemin rouge", back: "Retour à la carte", next: "Projet suivant", close: "Fermer",
      myRole: "Mon rôle", docs: "Documents", gallery: "Captures", fig: "Fig.", video: "Vidéo de gameplay", play: "Jouer sur itch.io",
      roleH: "Rôle", features: "Points clés", controls: "Contrôles", contact: "Contact", contactLine: "Envie de construire quelque chose ensemble ? Écrivez-moi.",
      aboutLine: "Qui je suis, où j'ai travaillé et ce que j'utilise.", experience: "Expérience", tools: "Outils",
      level: "Level design", game: "Game design", code: "Programmation",
      missing: "trop lourd pour cet aperçu en ligne, gardé dans le dossier du site", lang: "English",
      follow: "Suivre le chemin", notes: "Notes de design", lgGold: "Chemin principal (mon parcours)", lgSide: "Chemin secondaire (optionnel)", legend: "Légende",
      lgSeen: "Déjà visité", lgNote: "Note de design : le pourquoi", side: "Chemin secondaire · optionnel", nextStop: "Étape suivante",
      backPath: "Retour au chemin", begin: "Commencer le chemin", startLine: "C'est ici que la visite commence. Le chemin rouge vous fait découvrir mes meilleurs projets, dans l'ordre où je vous les montrerais en personne.",
      exitTag: "Sortie", note: "Note de design", nextNote: "Note suivante", you: "Vous êtes ici", home: "Chez moi",
      stop: (i, n) => `Étape ${i} sur ${n} du chemin principal`, done: "Vous êtes arrivé à la sortie. Merci d'avoir suivi le chemin !"
    }
  },

  islands: [
    { id: "level", name: { en: "Level design", fr: "Level design" }, color: "#6fa35a", seed: 4,
      land: [505, 530, 440, 390], tall: [380, 1000, 360, 520],
      spots: [
        ["tdf-pcm-2023", -0.15, 0.62, { en: "TDF & PCM 2023" }, [0.42, -0.55]],
        ["styx-canyon", -0.6, 0.15, { en: "Styx: canyon", fr: "Styx : canyon" }, [-0.45, -0.4]],
        ["pushback", -0.45, -0.45, { en: "Pushback" }, [0.42, -0.05]],
        ["magical-removal", 0.2, -0.5, { en: "Magical Removal" }, [-0.45, 0.25]],
        ["styx-buildings", 0.05, 0.12, { en: "Styx: buildings", fr: "Styx : bâtiments" }, [0.45, 0.3]],
        ["castle", 0.65, -0.05, { en: "Castle", fr: "Château" }, [0.4, 0.72]]
      ] },
    { id: "game", name: { en: "Game design & code", fr: "Game design & code" }, color: "#e0874a", seed: 9,
      land: [1290, 400, 290, 310], tall: [380, 1880, 360, 330],
      spots: [
        ["neon-skyline", 0.42, -0.38, { en: "Neon Skyline" }, [0.42, -0.4]],
        ["despair-skies", -0.42, -0.36, { en: "Despair Skies" }, [-0.42, -0.4]],
        ["crazy-factory", -0.4, 0.44, { en: "Crazy Factory" }, [-0.42, 0.42]],
        ["80s-fever", 0.42, 0.42, { en: "80's Fever" }, [0.42, 0.42]]
      ] },
    { id: "home", name: { en: "Home", fr: "Chez moi" }, color: "#d9768b", seed: 2,
      land: [1215, 870, 230, 100], tall: [380, 250, 300, 110],
      spots: [["start", -0.45, 0, { en: "Start", fr: "Départ" }], ["about", 0.45, -0.05, { en: "About me", fr: "À propos" }]] },
    { id: "lighthouse", name: { en: "" }, color: "#e5c15b", seed: 6,
      land: [1525, 742, 70, 55], tall: [380, 2340, 120, 70],
      spots: [["contact", 0, 0.1, { en: "Contact" }]] }
  ],

  route: {
    main: ["start", "tdf-pcm-2023", "styx-canyon", "pushback", "magical-removal", "despair-skies", "contact"],
    side: [["start", "about"], ["magical-removal", "styx-buildings"], ["magical-removal", "castle"],
      ["despair-skies", "neon-skyline"], ["neon-skyline", "80s-fever"], ["80s-fever", "crazy-factory"], ["crazy-factory", "despair-skies"]],
    via: {
      "start>tdf-pcm-2023": { kind: "boat", land: [[1035, 850], [930, 832], [845, 778]], tall: [[300, 350], [420, 428], [520, 530]] },
      "magical-removal>despair-skies": { kind: "bridge", land: [[858, 300], [1018, 296]], tall: [[300, 1490], [325, 1575]] },
      "despair-skies>contact": { kind: "stones", land: [[1292, 420], [1300, 640], [1420, 702]], tall: [[380, 1880], [380, 2190]] }
    }
  },

  sizes: { "CV_Aurele_MANELFE_EN.pdf": 0.8, "CV_Aurele_MANELFE_FR.pdf": 0.8, "Stages_TDF_PCM_23_AM-1.pdf": 3.2,
    "Etape_PCM23_TDF23_Aurele_Manelfe.pdf": 3.2, "LDD-PushBack-1.pdf": 4.4, "PushBack_GDD.pdf": 9.9, "Soutenance-Neon-Skyline.pdf": 46,
    "MANELFE_Aurele_LevelDesign_Doc.pdf": 0.8, "DocumentationStyx_Buildings.pdf": 2.9, "MANELFE_Aurele_Castle_Documentation.pdf": 7.3,
    "MagicalRemoval_LivretDe_Niveau.pdf": 4.8, "MagicalRemoval_GDD.pdf": 4.8, "DespairSkies_GDD.pdf": 12.3, "CrazyFactory_GDD.pdf": 93,
    "OnePageDoc80sFever.pdf": 1.3 },

  reel: ["styx-canyon-5", "pushback-hero", "tdf-4", "castle-out-2", "despair-3", "styx-canyon-back"],

  about: {
    portrait: "portrait",
    en: "Hi, my name is Aurèle Manelfe. I finished my master's in level design at ICAN at the end of 2025, and I'm now looking for a permanent or fixed-term position as a Level Designer or Technical Level Designer. I love playing around and having fun creating my layouts! This job is thrilling and exciting and I can't get enough of it!",
    fr: "Bonjour ! Je m'appelle Aurèle Manelfe et je suis un passionné de level design. J'ai terminé mon master Level Design à l'ICAN fin 2025 et je cherche aujourd'hui un CDI ou CDD en tant que Level Designer ou Technical Level Designer. J'adore explorer les différents éditeurs et faire des blockings de niveaux sur plusieurs styles de jeu.",
    tools: ["Unity", "Unreal Engine", "Adobe InDesign"],
    jobs: [
      { years: { en: "2021 – 2022", fr: "2021 – 2022" }, place: "HyperSeries", where: { en: "Remote", fr: "Distanciel" },
        title: { en: "Programmer, game designer", fr: "Programmeur, game designer" },
        text: { en: "I contributed to the gamification and front-end development of an application on Unity in C# merging cinema and video games. Integration of UI elements, integration of JSON files from Amazon servers to Unity, resolution of user connection bugs, creation of a virtual store and news feed.",
                fr: "J'ai contribué à la gamification et au développement front-end d'une application sur Unity en C# fusionnant cinéma et jeux vidéo. Intégration d'éléments d'UI, intégration des fichiers JSON des serveurs Amazon à Unity, résolution de bugs de connexion utilisateurs, création de boutique et de fil d'actualités virtuels." } },
      { years: { en: "2022 – 2023", fr: "2022 – 2023" }, place: "Cyanide", where: { en: "", fr: "" },
        title: { en: "Level design of TDF23 and PCM23", fr: "Level design de TDF23 et PCM23" },
        text: { en: "Two commercially released cycling games where I worked as a level designer within the Cyanide studio teams. I contributed to the game creation by designing 10 stages for the Tour de France and 15 stages for PCM.",
                fr: "Deux jeux de vélo commercialement publiés, où j'ai travaillé en tant que level designer au sein des équipes du studio Cyanide. J'ai participé à la création du jeu en faisant 10 étapes du Tour de France et 15 étapes pour PCM." },
        project: "tdf-pcm-2023" },
      { years: { en: "2024 – 2026", fr: "2024 – 2026" }, place: "Ricorp", where: { en: "", fr: "" },
        title: { en: "Level designer", fr: "Level designer" },
        text: { en: "Design of video game concepts not yet released, full NDA.",
                fr: "Travail sur des nouvelles releases. Studio Ricorp qui se base sur la création de concepts flash pour une maison d'édition." } }
    ]
  },

  projects: [
    {
      id: "tdf-pcm-2023", cats: ["level"], cover: "tdf-4",
      title: { en: "Tour de France & Pro Cycling Manager 2023", fr: "Tour de France et Pro Cycling Manager 2023" },
      short: { en: "Maps for TDF and PCM 2023", fr: "Maps de TDF et PCM 2023" },
      role: { en: "Level designer · Cyanide", fr: "Level designer · Cyanide" },
      text: {
        en: ["TDF 2023: Ride shoulder to shoulder with the best cyclists and show your panache to triumph on the Champs-Élysées in the official video game of the Tour de France 2023!",
             "PCM 2023: Manage a team of professional cyclists: control the budget, recruit young talent, train riders and devise race strategies. Jostle for position to reach the top of the world rankings!"],
        fr: ["TDF 2023 : Pédalez aux côtés des meilleurs cyclistes et faites preuve de panache pour triompher sur les Champs-Élysées dans le jeu officiel du Tour de France 2023 !",
             "PCM 2023 : Prenez la direction d'une équipe cycliste professionnelle : maîtrise du budget, recrutement des jeunes talents, entraînement des cyclistes et élaboration de la stratégie de course. Jouez des coudes pour atteindre le sommet du classement mondial !"]
      },
      roles: {
        en: [["Level designer", "I did 11 of the stages for Tour de France and 14 stages for PCM. We also needed to dress the maps."]],
        fr: [["Level designer", "J'ai fait 11 étapes pour le Tour de France et 14 pour Pro Cycling Manager 2023. Nous nous occupions principalement du mapping autour des routes tout en essayant d'être fidèles à Google Earth."]]
      },
      gallery: ["tdf-4", "tdf-2", "tdf-1", "tdf-32"],
      docs: [{ f: "Stages_TDF_PCM_23_AM-1.pdf", en: "TDF & PCM 2023 stages", fr: "Étapes TDF et PCM 2023", lang: "en" },
             { f: "Etape_PCM23_TDF23_Aurele_Manelfe.pdf", en: "TDF & PCM 2023 stages", fr: "Étapes TDF et PCM 2023", lang: "fr" }]
    },
    {
      id: "pushback", cats: ["level"], cover: "pushback-hero",
      title: { en: "Pushback", fr: "Pushback" },
      short: { en: "Pushback: fast arena “shooter”", fr: "Pushback : arène rapide « shooter »" },
      role: { en: "Level design", fr: "Level design" },
      text: {
        en: ["In Pushback, you take on the role of an adventurer navigating through a dungeon, with the primary goal of eliminating all enemies by pushing them into hazardous environmental elements, such as spikes, traps, or abysses. The focus lies on the strategic use of the environment, making each encounter dynamic and engaging.",
             "I designed the entire level design of Pushback on my own, focusing on creating an abundance of lethal opportunities. The numerous traps scattered throughout each level offer a diverse range of options for dispatching your foes. Additionally, grappling hooks are strategically placed to facilitate rapid movement, allowing the player to escape dangerous situations or instantly access new combat zones. This high mobility ensures a fast-paced, exhilarating combat experience.",
             "The structure of the level design supports multiple playstyles, encouraging creativity and experimentation. Each zone of the map features a distinct combination of mechanics and environmental elements, offering players the opportunity to adapt and vary their strategies. These differences promote continuous exploration and a progressive mastery of the game's various mechanics and gameplay elements."],
        fr: ["Dans Pushback, vous incarnez un aventurier évoluant dans un donjon dont l'objectif principal est d'éliminer tous les ennemis en les projetant dans des éléments mortels du décor, tels que des piques, des pièges, ou encore des précipices. L'accent est mis sur l'utilisation stratégique de l'environnement, rendant chaque confrontation dynamique et engageante.",
             "J'ai entièrement conçu le level design de Pushback seul, en me concentrant sur la richesse des moyens létaux disponibles. Les nombreux pièges disséminés dans les niveaux offrent une variété d'approches pour vaincre vos ennemis. De plus, des grappins sont astucieusement positionnés pour permettre au joueur de se déplacer rapidement dans l'espace, offrant une évasion de situations critiques ou un moyen d'accéder instantanément à une nouvelle zone de combat. Cette mobilité crée un rythme effréné, favorisant des affrontements rapides et spectaculaires.",
             "La structure du level design permet de multiples styles de jeu, encourageant la créativité et l'expérimentation. Chaque zone de la carte présente une combinaison unique de mécaniques et d'éléments du décor, offrant aux joueurs la possibilité de varier leurs stratégies. Ces différences favorisent une exploration continue et une maîtrise progressive des différents ingrédients du gameplay."]
      },
      video: { src: "pushback-gameplay", poster: "pushback-gameplay-poster" },
      gallery: ["pushback-hero", "pushback-6", "pushback-3", "pushback-5", "pushback-2", "pushback-4"],
      docs: [{ f: "LDD-PushBack-1.pdf", en: "Pushback level design document", fr: "Level design document de Pushback" },
             { f: "PushBack_GDD.pdf", en: "Pushback game design document", fr: "Game design document de Pushback" }]
    },
    {
      id: "neon-skyline", cats: ["level", "game"], cover: "neon-switch",
      title: { en: "Neon Skyline", fr: "Neon Skyline" },
      short: { en: "Mobile runner: Neon Skyline", fr: "Runner mobile : Neon Skyline" },
      role: { en: "Level design and game design", fr: "Level design et game design" },
      link: "https://nin-elli.itch.io/neon-skyline",
      text: { en: ["How far can you reach when dimensions collide?"], fr: ["Jusqu'où pouvez-vous aller lorsque les dimensions se heurtent ?"] },
      blocks: [
        { loop: "neon-switch", h: { en: "Switch dimensions", fr: "Changer de dimension" },
          p: { en: "If you want to make it through the Neon Skyline, you need to learn to switch from one dimension to another to modify the environment and push through obstacles.",
               fr: "Si vous voulez traverser Neon Skyline, vous devez apprendre à passer d'une dimension à l'autre pour modifier l'environnement et franchir les obstacles." } },
        { loop: "neon-boost", h: { en: "Score boosting", fr: "Score boosting" },
          p: { en: "See those green holo-boxes? Get as many as you can and you'll enter boost mode, doubling your score for a while!",
               fr: "Tu vois ces collectibles verts ? Récupère-en autant que possible et tu passeras en mode boost, doublant ton score pendant un certain temps !" } },
        { loop: "neon-difficulty", h: { en: "Progressive difficulty", fr: "Difficulté progressive" },
          p: { en: "Neon Skyline boasts a robust difficulty progression system through its procedurally generated level design. The further you go, the harder the obstacles you'll encounter.",
               fr: "Neon Skyline propose un système de progression de difficulté solide grâce à son level design généré de manière procédurale. Plus vous avancez, plus les obstacles que vous rencontrez deviennent difficiles." } },
        { img: "neon-retro", h: { en: "Retro futuristic aesthetic", fr: "Esthétique rétro-futuriste" },
          p: { en: "Ever miss the eighties? Neon Skyline offers a beautiful and rich retro futuristic vibe for you to enjoy. Everything from environment to music has been crafted with care to offer the best immersive experience.",
               fr: "La nostalgie des années 80 vous prend parfois ? Neon Skyline propose une ambiance rétro-futuriste magnifique et riche, faite pour vous séduire. Tout, de l'environnement à la musique, a été soigneusement conçu pour offrir la meilleure expérience immersive possible." } }
      ],
      features: {
        en: ["A beautiful retro futuristic/synthwave aesthetic.", "Swap between dimensions to alter the obstacle course.", "Collectibles to grab and boost your character's score count.", "A dynamic difficulty progression through procedural generation.", "Varied obstacle patterns and challenges.", "Endless replayability!"],
        fr: ["Une magnifique esthétique rétro-futuriste/synthwave.", "Alternez entre les dimensions pour modifier le parcours d'obstacles.", "Ramassez des objets à collectionner pour augmenter le score de votre personnage.", "Une progression de difficulté dynamique grâce à la génération procédurale.", "Des schémas d'obstacles variés et des défis diversifiés.", "Une rejouabilité infinie !"]
      },
      controls: {
        en: ["Tap the left and right side of the screen to move sideways.", "Tap the middle of the screen to swap dimensions."],
        fr: ["Appuyez sur le côté gauche ou droit de l'écran pour vous déplacer latéralement.", "Appuyez au centre de l'écran pour changer de dimension."]
      },
      video: { src: "neon-gameplay", poster: "neon-gameplay-poster", tall: true },
      gallery: ["neon-3", "neon-1", "neon-retro"],
      docs: [{ f: "Soutenance-Neon-Skyline.pdf", en: "Neon Skyline presentation", fr: "Présentation de Neon Skyline" }]
    },
    {
      id: "styx-canyon", cats: ["level"], cover: "styx-canyon-5",
      title: { en: "Styx: canyon map", fr: "Styx : map dans un canyon" },
      short: { en: "Refined blocking of my Styx map", fr: "Refined blocking de ma map Styx" },
      role: { en: "Level design · refined blocking", fr: "Level design · refined blocking" },
      text: {
        en: ["Map created for a game named Styx: Shards of Darkness.",
             "Not yet having all the game mechanics implemented, I designed my map without taking into account elements such as the zipline or hanging on walls.",
             "In this level we have all the AIs with their patrols. We can also follow along the main quest by doing the objectives. Some secondary objectives are scattered in the level and you can also find collectables if you look around.",
             "For more details, you can look at the level design document made specifically for this blockout; it is not a complete one."],
        fr: ["Map créée pour un jeu nommé Styx: Shards of Darkness.",
             "N'ayant pas encore toutes les mécaniques du jeu implémentées, j'ai designé ma map sans prendre en compte des éléments tels que la zipline ou s'accrocher aux murs, qui ne seront pas là pour ce niveau.",
             "Dans ce refined blocking, il y a : les IA ennemies ainsi que leurs patrouilles, les différentes key locations et les différents landmarks, le système d'objectifs complet ainsi que la trame de la quête principale. Des objectifs secondaires cachés et des collectibles à récupérer à droite et à gauche.",
             "Pour plus de détails, vous pouvez regarder le document de design."]
      },
      gallery: ["styx-canyon-5", "styx-canyon-8", "styx-canyon-13", "styx-canyon-14", "styx-canyon-7", "styx-canyon-back", "styx-canyon-15"],
      docs: [{ f: "MANELFE_Aurele_LevelDesign_Doc.pdf", en: "Styx canyon level design document", fr: "Document de level design, Styx canyon" }]
    },
    {
      id: "styx-buildings", cats: ["level"], cover: "styx-buildings-hero",
      title: { en: "Styx: buildings and prison", fr: "Styx : bâtiments et prison" },
      short: { en: "Grey blocking of some buildings for Styx", fr: "Styx : moitié d'une map et prison" },
      role: { en: "Level design · grey blocking", fr: "Level design · grey blocking" },
      text: {
        en: ["For this “map” of Styx the constraint was to work on already made ground and create buildings around it.",
             "I created 5 buildings: the clock tower, the main building (prison), a shop, a zipline (inspired by ski chairlifts) and a hostel.",
             "The circulations are detailed for the main building in the design document on this page."],
        fr: ["Pour cette « map » de Styx, la contrainte était de travailler sur un sol déjà fait et de créer des bâtiments autour.",
             "J'ai ainsi créé 5 bâtiments : la tour de l'horloge, le bâtiment principal (prison), un shop, une zipline (inspirée des télésièges au ski) et une auberge.",
             "Les circulations sont détaillées pour le bâtiment principal dans le document de design se trouvant sur cette page."]
      },
      gallery: ["styx-buildings-hero", "styx-buildings-1", "styx-buildings-2", "styx-buildings-3", "styx-buildings-player"],
      docs: [{ f: "DocumentationStyx_Buildings.pdf", en: "Styx buildings documentation", fr: "Documentation des bâtiments Styx" }]
    },
    {
      id: "castle", cats: ["level"], cover: "castle-out-2",
      title: { en: "Castle project", fr: "Projet d'un château" },
      short: { en: "Castle project", fr: "Projet d'un château" },
      role: { en: "Level design · solo, 1 month", fr: "Level design · seul, 1 mois" },
      text: {
        en: ["Project alone: the goal was to reproduce as much of a photo as possible within a given time (1 month). We had a layout to help us on the floor, but the goal was to reproduce the photo so the layout was not important.",
             "We also had to imagine the interiors of several parts of the castle and think about the layout blocking of a place (tavern or mill). I strongly recommend looking at the PDF for the layout blocking of the tavern and visuals of the interiors."],
        fr: ["Projet seul : le but était de reproduire le plus possible une photo dans un temps imparti (1 mois). Nous avions un layout pour nous aider au sol, mais le but était de reproduire la photo, donc le layout n'était pas important.",
             "Nous devions aussi imaginer les intérieurs de plusieurs parties du château et penser le layout blocking d'un endroit (taverne ou moulin). Je conseille vivement de regarder le PDF pour le layout blocking de la taverne et des visuels des intérieurs."]
      },
      gallery: ["castle-out-2", "castle-inside", "castle-out", "castle-ref"],
      docs: [{ f: "MANELFE_Aurele_Castle_Documentation.pdf", en: "Castle documentation", fr: "Documentation du château" }]
    },
    {
      id: "magical-removal", cats: ["level", "game"], cover: "magical-box",
      title: { en: "Magical Removal", fr: "Magical Removal" },
      short: { en: "Magical Removal", fr: "Magical Removal" },
      role: { en: "Game designer & lead level designer", fr: "Game designer & lead level designer" },
      text: {
        en: ["A single-player puzzle game: in Magical Removal you coordinate mages in a tower to move a powerful magic crystal.", "Each floor of the tower represents a level."],
        fr: ["Puzzle game à un joueur : dans Magical Removal, vous coordonnez des mages dans une tour pour déplacer un puissant cristal magique.", "Chaque étage de la tour représente un niveau.", "Ce jeu de plateau a été réalisé pendant le projet du 1er semestre de la première année."]
      },
      roles: {
        en: [["Game designer", "Decide on different gameplay mechanics around the puzzle game with 3 other people."],
             ["Lead level designer", "Create most of the game's levels to produce a variety of different levels that challenge the player on all the mechanics created. Supervise the production of level design, to ensure consistent level production that meets deadlines."]],
        fr: [["Game designer", "Décider des différentes mécaniques de gameplay autour du puzzle game avec 3 autres personnes."],
             ["Lead level designer", "Créer la plupart des niveaux du jeu afin de produire une variété de niveaux différents qui challengent le joueur sur toutes les mécaniques créées. Superviser la production du level design, afin d'assurer une production constante de niveaux qui respecte les deadlines."]]
      },
      gallery: ["magical-box", "magical-1", "magical-3", "magical-2"],
      docs: [{ f: "MagicalRemoval_LivretDe_Niveau.pdf", en: "Magical Removal level booklet", fr: "Livret de niveaux de Magical Removal" },
             { f: "MagicalRemoval_GDD.pdf", en: "Magical Removal game design document", fr: "Game design document de Magical Removal" }]
    },
    {
      id: "despair-skies", cats: ["game", "code"], cover: "despair-3",
      title: { en: "Despair Skies", fr: "Despair Skies" },
      short: { en: "Despair Skies", fr: "Despair Skies" },
      role: { en: "Game designer and programmer", fr: "Game designer & programmeur" },
      text: {
        en: ["In the desert of Alderfell, the warship Medusa is caught in a storm and finds itself in a very dangerous area where no laws apply. We play a crew who must survive in this harsh area where the weather is known to be merciless.",
             "The magnetic field makes it impossible to locate with compasses and communicate by radio. Pirates love this lawless zone because they can hunt ships that get lost there.",
             "Our crew must survive in this hopeless situation where resource management will take an important place."],
        fr: ["Dans le désert d'Alderfell, le vaisseau de guerre Medusa est pris dans une tempête et se retrouve dans une zone très dangereuse où aucune loi n'a cours. On y incarne un équipage qui doit survivre dans cette zone rude où le temps est réputé être impitoyable.",
             "Le champ magnétique rend impossible le repérage avec des boussoles et la communication par radio. Les pirates adorent cette zone sans lois car ils peuvent y chasser les navires qui s'y perdent.",
             "Notre équipage doit survivre face à cette situation sans espoir où la gestion des ressources prendra une place importante."]
      },
      roles: {
        en: [["Game designer", "Creation of different mechanics with a team of 3 other people. Did most of the rational game design with another colleague (especially for atomic parameters related to time values)."],
             ["Programmer", "I did all of the programming on the project. This project taught me a lot about this part of creation. Doing a management game over 3 months and trying to do all the programming alone was a pretty tough challenge to take on, but the challenges didn't scare my team and me. This project allowed us to strengthen our ties while gaining skills in our respective fields."]],
        fr: [["Game designer", "Création des différentes mécaniques avec une team de 3 autres personnes. Fait la plupart du rational game design avec un autre collègue (surtout pour les paramètres atomiques liés aux valeurs de temps)."],
             ["Programmeur", "J'ai fait l'entièreté de la programmation sur le projet. Ce projet m'a appris énormément de choses sur cette partie de la création. Faire un jeu de gestion sur 3 mois et essayer de faire toute la programmation tout seul était un défi assez dur à relever, mais les défis ne faisaient pas peur à mon équipe et moi. Ce projet a permis de souder nos liens tout en gagnant des compétences dans nos domaines respectifs."]]
      },
      gallery: ["despair-3", "despair-1", "despair-2"],
      docs: [{ f: "DespairSkies_GDD.pdf", en: "Despair Skies game design document", fr: "Game design document de Despair Skies" }]
    },
    {
      id: "crazy-factory", cats: ["game", "code"], cover: "crazy-3",
      title: { en: "Crazy Factory", fr: "Crazy Factory" },
      short: { en: "Crazy Factory", fr: "Crazy Factory" },
      role: { en: "Game designer and programmer", fr: "Game designer & programmeur" },
      text: {
        en: ["You play as a worker in a factory that does as it pleases: between the treadmills that change speed and the overload of objects, it is difficult not to lose your bearings.",
             "This project was carried out as part of my first semester of second year. This project will also be resumed by the end of the year to be improved. This is just an alpha."],
        fr: ["Vous incarnez un ouvrier dans une usine qui n'en fait qu'à sa tête : entre les tapis roulants qui changent de cadence et la surcharge d'objets, il est difficile de ne pas perdre ses repères.",
             "Ce projet a été réalisé dans le cadre de mon premier semestre de deuxième année. Ce projet sera aussi repris d'ici la fin de l'année pour être amélioré. Ceci n'est qu'une alpha."]
      },
      roles: {
        en: [["Game designer", "Creation of different mechanics with a team of 3 other people. Did most of the rational game design with another colleague."],
             ["Programmer", "I did all of the programming on the project."]],
        fr: [["Game designer", "Création des différentes mécaniques avec une team de 3 autres personnes. Fait la plupart du rational game design avec un autre collègue."],
             ["Programmeur", "J'ai fait l'entièreté de la programmation sur le projet."]]
      },
      gallery: ["crazy-3", "crazy-1", "crazy-2"],
      docs: [{ f: "CrazyFactory_GDD.pdf", en: "Crazy Factory game design document", fr: "Game design document de Crazy Factory" }]
    },
    {
      id: "80s-fever", cats: ["game", "code"], cover: "fever-1",
      title: { en: "80's Fever", fr: "80's Fever" },
      short: { en: "80's Fever", fr: "80's Fever" },
      role: { en: "Game designer and programmer · 1 week, team of 4", fr: "Game designer & programmeur · 1 semaine, équipe de 4" },
      text: {
        en: ["Our basic idea was to use an existing pinball machine to create ours, so we analyzed the rules and the level design of one that we found interesting in order to create our own rules and our own LD. Our main source of inspiration is Williams' Space Station, a very well-known pinball machine and a fan favorite.",
             "This project was completed in one week by a team of 4 people."],
        fr: ["Notre idée de base était de nous baser sur un flipper existant pour créer le nôtre : nous avons donc analysé les règles et le level design d'un flipper que nous trouvions intéressant afin de créer nos propres règles et notre propre LD. Notre principale source d'inspiration est la Space Station de Williams, un flipper très connu et un des favoris des fans.",
             "Ce projet a été réalisé en une semaine par une équipe de 4 personnes."]
      },
      roles: {
        en: [["Game designer", "Rational game design with two other colleagues to try to reproduce the sensations of a classic pinball machine."],
             ["Programmer", "I did all of the programming on the project."]],
        fr: [["Game designer", "Rational game design avec deux autres collègues pour essayer de reproduire les sensations d'un flipper classique."],
             ["Programmeur", "J'ai fait l'entièreté de la programmation sur le projet."]]
      },
      video: { src: "fever-gameplay", poster: "fever-gameplay-poster" },
      gallery: ["fever-1"],
      docs: [{ f: "OnePageDoc80sFever.pdf", en: "80's Fever one-page document", fr: "One-page document de 80's Fever" }]
    }
  ]
};
