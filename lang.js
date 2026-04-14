// ===================== LANGUAGE SYSTEM =====================

const LANGUAGES = {
    de: { name: 'Deutsch', flag: '🇩🇪' },
    ru: { name: 'Русский', flag: '🇷🇺' },
    en: { name: 'English', flag: '🇬🇧' },
    fr: { name: 'Français', flag: '🇫🇷' },
    nl: { name: 'Nederlands', flag: '🇳🇱' },
    no: { name: 'Norsk', flag: '🇳🇴' }
};

let currentLang = localStorage.getItem('chechen-app-lang') || 'de';

// ===================== UI STRING TRANSLATIONS =====================

const UI = {
    // Page
    pageTitle: { de:'Lerne mit Sofi Tschetschenisch!', ru:'Учи чеченский с Софи!', en:'Learn Chechen with Sofi!', fr:'Apprends le tchétchène avec Sofi !', nl:'Leer Tsjetsjeens met Sofi!', no:'Lær tsjetsjensk med Sofi!' },
    greeting: { de:'Hallo! Was möchtest du heute lernen?', ru:'Привет! Что ты хочешь выучить сегодня?', en:'Hello! What would you like to learn today?', fr:'Salut ! Qu\'est-ce que tu veux apprendre aujourd\'hui ?', nl:'Hallo! Wat wil je vandaag leren?', no:'Hei! Hva vil du lære i dag?' },
    chooseActivity: { de:'Wähle eine Aktivität', ru:'Выбери занятие', en:'Choose an Activity', fr:'Choisis une activité', nl:'Kies een activiteit', no:'Velg en aktivitet' },

    // Activities
    flashcards: { de:'Karteikarten', ru:'Карточки', en:'Flashcards', fr:'Cartes', nl:'Flashcards', no:'Flashkort' },
    flashcardsDesc: { de:'Lerne neue Wörter', ru:'Учи новые слова', en:'Learn new words', fr:'Apprends de nouveaux mots', nl:'Leer nieuwe woorden', no:'Lær nye ord' },
    quiz: { de:'Wörter-Quiz', ru:'Викторина', en:'Word Quiz', fr:'Quiz de mots', nl:'Woordquiz', no:'Ordquiz' },
    quizDesc: { de:'Teste dein Wissen', ru:'Проверь свои знания', en:'Test your knowledge', fr:'Teste tes connaissances', nl:'Test je kennis', no:'Test kunnskapen din' },
    matching: { de:'Zuordnen', ru:'Сопоставление', en:'Matching', fr:'Associer', nl:'Koppelen', no:'Koble' },
    matchingDesc: { de:'Finde die Paare', ru:'Найди пары', en:'Find the pairs', fr:'Trouve les paires', nl:'Vind de paren', no:'Finn parene' },
    spelling: { de:'Buchstabieren', ru:'Правописание', en:'Spelling', fr:'Orthographe', nl:'Spelling', no:'Staving' },
    spellingDesc: { de:'Schreibe das Wort', ru:'Напиши слово', en:'Write the word', fr:'Écris le mot', nl:'Schrijf het woord', no:'Skriv ordet' },
    reading: { de:'Lesen', ru:'Чтение', en:'Reading', fr:'Lecture', nl:'Lezen', no:'Lesing' },
    readingDesc: { de:'Kleine Geschichten', ru:'Маленькие истории', en:'Short Stories', fr:'Petites histoires', nl:'Korte verhalen', no:'Korte historier' },
    wordhunt: { de:'Wortjagd', ru:'Охота за словами', en:'Word Hunt', fr:'Chasse aux mots', nl:'Woordjacht', no:'Ordjakt' },
    wordhuntDesc: { de:'Finde das richtige Wort', ru:'Найди правильное слово', en:'Find the right word', fr:'Trouve le bon mot', nl:'Vind het juiste woord', no:'Finn riktig ord' },

    // Navigation
    back: { de:'⬅ Zurück', ru:'⬅ Назад', en:'⬅ Back', fr:'⬅ Retour', nl:'⬅ Terug', no:'⬅ Tilbake' },
    chooseLevel: { de:'Wähle dein Level', ru:'Выбери уровень', en:'Choose your Level', fr:'Choisis ton niveau', nl:'Kies je niveau', no:'Velg ditt nivå' },

    // Level descriptions
    levelA0: { de:'Anfänger', ru:'Начинающий', en:'Beginner', fr:'Débutant', nl:'Beginner', no:'Nybegynner' },
    levelA1: { de:'Einfach', ru:'Простой', en:'Easy', fr:'Facile', nl:'Makkelijk', no:'Lett' },
    levelA2: { de:'Alltag', ru:'Повседневный', en:'Everyday', fr:'Quotidien', nl:'Dagelijks', no:'Daglig' },
    levelB1: { de:'Mittel', ru:'Средний', en:'Medium', fr:'Moyen', nl:'Gemiddeld', no:'Middels' },
    levelB2: { de:'Fortgeschritten', ru:'Продвинутый', en:'Advanced', fr:'Avancé', nl:'Gevorderd', no:'Avansert' },

    // Level titles for flashcards
    levelTitleA0: { de:'Level 0: Anfänger', ru:'Уровень 0: Начинающий', en:'Level 0: Beginner', fr:'Niveau 0 : Débutant', nl:'Niveau 0: Beginner', no:'Nivå 0: Nybegynner' },
    levelTitleA1: { de:'Level A1: Einfache Wörter', ru:'Уровень A1: Простые слова', en:'Level A1: Simple Words', fr:'Niveau A1 : Mots simples', nl:'Niveau A1: Eenvoudige woorden', no:'Nivå A1: Enkle ord' },
    levelTitleA2: { de:'Level A2: Erweiterter Alltag', ru:'Уровень A2: Расширенный', en:'Level A2: Everyday Life', fr:'Niveau A2 : Vie quotidienne', nl:'Niveau A2: Dagelijks leven', no:'Nivå A2: Hverdagsliv' },
    levelTitleB1: { de:'Level B1: Mittelschwer', ru:'Уровень B1: Средний', en:'Level B1: Intermediate', fr:'Niveau B1 : Intermédiaire', nl:'Niveau B1: Gemiddeld', no:'Nivå B1: Mellomnivå' },
    levelTitleB2: { de:'Level B2: Fortgeschritten', ru:'Уровень B2: Продвинутый', en:'Level B2: Advanced', fr:'Niveau B2 : Avancé', nl:'Niveau B2: Gevorderd', no:'Nivå B2: Avansert' },

    // Flashcard-specific
    langLabel: { de:'Deutsch', ru:'Русский', en:'English', fr:'Français', nl:'Nederlands', no:'Norsk' },
    chechen: { de:'Tschetschenisch', ru:'Чеченский', en:'Chechen', fr:'Tchétchène', nl:'Tsjetsjeens', no:'Tsjetsjensk' },
    clickToFlip: { de:'Klicke, um umzudrehen!', ru:'Нажми, чтобы перевернуть!', en:'Click to flip!', fr:'Clique pour retourner !', nl:'Klik om te draaien!', no:'Klikk for å snu!' },
    previous: { de:'Vorheriges', ru:'Предыдущее', en:'Previous', fr:'Précédent', nl:'Vorige', no:'Forrige' },
    next: { de:'Nächstes', ru:'Следующее', en:'Next', fr:'Suivant', nl:'Volgende', no:'Neste' },
    startQuiz: { de:'Quiz Starten 🚀', ru:'Начать тест 🚀', en:'Start Quiz 🚀', fr:'Lancer le quiz 🚀', nl:'Start quiz 🚀', no:'Start quiz 🚀' },

    // Quiz
    quizTime: { de:'Quiz Zeit! 🧠', ru:'Время теста! 🧠', en:'Quiz Time! 🧠', fr:'C\'est le quiz ! 🧠', nl:'Quiztijd! 🧠', no:'Quiztid! 🧠' },
    howDoYouSay: { de:'Wie sagt man', ru:'Как сказать', en:'How do you say', fr:'Comment dit-on', nl:'Hoe zeg je', no:'Hvordan sier man' },
    cancel: { de:'⬅ Abbrechen', ru:'⬅ Отмена', en:'⬅ Cancel', fr:'⬅ Annuler', nl:'⬅ Annuleren', no:'⬅ Avbryt' },
    points: { de:'Punkte', ru:'Очки', en:'Points', fr:'Points', nl:'Punten', no:'Poeng' },
    nextQuestion: { de:'Nächste Frage', ru:'Следующий вопрос', en:'Next Question', fr:'Question suivante', nl:'Volgende vraag', no:'Neste spørsmål' },
    wellDone: { de:'Toll gemacht! 🎉', ru:'Отлично! 🎉', en:'Well done! 🎉', fr:'Bravo ! 🎉', nl:'Goed gedaan! 🎉', no:'Godt gjort! 🎉' },
    tryAgain: { de:'Oops! Versuche es noch einmal. 😕', ru:'Ой! Попробуй ещё раз. 😕', en:'Oops! Try again. 😕', fr:'Oups ! Réessaie. 😕', nl:'Oeps! Probeer het opnieuw. 😕', no:'Oops! Prøv igjen. 😕' },
    quizFinished: { de:'Quiz beendet! Du hast {s} Punkte!', ru:'Тест завершён! У тебя {s} очков!', en:'Quiz Finished! You got {s} points!', fr:'Quiz terminé ! Tu as {s} points !', nl:'Quiz afgelopen! Je hebt {s} punten!', no:'Quiz ferdig! Du fikk {s} poeng!' },
    clickCancelBack: { de:"Klicke 'Abbrechen' um zurück zu gehen", ru:"Нажми 'Отмена' чтобы вернуться", en:"Click 'Cancel' to go back", fr:"Clique 'Annuler' pour revenir", nl:"Klik 'Annuleren' om terug te gaan", no:"Klikk 'Avbryt' for å gå tilbake" },

    // Matching
    findPairs: { de:'Finde die Paare! 🔗', ru:'Найди пары! 🔗', en:'Find the Pairs! 🔗', fr:'Trouve les paires ! 🔗', nl:'Vind de paren! 🔗', no:'Finn parene! 🔗' },
    pairs: { de:'Paare', ru:'Пары', en:'Pairs', fr:'Paires', nl:'Paren', no:'Par' },
    superDone: { de:'🎉 Super gemacht!', ru:'🎉 Супер!', en:'🎉 Great job!', fr:'🎉 Super !', nl:'🎉 Super gedaan!', no:'🎉 Flott gjort!' },
    foundAllPairs: { de:'Du hast alle {n} Paare in {t} Sekunden gefunden!', ru:'Ты нашёл все {n} пар за {t} секунд!', en:'You found all {n} pairs in {t} seconds!', fr:'Tu as trouvé les {n} paires en {t} secondes !', nl:'Je vond alle {n} paren in {t} seconden!', no:'Du fant alle {n} par på {t} sekunder!' },

    // Spelling
    spellingHeading: { de:'Buchstabieren! ✏️', ru:'Правописание! ✏️', en:'Spelling! ✏️', fr:'Orthographe ! ✏️', nl:'Spelling! ✏️', no:'Staving! ✏️' },
    writeInChechen: { de:'Schreibe das Wort auf Tschetschenisch:', ru:'Напиши слово по-чеченски:', en:'Write the word in Chechen:', fr:'Écris le mot en tchétchène :', nl:'Schrijf het woord in het Tsjetsjeens:', no:'Skriv ordet på tsjetsjensk:' },
    typeHere: { de:'Tippe hier...', ru:'Введи здесь...', en:'Type here...', fr:'Tape ici...', nl:'Typ hier...', no:'Skriv her...' },
    check: { de:'Prüfen ✓', ru:'Проверить ✓', en:'Check ✓', fr:'Vérifier ✓', nl:'Controleer ✓', no:'Sjekk ✓' },
    hint: { de:'💡 Hinweis', ru:'💡 Подсказка', en:'💡 Hint', fr:'💡 Indice', nl:'💡 Hint', no:'💡 Hint' },
    skip: { de:'Überspringen →', ru:'Пропустить →', en:'Skip →', fr:'Passer →', nl:'Overslaan →', no:'Hopp over →' },
    correct: { de:'Richtig!', ru:'Правильно!', en:'Correct!', fr:'Correct !', nl:'Juist!', no:'Riktig!' },
    notQuite: { de:'Nicht ganz... Versuch nochmal! 🤔', ru:'Не совсем... Попробуй ещё! 🤔', en:'Not quite... Try again! 🤔', fr:'Pas tout à fait... Réessaie ! 🤔', nl:'Niet helemaal... Probeer opnieuw! 🤔', no:'Ikke helt... Prøv igjen! 🤔' },
    done: { de:'✏️ Fertig!', ru:'✏️ Готово!', en:'✏️ Done!', fr:'✏️ Fini !', nl:'✏️ Klaar!', no:'✏️ Ferdig!' },
    youGot: { de:'Du hast {s} von {t} Punkten!', ru:'У тебя {s} из {t} очков!', en:'You got {s} out of {t} points!', fr:'Tu as {s} sur {t} points !', nl:'Je hebt {s} van {t} punten!', no:'Du fikk {s} av {t} poeng!' },
    playAgain: { de:'Nochmal spielen', ru:'Играть снова', en:'Play Again', fr:'Rejouer', nl:'Opnieuw spelen', no:'Spill igjen' },

    // Word Hunt
    wordhuntHeading: { de:'Wortjagd! 🎯', ru:'Охота за словами! 🎯', en:'Word Hunt! 🎯', fr:'Chasse aux mots ! 🎯', nl:'Woordjacht! 🎯', no:'Ordjakt! 🎯' },
    findTranslation: { de:'Finde die Übersetzung für:', ru:'Найди перевод:', en:'Find the translation for:', fr:'Trouve la traduction de :', nl:'Vind de vertaling voor:', no:'Finn oversettelsen for:' },
    exactly: { de:'Genau!', ru:'Точно!', en:'Exactly!', fr:'Exact !', nl:'Precies!', no:'Nøyaktig!' },
    noWord: { de:'Nein,', ru:'Нет,', en:'No,', fr:'Non,', nl:'Nee,', no:'Nei,' },
    wordhuntDone: { de:'🎯 Wortjagd beendet!', ru:'🎯 Охота завершена!', en:'🎯 Word Hunt finished!', fr:'🎯 Chasse terminée !', nl:'🎯 Woordjacht voltooid!', no:'🎯 Ordjakt ferdig!' },

    // Reading
    smallStories: { de:'📖 Kleine Geschichten', ru:'📖 Маленькие истории', en:'📖 Short Stories', fr:'📖 Petites histoires', nl:'📖 Korte verhalen', no:'📖 Korte historier' },
    chooseStory: { de:'Wähle eine Geschichte zum Lesen!', ru:'Выбери историю для чтения!', en:'Choose a story to read!', fr:'Choisis une histoire à lire !', nl:'Kies een verhaal om te lezen!', no:'Velg en historie å lese!' },
    backToList: { de:'⬅ Zurück zur Liste', ru:'⬅ Назад к списку', en:'⬅ Back to List', fr:'⬅ Retour à la liste', nl:'⬅ Terug naar lijst', no:'⬅ Tilbake til listen' },
    translationLabel: { de:'🇩🇪 Übersetzung', ru:'🇷🇺 Перевод', en:'🇬🇧 Translation', fr:'🇫🇷 Traduction', nl:'🇳🇱 Vertaling', no:'🇳🇴 Oversettelse' },
    newWords: { de:'📝 Neue Wörter', ru:'📝 Новые слова', en:'📝 New Words', fr:'📝 Nouveaux mots', nl:'📝 Nieuwe woorden', no:'📝 Nye ord' },
    previousStory: { de:'⬅ Vorherige', ru:'⬅ Предыдущая', en:'⬅ Previous', fr:'⬅ Précédente', nl:'⬅ Vorige', no:'⬅ Forrige' },
    nextStory: { de:'Nächste ➡', ru:'Следующая ➡', en:'Next ➡', fr:'Suivante ➡', nl:'Volgende ➡', no:'Neste ➡' },

    // Footer
    learnWithFun: { de:'Lerne mit Spaß! 🌟', ru:'Учись с удовольствием! 🌟', en:'Learn with Fun! 🌟', fr:'Apprends en t\'amusant ! 🌟', nl:'Leer met plezier! 🌟', no:'Lær med moro! 🌟' },

    // Level selection titles per activity
    flashcardsLevel: { de:'🃏 Karteikarten — Wähle dein Level', ru:'🃏 Карточки — Выбери уровень', en:'🃏 Flashcards — Choose your Level', fr:'🃏 Cartes — Choisis ton niveau', nl:'🃏 Flashcards — Kies je niveau', no:'🃏 Flashkort — Velg ditt nivå' },
    quizLevel: { de:'🧠 Wörter-Quiz — Wähle dein Level', ru:'🧠 Викторина — Выбери уровень', en:'🧠 Word Quiz — Choose your Level', fr:'🧠 Quiz — Choisis ton niveau', nl:'🧠 Woordquiz — Kies je niveau', no:'🧠 Ordquiz — Velg ditt nivå' },
    matchingLevel: { de:'🔗 Zuordnen — Wähle dein Level', ru:'🔗 Сопоставление — Выбери уровень', en:'🔗 Matching — Choose your Level', fr:'🔗 Associer — Choisis ton niveau', nl:'🔗 Koppelen — Kies je niveau', no:'🔗 Koble — Velg ditt nivå' },
    spellingLevel: { de:'✏️ Buchstabieren — Wähle dein Level', ru:'✏️ Правописание — Выбери уровень', en:'✏️ Spelling — Choose your Level', fr:'✏️ Orthographe — Choisis ton niveau', nl:'✏️ Spelling — Kies je niveau', no:'✏️ Staving — Velg ditt nivå' },
    listeningLevel: { de:'🎯 Wortjagd — Wähle dein Level', ru:'🎯 Охота за словами — Выбери уровень', en:'🎯 Word Hunt — Choose your Level', fr:'🎯 Chasse aux mots — Choisis ton niveau', nl:'🎯 Woordjacht — Kies je niveau', no:'🎯 Ordjakt — Velg ditt nivå' },
};

