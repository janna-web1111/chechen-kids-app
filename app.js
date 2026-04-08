// Vocabulary Data by Level
const vocabulary = {
    'A0': [
        { de: 'Vater', ce: 'Да', pro: 'Da' },
        { de: 'Mutter', ce: 'Нана', pro: 'Nana' },
        { de: 'Sohn', ce: 'КIант', pro: 'K\'ant' },
        { de: 'Tochter', ce: 'ЙоI', pro: 'Jo\'' },
        { de: 'Wasser', ce: 'Хи', pro: 'Xi' },
        { de: 'Brot', ce: 'Кхача / Бепиг', pro: 'Khacha / Bepig' },
        { de: 'Haus', ce: 'ЦIа', pro: 'Ts\'a' },
        { de: 'Ja', ce: 'ХIаъ', pro: 'Ha\'' },
        { de: 'Nein', ce: 'ХIан-хIа', pro: 'Han-ha' },
        { de: 'Danke', ce: 'Баркалла', pro: 'Barkalla' },
        { de: 'Bruder', ce: 'Ваша', pro: 'Vasha' },
        { de: 'Schwester', ce: 'Йиша', pro: 'Yisha' },
        { de: 'Kind', ce: 'Бер', pro: 'Ber' },
        { de: 'Milch', ce: 'Шура', pro: 'Shura' },
        { de: 'Fleisch', ce: 'Жижиг', pro: 'Zhizhig' },
        { de: 'Eins (1)', ce: 'Цхьаъ', pro: 'Tskha\'' },
        { de: 'Zwei (2)', ce: 'Шиъ', pro: 'Shi\'' },
        { de: 'Drei (3)', ce: 'Кхоъ', pro: 'Kho\'' },
        { de: 'Großmutter', ce: 'Баба', pro: 'Baba' },
        { de: 'Großvater', ce: 'Дада', pro: 'Dada' },
        // --- 10 neue Wörter ---
        { de: 'Kopf', ce: 'Корта', pro: 'Korta' },
        { de: 'Hand', ce: 'Ка', pro: 'Ka' },
        { de: 'Fuß', ce: 'Ког', pro: 'Kog' },
        { de: 'Mund', ce: 'Батт', pro: 'Batt' },
        { de: 'Nase', ce: 'Мара', pro: 'Mara' },
        { de: 'Ohr', ce: 'Лерг', pro: 'Lerg' },
        { de: 'Zunge', ce: 'Мотт', pro: 'Mott' },
        { de: 'Salz', ce: 'Тоьхар', pro: 'Tohar' },
        { de: 'Feuer', ce: 'ЦIе', pro: 'Ts\'e' },
        { de: 'Regen', ce: 'Догу', pro: 'Dogu' },
        // --- 20 weitere Wörter ---
        { de: 'Vier (4)', ce: 'Диъ', pro: 'Di\'' },
        { de: 'Fünf (5)', ce: 'Пхиъ', pro: 'Phi\'' },
        { de: 'Sechs (6)', ce: 'Ялх', pro: 'Yalkh' },
        { de: 'Sieben (7)', ce: 'ВорхI', pro: 'Vorh\'' },
        { de: 'Acht (8)', ce: 'БархI', pro: 'Barh\'' },
        { de: 'Neun (9)', ce: 'Исс', pro: 'Iss' },
        { de: 'Blau', ce: 'Сийна', pro: 'Siyna' },
        { de: 'Gelb', ce: 'Можа', pro: 'Mozha' },
        { de: 'Braun', ce: 'Боьра', pro: 'Bora' },
        { de: 'Birne', ce: 'Кхор', pro: 'Khor' },
        { de: 'Pflaume', ce: 'Хьач', pro: 'Hach' },
        { de: 'Pfirsich', ce: 'ГIаьтт', pro: 'G\'att' },
        { de: 'Zucker', ce: 'Шекар', pro: 'Shekar' },
        { de: 'Ei', ce: 'Хьаъ', pro: 'Ha\'' },
        { de: 'Käse', ce: 'Нехча', pro: 'Nekhcha' },
        { de: 'Tee', ce: 'Чай', pro: 'Chay' },
        { de: 'Suppe', ce: 'Чорпа', pro: 'Chorpa' },
        { de: 'Honig', ce: 'Моз', pro: 'Moz' },
        { de: 'Butter', ce: 'Даьтта', pro: 'Datta' },
        { de: 'Pfeffer', ce: 'Бурч', pro: 'Burch' }
    ],
    'A1': [
        { de: 'Tür', ce: 'НеI', pro: 'Ne\'' },
        { de: 'Fenster', ce: 'Кор', pro: 'Kor' },
        { de: 'Baum', ce: 'Ditt (Дитт)', pro: 'Ditt' },
        { de: 'Sonne', ce: 'Малх', pro: 'Malx' },
        { de: 'Apfel', ce: 'Iаж', pro: '\'Azh' },
        { de: 'Katze', ce: 'Цициг', pro: 'Tsitsig' },
        { de: 'Hund', ce: 'ЖIаьла', pro: 'Zha\'la' },
        { de: 'Groß', ce: 'Доккха', pro: 'Dokkha' },
        { de: 'Klein', ce: 'Жимма', pro: 'Zhimma' },
        { de: 'Gut', ce: 'Дика', pro: 'Dika' },
        { de: 'Mond', ce: 'Бутт', pro: 'Butt' },
        { de: 'Stern', ce: 'Седа', pro: 'Seda' },
        { de: 'Berg', ce: 'Лам', pro: 'Lam' },
        { de: 'Schnee', ce: 'Ло', pro: 'Lo' },
        { de: 'Vogel', ce: 'Олхазар', pro: 'Olkhazar' },
        { de: 'Pferd', ce: 'Говр', pro: 'Govr' },
        { de: 'Rot', ce: 'ЦIе', pro: 'Ts\'e' },
        { de: 'Weiß', ce: 'КIайн', pro: 'K\'ajn' },
        { de: 'Schwarz', ce: 'Iаьржа', pro: '\'Arzha' },
        { de: 'Auge', ce: 'БIаьрг', pro: 'B\'arg' },
        // --- 10 neue Wörter ---
        { de: 'Fluss', ce: 'Хи', pro: 'Xi' },
        { de: 'Wald', ce: 'Хьун', pro: 'Hjun' },
        { de: 'Blume', ce: 'Зезаг', pro: 'Zezag' },
        { de: 'Gras', ce: 'Буц', pro: 'Buts' },
        { de: 'Kuh', ce: 'Жий', pro: 'Zhij' },
        { de: 'Schaf', ce: 'Уьстагь', pro: 'Ustag' },
        { de: 'Fisch', ce: 'ЧIара', pro: 'Ch\'ara' },
        { de: 'Vier (4)', ce: 'Диъ', pro: 'Di\'' },
        { de: 'Fünf (5)', ce: 'Пхиъ', pro: 'Phi\'' },
        { de: 'Zehn (10)', ce: 'Итт', pro: 'Itt' },
        // --- 20 weitere Wörter ---
        { de: 'Tisch', ce: 'Стол', pro: 'Stol' },
        { de: 'Stuhl', ce: 'ГIант', pro: 'G\'ant' },
        { de: 'Bett', ce: 'Мотт', pro: 'Mott' },
        { de: 'Löffel', ce: 'Чами', pro: 'Chami' },
        { de: 'Gabel', ce: 'Вилка', pro: 'Vilka' },
        { de: 'Messer', ce: 'Урс', pro: 'Urs' },
        { de: 'Kleidung', ce: 'Бедар', pro: 'Bedar' },
        { de: 'Mütze', ce: 'Куй', pro: 'Kuj' },
        { de: 'Jacke', ce: 'Куртка', pro: 'Kurtka' },
        { de: 'Hose', ce: 'Хеча', pro: 'Xecha' },
        { de: 'Bär', ce: 'Ча', pro: 'Cha' },
        { de: 'Wolf', ce: 'Борз', pro: 'Borz' },
        { de: 'Fuchs', ce: 'Цхьогал', pro: 'Tsxogal' },
        { de: 'Hase', ce: 'Пхьагал', pro: 'Pxagal' },
        { de: 'Maus', ce: 'Дехк', pro: 'Dexk' },
        { de: 'Elefant', ce: 'Пийл', pro: 'Piyl' },
        { de: 'Löwe', ce: 'Лом', pro: 'Lom' },
        { de: 'Tiger', ce: 'Тигр', pro: 'Tigr' },
        { de: 'Monkey', ce: 'Маймун', pro: 'Majmun' },
        { de: 'Giraffe', ce: 'Жираф', pro: 'Zhiraf' }
    ],
    'A2': [
        { de: 'Schule', ce: 'Школа', pro: 'Shkola' },
        { de: 'Lehrer', ce: 'Хьехархо', pro: 'Xjexarxo' },
        { de: 'Schüler', ce: 'Дешархо', pro: 'Desharxo' },
        { de: 'Freund', ce: 'ДоттагI', pro: 'Dottagh' },
        { de: 'Buch', ce: 'Книга', pro: 'Kniga' },
        { de: 'Zeit', ce: 'Хан', pro: 'Xan' },
        { de: 'Auto', ce: 'Машен', pro: 'Mashen' },
        { de: 'Küche', ce: 'Кухни', pro: 'Kuxni' },
        { de: 'Straße', ce: 'Урам', pro: 'Uram' },
        { de: 'Stadt', ce: 'ГIала', pro: 'Ghala' },
        { de: 'Arzt', ce: 'Лор', pro: 'Lor' },
        { de: 'Geld', ce: 'Ахча', pro: 'Ahcha' },
        { de: 'Garten', ce: 'Беш', pro: 'Besh' },
        { de: 'Messer', ce: 'Урс', pro: 'Urs' },
        { de: 'Erde', ce: 'Латта', pro: 'Latta' },
        { de: 'Himmel', ce: 'Стигал', pro: 'Stigal' },
        { de: 'Winter', ce: 'Iа', pro: '\'A' },
        { de: 'Sommer', ce: 'Аьхке', pro: 'Ahke' },
        { de: 'Frühling', ce: 'БIаьсте', pro: 'B\'aste' },
        { de: 'Herbst', ce: 'Гуьйре', pro: 'Gujre' },
        // --- 10 neue Wörter ---
        { de: 'Heft', ce: 'Тетрадь', pro: 'Tetrad' },
        { de: 'Stift', ce: 'Ручка', pro: 'Ruchka' },
        { de: 'Tisch', ce: 'Стол', pro: 'Stol' },
        { de: 'Stuhl', ce: 'Гlенаш', pro: 'Genash' },
        { de: 'Tasse', ce: 'Стакан', pro: 'Stakan' },
        { de: 'Teller', ce: 'Тхьовла', pro: 'Thovla' },
        { de: 'Löffel', ce: 'Чами', pro: 'Chami' },
        { de: 'Kleidung', ce: 'Бедар', pro: 'Bedar' },
        { de: 'Schuhe', ce: 'Маьхьси', pro: 'Mahsi' },
        { de: 'Rucksack', ce: 'ТIайжа', pro: 'T\'ajzha' },
        // --- 20 weitere Wörter ---
        { de: 'Krankenhaus', ce: 'Больница', pro: 'Bol\'nitsa' },
        { de: 'Apotheke', ce: 'Аптека', pro: 'Apteka' },
        { de: 'Polizei', ce: 'Полица', pro: 'Politsa' },
        { de: 'Flughafen', ce: 'Аэропорт', pro: 'Aeroport' },
        { de: 'Bahnhof', ce: 'Вокзал', pro: 'Vokzal' },
        { de: 'Flugzeug', ce: 'Кеман', pro: 'Keman' },
        { de: 'Zug', ce: 'Поезд', pro: 'Poezd' },
        { de: 'Fahrrad', ce: 'Велосипед', pro: 'Velosiped' },
        { de: 'Boot', ce: 'Кий / Хикеман', pro: 'Kiy / Xikeman' },
        { de: 'Brücke', ce: 'ТIай', pro: 'T\'aj' },
        { de: 'Park', ce: 'Парк', pro: 'Park' },
        { de: 'Zoo', ce: 'Зоопарк', pro: 'Zoopark' },
        { de: 'Museum', ce: 'Музей', pro: 'Muzej' },
        { de: 'Kino', ce: 'Кино', pro: 'Kino' },
        { de: 'Ozean', ce: 'Океан', pro: 'Okean' },
        { de: 'See', ce: 'Iам', pro: 'Am' },
        { de: 'Wüste', ce: 'ГIум', pro: 'Ghum' },
        { de: 'Insel', ce: 'ГӀайре', pro: 'Ghajre' },
        { de: 'Dorf', ce: 'Юрт', pro: 'Yurt' },
        { de: 'Land', ce: 'Мохк', pro: 'Moxk' }
    ],
    'B1': [
        { de: 'Gesundheit', ce: 'Могушалла', pro: 'Mogushalla' },
        { de: 'Wissenschaft', ce: 'Iилма', pro: '\'Ilma' },
        { de: 'Arbeit', ce: 'Болх', pro: 'Bolx' },
        { de: 'Urlaub', ce: 'СадаIар', pro: 'Sada\'ar' },
        { de: 'Natur', ce: 'Iалам', pro: '\'Alam' },
        { de: 'Zukunft', ce: 'ТIейогIу хан', pro: 'T\'ejoghu xan' },
        { de: 'Erfahrung', ce: 'Зеделларг', pro: 'Zedellarg' },
        { de: 'Entwicklung', ce: 'Кхиар', pro: 'Khjiar' },
        { de: 'Staat', ce: 'Пачхьалкх', pro: 'Pachxjalkx' },
        { de: 'Sprache', ce: 'Мотт', pro: 'Mott' },
        { de: 'Freundschaft', ce: 'ДоттагIалла', pro: 'Dottag\'alla' },
        { de: 'Krieg', ce: 'ТIом', pro: 'T\'om' },
        { de: 'Herz', ce: 'Дог', pro: 'Dog' },
        { de: 'Religion', ce: 'Дин', pro: 'Din' },
        { de: 'Weg', ce: 'Некъ', pro: 'Nek\'' },
        { de: 'Lied', ce: 'Илли', pro: 'Illi' },
        { de: 'Tanz', ce: 'Хелхар', pro: 'Xelxar' },
        { de: 'Hochzeit', ce: 'Ловзар', pro: 'Lovzar' },
        { de: 'Geschichte', ce: 'Тарих', pro: 'Tarix' },
        { de: 'Seele', ce: 'Са', pro: 'Sa' },
        // --- 10 neue Wörter ---
        { de: 'Nachbar', ce: 'Лулахо', pro: 'Lulaho' },
        { de: 'Gebet', ce: 'Ламаз', pro: 'Lamaz' },
        { de: 'Abend', ce: 'Суьйре', pro: 'Sujre' },
        { de: 'Morgen (früh)', ce: 'Iуьйре', pro: 'Iujre' },
        { de: 'Nacht', ce: 'БуьйсА', pro: 'Bujsa' },
        { de: 'Wahrheit', ce: 'Бакъдерг', pro: 'Baq\'derg' },
        { de: 'Lüge', ce: 'Пуъ', pro: 'Pu\'' },
        { de: 'Kraft', ce: 'Нiийсо', pro: 'Nijso' },
        { de: 'Stimme', ce: 'Аз', pro: 'Az' },
        { de: 'Wort', ce: 'Дош', pro: 'Dosh' },
        // --- 20 weitere Wörter ---
        { de: 'Glück', ce: 'Ирс', pro: 'Irs' },
        { de: 'Liebe', ce: 'Безам', pro: 'Bezam' },
        { de: 'Freude', ce: 'Хазахетар', pro: 'Xazaxetar' },
        { de: 'Angst', ce: 'Кхерам', pro: 'Xeram' },
        { de: 'Hass', ce: 'Цабезам', pro: 'Tsabezam' },
        { de: 'Trauer', ce: 'ГIайгIа', pro: 'Gajga' },
        { de: 'Gedanke', ce: 'Ойла', pro: 'Ojla' },
        { de: 'Traum', ce: 'ГIан', pro: 'Gan' },
        { de: 'Geist', ce: 'Дун', pro: 'Dun' },
        { de: 'Kraft', ce: 'Ницкъ', pro: 'Nitsq' },
        { de: 'Hilfe', ce: 'ГIо', pro: 'G\'o' },
        { de: 'Geschenk', ce: 'СовгIат', pro: 'Sovgat' },
        { de: 'Fehler', ce: 'ГIалат', pro: 'Galat' },
        { de: 'Erfolg', ce: 'Кхиам', pro: 'Xiam' },
        { de: 'Sieg', ce: 'Толам', pro: 'Tolam' },
        { de: 'Frieden', ce: 'Машар', pro: 'Mashar' },
        { de: 'Gesetz', ce: 'Закон', pro: 'Zakon' },
        { de: 'Recht', ce: 'Бакъо', pro: 'Baq\'o' },
        { de: 'Kultur', ce: 'Культура', pro: 'Kul\'tura' },
        { de: 'Wissen', ce: 'Хаар', pro: 'Haar' }
    ],
    'B2': [
        { de: 'Frieden / Ruhe', ce: 'Синтем', pro: 'Sintem' },
        { de: 'Anstand / Ethik', ce: 'ГIиллакх', pro: 'Ghillakx' },
        { de: 'Verständnis', ce: 'Кхетам', pro: 'Kxetam' },
        { de: 'Geduld', ce: 'Собар', pro: 'Sobar' },
        { de: 'Verantwortung', ce: 'Жоьпалла', pro: 'Zho\'palla' },
        { de: 'Erinnerung', ce: 'Дакхажам', pro: 'Daqazham' },
        { de: 'Zweifel', ce: 'Шек', pro: 'Shek' },
        { de: 'Gerechtigkeit', ce: 'Бакъо', pro: 'Baq\'o' },
        { de: 'Respekt', ce: 'Ларам', pro: 'Laram' },
        { de: 'Weisheit', ce: 'Хьекъал', pro: 'Xjeq\'al' },
        { de: 'Ehre', ce: 'Сий', pro: 'Sij' },
        { de: 'Stolz', ce: 'Яхь', pro: 'Yah\'' },
        { de: 'Tapferkeit', ce: 'Майралла', pro: 'Majralla' },
        { de: 'Heimat', ce: 'Даймохк', pro: 'Dajmoxk' },
        { de: 'Freiheit', ce: 'Маршо', pro: 'Marsho' },
        { de: 'Bruderschaft', ce: 'Вошалла', pro: 'Voshalla' },
        { de: 'Gewissen', ce: 'Ийман', pro: 'Ijman' },
        { de: 'Mut', ce: 'Доьналла', pro: 'Donalla' },
        { de: 'Schicksal', ce: 'Кисмат', pro: 'Kismat' },
        { de: 'Treue', ce: 'Тешам', pro: 'Tesham' },
        // --- 10 neue Wörter ---
        { de: 'Einsamkeit', ce: 'Цабезам', pro: 'Tsabezam' },
        { de: 'Hoffnung', ce: 'Дог тоьхна', pro: 'Dog tohna' },
        { de: 'Versprechen', ce: 'Деха', pro: 'Deha' },
        { de: 'Wissen', ce: 'Хаар', pro: 'Haar' },
        { de: 'Stille', ce: 'Тийналла', pro: 'Tijnalla' },
        { de: 'Traum', ce: 'Гlа', pro: 'Ga' },
        { de: 'Wahrheit', ce: 'Бакъо', pro: 'Baq\'o' },
        { de: 'Zusammenhalt', ce: 'Нийсалла', pro: 'Nijsalla' },
        { de: 'Dankbarkeit', ce: 'Баркалла', pro: 'Barkalla' },
        { de: 'Überlieferung', ce: 'Iадат', pro: 'Adat' },
        // --- 20 weitere Wörter ---
        { de: 'Phantasie', ce: 'Фантази', pro: 'Fantazi' },
        { de: 'Kreativität', ce: 'Кхолларалла', pro: 'Xollaralla' },
        { de: 'Inspiration', ce: 'Илхам', pro: 'Ilxam' },
        { de: 'Philosophie', ce: 'Философи', pro: 'Filosofi' },
        { de: 'Logik', ce: 'Логика', pro: 'Logika' },
        { de: 'Theorie', ce: 'Теори', pro: 'Teori' },
        { de: 'Hypothese', ce: 'Гипотеза', pro: 'Gipoteza' },
        { de: 'Beweis', ce: 'Тоьшалла', pro: 'Toshalla' },
        { de: 'Argument', ce: 'Аргумент', pro: 'Argument' },
        { de: 'Diskussion', ce: 'Дискусси', pro: 'Diskussi' },
        { de: 'Kompromiss', ce: 'Компромисс', pro: 'Kompromiss' },
        { de: 'Konflikt', ce: 'Конфликт', pro: 'Конфликт' },
        { de: 'Lösung', ce: 'Сацам', pro: 'Satsam' },
        { de: 'Ziel', ce: 'Iалашо', pro: 'Alasho' },
        { de: 'Vision', ce: 'Визи', pro: 'Vizi' },
        { de: 'Strategie', ce: 'Стратеги', pro: 'Strategi' },
        { de: 'Methode', ce: 'Метод', pro: 'Metod' },
        { de: 'Analyse', ce: 'Анализ', pro: 'Analiz' },
        { de: 'Kritik', ce: 'Критика', pro: 'Kritika' },
        { de: 'Toleranz', ce: 'Сатохар', pro: 'Satoxar' }
    ]
};

