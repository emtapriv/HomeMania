// Kategorien, aus denen die Spieler ihren Steckbrief zusammenstellen,
// und alle Geschenke mit ihren Etiketten (tags).
// Ein Geschenk "passt", wenn mindestens ein Etikett zu einer Kategorie
// aus dem Steckbrief des Beschenkten gehört.

export const CATEGORIES = {
  beruf: [
    { id: 'handwerk', icon: '🔨', label: 'Handwerk & Bau' },
    { id: 'gesundheit', icon: '🩺', label: 'Gesundheit & Pflege' },
    { id: 'buero', icon: '💼', label: 'Büro & Verwaltung' },
    { id: 'it', icon: '💻', label: 'IT & Technik' },
    { id: 'bildung', icon: '🍎', label: 'Bildung & Soziales' },
    { id: 'kreativ', icon: '🎨', label: 'Kunst, Design & Medien' },
    { id: 'gastro', icon: '🍽️', label: 'Gastronomie & Hotel' },
    { id: 'natur', icon: '🐄', label: 'Natur, Tiere & Landwirtschaft' },
    { id: 'handel', icon: '🛍️', label: 'Handel & Verkauf' },
    { id: 'forschung', icon: '🔬', label: 'Wissenschaft & Forschung' },
  ],
  hobby: [
    { id: 'sport', icon: '⚽', label: 'Sport & Fitness' },
    { id: 'musik', icon: '🎸', label: 'Musik' },
    { id: 'lesen', icon: '📖', label: 'Lesen & Schreiben' },
    { id: 'kochen', icon: '🥘', label: 'Kochen & Backen' },
    { id: 'garten', icon: '🌻', label: 'Garten & Pflanzen' },
    { id: 'spiele', icon: '🎲', label: 'Spiele & Gaming' },
    { id: 'reisen', icon: '🧳', label: 'Reisen & Entdecken' },
    { id: 'basteln', icon: '🧶', label: 'Basteln & Handarbeit' },
    { id: 'film', icon: '🎬', label: 'Filme & Serien' },
    { id: 'foto', icon: '📷', label: 'Fotografie' },
  ],
  genuss: [
    { id: 'schoko', icon: '🍫', label: 'Schokolade & Süßes' },
    { id: 'herzhaft', icon: '🥨', label: 'Herzhaftes & Deftiges' },
    { id: 'kaffee', icon: '☕', label: 'Kaffee & Tee' },
    { id: 'frisch', icon: '🍓', label: 'Obst & Frisches' },
    { id: 'scharf', icon: '🌶️', label: 'Scharf & Exotisch' },
    { id: 'kaese', icon: '🧀', label: 'Käse & Feinkost' },
  ],
  ort: [
    { id: 'berge', icon: '🏔️', label: 'In den Bergen' },
    { id: 'meer', icon: '🌊', label: 'Am Meer' },
    { id: 'stadt', icon: '🏙️', label: 'In der Großstadt' },
    { id: 'wald', icon: '🌲', label: 'Im Wald' },
    { id: 'sofa', icon: '🛋️', label: 'Gemütlich daheim' },
    { id: 'schnee', icon: '❄️', label: 'Im Winterwunderland' },
  ],
};

export const CATEGORY_BY_ID = Object.fromEntries(
  Object.entries(CATEGORIES).flatMap(([trait, list]) => list.map(c => [c.id, { ...c, trait }]))
);