// ===================== HELPER FUNCTIONS =====================

function t(key) {
    const entry = UI[key];
    if (!entry) return key;
    return entry[currentLang] || entry.de || key;
}

function w(obj) {
    return obj[currentLang] || obj.de;
}

// ===================== STORY TIP TRANSLATIONS =====================
// Maps German tooltip text → other language translations

const TIP_TR = {
    // Common words appearing across stories
    'Mein': {ru:'Мой',en:'My',fr:'Mon',nl:'Mijn',no:'Min'},
    'Meine': {ru:'Моя',en:'My',fr:'Ma',nl:'Mijn',no:'Min'},
    'meine': {ru:'мою',en:'my',fr:'ma',nl:'mijn',no:'min'},
    'Ich': {ru:'Я',en:'I',fr:'Je',nl:'Ik',no:'Jeg'},
    'Wir': {ru:'Мы',en:'We',fr:'Nous',nl:'Wij',no:'Vi'},
    'Sie': {ru:'Они',en:'They',fr:'Ils',nl:'Zij',no:'De'},
    'Er': {ru:'Он',en:'He',fr:'Il',nl:'Hij',no:'Han'},
    'Es': {ru:'Это',en:'It',fr:'C\'est',nl:'Het',no:'Det'},
    'ist': {ru:'есть',en:'is',fr:'est',nl:'is',no:'er'},
    'ist (m.)': {ru:'есть (м.)',en:'is (m.)',fr:'est (m.)',nl:'is (m.)',no:'er (m.)'},
    'ist (w.)': {ru:'есть (ж.)',en:'is (f.)',fr:'est (f.)',nl:'is (v.)',no:'er (f.)'},
    'sind': {ru:'есть (мн.)',en:'are',fr:'sont',nl:'zijn',no:'er'},
    'war': {ru:'был',en:'was',fr:'était',nl:'was',no:'var'},
    'waren': {ru:'были',en:'were',fr:'étaient',nl:'waren',no:'var'},
    'hat': {ru:'имеет',en:'has',fr:'a',nl:'heeft',no:'har'},
    'habe': {ru:'люблю',en:'have',fr:'ai',nl:'heb',no:'har'},
    'das': {ru:'это',en:'that',fr:'cela',nl:'dat',no:'det'},
    'er': {ru:'он',en:'he',fr:'il',nl:'hij',no:'han'},

    // Family
    'Familie': {ru:'Семья',en:'Family',fr:'Famille',nl:'Familie',no:'Familie'},
    'Vater': {ru:'Отец',en:'Father',fr:'Père',nl:'Vader',no:'Far'},
    'Mutter': {ru:'Мать',en:'Mother',fr:'Mère',nl:'Moeder',no:'Mor'},
    'Bruder': {ru:'Брат',en:'Brother',fr:'Frère',nl:'Broer',no:'Bror'},
    'Schwester': {ru:'Сестра',en:'Sister',fr:'Sœur',nl:'Zus',no:'Søster'},
    'Brüder': {ru:'Братья',en:'Brothers',fr:'Frères',nl:'Broers',no:'Brødre'},

    // Story 1 specific
    'groß': {ru:'большая',en:'big',fr:'grande',nl:'groot',no:'stor'},
    'Ahmad (Name)': {ru:'Ахмад (Имя)',en:'Ahmad (Name)',fr:'Ahmad (Prénom)',nl:'Ahmad (Naam)',no:'Ahmad (Navn)'},
    'Kheda (Name)': {ru:'Хеда (Имя)',en:'Kheda (Name)',fr:'Kheda (Prénom)',nl:'Kheda (Naam)',no:'Kheda (Navn)'},
    'zusammen': {ru:'вместе',en:'together',fr:'ensemble',nl:'samen',no:'sammen'},
    'Haus / zu Hause': {ru:'Дом',en:'House / at home',fr:'Maison',nl:'Huis / thuis',no:'Hjem'},
    'leben': {ru:'жить',en:'live',fr:'vivre',nl:'wonen',no:'bo'},
    'Liebe': {ru:'Любовь',en:'Love',fr:'Amour',nl:'Liefde',no:'Kjærlighet'},
    'Liebe / gern': {ru:'Любовь / охотно',en:'Love / gladly',fr:'Amour / volontiers',nl:'Liefde / graag',no:'Kjærlighet / gjerne'},

    // Story 2 specific
    'Morgen': {ru:'Утро',en:'Morning',fr:'Matin',nl:'Ochtend',no:'Morgen'},
    'ist geworden': {ru:'наступило',en:'has come',fr:'est arrivé',nl:'is gekomen',no:'har kommet'},
    'bin aufgestanden': {ru:'встал(а)',en:'got up',fr:'me suis levé(e)',nl:'ben opgestaan',no:'sto opp'},
    'Wasser': {ru:'Вода',en:'Water',fr:'Eau',nl:'Water',no:'Vann'},
    'getrunken': {ru:'выпил(а)',en:'drank',fr:'bu',nl:'gedronken',no:'drakk'},
    'Brot': {ru:'Хлеб',en:'Bread',fr:'Pain',nl:'Brood',no:'Brød'},
    'gegessen': {ru:'съел(а)',en:'ate',fr:'mangé',nl:'gegeten',no:'spiste'},
    'Milch': {ru:'Молоко',en:'Milk',fr:'Lait',nl:'Melk',no:'Melk'},
    'gegeben': {ru:'дала',en:'gave',fr:'donné',nl:'gegeven',no:'ga'},
    'Danke': {ru:'Спасибо',en:'Thanks',fr:'Merci',nl:'Dank je',no:'Takk'},

    // Story 3 specific
    'Katze': {ru:'Кошка',en:'Cat',fr:'Chat',nl:'Kat',no:'Katt'},
    'groß (w.)': {ru:'большая (ж.)',en:'big (f.)',fr:'grande (f.)',nl:'groot (v.)',no:'stor (f.)'},
    'Ihr/Sein': {ru:'Её/Его',en:'Her/His',fr:'Son/Sa',nl:'Haar/Zijn',no:'Hennes/Hans'},
    'Name / rot': {ru:'Имя / красный',en:'Name / red',fr:'Nom / rouge',nl:'Naam / rood',no:'Navn / rød'},
    'Masa (Name)': {ru:'Маса (Имя)',en:'Masa (Name)',fr:'Masa (Prénom)',nl:'Masa (Naam)',no:'Masa (Navn)'},
    'weiß': {ru:'белая',en:'white',fr:'blanche',nl:'wit',no:'hvit'},
    'Ihre': {ru:'Её',en:'Her',fr:'Ses',nl:'Haar',no:'Hennes'},
    'Augen': {ru:'Глаза',en:'Eyes',fr:'Yeux',nl:'Ogen',no:'Øyne'},
    'grün': {ru:'зелёные',en:'green',fr:'verts',nl:'groen',no:'grønne'},
    'trinken': {ru:'пить',en:'to drink',fr:'boire',nl:'drinken',no:'drikke'},

    // Story 4 specific
    'Heute': {ru:'Сегодня',en:'Today',fr:'Aujourd\'hui',nl:'Vandaag',no:'I dag'},
    'Sonne': {ru:'Солнце',en:'Sun',fr:'Soleil',nl:'Zon',no:'Sol'},
    'Himmel': {ru:'Небо',en:'Sky',fr:'Ciel',nl:'Hemel',no:'Himmel'},
    'blau': {ru:'голубое',en:'blue',fr:'bleu',nl:'blauw',no:'blå'},
    'Vögel': {ru:'Птицы',en:'Birds',fr:'Oiseaux',nl:'Vogels',no:'Fugler'},
    'fliegen': {ru:'летают',en:'fly',fr:'volent',nl:'vliegen',no:'flyr'},
    'Bäume': {ru:'Деревья',en:'Trees',fr:'Arbres',nl:'Bomen',no:'Trær'},
    'draußen': {ru:'на улице',en:'outside',fr:'dehors',nl:'buiten',no:'ute'},
    'spielen': {ru:'играть',en:'to play',fr:'jouer',nl:'spelen',no:'leke'},
    'gehe (m.)': {ru:'иду (м.)',en:'go (m.)',fr:'vais (m.)',nl:'ga (m.)',no:'går (m.)'},
    'Gut / Schön': {ru:'Хороший / Красивый',en:'Good / Beautiful',fr:'Bon / Beau',nl:'Goed / Mooi',no:'God / Fin'},
    'Tag': {ru:'День',en:'Day',fr:'Jour',nl:'Dag',no:'Dag'},

    // Story 5 specific
    'in die Schule': {ru:'в школу',en:'to school',fr:'à l\'école',nl:'naar school',no:'til skolen'},
    'gehe': {ru:'иду',en:'go',fr:'vais',nl:'ga',no:'går'},
    'Lehrer': {ru:'Учитель',en:'Teacher',fr:'Professeur',nl:'Leraar',no:'Lærer'},
    'gut': {ru:'хороший',en:'good',fr:'bon',nl:'goed',no:'god'},
    'Mensch': {ru:'Человек',en:'Person',fr:'Personne',nl:'Mens',no:'Menneske'},
    'Bücher': {ru:'Книги',en:'Books',fr:'Livres',nl:'Boeken',no:'Bøker'},
    'lesen': {ru:'читаем',en:'read',fr:'lisons',nl:'lezen',no:'leser'},
    'Tschetschenisch': {ru:'Чеченский',en:'Chechen',fr:'Tchétchène',nl:'Tsjetsjeens',no:'Tsjetsjensk'},
    'Sprache': {ru:'Язык',en:'Language',fr:'Langue',nl:'Taal',no:'Språk'},
    'lernen': {ru:'учим',en:'learn',fr:'apprenons',nl:'leren',no:'lærer'},
    'Schule': {ru:'Школа',en:'School',fr:'École',nl:'School',no:'Skole'},
    'schön': {ru:'красивое',en:'beautiful',fr:'beau',nl:'mooi',no:'fint'},
    'Ort': {ru:'Место',en:'Place',fr:'Endroit',nl:'Plek',no:'Sted'},

    // Story 6 specific
    'Markt': {ru:'Рынок',en:'Market',fr:'Marché',nl:'Markt',no:'Marked'},
    'auf / hin': {ru:'на / к',en:'to / onto',fr:'sur / vers',nl:'op / naar',no:'på / til'},
    'gehend (w.)': {ru:'идущая (ж.)',en:'going (f.)',fr:'allant (f.)',nl:'gaand (v.)',no:'gående (f.)'},
    'mit ihr': {ru:'с ней',en:'with her',fr:'avec elle',nl:'met haar',no:'med henne'},
    'Fleisch': {ru:'Мясо',en:'Meat',fr:'Viande',nl:'Vlees',no:'Kjøtt'},
    'kaufen': {ru:'покупаем',en:'buy',fr:'achetons',nl:'kopen',no:'kjøper'},
    'Äpfel': {ru:'Яблоки',en:'Apples',fr:'Pommes',nl:'Appels',no:'Epler'},
    'Geld': {ru:'Деньги',en:'Money',fr:'Argent',nl:'Geld',no:'Penger'},
    'gibt': {ru:'даёт',en:'gives',fr:'donne',nl:'geeft',no:'gir'},

    // Story 7 specific
    'Berg': {ru:'Гора',en:'Mountain',fr:'Montagne',nl:'Berg',no:'Fjell'},
    'auf': {ru:'на',en:'on / to',fr:'sur',nl:'op',no:'på'},
    'sind gefahren': {ru:'поехали',en:'went / drove',fr:'sommes allés',nl:'zijn gereden',no:'dro'},
    'hoch': {ru:'высокая',en:'high',fr:'haut',nl:'hoog',no:'høy'},
    'Natur': {ru:'Природа',en:'Nature',fr:'Nature',nl:'Natuur',no:'Natur'},
    'Wasser / Fluss': {ru:'Вода / Река',en:'Water / River',fr:'Eau / Rivière',nl:'Water / Rivier',no:'Vann / Elv'},
    'floss (vorbei)': {ru:'протекала',en:'flowed (past)',fr:'coulait',nl:'stroomde (voorbij)',no:'rant (forbi)'},
    'Lied': {ru:'Песня',en:'Song',fr:'Chanson',nl:'Lied',no:'Sang'},
    'singen': {ru:'петь',en:'sing',fr:'chanter',nl:'zingen',no:'synge'},
    'taten': {ru:'делали',en:'did',fr:'faisaient',nl:'deden',no:'gjorde'},
    'Herz': {ru:'Сердце',en:'Heart',fr:'Cœur',nl:'Hart',no:'Hjerte'},
    'in / auf': {ru:'в / на',en:'in / on',fr:'dans / sur',nl:'in / op',no:'i / på'},
    'behalten': {ru:'сохранить',en:'to keep',fr:'garder',nl:'bewaren',no:'beholde'},

    // Story 8 specific
    'Heimat': {ru:'Родина',en:'Homeland',fr:'Patrie',nl:'Vaderland',no:'Hjemland'},
    'Tschetschenien': {ru:'Чечня',en:'Chechnya',fr:'Tchétchénie',nl:'Tsjetsjenië',no:'Tsjetsjenia'},
    'Dort': {ru:'Там',en:'There',fr:'Là-bas',nl:'Daar',no:'Der'},
    'Berge': {ru:'Горы',en:'Mountains',fr:'Montagnes',nl:'Bergen',no:'Fjell'},
    'tschetschenische': {ru:'чеченский',en:'Chechen',fr:'tchétchène',nl:'Tsjetsjeense',no:'tsjetsjensk'},
    'Bruderschaft': {ru:'Братство',en:'Brotherhood',fr:'Fraternité',nl:'Broederschap',no:'Brorskap'},
    'Respekt': {ru:'Уважение',en:'Respect',fr:'Respect',nl:'Respect',no:'Respekt'},
    'Geduld': {ru:'Терпение',en:'Patience',fr:'Patience',nl:'Geduld',no:'Tålmodighet'},
    'unser': {ru:'наш',en:'our',fr:'notre',nl:'ons',no:'vår'},
    'Weg': {ru:'Путь',en:'Way / Path',fr:'Chemin',nl:'Weg',no:'Vei'},

    // Story 9 specific
    'Einmal': {ru:'Однажды',en:'Once',fr:'Il était une fois',nl:'Er was eens',no:'En gang'},
    'in einer Zeit': {ru:'давным-давно',en:'upon a time',fr:'dans un temps',nl:'in een tijd',no:'i en tid'},
    'drei': {ru:'три',en:'three',fr:'trois',nl:'drie',no:'tre'},
    'fleißig': {ru:'трудолюбивые',en:'hardworking',fr:'travailleurs',nl:'ijverig',no:'flittige'},
    'Der älteste': {ru:'Старший',en:'The eldest',fr:'L\'aîné',nl:'De oudste',no:'Den eldste'},
    'seiend (m.)': {ru:'являющийся (м.)',en:'being (m.)',fr:'étant (m.)',nl:'zijnde (m.)',no:'værende (m.)'},
    'mutig': {ru:'храбрый',en:'brave',fr:'courageux',nl:'moedig',no:'modig'},
    'Der mittlere': {ru:'Средний',en:'The middle',fr:'Le moyen',nl:'De middelste',no:'Den mellomste'},
    'klug': {ru:'умный',en:'smart',fr:'intelligent',nl:'slim',no:'klok'},
    'habend': {ru:'имеющий',en:'having',fr:'ayant',nl:'hebbend',no:'havende'},
    'Der jüngste': {ru:'Младший',en:'The youngest',fr:'Le plus jeune',nl:'De jongste',no:'Den yngste'},
    'im Sinn': {ru:'в виду',en:'in mind',fr:'à l\'esprit',nl:'in gedachten',no:'i tankene'},
    'haltend': {ru:'помня',en:'keeping',fr:'gardant',nl:'houdend',no:'holdende'},
    'Zusammenhalt': {ru:'Единство',en:'Unity',fr:'Solidarité',nl:'Saamhorigheid',no:'Samhold'},
    'Kraft': {ru:'Сила',en:'Strength',fr:'Force',nl:'Kracht',no:'Kraft'},

    // Story 10 specific
    'Der Fuchs': {ru:'Лиса',en:'The Fox',fr:'Le Renard',nl:'De Vos',no:'Reven'},
    'на': {ru:'на',en:'at / on',fr:'sur',nl:'op',no:'på'},
    'kaufend': {ru:'покупая',en:'buying',fr:'achetant',nl:'kopend',no:'kjøpende'},
    'Ihm': {ru:'Ему',en:'Him',fr:'Lui',nl:'Hem',no:'Ham'},
    'der Wolf': {ru:'Волк',en:'the Wolf',fr:'le Loup',nl:'de Wolf',no:'Ulven'},
    'sah': {ru:'увидел',en:'saw',fr:'a vu',nl:'zag',no:'så'},
    'hungrig': {ru:'голодный',en:'hungry',fr:'affamé',nl:'hongerig',no:'sulten'},
    '«Mein': {ru:'«Мой',en:'"My',fr:'«Mon',nl:'"Mijn',no:'«Min'},
    'Freund': {ru:'Друг',en:'Friend',fr:'Ami',nl:'Vriend',no:'Venn'},
    'gib': {ru:'дай',en:'give',fr:'donne',nl:'geef',no:'gi'},
    'mir': {ru:'мне',en:'me',fr:'moi',nl:'mij',no:'meg'},
    'Fleisch»': {ru:'мясо»',en:'meat"',fr:'viande»',nl:'vlees"',no:'kjøtt»'},
    'sagte': {ru:'сказал',en:'said',fr:'dit',nl:'zei',no:'sa'},
    'der Wolf ': {ru:'Волк',en:'the Wolf',fr:'le Loup',nl:'de Wolf',no:'Ulven'},
    'Antwort': {ru:'Ответ',en:'Answer',fr:'Réponse',nl:'Antwoord',no:'Svar'},
    'gab': {ru:'дал',en:'gave',fr:'donna',nl:'gaf',no:'ga'},
    '«Wer arbeitet': {ru:'«Кто работает',en:'"Who works',fr:'«Qui travaille',nl:'"Wie werkt',no:'«Den som jobber'},
    'für den': {ru:'тому',en:'for whom',fr:'pour celui',nl:'voor wie',no:'for den'},
    'Essen': {ru:'Еда',en:'Food',fr:'Nourriture',nl:'Eten',no:'Mat'},
    'wird': {ru:'будет',en:'will be',fr:'sera',nl:'zal',no:'vil bli'},
    'sein»': {ru:'есть»',en:'be"',fr:'là»',nl:'zijn"',no:'ha»'},
    'reuevoll': {ru:'раскаявшись',en:'regretful',fr:'plein de regret',nl:'berouwvol',no:'angrende'},
    'wurde': {ru:'стал',en:'became',fr:'devint',nl:'werd',no:'ble'},

    // Story 11 specific
    'Ein wahrer Mann / Krieger': {ru:'Настоящий мужчина / Воин',en:'A true man / Warrior',fr:'Un vrai homme / Guerrier',nl:'Een echte man / Krijger',no:'En sann mann / Kriger'},
    'Feuer / Herz': {ru:'Огонь / Сердце',en:'Fire / Heart',fr:'Feu / Cœur',nl:'Vuur / Hart',no:'Ild / Hjerte'},
    'Mut / Standhaftigkeit': {ru:'Мужество / Стойкость',en:'Courage / Steadfastness',fr:'Courage / Fermeté',nl:'Moed / Standvastigheid',no:'Mot / Standhaftighet'},
    'Tapferkeit': {ru:'Храбрость',en:'Bravery',fr:'Bravoure',nl:'Dapperheid',no:'Tapperhet'},
    'oder': {ru:'или',en:'or',fr:'ou',nl:'of',no:'eller'},
    'nicht': {ru:'не',en:'not',fr:'ne pas',nl:'niet',no:'ikke'},
    'Geduld ': {ru:'Терпение',en:'Patience',fr:'Patience',nl:'Geduld',no:'Tålmodighet'},
    'Die Erfahrung': {ru:'Опыт',en:'Experience',fr:'L\'expérience',nl:'De ervaring',no:'Erfaringen'},
    'sagt': {ru:'говорит',en:'says',fr:'dit',nl:'zegt',no:'sier'},
    '«Verständnis': {ru:'«Понимание',en:'"Understanding',fr:'«Compréhension',nl:'"Begrip',no:'«Forståelse'},
    'wo ist': {ru:'где есть',en:'where there is',fr:'où il y a',nl:'waar is',no:'hvor det er'},
    'Gerechtigkeit': {ru:'Справедливость',en:'Justice',fr:'Justice',nl:'Gerechtigheid',no:'Rettferdighet'},
    'Anstand / Ethik': {ru:'Приличие / Этика',en:'Decency / Ethics',fr:'Bienséance / Éthique',nl:'Fatsoen / Ethiek',no:'Anstendighet / Etikk'},
    'für immer': {ru:'навсегда',en:'forever',fr:'pour toujours',nl:'voor altijd',no:'for alltid'},
    'habend ': {ru:'имеющий',en:'having',fr:'ayant',nl:'hebbend',no:'havende'},

    // Additional common words
    'ду': {ru:'есть',en:'is',fr:'est',nl:'is',no:'er'},
    'ю': {ru:'есть',en:'is',fr:'est',nl:'is',no:'er'},
    'ву': {ru:'есть (м.)',en:'is (m.)',fr:'est (m.)',nl:'is (m.)',no:'er (m.)'},
    'дара': {ru:'был(а)',en:'was',fr:'était',nl:'was',no:'var'},
    'бу': {ru:'есть',en:'is/has',fr:'est/a',nl:'is/heeft',no:'er/har'},
};

function tipT(germanTip) {
    if (currentLang === 'de') return germanTip;
    const entry = TIP_TR[germanTip];
    return entry ? (entry[currentLang] || germanTip) : germanTip;
}