// ===================== STATE =====================
let currentLevel = 'A0';
let currentWordIndex = 0;
let isFlipped = false;
let currentQuizIndex = 0;
let score = 0;
let quizPool = [];
let currentActivity = 'flashcards'; // tracks which game to start after level selected

// ===================== VIEWS =====================
const views = {
    dashboard: document.getElementById('dashboard-view'),
    selection: document.getElementById('level-selection'),
    flashcards: document.getElementById('flashcards-view'),
    quiz: document.getElementById('quiz-view'),
    matching: document.getElementById('matching-view'),
    spelling: document.getElementById('spelling-view'),
    wordhunt: document.getElementById('wordhunt-view'),
    readingList: document.getElementById('reading-list-view'),
    storyReader: document.getElementById('story-reader-view')
};

function switchView(viewName) {
    Object.values(views).forEach(v => v.classList.add('hidden'));
    views[viewName].classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===================== DASHBOARD =====================
document.querySelectorAll('.activity-card').forEach(card => {
    card.addEventListener('click', () => {
        const activity = card.dataset.activity;
        if (activity === 'reading') {
            renderStoryList();
            switchView('readingList');
        } else {
            currentActivity = activity;
            document.getElementById('level-select-title').innerText =
                activity === 'flashcards' ? '🃏 Karteikarten — Wähle dein Level' :
                activity === 'quiz' ? '🧠 Wörter-Quiz — Wähle dein Level' :
                activity === 'matching' ? '🔗 Zuordnen — Wähle dein Level' :
                activity === 'spelling' ? '✏️ Buchstabieren — Wähle dein Level' :
                activity === 'listening' ? '🎯 Wortjagd — Wähle dein Level' :
                'Wähle dein Level';
            switchView('selection');
        }
    });
});

// Back to dashboard
document.getElementById('back-to-dashboard').addEventListener('click', () => switchView('dashboard'));

// ===================== LEVEL BUTTONS =====================
const flashcard = document.getElementById('flashcard');
const btnNext = document.getElementById('next-btn');
const btnPrev = document.getElementById('prev-btn');
const counter = document.getElementById('card-counter');
const elGerman = document.getElementById('german-word');
const elChechen = document.getElementById('chechen-word');
const elPronunciation = document.getElementById('pronunciation');

document.querySelectorAll('.level-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        currentLevel = btn.dataset.level;
        if (currentActivity === 'flashcards') startFlashcards();
        else if (currentActivity === 'quiz') startQuiz();
        else if (currentActivity === 'matching') startMatching();
        else if (currentActivity === 'spelling') startSpelling();
        else if (currentActivity === 'listening') startWordHunt();
    });
});