export const GIFTS = [
  // Beruf
  { id: 'werkzeuggurt', icon: '🧰', name: 'Lederner Werkzeuggurt', tags: ['handwerk'] },
  { id: 'zollstock', icon: '📏', name: 'Goldener Zollstock', tags: ['handwerk', 'basteln'] },
  { id: 'stethoskop', icon: '🩺', name: 'Schokoladen-Stethoskop', tags: ['gesundheit', 'schoko'] },
  { id: 'kompressionssocken', icon: '🧦', name: 'Kuschelige Stützstrümpfe mit Rentieren', tags: ['gesundheit', 'sofa'] },
  { id: 'fueller', icon: '🖋️', name: 'Edler Füllfederhalter', tags: ['buero', 'lesen'] },
  { id: 'tassenwaermer', icon: '🔌', name: 'USB-Tassenwärmer', tags: ['buero', 'kaffee'] },
  { id: 'tastatur', icon: '⌨️', name: 'Mechanische Tastatur mit Schneeflocken-Tasten', tags: ['it', 'spiele'] },
  { id: 'gummiente', icon: '🦆', name: 'Debug-Gummiente', tags: ['it'] },
  { id: 'apfelstempel', icon: '🍎', name: '„Super gemacht!“-Stempelset', tags: ['bildung'] },
  { id: 'kreide', icon: '🖍️', name: 'Glitzer-Kreide in 24 Farben', tags: ['bildung', 'kreativ'] },
  { id: 'aquarell', icon: '🎨', name: 'Aquarellkasten im Holzkoffer', tags: ['kreativ', 'basteln'] },
  { id: 'skizzenbuch', icon: '📓', name: 'Ledergebundenes Skizzenbuch', tags: ['kreativ', 'reisen'] },
  { id: 'kochmesser', icon: '🔪', name: 'Japanisches Kochmesser', tags: ['gastro', 'kochen'] },
  { id: 'sommelier', icon: '🍷', name: 'Sommelier-Kellnermesser', tags: ['gastro', 'kaese'] },
  { id: 'gummistiefel', icon: '👢', name: 'Gefütterte Gummistiefel', tags: ['natur', 'garten'] },
  { id: 'vogelhaus', icon: '🐦', name: 'Handgeschnitztes Vogelhaus', tags: ['natur', 'wald'] },
  { id: 'kasse', icon: '🛒', name: 'Mini-Registrierkasse mit Klingel', tags: ['handel'] },
  { id: 'notizbuch-kunde', icon: '📇', name: 'Visitenkarten-Etui aus Holz', tags: ['handel', 'buero'] },
  { id: 'mikroskop', icon: '🔬', name: 'Taschenmikroskop für Schneekristalle', tags: ['forschung', 'schnee'] },
  { id: 'periodensystem', icon: '⚗️', name: 'Periodensystem-Duschvorhang', tags: ['forschung'] },
  // Hobby
  { id: 'laufschuhe', icon: '👟', name: 'Leuchtende Laufschuhe', tags: ['sport'] },
  { id: 'yogamatte', icon: '🧘', name: 'Yogamatte mit Polarlicht-Muster', tags: ['sport', 'sofa'] },
  { id: 'kopfhoerer', icon: '🎧', name: 'Kabellose Kopfhörer', tags: ['musik', 'it'] },
  { id: 'ukulele', icon: '🪕', name: 'Ukulele aus Fichtenholz', tags: ['musik', 'meer'] },
  { id: 'krimi', icon: '📕', name: 'Signierter Weihnachtskrimi', tags: ['lesen', 'sofa'] },
  { id: 'lesezeichen', icon: '🔖', name: 'Lesezeichen mit Mini-Leselampe', tags: ['lesen'] },
  { id: 'gusseisen', icon: '🍳', name: 'Gusseiserne Pfanne', tags: ['kochen', 'herzhaft'] },
  { id: 'ausstecher', icon: '⭐', name: '50 Plätzchen-Ausstecher', tags: ['kochen', 'schoko'] },
  { id: 'saatbomben', icon: '🌱', name: 'Wildblumen-Samenbomben', tags: ['garten'] },
  { id: 'bonsai', icon: '🌳', name: 'Winterharter Bonsai', tags: ['garten', 'wald'] },
  { id: 'brettspiel', icon: '🎲', name: 'Brettspiel „Rentierrennen“', tags: ['spiele', 'sofa'] },
  { id: 'controller', icon: '🎮', name: 'Controller in Zuckerstangen-Optik', tags: ['spiele'] },
  { id: 'reisefuehrer', icon: '🗺️', name: 'Abenteuer-Reisetagebuch mit Weltkarte', tags: ['reisen'] },
  { id: 'koffer', icon: '🧳', name: 'Koffer-Anhänger „Nordpol Express“', tags: ['reisen', 'stadt'] },
  { id: 'wolle', icon: '🧶', name: 'Korb voller Merinowolle', tags: ['basteln', 'schnee'] },
  { id: 'heissklebepistole', icon: '🔫', name: 'Goldene Heißklebepistole', tags: ['basteln', 'handwerk'] },
  { id: 'popcorn', icon: '🍿', name: 'Popcorn-Maschine im Kino-Look', tags: ['film', 'herzhaft'] },
  { id: 'kinogutschein', icon: '🎟️', name: 'Gutschein: Kinonacht für zwei', tags: ['film', 'stadt'] },
  { id: 'sofortbild', icon: '📸', name: 'Sofortbildkamera', tags: ['foto', 'reisen'] },
  { id: 'stativ', icon: '📷', name: 'Wetterfestes Mini-Stativ', tags: ['foto', 'berge'] },
  // Genuss
  { id: 'pralinen', icon: '🍫', name: 'Handgemachte Trüffelpralinen', tags: ['schoko'] },
  { id: 'lebkuchenherz', icon: '💝', name: 'Riesiges Lebkuchenherz', tags: ['schoko', 'stadt'] },
  { id: 'brezel', icon: '🥨', name: 'Brezel-Kranz mit Obazda', tags: ['herzhaft', 'kaese'] },
  { id: 'salami', icon: '🥓', name: 'Wichtel-Wildsalami', tags: ['herzhaft', 'wald'] },
  { id: 'espresso', icon: '☕', name: 'Espressokanne aus Kupfer', tags: ['kaffee'] },
  { id: 'teedose', icon: '🫖', name: 'Winterteedose „Polarnacht“', tags: ['kaffee', 'sofa'] },
  { id: 'obstkorb', icon: '🍊', name: 'Korb mit Mandarinen und Granatäpfeln', tags: ['frisch'] },
  { id: 'smoothie', icon: '🥤', name: 'Smoothie-Mixer to go', tags: ['frisch', 'sport'] },
  { id: 'chilisauce', icon: '🌶️', name: 'Feuerdrachen-Chilisoße', tags: ['scharf'] },
  { id: 'currygewuerz', icon: '🍛', name: 'Gewürzset „Reise nach Indien“', tags: ['scharf', 'reisen'] },
  { id: 'kaesefondue', icon: '🫕', name: 'Käsefondue-Set', tags: ['kaese', 'berge'] },
  { id: 'feinkostkorb', icon: '🧺', name: 'Feinkostkorb mit Oliven und Pesto', tags: ['kaese', 'frisch'] },
  // Orte
  { id: 'wanderstoecke', icon: '🥾', name: 'Wanderstöcke mit Glöckchen', tags: ['berge', 'sport'] },
  { id: 'gipfelbuch', icon: '⛰️', name: 'Gipfelbuch zum Selbstausfüllen', tags: ['berge', 'lesen'] },
  { id: 'muschelkette', icon: '🐚', name: 'Muschel-Windspiel', tags: ['meer'] },
  { id: 'strandtuch', icon: '🏖️', name: 'XXL-Strandtuch mit Leuchtturm', tags: ['meer', 'reisen'] },
  { id: 'citymap', icon: '🌃', name: 'Leuchtende Stadtplan-Lampe', tags: ['stadt'] },
  { id: 'scooter', icon: '🛴', name: 'Klappbarer Tretroller', tags: ['stadt', 'sport'] },
  { id: 'haengematte', icon: '🌲', name: 'Hängematte für zwei Tannen', tags: ['wald'] },
  { id: 'pilzbuch', icon: '🍄', name: 'Pilzbestimmungsbuch mit Lupe', tags: ['wald', 'forschung'] },
  { id: 'kuscheldecke', icon: '🛋️', name: 'Riesige Strickdecke', tags: ['sofa', 'schnee'] },
  { id: 'hausschuhe', icon: '🥿', name: 'Rentier-Hausschuhe', tags: ['sofa'] },
  { id: 'schlitten', icon: '🛷', name: 'Holzschlitten mit Lammfell', tags: ['schnee'] },
  { id: 'schneekugel', icon: '🔮', name: 'Schneekugel mit Wichteldorf', tags: ['schnee', 'kreativ'] },
  // Ergänzt für Türchen 5
  { id: 'gummiboot', icon: '🛶', name: 'Aufblasbares Gummiboot mit Paddeln', tags: ['meer', 'sport'] },
  { id: 'vogelpfeife', icon: '🐦', name: 'Zwitschernde Wasserpfeife aus Ton (Vogelstimmen-Flöte)', tags: ['musik', 'natur'] },
  { id: 'hundespielzeug', icon: '🐕', name: 'Quietsch-Hühnchen fürs Hundeglück', tags: ['natur'] },
  // Ergänzt für Türchen 9
  { id: 'lammfellkissen', icon: '🐑', name: 'Lammfell-Sitzkissen für gemütliche Strandkorb-Abende', tags: ['sofa', 'meer'] },
  { id: 'fernglas', icon: '🔭', name: 'Seemanns-Fernglas mit Kompass', tags: ['meer', 'reisen'] },
  { id: 'reiseschach', icon: '♟️', name: 'Reise-Schachspiel mit Leuchtturm-Figuren', tags: ['spiele', 'reisen'] },
  { id: 'currypaste', icon: '🍛', name: 'Thai-Currypasten-Trio mit Kokosmilch', tags: ['scharf', 'kochen'] },
  // Ergänzt für Türchen 10
  { id: 'schlittschuhe', icon: '⛸️', name: 'Schlittschuhe mit Zimtstern-Kufenschonern', tags: ['sport', 'schnee'] },
  { id: 'erstehilfe', icon: '🛟', name: 'Erste-Hilfe-Set im Rettungsring-Design', tags: ['gesundheit', 'meer'] },
  // Ergänzt für Türchen 12
  { id: 'raclette', icon: '🧀', name: 'Raclette-Öfchen für zwei mit Bergkäse', tags: ['kaese', 'berge'] },
  { id: 'fotorucksack', icon: '🎒', name: 'Wetterfester Fotorucksack mit Objektivfächern', tags: ['foto', 'reisen'] },
  { id: 'wollsocken', icon: '🧦', name: 'Handgestrickte Wollsocken mit Edelweiß-Muster', tags: ['basteln', 'schnee'] },
  { id: 'spaltaxt', icon: '🪓', name: 'Spaltaxt mit Eschenholzstiel', tags: ['handwerk', 'wald'] },
  { id: 'gipfelsturm', icon: '🎲', name: 'Brettspiel „Gipfelsturm“ mit extradickem Regelheft', tags: ['spiele', 'lesen'] },
  { id: 'alpkakao', icon: '🥛', name: 'Emaille-Milchkanne voller Alpenmilch-Kakao', tags: ['schoko', 'natur'] },
  // Ergänzt für Türchen 13
  { id: 'geohammer', icon: '🪨', name: 'Geologenhammer mit Gesteins-Bestimmungsbuch', tags: ['forschung', 'berge'] },
  { id: 'kirschkernkissen', icon: '🍒', name: 'Kirschkern-Wärmekissen gegen kalte Nacken', tags: ['gesundheit', 'sofa'] },
  { id: 'stirnlampe', icon: '🔦', name: 'Stirnlampe für Abendläufe durch den Wald', tags: ['sport', 'wald'] },
  { id: 'mundharmonika', icon: '🎵', name: 'Mundharmonika im Lederetui für unterwegs', tags: ['musik', 'reisen'] },
  { id: 'ingwerchai', icon: '🍵', name: 'Thermoskanne mit feurigem Ingwer-Chai', tags: ['kaffee', 'scharf'] },
  { id: 'bratapfelform', icon: '🍏', name: 'Bratapfel-Backform aus Steingut mit Äpfeln vom Hof', tags: ['frisch', 'kochen'] },
  // Ergänzt für Türchen 14
  { id: 'chililebkuchen', icon: '🌶️', name: 'Feuriges Chili-Lebkuchengewürz zum Selbermischen', tags: ['scharf', 'kochen'] },
  { id: 'backwaage', icon: '⚖️', name: 'Laborgenaue Feinwaage für Backrezepte aufs Zehntelgramm', tags: ['forschung', 'kochen'] },
  { id: 'zimtsterne', icon: '⭐', name: 'Blechdose voller Zimtsterne nach Klosterrezept', tags: ['schoko'] },
  { id: 'baeckerschuerze', icon: '🧑‍🍳', name: 'Bäckermeister-Schürze für Profiküche und Backstube', tags: ['gastro'] },
  // Ergänzt für Türchen 15
  { id: 'treibholzbrett', icon: '🧀', name: 'Selbst geschreinertes Treibholz-Käsebrett mit würzigem Appenzeller', tags: ['kaese', 'handwerk'] },
  { id: 'mostaepfel', icon: '🍎', name: 'Holzkiste knackiger Thurgauer Äpfel vom Bauernhof mit frischem Süßmost', tags: ['frisch', 'natur'] },
  { id: 'segelkurs', icon: '⛵', name: 'Gutschein für einen Segelkurs auf dem See mit Knotenfibel', tags: ['sport', 'meer'] },
  { id: 'suppenkelle', icon: '🥣', name: 'Profi-Suppenkelle aus der Restaurantküche mit feurigen Chili-Flocken', tags: ['gastro', 'scharf'] },
  { id: 'leuchtturmbausatz', icon: '💡', name: 'Leuchtturm-Bausatz mit LED-Platine und Lötset zum Selbstbasteln', tags: ['it', 'basteln'] },
  { id: 'kleinbildkamera', icon: '📷', name: 'Analoge Kleinbildkamera mit Nachtfilm für Fotokunst', tags: ['foto', 'kreativ'] },
  // Ergänzt für Türchen 16
  { id: 'wildkamera', icon: '🦌', name: 'Wildtierkamera mit Nachtsicht für heimliche Waldbewohner', tags: ['natur', 'foto'] },
  { id: 'schnitzmesser', icon: '🪵', name: 'Schnitzmesser-Set mit Lindenholz für eigene Kochlöffel', tags: ['handwerk', 'basteln'] },
  { id: 'stockbrot', icon: '🥖', name: 'Stockbrot-Set mit Kräuterbutter fürs Lagerfeuer', tags: ['herzhaft', 'kochen'] },
  { id: 'waldtee', icon: '🍵', name: 'Wintertee mit Tannenspitzen und Waldhonig', tags: ['kaffee', 'wald'] },
  // Ergänzt für Türchen 17
  { id: 'bergkaese', icon: '🧀', name: 'Ganzer Laib würziger Allgäuer Bergkäse', tags: ['kaese', 'berge'] },
  { id: 'gluehweingewuerz', icon: '🍷', name: 'Feurige Glühwein-Gewürzmischung mit Sternanis, Ingwer und Chili', tags: ['scharf', 'kochen'] },
  { id: 'schneeroboter', icon: '🤖', name: 'Programmierbarer Schneeflocken-Roboter zum Spielen', tags: ['it', 'spiele'] },
  { id: 'glockenspiel', icon: '🔔', name: 'Buntes Glockenspiel für Musik im Klassenzimmer', tags: ['musik', 'bildung'] },
  // Ergänzt für Türchen 18
  { id: 'verlaufsfilter', icon: '🌄', name: 'Grauverlaufsfilter-Set für Landschaftsfotografen im Morgenrot', tags: ['foto', 'kreativ'] },
  { id: 'racletteset', icon: '🫕', name: 'Hüttenwirts-Raclette-Set mit Käseschaber und acht Pfännchen', tags: ['kaese', 'gastro'] },
  { id: 'schneeschuhe', icon: '🥾', name: 'Schneeschuhe für Touren durch den Tiefschnee', tags: ['schnee', 'sport'] },
  { id: 'nachtschichtbecher', icon: '☕', name: 'Nachtschicht-Thermobecher mit Bergkaffee – für Pflegekräfte im Spätdienst', tags: ['kaffee', 'gesundheit'] },
  { id: 'strandkorbflasche', icon: '🐚', name: 'Wärmflasche im Strandkorb-Bezug mit Muschelmuster', tags: ['sofa', 'meer'] },
  { id: 'leselaterne', icon: '🏮', name: 'Hütten-Leselaterne mit Bergsteiger-Abenteuerroman', tags: ['lesen', 'berge'] },
  // Ergänzt für Türchen 19
  { id: 'irishtea', icon: '🫖', name: 'Irischer Frühstückstee in der Blechdose mit Butter-Shortbread', tags: ['kaffee', 'schoko'] },
  { id: 'sodabrot', icon: '🍞', name: 'Irisches Sodabrot-Backset mit gesalzener Kräuterbutter', tags: ['kochen', 'herzhaft'] },
  { id: 'tinwhistle', icon: '🎶', name: 'Irische Tin Whistle mit Liederheft für Pub-Abende auf Reisen', tags: ['musik', 'reisen'] },
  { id: 'trollsagen', icon: '📚', name: 'Vorlesebuch irischer Troll- und Feensagen fürs Klassenzimmer', tags: ['lesen', 'bildung'] },
  { id: 'ponystriegel', icon: '🐴', name: 'Pferdepflege-Set mit Striegel und Hufkratzer für den Reitstall', tags: ['natur', 'sport'] },
  { id: 'aranpulli', icon: '🧶', name: 'Handgestrickter Aran-Pullover mit Zopfmuster für eisige Wintertage', tags: ['basteln', 'schnee'] },
  // Ergänzt für Türchen 20
  { id: 'maronenpfanne', icon: '🌰', name: 'Maronen-Röstpfanne mit Lochboden und Spitztüten', tags: ['herzhaft', 'kochen'] },
  { id: 'sternkarte', icon: '🔭', name: 'Drehbare Sternkarte mit Taschenfernrohr für Forscherreisen', tags: ['forschung', 'reisen'] },
  { id: 'scherenschnitt', icon: '✂️', name: 'Scherenschnitt-Set für Sternfenster – reicht für die ganze Schulklasse', tags: ['basteln', 'bildung'] },
  { id: 'punschset', icon: '🍊', name: 'Früchtetee-Punsch mit frischen Orangen und Zimtstangen', tags: ['frisch', 'kaffee'] },
  { id: 'turmpuzzle', icon: '🧩', name: 'Altstadttürme-Puzzle mit 1000 Teilen für Spieleabende', tags: ['spiele', 'stadt'] },
  // Ergänzt für Türchen 21
  { id: 'ofenkaese', icon: '🧀', name: 'Ofenkäse im Holzschächtelchen mit Teelicht-Rechaud für gemütliche Sofaabende', tags: ['kaese', 'sofa'] },
  { id: 'oelzeug', icon: '🧥', name: 'Gelbes Friesen-Ölzeug mit Südwester für Sturmspaziergänge am Meer und die Arbeit draußen auf dem Hof', tags: ['meer', 'natur'] },
  { id: 'actioncam', icon: '📹', name: 'Wasserdichte Action-Kamera für Sportfotos beim Eisbaden', tags: ['foto', 'sport'] },
  { id: 'kokoscurry', icon: '🍛', name: 'Feuriges Kokos-Curry-Kit aus der Strandbad-Kiosk-Küche', tags: ['scharf', 'gastro'] },
  { id: 'nachtkrimi', icon: '🕵️', name: 'Krimi-Rätselspiel „Die längste Nacht“ mit Detektiv-Notizbuch', tags: ['spiele', 'lesen'] },
  { id: 'gipfelkarte', icon: '🏔️', name: 'Alpen-Gipfelkarte zum Freirubbeln aller bereisten Berge', tags: ['berge', 'reisen'] },
  // Ergänzt für Türchen 22
  { id: 'nachtzugroman', icon: '📖', name: 'Dicker Nachtzug-Reiseroman für lange Fahrten quer durch Europa', tags: ['lesen', 'reisen'] },
  { id: 'stempelkarussell', icon: '🗂️', name: 'Nostalgisches Büro-Stempelkarussell mit kleiner Ladenkasse', tags: ['buero', 'handel'] },
  { id: 'speisewagengulasch', icon: '🍲', name: 'Deftiges Speisewagen-Gulasch nach Rezept des Bordküchenchefs', tags: ['herzhaft', 'gastro'] },
  { id: 'modellbahn', icon: '🚂', name: 'Modelleisenbahn-Bausatz mit programmierbarer Steuerung', tags: ['it', 'basteln'] },
  { id: 'zugfilme', icon: '🎬', name: 'Filmklassiker-Box „Mord im Orient-Express“ mit Kuscheldecke fürs Sofa', tags: ['film', 'sofa'] },
  { id: 'christrosen', icon: '🌼', name: 'Christrosen im Topf, die mitten im Schnee im Garten blühen', tags: ['garten', 'schnee'] },
  // Ergänzt am 22. Dezember (Wichtel-Postamt)
  { id: 'tischkicker', icon: '⚽', name: 'Tischkicker im Koffer für sportliche Spieleabende', tags: ['spiele', 'sport'] },
  { id: 'kurbelspieluhr', icon: '🎼', name: 'Kurbel-Spieluhr für eigene Melodien, zum Selbstbemalen', tags: ['musik', 'kreativ'] },
  { id: 'mangochili', icon: '🥭', name: 'Fruchtige Mangostreifen mit scharfem Chili und Limette', tags: ['frisch', 'scharf'] },
  { id: 'kaesereifer', icon: '🧀', name: 'Käse-Labor für zu Hause mit Thermometer und Reifeglocke', tags: ['kaese', 'forschung'] },
  { id: 'stadtkaffee', icon: '☕', name: 'Kaffee-Probierpaket aus fünf Großstadt-Röstereien', tags: ['kaffee', 'stadt'] },
  { id: 'fichtenbad', icon: '🛁', name: 'Waldduft-Fichtennadelbad gegen müde Beine nach der Pflegeschicht', tags: ['gesundheit', 'wald'] },
  // Ergänzt für Türchen 23 (Prag)
  { id: 'striezelwalze', icon: '🍩', name: 'Baumstriezel-Backwalze mit Zimtzucker für süße Backabende', tags: ['schoko', 'kochen'] },
  { id: 'uhrbausatz', icon: '🕰️', name: 'Holzbausatz der astronomischen Uhr für Tüftler mit Werkbank und Forschergeist', tags: ['handwerk', 'forschung'] },
  { id: 'marionette', icon: '🎭', name: 'Handbemalte Prager Marionette für das Schultheater', tags: ['kreativ', 'bildung'] },
  { id: 'metroled', icon: '🚇', name: 'Programmierbarer LED-Netzplan der Großstadt-U-Bahn', tags: ['it', 'stadt'] },
  { id: 'pragerschinken', icon: '🍖', name: 'Deftiger Prager Schinken mit höllisch scharfem Meerrettich', tags: ['herzhaft', 'scharf'] },
  { id: 'moldauspieldose', icon: '🎶', name: 'Reise-Spieldose mit Smetanas „Moldau“', tags: ['musik', 'reisen'] },
];

export const GIFT_BY_ID = Object.fromEntries(GIFTS.map(g => [g.id, g]));

export function giftMatches(giftId, profile) {
  const gift = GIFT_BY_ID[giftId];
  if (!gift || !profile?.traits) return false;
  const cats = new Set(Object.values(profile.traits).map(t => t?.cat).filter(Boolean));
  return gift.tags.some(t => cats.has(t));
}

// Geschenk für die automatische Nordpol-Post: passend zum Steckbrief, sonst zufällig
export function pickFittingGift(profile, rnd = Math.random) {
  const pool = GIFTS.filter(g => giftMatches(g.id, profile));
  const list = pool.length ? pool : GIFTS;
  return list[Math.floor(rnd() * list.length)].id;
}