// ===================== FLASHCARD LOGIC =====================
flashcard.addEventListener('click', () => {
    isFlipped = !isFlipped;
    flashcard.classList.toggle('is-flipped', isFlipped);
});

btnNext.addEventListener('click', () => {
    if (currentWordIndex < vocabulary[currentLevel].length - 1) {
        currentWordIndex++;
        updateFlashcard();
    }
});

btnPrev.addEventListener('click', () => {
    if (currentWordIndex > 0) {
        currentWordIndex--;
        updateFlashcard();
    }
});

document.getElementById('back-to-levels').addEventListener('click', () => switchView('selection'));

function startFlashcards() {
    currentWordIndex = 0;
    isFlipped = false;
    flashcard.classList.remove('is-flipped');
    const levelTitleMap = { 
        'A0': 'Level 0: Anfänger', 
        'A1': 'Level A1: Einfache Wörter', 
        'A2': 'Level A2: Erweiterter Alltag', 
        'B1': 'Level B1: Mittelschwer', 
        'B2': 'Level B2: Fortgeschritten' 
    };
    document.getElementById('current-level-title').innerText = levelTitleMap[currentLevel];
    updateFlashcard();
    switchView('flashcards');
}

function updateFlashcard() {
    isFlipped = false;
    flashcard.classList.remove('is-flipped');
    setTimeout(() => {
        const word = vocabulary[currentLevel][currentWordIndex];
        elGerman.innerText = word.de;
        elChechen.innerText = word.ce;
        elPronunciation.innerText = `(${word.pro})`;
        counter.innerText = `${currentWordIndex + 1} / ${vocabulary[currentLevel].length}`;
        btnPrev.disabled = currentWordIndex === 0;
        btnNext.disabled = currentWordIndex === vocabulary[currentLevel].length - 1;
        btnPrev.style.opacity = currentWordIndex === 0 ? '0.5' : '1';
        btnNext.style.opacity = currentWordIndex === vocabulary[currentLevel].length - 1 ? '0.5' : '1';
    }, 150);
}

// ===================== QUIZ LOGIC =====================
const btnStartQuiz = document.getElementById('start-quiz-btn');
const btnNextQuestion = document.getElementById('next-question-btn');
const btnBackToFlashcards = document.getElementById('back-to-flashcards');

btnStartQuiz.addEventListener('click', startQuiz);
btnBackToFlashcards.addEventListener('click', () => switchView('flashcards'));
btnNextQuestion.addEventListener('click', loadNextQuestion);

function startQuiz() {
    quizPool = [...vocabulary[currentLevel]].sort(() => 0.5 - Math.random());
    currentQuizIndex = 0;
    score = 0;
    document.getElementById('quiz-score').innerText = `Punkte: 0`;
    switchView('quiz');
    loadNextQuestion();
}

function loadNextQuestion() {
    if (currentQuizIndex >= 5) {
        document.getElementById('quiz-question').innerText = `Quiz Beendet! Du hast ${score} Punkte!`;
        document.getElementById('quiz-options').innerHTML = '';
        btnNextQuestion.classList.add('hidden');
        document.getElementById('quiz-feedback').innerText = "Klicke 'Abbrechen' um zurück zu gehen";
        document.getElementById('quiz-feedback').classList.remove('hidden');
        return;
    }
    btnNextQuestion.classList.add('hidden');
    document.getElementById('quiz-feedback').classList.add('hidden');
    const word = quizPool[currentQuizIndex];
    document.getElementById('quiz-question').innerText = `Wie sagt man "${word.de}"?`;
    let wrongOptions = vocabulary[currentLevel].filter(w => w.ce !== word.ce)
                                .sort(() => 0.5 - Math.random()).slice(0, 3);
    let options = [word, ...wrongOptions].sort(() => 0.5 - Math.random());
    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.classList.add('quiz-option');
        btn.innerText = opt.ce;
        btn.onclick = () => handleAnswer(btn, opt.ce === word.ce);
        optionsContainer.appendChild(btn);
    });
}

function handleAnswer(btn, isCorrect) {
    document.querySelectorAll('.quiz-option').forEach(b => b.onclick = null);
    const feedback = document.getElementById('quiz-feedback');
    feedback.classList.remove('hidden');
    if (isCorrect) {
        btn.classList.add('correct');
        feedback.innerText = "Toll gemacht! 🎉";
        feedback.style.color = "var(--color-dark-green)";
        score += 10;
        document.getElementById('quiz-score').innerText = `Punkte: ${score}`;
    } else {
        btn.classList.add('wrong');
        feedback.innerText = "Oops! Versuche es nochmal. 😕";
        feedback.style.color = "#FF4136";
        document.querySelectorAll('.quiz-option').forEach(b => {
            if (b.innerText === quizPool[currentQuizIndex].ce) b.classList.add('correct');
        });
    }
    currentQuizIndex++;
    btnNextQuestion.classList.remove('hidden');
}

// ===================== MATCHING GAME =====================
let matchingPairs = [];
let matchSelected = null;
let matchedCount = 0;
let matchTimer = 0;
let matchInterval = null;

document.getElementById('back-from-matching').addEventListener('click', () => {
    clearInterval(matchInterval);
    switchView('selection');
});

function startMatching() {
    clearInterval(matchInterval);
    matchedCount = 0;
    matchSelected = null;
    matchTimer = 0;

    // Pick 5 random words
    const pool = [...vocabulary[currentLevel]].sort(() => 0.5 - Math.random()).slice(0, 5);
    
    // Create tiles: German + Chechen, shuffled
    const tiles = [];
    pool.forEach(w => {
        tiles.push({ id: w.de, text: w.de, type: 'de', pair: w.de });
        tiles.push({ id: w.de, text: w.ce, type: 'ce', pair: w.de });
    });
    tiles.sort(() => 0.5 - Math.random());
    matchingPairs = pool;

    document.getElementById('matching-score').innerText = `Paare: 0 / ${pool.length}`;
    document.getElementById('matching-timer').innerText = '⏱ 0s';
    document.getElementById('matching-result').classList.add('hidden');

    const board = document.getElementById('matching-board');
    board.innerHTML = '';

    tiles.forEach(tile => {
        const el = document.createElement('div');
        el.className = 'matching-tile';
        el.innerText = tile.text;
        el.dataset.pair = tile.pair;
        el.dataset.type = tile.type;
        el.addEventListener('click', () => handleMatchClick(el));
        board.appendChild(el);
    });

    // Start timer
    matchInterval = setInterval(() => {
        matchTimer++;
        document.getElementById('matching-timer').innerText = `⏱ ${matchTimer}s`;
    }, 1000);

    switchView('matching');
}

function handleMatchClick(el) {
    if (el.classList.contains('matched') || el.classList.contains('selected')) return;

    if (!matchSelected) {
        matchSelected = el;
        el.classList.add('selected');
    } else {
        const firstType = matchSelected.dataset.type;
        const secondType = el.dataset.type;
        const firstPair = matchSelected.dataset.pair;
        const secondPair = el.dataset.pair;

        if (firstType !== secondType && firstPair === secondPair) {
            // Match found!
            matchSelected.classList.remove('selected');
            matchSelected.classList.add('matched');
            el.classList.add('matched');
            matchedCount++;
            document.getElementById('matching-score').innerText = `Paare: ${matchedCount} / ${matchingPairs.length}`;

            if (matchedCount === matchingPairs.length) {
                clearInterval(matchInterval);
                const result = document.getElementById('matching-result');
                result.innerHTML = `<h3>🎉 Super gemacht!</h3><p>Du hast alle ${matchingPairs.length} Paare in ${matchTimer} Sekunden gefunden!</p>`;
                result.classList.remove('hidden');
            }
        } else {
            // No match
            el.classList.add('wrong-match');
            matchSelected.classList.add('wrong-match');
            const prev = matchSelected;
            setTimeout(() => {
                prev.classList.remove('selected', 'wrong-match');
                el.classList.remove('wrong-match');
            }, 500);
        }
        matchSelected = null;
    }
}

// ===================== SPELLING GAME =====================
let spellingPool = [];
let spellingIndex = 0;
let spellingScore = 0;
let spellingHintLevel = 0;

document.getElementById('back-from-spelling').addEventListener('click', () => switchView('selection'));
document.getElementById('spelling-check-btn').addEventListener('click', checkSpelling);
document.getElementById('spelling-hint-btn').addEventListener('click', showSpellingHint);
document.getElementById('spelling-skip-btn').addEventListener('click', nextSpellingWord);

document.getElementById('spelling-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') checkSpelling();
});

function startSpelling() {
    spellingPool = [...vocabulary[currentLevel]].sort(() => 0.5 - Math.random()).slice(0, 5);
    spellingIndex = 0;
    spellingScore = 0;
    spellingHintLevel = 0;
    updateSpellingWord();
    switchView('spelling');
}

function updateSpellingWord() {
    if (spellingIndex >= spellingPool.length) {
        const container = document.querySelector('.spelling-container');
        container.innerHTML = `
            <h3>✏️ Fertig!</h3>
            <p style="font-size:1.3rem; margin:1rem 0;">Du hast ${spellingScore} von ${spellingPool.length * 10} Punkten!</p>
            <button class="control-btn" onclick="switchView('selection')">Nochmal spielen</button>
        `;
        return;
    }
    spellingHintLevel = 0;
    const word = spellingPool[spellingIndex];
    document.getElementById('spelling-german-word').innerText = word.de;
    document.getElementById('spelling-input').value = '';
    document.getElementById('spelling-input').className = 'spelling-input';
    document.getElementById('spelling-hint').innerText = '';
    document.getElementById('spelling-feedback').classList.add('hidden');
    document.getElementById('spelling-progress-text').innerText = `${spellingIndex + 1} / ${spellingPool.length}`;
    document.getElementById('spelling-score-text').innerText = `Punkte: ${spellingScore}`;
    document.getElementById('spelling-input').focus();
}

function checkSpelling() {
    const input = document.getElementById('spelling-input').value.trim();
    const word = spellingPool[spellingIndex];
    const feedback = document.getElementById('spelling-feedback');
    feedback.classList.remove('hidden');

    if (input.toLowerCase() === word.ce.toLowerCase()) {
        feedback.innerText = `Richtig! 🎉 ${word.ce} (${word.pro})`;
        feedback.style.color = 'var(--color-dark-green)';
        document.getElementById('spelling-input').classList.add('correct-input');
        spellingScore += 10;
        document.getElementById('spelling-score-text').innerText = `Punkte: ${spellingScore}`;
        setTimeout(() => nextSpellingWord(), 1200);
    } else {
        feedback.innerText = `Nicht ganz... Versuch nochmal! 🤔`;
        feedback.style.color = '#FF4136';
        document.getElementById('spelling-input').classList.add('wrong-input');
        setTimeout(() => {
            document.getElementById('spelling-input').classList.remove('wrong-input');
        }, 500);
    }
}

function showSpellingHint() {
    const word = spellingPool[spellingIndex];
    spellingHintLevel++;
    const hintChars = Math.min(spellingHintLevel * 2, word.ce.length);
    const hint = word.ce.substring(0, hintChars) + '...';
    document.getElementById('spelling-hint').innerText = `💡 ${hint}`;
}

function nextSpellingWord() {
    spellingIndex++;
    updateSpellingWord();
}

// ===================== WORD HUNT GAME =====================
let wordhuntPool = [];
let wordhuntIndex = 0;
let wordhuntScore = 0;

document.getElementById('back-from-wordhunt').addEventListener('click', () => switchView('selection'));

function startWordHunt() {
    wordhuntPool = [...vocabulary[currentLevel]].sort(() => 0.5 - Math.random()).slice(0, 8);
    wordhuntIndex = 0;
    wordhuntScore = 0;
    loadWordHuntQuestion();
    switchView('wordhunt');
}

function loadWordHuntQuestion() {
    if (wordhuntIndex >= wordhuntPool.length) {
        const container = document.querySelector('.wordhunt-container');
        container.innerHTML = `
            <h3>🎯 Wortjagd beendet!</h3>
            <p style="font-size:1.3rem; margin:1rem 0;">Du hast ${wordhuntScore} von ${wordhuntPool.length * 10} Punkten!</p>
            <button class="control-btn" onclick="switchView('selection')">Nochmal spielen</button>
        `;
        return;
    }

    const word = wordhuntPool[wordhuntIndex];
    document.getElementById('wordhunt-word').innerText = word.ce;
    document.getElementById('wordhunt-pro').innerText = `(${word.pro})`;
    document.getElementById('wordhunt-feedback').classList.add('hidden');
    document.getElementById('wordhunt-progress-text').innerText = `${wordhuntIndex + 1} / ${wordhuntPool.length}`;
    document.getElementById('wordhunt-score-text').innerText = `Punkte: ${wordhuntScore}`;

    // 1 correct + 3 wrong
    let wrong = vocabulary[currentLevel].filter(w => w.de !== word.de)
        .sort(() => 0.5 - Math.random()).slice(0, 3);
    let options = [word, ...wrong].sort(() => 0.5 - Math.random());

    const optionsEl = document.getElementById('wordhunt-options');
    optionsEl.innerHTML = '';

    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'wordhunt-option';
        btn.innerText = opt.de;
        btn.onclick = () => handleWordHuntAnswer(btn, opt.de === word.de, word);
        optionsEl.appendChild(btn);
    });
}

function handleWordHuntAnswer(btn, isCorrect, word) {
    document.querySelectorAll('.wordhunt-option').forEach(b => b.onclick = null);
    const feedback = document.getElementById('wordhunt-feedback');
    feedback.classList.remove('hidden');

    if (isCorrect) {
        btn.classList.add('correct');
        feedback.innerText = `Genau! ${word.ce} = ${word.de} 🎉`;
        feedback.style.color = 'var(--color-dark-green)';
        wordhuntScore += 10;
        document.getElementById('wordhunt-score-text').innerText = `Punkte: ${wordhuntScore}`;
    } else {
        btn.classList.add('wrong');
        feedback.innerText = `Nein, ${word.ce} = ${word.de} 😕`;
        feedback.style.color = '#FF4136';
        document.querySelectorAll('.wordhunt-option').forEach(b => {
            if (b.innerText === word.de) b.classList.add('correct');
        });
    }

    wordhuntIndex++;
    setTimeout(() => loadWordHuntQuestion(), 1500);
}

// ===================== READING SECTION =====================

const stories = [
    {
        id: 1, level: 'A0', title: 'Сан доьзал',
        body: [
            { word: 'Сан', tip: 'Mein' }, { text: ' ' }, { word: 'доьзал', tip: 'Familie' }, { text: ' ' },
            { word: 'доккха', tip: 'groß' }, { text: ' ' }, { word: 'ду', tip: 'ist' }, { text: '. ' },
            { word: 'Сан', tip: 'Mein' }, { text: ' ' }, { word: 'да', tip: 'Vater' }, { text: ' — ' },
            { word: 'Ахьмад', tip: 'Ahmad (Name)' }, { text: '. ' },
            { word: 'Сан', tip: 'Meine' }, { text: ' ' }, { word: 'нана', tip: 'Mutter' }, { text: ' — ' },
            { word: 'Хеда', tip: 'Kheda (Name)' }, { text: '. ' },
            { word: 'Сан', tip: 'Mein' }, { text: ' ' }, { word: 'ваша', tip: 'Bruder' }, { text: ' ' },
            { word: 'ву', tip: 'ist (m.)' }, { text: ', ' }, { word: 'сан', tip: 'meine' }, { text: ' ' },
            { word: 'йиша', tip: 'Schwester' }, { text: ' ' }, { word: 'ю', tip: 'ist (w.)' }, { text: '. ' },
            { word: 'Тхо', tip: 'Wir' }, { text: ' ' }, { word: 'цхьана', tip: 'zusammen' }, { text: ' ' },
            { word: 'цIа', tip: 'Haus / zu Hause' }, { text: ' ' }, { word: 'дехка', tip: 'leben' }, { text: '. ' },
            { word: 'Со', tip: 'Ich' }, { text: ' ' }, { word: 'сан', tip: 'meine' }, { text: ' ' },
            { word: 'доьзал', tip: 'Familie' }, { text: ' ' }, { word: 'безам', tip: 'Liebe' }, { text: ' ' },
            { word: 'бу', tip: 'habe' }, { text: '.' }
        ],
        translation: 'Meine Familie ist groß. Mein Vater ist Ahmad. Meine Mutter ist Kheda. Ich habe einen Bruder und eine Schwester. Wir leben zusammen zu Hause. Ich liebe meine Familie.',
        vocab: [
            { ce: 'Доьзал', de: 'Familie' }, { ce: 'Да', de: 'Vater' }, { ce: 'Нана', de: 'Mutter' },
            { ce: 'Ваша', de: 'Bruder' }, { ce: 'Йиша', de: 'Schwester' }, { ce: 'ЦIа', de: 'zu Hause' }
        ]
    },
    {
        id: 2, level: 'A0', title: 'Iуьйранна',
        body: [
            { word: 'Iуьйре', tip: 'Morgen' }, { text: ' ' }, { word: 'хилла', tip: 'ist geworden' }, { text: '. ' },
            { word: 'Со', tip: 'Ich' }, { text: ' ' }, { word: 'гIаттийна', tip: 'bin aufgestanden' }, { text: '. ' },
            { word: 'Со', tip: 'Ich' }, { text: ' ' }, { word: 'хи', tip: 'Wasser' }, { text: ' ' },
            { word: 'мелла', tip: 'getrunken' }, { text: '. ' },
            { word: 'Со', tip: 'Ich' }, { text: ' ' }, { word: 'бепиг', tip: 'Brot' }, { text: ' ' },
            { word: 'диъна', tip: 'gegessen' }, { text: '. ' },
            { word: 'Нана', tip: 'Mutter' }, { text: ' ' }, { word: 'шура', tip: 'Milch' }, { text: ' ' },
            { word: 'елла', tip: 'gegeben' }, { text: '. ' },
            { word: 'Баркалла', tip: 'Danke' }, { text: ', ' }, { word: 'нана', tip: 'Mutter' }, { text: '!' }
        ],
        translation: 'Es ist Morgen geworden. Ich bin aufgestanden. Ich habe Wasser getrunken. Ich habe Brot gegessen. Mutter hat mir Milch gegeben. Danke, Mutter!',
        vocab: [
            { ce: 'Iуьйре', de: 'Morgen' }, { ce: 'Хи', de: 'Wasser' }, { ce: 'Бепиг', de: 'Brot' },
            { ce: 'Шура', de: 'Milch' }, { ce: 'Баркалла', de: 'Danke' }
        ]
    },
    {
        id: 3, level: 'A1', title: 'Сан цициг',
        body: [
            { word: 'Сан', tip: 'Meine' }, { text: ' ' }, { word: 'цициг', tip: 'Katze' }, { text: ' ' },
            { word: 'йоккха', tip: 'groß (w.)' }, { text: ' ' }, { word: 'ю', tip: 'ist (w.)' }, { text: '. ' },
            { word: 'Цуьнан', tip: 'Ihr/Sein' }, { text: ' ' }, { word: 'цIе', tip: 'Name / rot' }, { text: ' — ' },
            { word: 'Маса', tip: 'Masa (Name)' }, { text: '. ' },
            { word: 'Маса', tip: 'Masa' }, { text: ' ' }, { word: 'кIайн', tip: 'weiß' }, { text: ' ' },
            { word: 'ю', tip: 'ist' }, { text: '. ' },
            { word: 'Цуьнан', tip: 'Ihre' }, { text: ' ' }, { word: 'бIаьргаш', tip: 'Augen' }, { text: ' ' },
            { word: 'баьццара', tip: 'grün' }, { text: ' ' }, { word: 'бу', tip: 'sind' }, { text: '. ' },
            { word: 'Маса', tip: 'Masa' }, { text: ' ' }, { word: 'шура', tip: 'Milch' }, { text: ' ' },
            { word: 'мала', tip: 'trinken' }, { text: ' ' }, { word: 'безам', tip: 'Liebe / gern' }, { text: ' ' },
            { word: 'бу', tip: 'hat' }, { text: '.' }
        ],
        translation: 'Meine Katze ist groß. Ihr Name ist Masa. Masa ist weiß. Ihre Augen sind grün. Masa trinkt gerne Milch.',
        vocab: [
            { ce: 'Цициг', de: 'Katze' }, { ce: 'КIайн', de: 'weiß' }, { ce: 'БIаьргаш', de: 'Augen' },
            { ce: 'Баьццара', de: 'grün' }, { ce: 'Безам', de: 'Liebe / gern' }
        ]
    },
    {
        id: 4, level: 'A1', title: 'Малх бу',
        body: [
            { word: 'Тахана', tip: 'Heute' }, { text: ' ' }, { word: 'малх', tip: 'Sonne' }, { text: ' ' },
            { word: 'бу', tip: 'ist' }, { text: '. ' },
            { word: 'Стигал', tip: 'Himmel' }, { text: ' ' }, { word: 'сийна', tip: 'blau' }, { text: ' ' },
            { word: 'бу', tip: 'ist' }, { text: '. ' },
            { word: 'Олхазарш', tip: 'Vögel' }, { text: ' ' }, { word: 'лела', tip: 'fliegen' }, { text: '. ' },
            { word: 'Дитташ', tip: 'Bäume' }, { text: ' ' }, { word: 'баьццара', tip: 'grün' }, { text: ' ' },
            { word: 'бу', tip: 'sind' }, { text: '. ' },
            { word: 'Со', tip: 'Ich' }, { text: ' ' }, { word: 'арахь', tip: 'draußen' }, { text: ' ' },
            { word: 'ловза', tip: 'spielen' }, { text: ' ' }, { word: 'воьду', tip: 'gehe (m.)' }, { text: '. ' },
            { word: 'Дика', tip: 'Gut / Schön' }, { text: ' ' }, { word: 'де', tip: 'Tag' }, { text: ' ' },
            { word: 'ду', tip: 'ist' }, { text: '!' }
        ],
        translation: 'Heute scheint die Sonne. Der Himmel ist blau. Vögel fliegen. Die Bäume sind grün. Ich gehe draußen spielen. Es ist ein schöner Tag!',
        vocab: [
            { ce: 'Малх', de: 'Sonne' }, { ce: 'Стигал', de: 'Himmel' }, { ce: 'Олхазарш', de: 'Vögel' },
            { ce: 'Дитташ', de: 'Bäume' }, { ce: 'Арахь', de: 'draußen' }, { ce: 'Де', de: 'Tag' }
        ]
    },
    {
        id: 5, level: 'A2', title: 'Школе',
        body: [
            { word: 'Со', tip: 'Ich' }, { text: ' ' }, { word: 'школе', tip: 'in die Schule' }, { text: ' ' },
            { word: 'воьду', tip: 'gehe' }, { text: '. ' },
            { word: 'Сан', tip: 'Mein' }, { text: ' ' }, { word: 'хьехархо', tip: 'Lehrer' }, { text: ' ' },
            { word: 'дика', tip: 'gut' }, { text: ' ' }, { word: 'стаг', tip: 'Mensch' }, { text: ' ' },
            { word: 'ву', tip: 'ist (m.)' }, { text: '. ' },
            { word: 'Тхо', tip: 'Wir' }, { text: ' ' }, { word: 'книгаш', tip: 'Bücher' }, { text: ' ' },
            { word: 'доьшу', tip: 'lesen' }, { text: '. ' },
            { word: 'Тхо', tip: 'Wir' }, { text: ' ' }, { word: 'нохчийн', tip: 'Tschetschenisch' }, { text: ' ' },
            { word: 'мотт', tip: 'Sprache' }, { text: ' ' }, { word: 'дoьшу', tip: 'lernen' }, { text: '. ' },
            { word: 'Школа', tip: 'Schule' }, { text: ' ' }, { word: 'хаза', tip: 'schön' }, { text: ' ' },
            { word: 'меттиг', tip: 'Ort' }, { text: ' ' }, { word: 'ю', tip: 'ist' }, { text: '.' }
        ],
        translation: 'Ich gehe in die Schule. Mein Lehrer ist ein guter Mensch. Wir lesen Bücher. Wir lernen die tschetschenische Sprache. Die Schule ist ein schöner Ort.',
        vocab: [
            { ce: 'Школа', de: 'Schule' }, { ce: 'Хьехархо', de: 'Lehrer' }, { ce: 'Книгаш', de: 'Bücher' },
            { ce: 'Доьшу', de: 'lesen / lernen' }, { ce: 'Мотт', de: 'Sprache' }
        ]
    },
    {
        id: 6, level: 'A2', title: 'Базар тIе',
        body: [
            { word: 'Нана', tip: 'Mutter' }, { text: ' ' }, { word: 'базар', tip: 'Markt' }, { text: ' ' },
            { word: 'тIе', tip: 'auf / hin' }, { text: ' ' }, { word: 'йоьдуш', tip: 'gehend (w.)' }, { text: ' ' },
            { word: 'ю', tip: 'ist' }, { text: '. ' },
            { word: 'Со', tip: 'Ich' }, { text: ' ' }, { word: 'цуьнца', tip: 'mit ihr' }, { text: ' ' },
            { word: 'воьду', tip: 'gehe' }, { text: '. ' },
            { word: 'Тхо', tip: 'Wir' }, { text: ' ' }, { word: 'жижиг', tip: 'Fleisch' }, { text: ' ' },
            { word: 'оьцу', tip: 'kaufen' }, { text: '. ' },
            { word: 'Тхо', tip: 'Wir' }, { text: ' ' }, { word: 'Iаж', tip: 'Äpfel' }, { text: ' ' },
            { word: 'оьцу', tip: 'kaufen' }, { text: '. ' },
            { word: 'Нана', tip: 'Mutter' }, { text: ' ' }, { word: 'ахча', tip: 'Geld' }, { text: ' ' },
            { word: 'лу', tip: 'gibt' }, { text: '.' }
        ],
        translation: 'Mutter geht zum Markt. Ich gehe mit ihr. Wir kaufen Fleisch. Wir kaufen Äpfel. Mutter bezahlt.',
        vocab: [
            { ce: 'Базар', de: 'Markt' }, { ce: 'Жижиг', de: 'Fleisch' }, { ce: 'Iаж', de: 'Äpfel' },
            { ce: 'Ахча', de: 'Geld' }, { ce: 'Оьцу', de: 'kaufen' }
        ]
    },
    {
        id: 7, level: 'B1', title: 'Лам тIе',
        body: [
            { word: 'Тхо', tip: 'Wir' }, { text: ' ' }, { word: 'лам', tip: 'Berg' }, { text: ' ' },
            { word: 'тIе', tip: 'auf' }, { text: ' ' }, { word: 'дахара', tip: 'sind gefahren' }, { text: '. ' },
            { word: 'Лам', tip: 'Berg' }, { text: ' ' }, { word: 'лекха', tip: 'hoch' }, { text: ' ' },
            { word: 'дара', tip: 'war' }, { text: '. ' },
            { word: 'Iалам', tip: 'Natur' }, { text: ' ' }, { word: 'хаза', tip: 'schön' }, { text: ' ' },
            { word: 'дара', tip: 'war' }, { text: '. ' },
            { word: 'Хи', tip: 'Wasser / Fluss' }, { text: ' ' }, { word: 'дIалелхара', tip: 'floss (vorbei)' }, { text: '. ' },
            { word: 'Олхазарш', tip: 'Vögel' }, { text: ' ' }, { word: 'илли', tip: 'Lied' }, { text: ' ' },
            { word: 'лоькху', tip: 'singen' }, { text: ' ' }, { word: 'дара', tip: 'taten' }, { text: '. ' },
            { word: 'Со', tip: 'Ich' }, { text: ' ' }, { word: 'дагна', tip: 'Herz' }, { text: ' ' },
            { word: 'тIехь', tip: 'in / auf' }, { text: ' ' }, { word: 'латтийна', tip: 'behalten' }, { text: '.' }
        ],
        translation: 'Wir sind in die Berge gefahren. Der Berg war hoch. Die Natur war wunderschön. Ein Fluss floss vorbei. Vögel sangen Lieder. Ich habe es im Herzen behalten.',
        vocab: [
            { ce: 'Лам', de: 'Berg' }, { ce: 'Iалам', de: 'Natur' }, { ce: 'Илли', de: 'Lied' },
            { ce: 'Синтем', de: 'Ruhe / Frieden' }, { ce: 'Дагна тIехь', de: 'im Herzen' }
        ]
    },
    {
        id: 8, level: 'B1', title: 'Даймохк',
        body: [
            { word: 'Сан', tip: 'Meine' }, { text: ' ' }, { word: 'даймохк', tip: 'Heimat' }, { text: ' — ' },
            { word: 'Нохчийчоь', tip: 'Tschetschenien' }, { text: '. ' },
            { word: 'Цигахь', tip: 'Dort' }, { text: ' ' }, { word: 'лаьмнаш', tip: 'Berge' }, { text: ' ' },
            { word: 'лекха', tip: 'hoch' }, { text: ' ' }, { word: 'ду', tip: 'sind' }, { text: '. ' },
            { word: 'Нохчийн', tip: 'tschetschenische' }, { text: ' ' }, { word: 'мотт', tip: 'Sprache' }, { text: ' ' },
            { word: 'хаза', tip: 'schön' }, { text: ' ' }, { word: 'ду', tip: 'ist' }, { text: '. ' },
            { word: 'Вошалла', tip: 'Bruderschaft' }, { text: ', ' }, { word: 'ларам', tip: 'Respekt' }, { text: ', ' },
            { word: 'собар', tip: 'Geduld' }, { text: ' — ' }, { word: 'и', tip: 'das' }, { text: ' ' },
            { word: 'ду', tip: 'ist' }, { text: ' ' }, { word: 'тхан', tip: 'unser' }, { text: ' ' },
            { word: 'некъ', tip: 'Weg' }, { text: '. ' },
            { word: 'Со', tip: 'Ich' }, { text: ' ' }, { word: 'сан', tip: 'meine' }, { text: ' ' },
            { word: 'даймохк', tip: 'Heimat' }, { text: ' ' }, { word: 'безам', tip: 'Liebe' }, { text: ' ' },
            { word: 'бу', tip: 'habe' }, { text: '.' }
        ],
        translation: 'Meine Heimat ist Tschetschenien. Dort sind die Berge hoch. Die tschetschenische Sprache ist schön. Bruderschaft, Respekt, Geduld — das ist unser Weg. Ich liebe meine Heimat.',
        vocab: [
            { ce: 'Даймохк', de: 'Heimat' }, { ce: 'Нохчийчоь', de: 'Tschetschenien' },
            { ce: 'Вошалла', de: 'Bruderschaft' }, { ce: 'Ларам', de: 'Respekt' }, { ce: 'Некъ', de: 'Weg' }
        ]
    },
    {
        id: 9, level: 'A1', title: 'Кхо ваша',
        body: [
            { word: 'Цхьана', tip: 'Einmal' }, { text: ' ' }, { word: 'хенахь', tip: 'in einer Zeit' }, { text: ', ' },
            { word: 'кхо', tip: 'drei' }, { text: ' ' }, { word: 'ваша', tip: 'Brüder' }, { text: ' ' },
            { word: 'хилла', tip: 'waren' }, { text: '. ' },
            { word: 'Уьш', tip: 'Sie' }, { text: ' ' }, { word: 'дика', tip: 'gut' }, { text: ' ' },
            { word: 'бехкаш', tip: 'fleißig' }, { text: ' ' }, { word: 'бара', tip: 'waren' }, { text: '. ' },
            { word: 'Воккхаха', tip: 'Der älteste' }, { text: ' ' }, { word: 'волу', tip: 'seiend (m.)' }, { text: ' ' },
            { word: 'ваша', tip: 'Bruder' }, { text: ' — ' }, { word: 'иза', tip: 'er' }, { text: ' ' },
            { word: 'майра', tip: 'mutig' }, { text: ' ' }, { word: 'вара', tip: 'war' }, { text: '. ' },
            { word: 'Юккъера', tip: 'Der mittlere' }, { text: ' ' }, { word: 'ваша', tip: 'Bruder' }, { text: ' — ' },
            { word: 'иза', tip: 'er' }, { text: ' ' }, { word: 'хьекъал', tip: 'klug' }, { text: ' ' },
            { word: 'долуш', tip: 'habend' }, { text: ' ' }, { word: 'вара', tip: 'war' }, { text: '. ' },
            { word: 'Жимаха', tip: 'Der jüngste' }, { text: ' ' }, { word: 'волу', tip: 'seiend (m.)' }, { text: ' ' },
            { word: 'ваша', tip: 'Bruder' }, { text: ' — ' }, { word: 'иза', tip: 'er' }, { text: ' ' },
            { word: 'хаза', tip: 'schön' }, { text: ' ' }, { word: 'вара', tip: 'war' }, { text: '. ' },
            { word: 'Уьш', tip: 'Sie' }, { text: ' ' }, { word: 'дагахь', tip: 'im Sinn' }, { text: ' ' },
            { word: 'латтташ', tip: 'haltend' }, { text: ' ' }, { word: 'бара', tip: 'waren' }, { text: ': ' },
            { word: 'Цхьаалла', tip: 'Zusammenhalt' }, { text: ' — ' }, { word: 'и', tip: 'das' }, { text: ' ' },
            { word: 'ду', tip: 'ist' }, { text: ' ' }, { word: 'ницкъ', tip: 'Kraft' }, { text: '!' }
        ],
        translation: 'Es waren einmal drei Brüder. Sie waren gute und fleißige Leute. Der älteste Bruder war sehr tapfer. Der mittlere Bruder war sehr klug. Der jüngste Bruder war sehr schön. Sie erinnerten sich immer an eines: Zusammenhalt ist Kraft!',
        vocab: [
            { ce: 'Кхо ваша', de: 'Drei Brüder' }, { ce: 'Майра', de: 'mutig / tapfer' },
            { ce: 'Хьекъал', de: 'Verstand / Weisheit' }, { ce: 'Цхьаалла', de: 'Zusammenhalt / Einheit' },
            { ce: 'Ницкъ', de: 'Kraft / Stärke' }
        ]
    },
    {
        id: 10, level: 'A2', title: 'Цхьогаллий, борзий',
        body: [
            { word: 'Цхьогал', tip: 'Der Fuchs' }, { text: ' ' }, { word: 'базар', tip: 'Markt' }, { text: ' ' },
            { word: 'тIехь', tip: 'на' }, { text: ' ' }, { word: 'дара', tip: 'war' }, { text: '. ' },
            { word: 'Цуьна', tip: 'Er' }, { text: ' ' }, { word: 'жижиг', tip: 'Fleisch' }, { text: ' ' },
            { word: 'оьцуш', tip: 'kaufend' }, { text: ' ' }, { word: 'дара', tip: 'war' }, { text: '. ' },
            { word: 'Цуьнна', tip: 'Ihm' }, { text: ' ' }, { word: 'борз', tip: 'der Wolf' }, { text: ' ' },
            { word: 'гира', tip: 'sah' }, { text: '. ' },
            { word: 'Борз', tip: 'Der Wolf' }, { text: ' ' }, { word: 'меца', tip: 'hungrig' }, { text: ' ' },
            { word: 'дара', tip: 'war' }, { text: '. ' },
            { word: '«Сан', tip: '«Mein' }, { text: ' ' }, { word: 'доттагI', tip: 'Freund' }, { text: ', ' },
            { word: 'ло', tip: 'gib' }, { text: ' ' }, { word: 'суна', tip: 'mir' }, { text: ' ' },
            { word: 'жижиг»', tip: 'Fleisch»' }, { text: ', — ' },
            { word: 'элира', tip: 'sagte' }, { text: ' ' }, { word: 'борзо', tip: 'der Wolf' }, { text: ' ' },
            { word: 'Цхьогало', tip: 'Der Fuchs' }, { text: ' ' }, { word: 'жоп', tip: 'Antwort' }, { text: ' ' },
            { word: 'делира', tip: 'gab' }, { text: ': ' },
            { word: '«Болх', tip: '«Wer arbeitet' }, { text: ' ' }, { word: 'бинчунна', tip: 'für den' }, { text: ' ' },
            { word: 'кхача', tip: 'Essen' }, { text: ' ' }, { word: 'хир', tip: 'wird' }, { text: ' ' },
            { word: 'бу»', tip: 'sein»' }, { text: '. ' },
            { word: 'Борз', tip: 'Der Wolf' }, { text: ' ' }, { word: 'дохко', tip: 'reuevoll' }, { text: ' ' },
            { word: 'хилира', tip: 'wurde' }, { text: '.' }
        ],
        translation: 'Der Fuchs war auf dem Markt und kaufte Fleisch. Da sah ihn der Wolf. Der Wolf war sehr hungrig. «Mein Freund, gib mir etwas Fleisch», sagte der Wolf. Der Fuchs antwortete: «Nur wer arbeitet, wird auch zu essen haben». Der Wolf bereute seine Faulheit.',
        vocab: [
            { ce: 'Цхьогал', de: 'Fuchs' }, { ce: 'Борз', de: 'Wolf' }, { ce: 'Меца', de: 'hungrig' },
            { ce: 'Кхача', de: 'Essen / Speise' }, { ce: 'Дохко', de: 'reuevoll / leid' }
        ]
    },
    {
        id: 11, level: 'B2', title: 'Доьналла',
        body: [
            { word: 'Къонах', tip: 'Ein wahrer Mann / Krieger' }, { text: ' — ' },
            { word: 'иза', tip: 'er' }, { text: ' ' }, { word: 'цIе', tip: 'Feuer / Herz' }, { text: ' ' },
            { word: 'йолу', tip: 'habend' }, { text: ' ' }, { word: 'стаг', tip: 'Mensch' }, { text: ' ' },
            { word: 'ву', tip: 'ist (m.)' }, { text: '. ' },
            { word: 'Доьналла', tip: 'Mut / Standhaftigkeit' }, { text: ' — ' },
            { word: 'иза', tip: 'das' }, { text: ' ' }, { word: 'майралла', tip: 'Tapferkeit' }, { text: ' ' },
            { word: 'я', tip: 'oder' }, { text: ' ' }, { word: 'ницкъ', tip: 'Kraft' }, { text: ' ' },
            { word: 'ма', tip: 'nicht' }, { text: ' ' }, { word: 'дац', tip: 'ist' }, { text: '. ' },
            { word: 'Иза', tip: 'Es' }, { text: ' — ' }, { word: '사토хар', tip: 'Geduld' }, { text: ' ' },
            { word: '두', tip: 'ist' }, { text: ' ' }, { word: 'ду', tip: 'ist' }, { text: '. ' },
            { word: 'Зеделlarг', tip: 'Die Erfahrung' }, { text: ' ' },
            { word: 'олу', tip: 'sagt' }, { text: ': ' },
            { word: '«Кхетам', tip: '«Verständnis' }, { text: ' ' }, { word: 'болчохь', tip: 'wo ist' }, { text: ' ' },
            { word: 'бакъо', tip: 'Gerechtigkeit' }, { text: ' ' }, { word: 'хир', tip: 'wird' }, { text: ' ' },
            { word: 'ю»', tip: 'sein»' }, { text: '. ' },
            { word: 'ГIиллакх', tip: 'Anstand / Ethik' }, { text: ' ' },
            { word: 'ду', tip: 'ist' }, { text: ' ' }, { word: 'даиманна', tip: 'für immer' }, { text: '.' }
        ],
        translation: 'Ein wahrer Mann (Qonakh) ist ein Mensch mit einem brennenden Herzen. Mut ist nicht nur Tapferkeit oder rohe Kraft. Es ist vor allem Standhaftigkeit und Geduld. Die Erfahrung lehrt uns: Wo Verständnis herrscht, wird auch Gerechtigkeit sein. Anstand ist der Weg, der ewig bleibt.',
        vocab: [
            { ce: 'Къонах', de: 'Qonakh (Idealtyp des Mannes)' }, { ce: 'Доьналла', de: 'Mut / Standhaftigkeit' },
            { ce: 'Сатохар', de: 'Geduld / Zurückhaltung' }, { ce: 'Бакъо', de: 'Gerechtigkeit / Wahrheit' },
            { ce: 'ГIиллакх', de: 'Anstand / Etikette' }
        ]
    }
];

let currentStoryIndex = 0;

// Open reading list from dashboard is handled above in activity cards

// Back from reading list
document.getElementById('back-from-reading').addEventListener('click', () => switchView('dashboard'));

// Back from story reader
document.getElementById('back-to-story-list').addEventListener('click', () => switchView('readingList'));

// Story navigation
document.getElementById('prev-story-btn').addEventListener('click', () => {
    if (currentStoryIndex > 0) { currentStoryIndex--; renderStoryReader(stories[currentStoryIndex]); }
});
document.getElementById('next-story-btn').addEventListener('click', () => {
    if (currentStoryIndex < stories.length - 1) { currentStoryIndex++; renderStoryReader(stories[currentStoryIndex]); }
});

function renderStoryList() {
    const grid = document.getElementById('story-grid');
    grid.innerHTML = '';
    stories.forEach((story, index) => {
        const card = document.createElement('div');
        card.className = 'story-card';
        let preview = '';
        story.body.forEach(seg => { preview += seg.word || seg.text || ''; });
        if (preview.length > 60) preview = preview.substring(0, 60) + '…';
        card.innerHTML = `
            <span class="story-card-level">${story.level}</span>
            <h3>${story.title}</h3>
            <p class="story-card-preview">${preview}</p>
        `;
        card.addEventListener('click', () => {
            currentStoryIndex = index;
            renderStoryReader(story);
            switchView('storyReader');
        });
        grid.appendChild(card);
    });
}

function renderStoryReader(story) {
    document.getElementById('story-level-badge').innerText = story.level;
    document.getElementById('story-title').innerText = story.title;
    document.getElementById('story-translation-text').innerText = story.translation;

    const bodyEl = document.getElementById('story-body');
    bodyEl.innerHTML = '';
    story.body.forEach(seg => {
        if (seg.word) {
            const span = document.createElement('span');
            span.className = 'story-word';
            span.innerText = seg.word;
            const tip = document.createElement('span');
            tip.className = 'tooltip';
            tip.innerText = seg.tip;
            span.appendChild(tip);
            bodyEl.appendChild(span);
        } else if (seg.text !== undefined) {
            const textNode = document.createElement('span');
            textNode.className = 'story-plain';
            textNode.innerText = seg.text;
            bodyEl.appendChild(textNode);
        }
    });

    const vocabList = document.getElementById('story-vocab-list');
    vocabList.innerHTML = '';
    story.vocab.forEach(v => {
        const chip = document.createElement('span');
        chip.className = 'vocab-chip';
        chip.innerText = `${v.ce} — ${v.de}`;
        vocabList.appendChild(chip);
    });

    const prevBtn = document.getElementById('prev-story-btn');
    const nextBtn = document.getElementById('next-story-btn');
    prevBtn.disabled = currentStoryIndex === 0;
    nextBtn.disabled = currentStoryIndex === stories.length - 1;
    prevBtn.style.opacity = currentStoryIndex === 0 ? '0.5' : '1';
    nextBtn.style.opacity = currentStoryIndex === stories.length - 1 ? '0.5' : '1';
}
