// ===================== VOCABULARY DATA (6 Languages) =====================
const vocabulary = {
    'A0': [
        { de:'Vater', ru:'Отец', en:'Father', fr:'Père', nl:'Vader', no:'Far', ce:'Да', pro:'Da' },
        { de:'Mutter', ru:'Мать', en:'Mother', fr:'Mère', nl:'Moeder', no:'Mor', ce:'Нана', pro:'Nana' },
        { de:'Sohn', ru:'Сын', en:'Son', fr:'Fils', nl:'Zoon', no:'Sønn', ce:'КIант', pro:'K\'ant' },
        { de:'Tochter', ru:'Дочь', en:'Daughter', fr:'Fille', nl:'Dochter', no:'Datter', ce:'ЙоI', pro:'Jo\'' },
        { de:'Wasser', ru:'Вода', en:'Water', fr:'Eau', nl:'Water', no:'Vann', ce:'Хи', pro:'Xi' },
        { de:'Brot', ru:'Хлеб', en:'Bread', fr:'Pain', nl:'Brood', no:'Brød', ce:'Бепиг', pro:'Bepig' },
        { de:'Haus', ru:'Дом', en:'House', fr:'Maison', nl:'Huis', no:'Hus', ce:'ЦIа', pro:'Ts\'a' },
        { de:'Ja', ru:'Да', en:'Yes', fr:'Oui', nl:'Ja', no:'Ja', ce:'ХIаъ', pro:'Ha\'' },
        { de:'Nein', ru:'Нет', en:'No', fr:'Non', nl:'Nee', no:'Nei', ce:'ХIан-хIа', pro:'Han-ha' },
        { de:'Danke', ru:'Спасибо', en:'Thank you', fr:'Merci', nl:'Dank je', no:'Takk', ce:'Баркалла', pro:'Barkalla' },
        { de:'Bruder', ru:'Брат', en:'Brother', fr:'Frère', nl:'Broer', no:'Bror', ce:'Ваша', pro:'Vasha' },
        { de:'Schwester', ru:'Сестра', en:'Sister', fr:'Sœur', nl:'Zus', no:'Søster', ce:'Йиша', pro:'Yisha' },
        { de:'Kind', ru:'Ребёнок', en:'Child', fr:'Enfant', nl:'Kind', no:'Barn', ce:'Бер', pro:'Ber' },
        { de:'Milch', ru:'Молоко', en:'Milk', fr:'Lait', nl:'Melk', no:'Melk', ce:'Шура', pro:'Shura' },
        { de:'Fleisch', ru:'Мясо', en:'Meat', fr:'Viande', nl:'Vlees', no:'Kjøtt', ce:'Жижиг', pro:'Zhizhig' },
        { de:'Eins (1)', ru:'Один (1)', en:'One (1)', fr:'Un (1)', nl:'Eén (1)', no:'En (1)', ce:'Цхьаъ', pro:'Tskha\'' },
        { de:'Zwei (2)', ru:'Два (2)', en:'Two (2)', fr:'Deux (2)', nl:'Twee (2)', no:'To (2)', ce:'Шиъ', pro:'Shi\'' },
        { de:'Drei (3)', ru:'Три (3)', en:'Three (3)', fr:'Trois (3)', nl:'Drie (3)', no:'Tre (3)', ce:'Кхоъ', pro:'Kho\'' },
        { de:'Großmutter', ru:'Бабушка', en:'Grandmother', fr:'Grand-mère', nl:'Grootmoeder', no:'Bestemor', ce:'Баба', pro:'Baba' },
        { de:'Großvater', ru:'Дедушка', en:'Grandfather', fr:'Grand-père', nl:'Grootvader', no:'Bestefar', ce:'Дада', pro:'Dada' },
        { de:'Kopf', ru:'Голова', en:'Head', fr:'Tête', nl:'Hoofd', no:'Hode', ce:'Корта', pro:'Korta' },
        { de:'Hand', ru:'Рука', en:'Hand', fr:'Main', nl:'Hand', no:'Hånd', ce:'Ка', pro:'Ka' },
        { de:'Fuß', ru:'Нога', en:'Foot', fr:'Pied', nl:'Voet', no:'Fot', ce:'Ког', pro:'Kog' },
        { de:'Mund', ru:'Рот', en:'Mouth', fr:'Bouche', nl:'Mond', no:'Munn', ce:'Батт', pro:'Batt' },
        { de:'Nase', ru:'Нос', en:'Nose', fr:'Nez', nl:'Neus', no:'Nese', ce:'Мара', pro:'Mara' },
        { de:'Ohr', ru:'Ухо', en:'Ear', fr:'Oreille', nl:'Oor', no:'Øre', ce:'Лерг', pro:'Lerg' },
        { de:'Zunge', ru:'Язык', en:'Tongue', fr:'Langue', nl:'Tong', no:'Tunge', ce:'Мотт', pro:'Mott' },
        { de:'Salz', ru:'Соль', en:'Salt', fr:'Sel', nl:'Zout', no:'Salt', ce:'Тоьхар', pro:'Tohar' },
        { de:'Feuer', ru:'Огонь', en:'Fire', fr:'Feu', nl:'Vuur', no:'Ild', ce:'ЦIе', pro:'Ts\'e' },
        { de:'Regen', ru:'Дождь', en:'Rain', fr:'Pluie', nl:'Regen', no:'Regn', ce:'Догу', pro:'Dogu' },
        { de:'Vier (4)', ru:'Четыре (4)', en:'Four (4)', fr:'Quatre (4)', nl:'Vier (4)', no:'Fire (4)', ce:'Диъ', pro:'Di\'' },
        { de:'Fünf (5)', ru:'Пять (5)', en:'Five (5)', fr:'Cinq (5)', nl:'Vijf (5)', no:'Fem (5)', ce:'Пхиъ', pro:'Phi\'' },
        { de:'Sechs (6)', ru:'Шесть (6)', en:'Six (6)', fr:'Six (6)', nl:'Zes (6)', no:'Seks (6)', ce:'Ялх', pro:'Yalkh' },
        { de:'Sieben (7)', ru:'Семь (7)', en:'Seven (7)', fr:'Sept (7)', nl:'Zeven (7)', no:'Sju (7)', ce:'ВорхI', pro:'Vorh\'' },
        { de:'Acht (8)', ru:'Восемь (8)', en:'Eight (8)', fr:'Huit (8)', nl:'Acht (8)', no:'Åtte (8)', ce:'БархI', pro:'Barh\'' },
        { de:'Neun (9)', ru:'Девять (9)', en:'Nine (9)', fr:'Neuf (9)', nl:'Negen (9)', no:'Ni (9)', ce:'Исс', pro:'Iss' },
        { de:'Blau', ru:'Синий', en:'Blue', fr:'Bleu', nl:'Blauw', no:'Blå', ce:'Сийна', pro:'Siyna' },
        { de:'Gelb', ru:'Жёлтый', en:'Yellow', fr:'Jaune', nl:'Geel', no:'Gul', ce:'Можа', pro:'Mozha' },
        { de:'Braun', ru:'Коричневый', en:'Brown', fr:'Marron', nl:'Bruin', no:'Brun', ce:'Боьра', pro:'Bora' },
        { de:'Birne', ru:'Груша', en:'Pear', fr:'Poire', nl:'Peer', no:'Pære', ce:'Кхор', pro:'Khor' },
        { de:'Pflaume', ru:'Слива', en:'Plum', fr:'Prune', nl:'Pruim', no:'Plomme', ce:'Хьач', pro:'Hach' },
        { de:'Pfirsich', ru:'Персик', en:'Peach', fr:'Pêche', nl:'Perzik', no:'Fersken', ce:'Шаптал', pro:'Shaptal' },
        { de:'Zucker', ru:'Сахар', en:'Sugar', fr:'Sucre', nl:'Suiker', no:'Sukker', ce:'Шекар', pro:'Shekar' },
        { de:'Ei', ru:'Яйцо', en:'Egg', fr:'Œuf', nl:'Ei', no:'Egg', ce:'Хьаъ', pro:'Ha\'' },
        { de:'Käse', ru:'Сыр', en:'Cheese', fr:'Fromage', nl:'Kaas', no:'Ost', ce:'Нехча', pro:'Nekhcha' },
        { de:'Tee', ru:'Чай', en:'Tea', fr:'Thé', nl:'Thee', no:'Te', ce:'Чай', pro:'Chay' },
        { de:'Suppe', ru:'Суп', en:'Soup', fr:'Soupe', nl:'Soep', no:'Suppe', ce:'Чорпа', pro:'Chorpa' },
        { de:'Honig', ru:'Мёд', en:'Honey', fr:'Miel', nl:'Honing', no:'Honning', ce:'Моз', pro:'Moz' },
        { de:'Butter', ru:'Масло', en:'Butter', fr:'Beurre', nl:'Boter', no:'Smør', ce:'Даьтта', pro:'Datta' },
        { de:'Pfeffer', ru:'Перец', en:'Pepper', fr:'Poivre', nl:'Peper', no:'Pepper', ce:'Бурч', pro:'Burch' }
    ],
    'A1': [
        { de:'Tür', ru:'Дверь', en:'Door', fr:'Porte', nl:'Deur', no:'Dør', ce:'НеI', pro:'Ne\'' },
        { de:'Fenster', ru:'Окно', en:'Window', fr:'Fenêtre', nl:'Raam', no:'Vindu', ce:'Кор', pro:'Kor' },
        { de:'Baum', ru:'Дерево', en:'Tree', fr:'Arbre', nl:'Boom', no:'Tre', ce:'Дитт', pro:'Ditt' },
        { de:'Sonne', ru:'Солнце', en:'Sun', fr:'Soleil', nl:'Zon', no:'Sol', ce:'Малх', pro:'Malx' },
        { de:'Apfel', ru:'Яблоко', en:'Apple', fr:'Pomme', nl:'Appel', no:'Eple', ce:'Iаж', pro:'\'Azh' },
        { de:'Katze', ru:'Кошка', en:'Cat', fr:'Chat', nl:'Kat', no:'Katt', ce:'Цициг', pro:'Tsitsig' },
        { de:'Hund', ru:'Собака', en:'Dog', fr:'Chien', nl:'Hond', no:'Hund', ce:'ЖIаьла', pro:'Zha\'la' },
        { de:'Groß', ru:'Большой', en:'Big', fr:'Grand', nl:'Groot', no:'Stor', ce:'Доккха', pro:'Dokkha' },
        { de:'Klein', ru:'Маленький', en:'Small', fr:'Petit', nl:'Klein', no:'Liten', ce:'Жимма', pro:'Zhimma' },
        { de:'Gut', ru:'Хороший', en:'Good', fr:'Bon', nl:'Goed', no:'God', ce:'Дика', pro:'Dika' },
        { de:'Mond', ru:'Луна', en:'Moon', fr:'Lune', nl:'Maan', no:'Måne', ce:'Бутт', pro:'Butt' },
        { de:'Stern', ru:'Звезда', en:'Star', fr:'Étoile', nl:'Ster', no:'Stjerne', ce:'Седа', pro:'Seda' },
        { de:'Berg', ru:'Гора', en:'Mountain', fr:'Montagne', nl:'Berg', no:'Fjell', ce:'Лам', pro:'Lam' },
        { de:'Schnee', ru:'Снег', en:'Snow', fr:'Neige', nl:'Sneeuw', no:'Snø', ce:'Ло', pro:'Lo' },
        { de:'Vogel', ru:'Птица', en:'Bird', fr:'Oiseau', nl:'Vogel', no:'Fugl', ce:'Олхазар', pro:'Olkhazar' },
        { de:'Pferd', ru:'Лошадь', en:'Horse', fr:'Cheval', nl:'Paard', no:'Hest', ce:'Говр', pro:'Govr' },
        { de:'Rot', ru:'Красный', en:'Red', fr:'Rouge', nl:'Rood', no:'Rød', ce:'ЦIе', pro:'Ts\'e' },
        { de:'Weiß', ru:'Белый', en:'White', fr:'Blanc', nl:'Wit', no:'Hvit', ce:'КIайн', pro:'K\'ajn' },
        { de:'Schwarz', ru:'Чёрный', en:'Black', fr:'Noir', nl:'Zwart', no:'Svart', ce:'Iаьржа', pro:'\'Arzha' },
        { de:'Auge', ru:'Глаз', en:'Eye', fr:'Œil', nl:'Oog', no:'Øye', ce:'БIаьрг', pro:'B\'arg' },
        { de:'Fluss', ru:'Река', en:'River', fr:'Rivière', nl:'Rivier', no:'Elv', ce:'Хи', pro:'Xi' },
        { de:'Wald', ru:'Лес', en:'Forest', fr:'Forêt', nl:'Bos', no:'Skog', ce:'Хьун', pro:'Hjun' },
        { de:'Blume', ru:'Цветок', en:'Flower', fr:'Fleur', nl:'Bloem', no:'Blomst', ce:'Зезаг', pro:'Zezag' },
        { de:'Gras', ru:'Трава', en:'Grass', fr:'Herbe', nl:'Gras', no:'Gress', ce:'Буц', pro:'Buts' },
        { de:'Kuh', ru:'Корова', en:'Cow', fr:'Vache', nl:'Koe', no:'Ku', ce:'Етт', pro:'Yett' },
        { de:'Schaf', ru:'Овца', en:'Sheep', fr:'Mouton', nl:'Schaap', no:'Sau', ce:'Уьстагь', pro:'Ustag' },
        { de:'Fisch', ru:'Рыба', en:'Fish', fr:'Poisson', nl:'Vis', no:'Fisk', ce:'ЧIара', pro:'Ch\'ara' },
        { de:'Vier (4)', ru:'Четыре (4)', en:'Four (4)', fr:'Quatre (4)', nl:'Vier (4)', no:'Fire (4)', ce:'Диъ', pro:'Di\'' },
        { de:'Fünf (5)', ru:'Пять (5)', en:'Five (5)', fr:'Cinq (5)', nl:'Vijf (5)', no:'Fem (5)', ce:'Пхиъ', pro:'Phi\'' },
        { de:'Zehn (10)', ru:'Десять (10)', en:'Ten (10)', fr:'Dix (10)', nl:'Tien (10)', no:'Ti (10)', ce:'Итт', pro:'Itt' },
        { de:'Tisch', ru:'Стол', en:'Table', fr:'Table', nl:'Tafel', no:'Bord', ce:'Стол', pro:'Stol' },
        { de:'Stuhl', ru:'Стул', en:'Chair', fr:'Chaise', nl:'Stoel', no:'Stol', ce:'ГIант', pro:'G\'ant' },
        { de:'Bett', ru:'Кровать', en:'Bed', fr:'Lit', nl:'Bed', no:'Seng', ce:'Мотт', pro:'Mott' },
        { de:'Löffel', ru:'Ложка', en:'Spoon', fr:'Cuillère', nl:'Lepel', no:'Skje', ce:'Чами', pro:'Chami' },
        { de:'Gabel', ru:'Вилка', en:'Fork', fr:'Fourchette', nl:'Vork', no:'Gaffel', ce:'Вилка', pro:'Vilka' },
        { de:'Messer', ru:'Нож', en:'Knife', fr:'Couteau', nl:'Mes', no:'Kniv', ce:'Урс', pro:'Urs' },
        { de:'Kleidung', ru:'Одежда', en:'Clothing', fr:'Vêtements', nl:'Kleding', no:'Klær', ce:'Бедар', pro:'Bedar' },
        { de:'Mütze', ru:'Шапка', en:'Hat', fr:'Bonnet', nl:'Muts', no:'Lue', ce:'Куй', pro:'Kuj' },
        { de:'Jacke', ru:'Куртка', en:'Jacket', fr:'Veste', nl:'Jas', no:'Jakke', ce:'Куртка', pro:'Kurtka' },
        { de:'Hose', ru:'Штаны', en:'Pants', fr:'Pantalon', nl:'Broek', no:'Bukse', ce:'Хеча', pro:'Xecha' },
        { de:'Bär', ru:'Медведь', en:'Bear', fr:'Ours', nl:'Beer', no:'Bjørn', ce:'Ча', pro:'Cha' },
        { de:'Wolf', ru:'Волк', en:'Wolf', fr:'Loup', nl:'Wolf', no:'Ulv', ce:'Борз', pro:'Borz' },
        { de:'Fuchs', ru:'Лиса', en:'Fox', fr:'Renard', nl:'Vos', no:'Rev', ce:'Цхьогал', pro:'Tsxogal' },
        { de:'Hase', ru:'Заяц', en:'Rabbit', fr:'Lapin', nl:'Haas', no:'Hare', ce:'Пхьагал', pro:'Pxagal' },
        { de:'Maus', ru:'Мышь', en:'Mouse', fr:'Souris', nl:'Muis', no:'Mus', ce:'Дехк', pro:'Dexk' },
        { de:'Elefant', ru:'Слон', en:'Elephant', fr:'Éléphant', nl:'Olifant', no:'Elefant', ce:'Пийл', pro:'Piyl' },
        { de:'Löwe', ru:'Лев', en:'Lion', fr:'Lion', nl:'Leeuw', no:'Løve', ce:'Лом', pro:'Lom' },
        { de:'Tiger', ru:'Тигр', en:'Tiger', fr:'Tigre', nl:'Tijger', no:'Tiger', ce:'Тигр', pro:'Tigr' },
        { de:'Affe', ru:'Обезьяна', en:'Monkey', fr:'Singe', nl:'Aap', no:'Ape', ce:'Маймун', pro:'Majmun' },
        { de:'Giraffe', ru:'Жираф', en:'Giraffe', fr:'Girafe', nl:'Giraffe', no:'Sjiraff', ce:'Жираф', pro:'Zhiraf' }
    ],
    'A2': [
        { de:'Schule', ru:'Школа', en:'School', fr:'École', nl:'School', no:'Skole', ce:'Школа', pro:'Shkola' },
        { de:'Lehrer', ru:'Учитель', en:'Teacher', fr:'Professeur', nl:'Leraar', no:'Lærer', ce:'Хьехархо', pro:'Xjexarxo' },
        { de:'Schüler', ru:'Ученик', en:'Student', fr:'Élève', nl:'Leerling', no:'Elev', ce:'Дешархо', pro:'Desharxo' },
        { de:'Freund', ru:'Друг', en:'Friend', fr:'Ami', nl:'Vriend', no:'Venn', ce:'ДоттагI', pro:'Dottagh' },
        { de:'Buch', ru:'Книга', en:'Book', fr:'Livre', nl:'Boek', no:'Bok', ce:'Книга', pro:'Kniga' },
        { de:'Zeit', ru:'Время', en:'Time', fr:'Temps', nl:'Tijd', no:'Tid', ce:'Хан', pro:'Xan' },
        { de:'Auto', ru:'Машина', en:'Car', fr:'Voiture', nl:'Auto', no:'Bil', ce:'Машен', pro:'Mashen' },
        { de:'Küche', ru:'Кухня', en:'Kitchen', fr:'Cuisine', nl:'Keuken', no:'Kjøkken', ce:'Кухни', pro:'Kuxni' },
        { de:'Straße', ru:'Улица', en:'Street', fr:'Rue', nl:'Straat', no:'Gate', ce:'Урам', pro:'Uram' },
        { de:'Stadt', ru:'Город', en:'City', fr:'Ville', nl:'Stad', no:'By', ce:'ГIала', pro:'Ghala' },
        { de:'Arzt', ru:'Врач', en:'Doctor', fr:'Médecin', nl:'Dokter', no:'Lege', ce:'Лор', pro:'Lor' },
        { de:'Geld', ru:'Деньги', en:'Money', fr:'Argent', nl:'Geld', no:'Penger', ce:'Ахча', pro:'Ahcha' },
        { de:'Garten', ru:'Сад', en:'Garden', fr:'Jardin', nl:'Tuin', no:'Hage', ce:'Беш', pro:'Besh' },
        { de:'Messer', ru:'Нож', en:'Knife', fr:'Couteau', nl:'Mes', no:'Kniv', ce:'Урс', pro:'Urs' },
        { de:'Erde', ru:'Земля', en:'Earth', fr:'Terre', nl:'Aarde', no:'Jord', ce:'Латта', pro:'Latta' },
        { de:'Himmel', ru:'Небо', en:'Sky', fr:'Ciel', nl:'Hemel', no:'Himmel', ce:'Стигал', pro:'Stigal' },
        { de:'Winter', ru:'Зима', en:'Winter', fr:'Hiver', nl:'Winter', no:'Vinter', ce:'Iа', pro:'\'A' },
        { de:'Sommer', ru:'Лето', en:'Summer', fr:'Été', nl:'Zomer', no:'Sommer', ce:'Аьхке', pro:'Ahke' },
        { de:'Frühling', ru:'Весна', en:'Spring', fr:'Printemps', nl:'Lente', no:'Vår', ce:'БIаьсте', pro:'B\'aste' },
        { de:'Herbst', ru:'Осень', en:'Autumn', fr:'Automne', nl:'Herfst', no:'Høst', ce:'Гуьйре', pro:'Gujre' },
        { de:'Heft', ru:'Тетрадь', en:'Notebook', fr:'Cahier', nl:'Schrift', no:'Hefte', ce:'Тетрадь', pro:'Tetrad' },
        { de:'Stift', ru:'Ручка', en:'Pen', fr:'Stylo', nl:'Pen', no:'Penn', ce:'Ручка', pro:'Ruchka' },
        { de:'Tisch', ru:'Стол', en:'Table', fr:'Table', nl:'Tafel', no:'Bord', ce:'Стол', pro:'Stol' },
        { de:'Sofa', ru:'Диван', en:'Sofa', fr:'Canapé', nl:'Zetel', no:'Sofa', ce:'Диван', pro:'Divan' },
        { de:'Tasse', ru:'Чашка', en:'Cup', fr:'Tasse', nl:'Kopje', no:'Kopp', ce:'Стакан', pro:'Stakan' },
        { de:'Teller', ru:'Тарелка', en:'Plate', fr:'Assiette', nl:'Bord', no:'Tallerken', ce:'Тхьовла', pro:'Thovla' },
        { de:'Löffel', ru:'Ложка', en:'Spoon', fr:'Cuillère', nl:'Lepel', no:'Skje', ce:'Чами', pro:'Chami' },
        { de:'Kleidung', ru:'Одежда', en:'Clothing', fr:'Vêtements', nl:'Kleding', no:'Klær', ce:'Бедар', pro:'Bedar' },
        { de:'Schuhe', ru:'Обувь', en:'Shoes', fr:'Chaussures', nl:'Schoenen', no:'Sko', ce:'Маьхьси', pro:'Mahsi' },
        { de:'Rucksack', ru:'Рюкзак', en:'Backpack', fr:'Sac à dos', nl:'Rugzak', no:'Ryggsekk', ce:'ТIайжа', pro:'T\'ajzha' },
        { de:'Krankenhaus', ru:'Больница', en:'Hospital', fr:'Hôpital', nl:'Ziekenhuis', no:'Sykehus', ce:'Больница', pro:'Bol\'nitsa' },
        { de:'Apotheke', ru:'Аптека', en:'Pharmacy', fr:'Pharmacie', nl:'Apotheek', no:'Apotek', ce:'Аптека', pro:'Apteka' },
        { de:'Polizei', ru:'Полиция', en:'Police', fr:'Police', nl:'Politie', no:'Politi', ce:'Полица', pro:'Politsa' },
        { de:'Flughafen', ru:'Аэропорт', en:'Airport', fr:'Aéroport', nl:'Luchthaven', no:'Flyplass', ce:'Аэропорт', pro:'Aeroport' },
        { de:'Bahnhof', ru:'Вокзал', en:'Train Station', fr:'Gare', nl:'Station', no:'Stasjon', ce:'Вокзал', pro:'Vokzal' },
        { de:'Flugzeug', ru:'Самолёт', en:'Airplane', fr:'Avion', nl:'Vliegtuig', no:'Fly', ce:'Кеман', pro:'Keman' },
        { de:'Zug', ru:'Поезд', en:'Train', fr:'Train', nl:'Trein', no:'Tog', ce:'Поезд', pro:'Poezd' },
        { de:'Fahrrad', ru:'Велосипед', en:'Bicycle', fr:'Vélo', nl:'Fiets', no:'Sykkel', ce:'Велосипед', pro:'Velosiped' },
        { de:'Boot', ru:'Лодка', en:'Boat', fr:'Bateau', nl:'Boot', no:'Båt', ce:'Хикема', pro:'Xikema' },
        { de:'Brücke', ru:'Мост', en:'Bridge', fr:'Pont', nl:'Brug', no:'Bro', ce:'ТIай', pro:'T\'aj' },
        { de:'Park', ru:'Парк', en:'Park', fr:'Parc', nl:'Park', no:'Park', ce:'Парк', pro:'Park' },
        { de:'Zoo', ru:'Зоопарк', en:'Zoo', fr:'Zoo', nl:'Dierentuin', no:'Dyrehage', ce:'Зоопарк', pro:'Zoopark' },
        { de:'Museum', ru:'Музей', en:'Museum', fr:'Musée', nl:'Museum', no:'Museum', ce:'Музей', pro:'Muzej' },
        { de:'Kino', ru:'Кино', en:'Cinema', fr:'Cinéma', nl:'Bioscoop', no:'Kino', ce:'Кино', pro:'Kino' },
        { de:'Ozean', ru:'Океан', en:'Ocean', fr:'Océan', nl:'Oceaan', no:'Hav', ce:'Океан', pro:'Okean' },
        { de:'See', ru:'Озеро', en:'Lake', fr:'Lac', nl:'Meer', no:'Innsjø', ce:'Iам', pro:'Am' },
        { de:'Wüste', ru:'Пустыня', en:'Desert', fr:'Désert', nl:'Woestijn', no:'Ørken', ce:'ГIум', pro:'Ghum' },
        { de:'Insel', ru:'Остров', en:'Island', fr:'Île', nl:'Eiland', no:'Øy', ce:'ГӀайре', pro:'Ghajre' },
        { de:'Dorf', ru:'Деревня', en:'Village', fr:'Village', nl:'Dorp', no:'Landsby', ce:'Юрт', pro:'Yurt' },
        { de:'Land', ru:'Страна', en:'Country', fr:'Pays', nl:'Land', no:'Land', ce:'Мохк', pro:'Moxk' }
    ],
    'B1': [
        { de:'Gesundheit', ru:'Здоровье', en:'Health', fr:'Santé', nl:'Gezondheid', no:'Helse', ce:'Могушалла', pro:'Mogushalla' },
        { de:'Wissenschaft', ru:'Наука', en:'Science', fr:'Science', nl:'Wetenschap', no:'Vitenskap', ce:'Iилма', pro:'\'Ilma' },
        { de:'Arbeit', ru:'Работа', en:'Work', fr:'Travail', nl:'Werk', no:'Arbeid', ce:'Болх', pro:'Bolx' },
        { de:'Urlaub', ru:'Отпуск', en:'Vacation', fr:'Vacances', nl:'Vakantie', no:'Ferie', ce:'СадаIар', pro:'Sada\'ar' },
        { de:'Natur', ru:'Природа', en:'Nature', fr:'Nature', nl:'Natuur', no:'Natur', ce:'Iалам', pro:'\'Alam' },
        { de:'Zukunft', ru:'Будущее', en:'Future', fr:'Avenir', nl:'Toekomst', no:'Fremtid', ce:'ТIейогIу хан', pro:'T\'ejoghu xan' },
        { de:'Erfahrung', ru:'Опыт', en:'Experience', fr:'Expérience', nl:'Ervaring', no:'Erfaring', ce:'Зеделларг', pro:'Zedellarg' },
        { de:'Entwicklung', ru:'Развитие', en:'Development', fr:'Développement', nl:'Ontwikkeling', no:'Utvikling', ce:'Кхиар', pro:'Khjiar' },
        { de:'Staat', ru:'Государство', en:'State', fr:'État', nl:'Staat', no:'Stat', ce:'Пачхьалкх', pro:'Pachxjalkx' },
        { de:'Sprache', ru:'Язык', en:'Language', fr:'Langue', nl:'Taal', no:'Språk', ce:'Мотт', pro:'Mott' },
        { de:'Freundschaft', ru:'Дружба', en:'Friendship', fr:'Amitié', nl:'Vriendschap', no:'Vennskap', ce:'ДоттагIалла', pro:'Dottag\'alla' },
        { de:'Krieg', ru:'Война', en:'War', fr:'Guerre', nl:'Oorlog', no:'Krig', ce:'ТIом', pro:'T\'om' },
        { de:'Herz', ru:'Сердце', en:'Heart', fr:'Cœur', nl:'Hart', no:'Hjerte', ce:'Дог', pro:'Dog' },
        { de:'Religion', ru:'Религия', en:'Religion', fr:'Religion', nl:'Religie', no:'Religion', ce:'Дин', pro:'Din' },
        { de:'Weg', ru:'Путь', en:'Way', fr:'Chemin', nl:'Weg', no:'Vei', ce:'Некъ', pro:'Nek\'' },
        { de:'Lied', ru:'Песня', en:'Song', fr:'Chanson', nl:'Lied', no:'Sang', ce:'Илли', pro:'Illi' },
        { de:'Tanz', ru:'Танец', en:'Dance', fr:'Danse', nl:'Dans', no:'Dans', ce:'Хелхар', pro:'Xelxar' },
        { de:'Hochzeit', ru:'Свадьба', en:'Wedding', fr:'Mariage', nl:'Bruiloft', no:'Bryllup', ce:'Ловзар', pro:'Lovzar' },
        { de:'Geschichte', ru:'История', en:'History', fr:'Histoire', nl:'Geschiedenis', no:'Historie', ce:'Тарих', pro:'Tarix' },
        { de:'Seele', ru:'Душа', en:'Soul', fr:'Âme', nl:'Ziel', no:'Sjel', ce:'Са', pro:'Sa' },
        { de:'Nachbar', ru:'Сосед', en:'Neighbor', fr:'Voisin', nl:'Buurman', no:'Nabo', ce:'Лулахо', pro:'Lulaho' },
        { de:'Gebet', ru:'Молитва', en:'Prayer', fr:'Prière', nl:'Gebed', no:'Bønn', ce:'Ламаз', pro:'Lamaz' },
        { de:'Abend', ru:'Вечер', en:'Evening', fr:'Soir', nl:'Avond', no:'Kveld', ce:'Суьйре', pro:'Sujre' },
        { de:'Morgen (früh)', ru:'Утро', en:'Morning', fr:'Matin', nl:'Ochtend', no:'Morgen', ce:'Iуьйре', pro:'Iujre' },
        { de:'Nacht', ru:'Ночь', en:'Night', fr:'Nuit', nl:'Nacht', no:'Natt', ce:'БуьйсА', pro:'Bujsa' },
        { de:'Wahrheit', ru:'Правда', en:'Truth', fr:'Vérité', nl:'Waarheid', no:'Sannhet', ce:'Бакъдерг', pro:'Baq\'derg' },
        { de:'Lüge', ru:'Ложь', en:'Lie', fr:'Mensonge', nl:'Leugen', no:'Løgn', ce:'Харцо', pro:'Hartso' },
        { de:'Gerechtigkeit', ru:'Справедливость', en:'Justice', fr:'Justice', nl:'Gerechtigheid', no:'Rettferdighet', ce:'Нийсо', pro:'Niyso' },
        { de:'Stimme', ru:'Голос', en:'Voice', fr:'Voix', nl:'Stem', no:'Stemme', ce:'Аз', pro:'Az' },
        { de:'Wort', ru:'Слово', en:'Word', fr:'Mot', nl:'Woord', no:'Ord', ce:'Дош', pro:'Dosh' },
        { de:'Glück', ru:'Счастье', en:'Happiness', fr:'Bonheur', nl:'Geluk', no:'Lykke', ce:'Ирс', pro:'Irs' },
        { de:'Liebe', ru:'Любовь', en:'Love', fr:'Amour', nl:'Liefde', no:'Kjærlighet', ce:'Безам', pro:'Bezam' },
        { de:'Freude', ru:'Радость', en:'Joy', fr:'Joie', nl:'Vreugde', no:'Glede', ce:'Хазахетар', pro:'Xazaxetar' },
        { de:'Angst', ru:'Страх', en:'Fear', fr:'Peur', nl:'Angst', no:'Frykt', ce:'Кхерам', pro:'Xeram' },
        { de:'Hass', ru:'Ненависть', en:'Hate', fr:'Haine', nl:'Haat', no:'Hat', ce:'Цабезам', pro:'Tsabezam' },
        { de:'Trauer', ru:'Печаль', en:'Grief', fr:'Chagrin', nl:'Verdriet', no:'Sorg', ce:'ГIайгIа', pro:'Gajga' },
        { de:'Gedanke', ru:'Мысль', en:'Thought', fr:'Pensée', nl:'Gedachte', no:'Tanke', ce:'Ойла', pro:'Ojla' },
        { de:'Traum', ru:'Мечта', en:'Dream', fr:'Rêve', nl:'Droom', no:'Drøm', ce:'ГIан', pro:'Gan' },
        { de:'Leben', ru:'Жизнь', en:'Life', fr:'Vie', nl:'Leven', no:'Liv', ce:'Дахар', pro:'Daxar' },
        { de:'Kraft', ru:'Сила', en:'Strength', fr:'Force', nl:'Kracht', no:'Styrke', ce:'Ницкъ', pro:'Nitsq' },
        { de:'Hilfe', ru:'Помощь', en:'Help', fr:'Aide', nl:'Hulp', no:'Hjelp', ce:'ГIо', pro:'G\'o' },
        { de:'Geschenk', ru:'Подарок', en:'Gift', fr:'Cadeau', nl:'Geschenk', no:'Gave', ce:'СовгIат', pro:'Sovgat' },
        { de:'Fehler', ru:'Ошибка', en:'Mistake', fr:'Erreur', nl:'Fout', no:'Feil', ce:'ГIалат', pro:'Galat' },
        { de:'Erfolg', ru:'Успех', en:'Success', fr:'Succès', nl:'Succes', no:'Suksess', ce:'Кхиам', pro:'Xiam' },
        { de:'Sieg', ru:'Победа', en:'Victory', fr:'Victoire', nl:'Overwinning', no:'Seier', ce:'Толам', pro:'Tolam' },
        { de:'Frieden', ru:'Мир', en:'Peace', fr:'Paix', nl:'Vrede', no:'Fred', ce:'Машар', pro:'Mashar' },
        { de:'Gesetz', ru:'Закон', en:'Law', fr:'Loi', nl:'Wet', no:'Lov', ce:'Закон', pro:'Zakon' },
        { de:'Recht', ru:'Право', en:'Right', fr:'Droit', nl:'Recht', no:'Rett', ce:'Бакъо', pro:'Baq\'o' },
        { de:'Kultur', ru:'Культура', en:'Culture', fr:'Culture', nl:'Cultuur', no:'Kultur', ce:'Культура', pro:'Kul\'tura' },
        { de:'Wissen', ru:'Знание', en:'Knowledge', fr:'Savoir', nl:'Kennis', no:'Kunnskap', ce:'Хаар', pro:'Haar' }
    ],
    'B2': [
        { de:'Frieden / Ruhe', ru:'Покой', en:'Peace / Calm', fr:'Paix / Calme', nl:'Vrede / Rust', no:'Fred / Ro', ce:'Синтем', pro:'Sintem' },
        { de:'Anstand / Ethik', ru:'Этика', en:'Decency / Ethics', fr:'Bienséance', nl:'Fatsoen', no:'Anstendighet', ce:'ГIиллакх', pro:'Ghillakx' },
        { de:'Verständnis', ru:'Понимание', en:'Understanding', fr:'Compréhension', nl:'Begrip', no:'Forståelse', ce:'Кхетам', pro:'Kxetam' },
        { de:'Geduld', ru:'Терпение', en:'Patience', fr:'Patience', nl:'Geduld', no:'Tålmodighet', ce:'Собар', pro:'Sobar' },
        { de:'Verantwortung', ru:'Ответственность', en:'Responsibility', fr:'Responsabilité', nl:'Verantwoordelijkheid', no:'Ansvar', ce:'Жоьпалла', pro:'Zho\'palla' },
        { de:'Erinnerung', ru:'Память', en:'Memory', fr:'Souvenir', nl:'Herinnering', no:'Minne', ce:'Дакхажам', pro:'Daqazham' },
        { de:'Zweifel', ru:'Сомнение', en:'Doubt', fr:'Doute', nl:'Twijfel', no:'Tvil', ce:'Шек', pro:'Shek' },
        { de:'Gerechtigkeit', ru:'Справедливость', en:'Justice', fr:'Justice', nl:'Gerechtigheid', no:'Rettferdighet', ce:'Бакъо', pro:'Baq\'o' },
        { de:'Respekt', ru:'Уважение', en:'Respect', fr:'Respect', nl:'Respect', no:'Respekt', ce:'Ларам', pro:'Laram' },
        { de:'Weisheit', ru:'Мудрость', en:'Wisdom', fr:'Sagesse', nl:'Wijsheid', no:'Visdom', ce:'Хьекъал', pro:'Xjeq\'al' },
        { de:'Ehre', ru:'Честь', en:'Honor', fr:'Honneur', nl:'Eer', no:'Ære', ce:'Сий', pro:'Sij' },
        { de:'Stolz', ru:'Гордость', en:'Pride', fr:'Fierté', nl:'Trots', no:'Stolthet', ce:'Яхь', pro:'Yah\'' },
        { de:'Tapferkeit', ru:'Храбрость', en:'Bravery', fr:'Bravoure', nl:'Dapperheid', no:'Tapperhet', ce:'Майралла', pro:'Majralla' },
        { de:'Heimat', ru:'Родина', en:'Homeland', fr:'Patrie', nl:'Vaderland', no:'Hjemland', ce:'Даймохк', pro:'Dajmoxk' },
        { de:'Freiheit', ru:'Свобода', en:'Freedom', fr:'Liberté', nl:'Vrijheid', no:'Frihet', ce:'Маршо', pro:'Marsho' },
        { de:'Bruderschaft', ru:'Братство', en:'Brotherhood', fr:'Fraternité', nl:'Broederschap', no:'Brorskap', ce:'Вошалла', pro:'Voshalla' },
        { de:'Gewissen', ru:'Совесть', en:'Conscience', fr:'Conscience', nl:'Geweten', no:'Samvittighet', ce:'Ийман', pro:'Ijman' },
        { de:'Mut', ru:'Мужество', en:'Courage', fr:'Courage', nl:'Moed', no:'Mot', ce:'Доьналла', pro:'Donalla' },
        { de:'Schicksal', ru:'Судьба', en:'Fate', fr:'Destin', nl:'Lot', no:'Skjebne', ce:'Кисмат', pro:'Kismat' },
        { de:'Treue', ru:'Верность', en:'Loyalty', fr:'Fidélité', nl:'Trouw', no:'Troskap', ce:'Тешам', pro:'Tesham' },
        { de:'Einsamkeit', ru:'Одиночество', en:'Loneliness', fr:'Solitude', nl:'Eenzaamheid', no:'Ensomhet', ce:'Цабезам', pro:'Tsabezam' },
        { de:'Hoffnung', ru:'Надежда', en:'Hope', fr:'Espoir', nl:'Hoop', no:'Håp', ce:'Дог тоьхна', pro:'Dog tohna' },
        { de:'Versprechen', ru:'Обещание', en:'Promise', fr:'Promesse', nl:'Belofte', no:'Løfte', ce:'Деха', pro:'Deha' },
        { de:'Wissen', ru:'Знание', en:'Knowledge', fr:'Savoir', nl:'Kennis', no:'Kunnskap', ce:'Хаар', pro:'Haar' },
        { de:'Stille', ru:'Тишина', en:'Silence', fr:'Silence', nl:'Stilte', no:'Stillhet', ce:'Тийналла', pro:'Tijnalla' },
        { de:'Traum', ru:'Мечта', en:'Dream', fr:'Rêve', nl:'Droom', no:'Drøm', ce:'Гlа', pro:'Ga' },
        { de:'Wahrheit', ru:'Правда', en:'Truth', fr:'Vérité', nl:'Waarheid', no:'Sannhet', ce:'Бакъо', pro:'Baq\'o' },
        { de:'Zusammenhalt', ru:'Единство', en:'Unity', fr:'Solidarité', nl:'Saamhorigheid', no:'Samhold', ce:'Нийсалла', pro:'Nijsalla' },
        { de:'Dankbarkeit', ru:'Благодарность', en:'Gratitude', fr:'Gratitude', nl:'Dankbaarheid', no:'Takknemlighet', ce:'Баркалла', pro:'Barkalla' },
        { de:'Überlieferung', ru:'Традиция', en:'Tradition', fr:'Tradition', nl:'Overlevering', no:'Tradisjon', ce:'Iадат', pro:'Adat' },
        { de:'Phantasie', ru:'Фантазия', en:'Fantasy', fr:'Fantaisie', nl:'Fantasie', no:'Fantasi', ce:'Фантази', pro:'Fantazi' },
        { de:'Kreativität', ru:'Творчество', en:'Creativity', fr:'Créativité', nl:'Creativiteit', no:'Kreativitet', ce:'Кхолларалла', pro:'Xollaralla' },
        { de:'Inspiration', ru:'Вдохновение', en:'Inspiration', fr:'Inspiration', nl:'Inspiratie', no:'Inspirasjon', ce:'Илхам', pro:'Ilxam' },
        { de:'Philosophie', ru:'Философия', en:'Philosophy', fr:'Philosophie', nl:'Filosofie', no:'Filosofi', ce:'Философи', pro:'Filosofi' },
        { de:'Logik', ru:'Логика', en:'Logic', fr:'Logique', nl:'Logica', no:'Logikk', ce:'Логика', pro:'Logika' },
        { de:'Theorie', ru:'Теория', en:'Theory', fr:'Théorie', nl:'Theorie', no:'Teori', ce:'Теори', pro:'Teori' },
        { de:'Hypothese', ru:'Гипотеза', en:'Hypothesis', fr:'Hypothèse', nl:'Hypothese', no:'Hypotese', ce:'Гипотеза', pro:'Gipoteza' },
        { de:'Beweis', ru:'Доказательство', en:'Proof', fr:'Preuve', nl:'Bewijs', no:'Bevis', ce:'Тоьшалла', pro:'Toshalla' },
        { de:'Argument', ru:'Аргумент', en:'Argument', fr:'Argument', nl:'Argument', no:'Argument', ce:'Аргумент', pro:'Argument' },
        { de:'Diskussion', ru:'Дискуссия', en:'Discussion', fr:'Discussion', nl:'Discussie', no:'Diskusjon', ce:'Дискусси', pro:'Diskussi' },
        { de:'Kompromiss', ru:'Компромисс', en:'Compromise', fr:'Compromis', nl:'Compromis', no:'Kompromiss', ce:'Компромисс', pro:'Kompromiss' },
        { de:'Konflikt', ru:'Конфликт', en:'Conflict', fr:'Conflit', nl:'Conflict', no:'Konflikt', ce:'Конфликт', pro:'Конфликт' },
        { de:'Lösung', ru:'Решение', en:'Solution', fr:'Solution', nl:'Oplossing', no:'Løsning', ce:'Сацам', pro:'Satsam' },
        { de:'Ziel', ru:'Цель', en:'Goal', fr:'Objectif', nl:'Doel', no:'Mål', ce:'Iалашо', pro:'Alasho' },
        { de:'Vision', ru:'Видение', en:'Vision', fr:'Vision', nl:'Visie', no:'Visjon', ce:'Визи', pro:'Vizi' },
        { de:'Strategie', ru:'Стратегия', en:'Strategy', fr:'Stratégie', nl:'Strategie', no:'Strategi', ce:'Стратеги', pro:'Strategi' },
        { de:'Methode', ru:'Метод', en:'Method', fr:'Méthode', nl:'Methode', no:'Metode', ce:'Метод', pro:'Metod' },
        { de:'Analyse', ru:'Анализ', en:'Analysis', fr:'Analyse', nl:'Analyse', no:'Analyse', ce:'Анализ', pro:'Analiz' },
        { de:'Kritik', ru:'Критика', en:'Criticism', fr:'Critique', nl:'Kritiek', no:'Kritikk', ce:'Критика', pro:'Kritika' },
        { de:'Toleranz', ru:'Толерантность', en:'Tolerance', fr:'Tolérance', nl:'Tolerantie', no:'Toleranse', ce:'Сатохар', pro:'Satoxar' }
    ]
};

// ===================== STORIES (with multi-language translations) =====================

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
        translation: {
            de: 'Meine Familie ist groß. Mein Vater ist Ahmad. Meine Mutter ist Kheda. Ich habe einen Bruder und eine Schwester. Wir leben zusammen zu Hause. Ich liebe meine Familie.',
            ru: 'Моя семья большая. Моего отца зовут Ахмад. Мою маму зовут Хеда. У меня есть брат и сестра. Мы живём вместе дома. Я люблю свою семью.',
            en: 'My family is big. My father is Ahmad. My mother is Kheda. I have a brother and a sister. We live together at home. I love my family.',
            fr: 'Ma famille est grande. Mon père est Ahmad. Ma mère est Kheda. J\'ai un frère et une sœur. Nous vivons ensemble à la maison. J\'aime ma famille.',
            nl: 'Mijn familie is groot. Mijn vader is Ahmad. Mijn moeder is Kheda. Ik heb een broer en een zus. We wonen samen thuis. Ik hou van mijn familie.',
            no: 'Familien min er stor. Min far er Ahmad. Min mor er Kheda. Jeg har en bror og en søster. Vi bor sammen hjemme. Jeg elsker familien min.'
        },
        vocab: [
            { ce:'Доьзал', de:'Familie', ru:'Семья', en:'Family', fr:'Famille', nl:'Familie', no:'Familie' },
            { ce:'Да', de:'Vater', ru:'Отец', en:'Father', fr:'Père', nl:'Vader', no:'Far' },
            { ce:'Нана', de:'Mutter', ru:'Мать', en:'Mother', fr:'Mère', nl:'Moeder', no:'Mor' },
            { ce:'Ваша', de:'Bruder', ru:'Брат', en:'Brother', fr:'Frère', nl:'Broer', no:'Bror' },
            { ce:'Йиша', de:'Schwester', ru:'Сестра', en:'Sister', fr:'Sœur', nl:'Zus', no:'Søster' },
            { ce:'ЦIа', de:'zu Hause', ru:'Дом', en:'Home', fr:'Maison', nl:'Thuis', no:'Hjem' }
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
        translation: {
            de: 'Es ist Morgen geworden. Ich bin aufgestanden. Ich habe Wasser getrunken. Ich habe Brot gegessen. Mutter hat mir Milch gegeben. Danke, Mutter!',
            ru: 'Наступило утро. Я встал(а). Я выпил(а) воду. Я поел(а) хлеб. Мама дала мне молоко. Спасибо, мама!',
            en: 'Morning has come. I got up. I drank water. I ate bread. Mother gave me milk. Thank you, Mother!',
            fr: 'Le matin est arrivé. Je me suis levé(e). J\'ai bu de l\'eau. J\'ai mangé du pain. Maman m\'a donné du lait. Merci, maman !',
            nl: 'Het is ochtend geworden. Ik ben opgestaan. Ik heb water gedronken. Ik heb brood gegeten. Moeder gaf me melk. Dank je, moeder!',
            no: 'Det ble morgen. Jeg sto opp. Jeg drakk vann. Jeg spiste brød. Mor ga meg melk. Takk, mor!'
        },
        vocab: [
            { ce:'Iуьйре', de:'Morgen', ru:'Утро', en:'Morning', fr:'Matin', nl:'Ochtend', no:'Morgen' },
            { ce:'Хи', de:'Wasser', ru:'Вода', en:'Water', fr:'Eau', nl:'Water', no:'Vann' },
            { ce:'Бепиг', de:'Brot', ru:'Хлеб', en:'Bread', fr:'Pain', nl:'Brood', no:'Brød' },
            { ce:'Шура', de:'Milch', ru:'Молоко', en:'Milk', fr:'Lait', nl:'Melk', no:'Melk' },
            { ce:'Баркалла', de:'Danke', ru:'Спасибо', en:'Thanks', fr:'Merci', nl:'Dank je', no:'Takk' }
        ]
    },
    {
        id: 3, level: 'A1', title: 'Сан цициг',
        body: [
            { word: 'Сан', tip: 'Meine' }, { text: ' ' }, { word: 'цициг', tip: 'Katze' }, { text: ' ' },
            { word: 'йоккха', tip: 'groß (w.)' }, { text: ' ' }, { word: 'ю', tip: 'ist (w.)' }, { text: '. ' },
            { word: 'Цуьнан', tip: 'Ihr/Sein' }, { text: ' ' }, { word: 'цIе', tip: 'Name / rot' }, { text: ' — ' },
            { word: 'Маса', tip: 'Masa (Name)' }, { text: '. ' },
            { word: 'Маса', tip: 'Masa (Name)' }, { text: ' ' }, { word: 'кIайн', tip: 'weiß' }, { text: ' ' },
            { word: 'ю', tip: 'ist' }, { text: '. ' },
            { word: 'Цуьнан', tip: 'Ihre' }, { text: ' ' }, { word: 'бIаьргаш', tip: 'Augen' }, { text: ' ' },
            { word: 'баьццара', tip: 'grün' }, { text: ' ' }, { word: 'бу', tip: 'sind' }, { text: '. ' },
            { word: 'Маса', tip: 'Masa (Name)' }, { text: ' ' }, { word: 'шура', tip: 'Milch' }, { text: ' ' },
            { word: 'мала', tip: 'trinken' }, { text: ' ' }, { word: 'безам', tip: 'Liebe / gern' }, { text: ' ' },
            { word: 'бу', tip: 'hat' }, { text: '.' }
        ],
        translation: {
            de: 'Meine Katze ist groß. Ihr Name ist Masa. Masa ist weiß. Ihre Augen sind grün. Masa trinkt gerne Milch.',
            ru: 'Моя кошка большая. Её зовут Маса. Маса белая. У неё зелёные глаза. Маса любит пить молоко.',
            en: 'My cat is big. Her name is Masa. Masa is white. Her eyes are green. Masa loves to drink milk.',
            fr: 'Mon chat est grand. Son nom est Masa. Masa est blanche. Ses yeux sont verts. Masa aime boire du lait.',
            nl: 'Mijn kat is groot. Haar naam is Masa. Masa is wit. Haar ogen zijn groen. Masa drinkt graag melk.',
            no: 'Katten min er stor. Hennes navn er Masa. Masa er hvit. Øynene hennes er grønne. Masa liker å drikke melk.'
        },
        vocab: [
            { ce:'Цициг', de:'Katze', ru:'Кошка', en:'Cat', fr:'Chat', nl:'Kat', no:'Katt' },
            { ce:'КIайн', de:'weiß', ru:'белый', en:'white', fr:'blanc', nl:'wit', no:'hvit' },
            { ce:'БIаьргаш', de:'Augen', ru:'Глаза', en:'Eyes', fr:'Yeux', nl:'Ogen', no:'Øyne' },
            { ce:'Баьццара', de:'grün', ru:'зелёный', en:'green', fr:'vert', nl:'groen', no:'grønn' },
            { ce:'Безам', de:'Liebe / gern', ru:'Любовь', en:'Love / gladly', fr:'Amour', nl:'Liefde', no:'Kjærlighet' }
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
        translation: {
            de: 'Heute scheint die Sonne. Der Himmel ist blau. Vögel fliegen. Die Bäume sind grün. Ich gehe draußen spielen. Es ist ein schöner Tag!',
            ru: 'Сегодня светит солнце. Небо голубое. Птицы летают. Деревья зелёные. Я иду играть на улицу. Прекрасный день!',
            en: 'Today the sun is shining. The sky is blue. Birds are flying. The trees are green. I\'m going outside to play. It\'s a beautiful day!',
            fr: 'Aujourd\'hui le soleil brille. Le ciel est bleu. Les oiseaux volent. Les arbres sont verts. Je vais jouer dehors. C\'est une belle journée !',
            nl: 'Vandaag schijnt de zon. De hemel is blauw. Vogels vliegen. De bomen zijn groen. Ik ga buiten spelen. Het is een mooie dag!',
            no: 'I dag skinner sola. Himmelen er blå. Fugler flyr. Trærne er grønne. Jeg går ut for å leke. Det er en fin dag!'
        },
        vocab: [
            { ce:'Малх', de:'Sonne', ru:'Солнце', en:'Sun', fr:'Soleil', nl:'Zon', no:'Sol' },
            { ce:'Стигал', de:'Himmel', ru:'Небо', en:'Sky', fr:'Ciel', nl:'Hemel', no:'Himmel' },
            { ce:'Олхазарш', de:'Vögel', ru:'Птицы', en:'Birds', fr:'Oiseaux', nl:'Vogels', no:'Fugler' },
            { ce:'Дитташ', de:'Bäume', ru:'Деревья', en:'Trees', fr:'Arbres', nl:'Bomen', no:'Trær' },
            { ce:'Арахь', de:'draußen', ru:'на улице', en:'outside', fr:'dehors', nl:'buiten', no:'ute' },
            { ce:'Де', de:'Tag', ru:'День', en:'Day', fr:'Jour', nl:'Dag', no:'Dag' }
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
        translation: {
            de: 'Ich gehe in die Schule. Mein Lehrer ist ein guter Mensch. Wir lesen Bücher. Wir lernen die tschetschenische Sprache. Die Schule ist ein schöner Ort.',
            ru: 'Я хожу в школу. Мой учитель — хороший человек. Мы читаем книги. Мы учим чеченский язык. Школа — красивое место.',
            en: 'I go to school. My teacher is a good person. We read books. We learn the Chechen language. School is a beautiful place.',
            fr: 'Je vais à l\'école. Mon professeur est une bonne personne. Nous lisons des livres. Nous apprenons la langue tchétchène. L\'école est un bel endroit.',
            nl: 'Ik ga naar school. Mijn leraar is een goed mens. We lezen boeken. We leren de Tsjetsjeense taal. School is een mooie plek.',
            no: 'Jeg går på skolen. Læreren min er et godt menneske. Vi leser bøker. Vi lærer det tsjetsjenske språket. Skolen er et fint sted.'
        },
        vocab: [
            { ce:'Школа', de:'Schule', ru:'Школа', en:'School', fr:'École', nl:'School', no:'Skole' },
            { ce:'Хьехархо', de:'Lehrer', ru:'Учитель', en:'Teacher', fr:'Professeur', nl:'Leraar', no:'Lærer' },
            { ce:'Книгаш', de:'Bücher', ru:'Книги', en:'Books', fr:'Livres', nl:'Boeken', no:'Bøker' },
            { ce:'Доьшу', de:'lesen / lernen', ru:'читать / учить', en:'read / learn', fr:'lire / apprendre', nl:'lezen / leren', no:'lese / lære' },
            { ce:'Мотт', de:'Sprache', ru:'Язык', en:'Language', fr:'Langue', nl:'Taal', no:'Språk' }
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
        translation: {
            de: 'Mutter geht zum Markt. Ich gehe mit ihr. Wir kaufen Fleisch. Wir kaufen Äpfel. Mutter bezahlt.',
            ru: 'Мама идёт на рынок. Я иду с ней. Мы покупаем мясо. Мы покупаем яблоки. Мама платит.',
            en: 'Mother is going to the market. I go with her. We buy meat. We buy apples. Mother pays.',
            fr: 'Maman va au marché. J\'y vais avec elle. Nous achetons de la viande. Nous achetons des pommes. Maman paie.',
            nl: 'Moeder gaat naar de markt. Ik ga met haar mee. We kopen vlees. We kopen appels. Moeder betaalt.',
            no: 'Mor går til markedet. Jeg går med henne. Vi kjøper kjøtt. Vi kjøper epler. Mor betaler.'
        },
        vocab: [
            { ce:'Базар', de:'Markt', ru:'Рынок', en:'Market', fr:'Marché', nl:'Markt', no:'Marked' },
            { ce:'Жижиг', de:'Fleisch', ru:'Мясо', en:'Meat', fr:'Viande', nl:'Vlees', no:'Kjøtt' },
            { ce:'Iаж', de:'Äpfel', ru:'Яблоки', en:'Apples', fr:'Pommes', nl:'Appels', no:'Epler' },
            { ce:'Ахча', de:'Geld', ru:'Деньги', en:'Money', fr:'Argent', nl:'Geld', no:'Penger' },
            { ce:'Оьцу', de:'kaufen', ru:'покупать', en:'to buy', fr:'acheter', nl:'kopen', no:'kjøpe' }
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
        translation: {
            de: 'Wir sind in die Berge gefahren. Der Berg war hoch. Die Natur war wunderschön. Ein Fluss floss vorbei. Vögel sangen Lieder. Ich habe es im Herzen behalten.',
            ru: 'Мы поехали в горы. Гора была высокой. Природа была прекрасной. Река текла. Птицы пели песни. Я сохранил это в сердце.',
            en: 'We went to the mountains. The mountain was high. Nature was beautiful. A river flowed past. Birds were singing songs. I kept it in my heart.',
            fr: 'Nous sommes allés à la montagne. La montagne était haute. La nature était magnifique. Une rivière coulait. Les oiseaux chantaient. Je l\'ai gardé dans mon cœur.',
            nl: 'We gingen naar de bergen. De berg was hoog. De natuur was prachtig. Een rivier stroomde voorbij. Vogels zongen liederen. Ik heb het in mijn hart bewaard.',
            no: 'Vi dro til fjellene. Fjellet var høyt. Naturen var vakker. En elv rant forbi. Fugler sang sanger. Jeg bevarte det i hjertet mitt.'
        },
        vocab: [
            { ce:'Лам', de:'Berg', ru:'Гора', en:'Mountain', fr:'Montagne', nl:'Berg', no:'Fjell' },
            { ce:'Iалам', de:'Natur', ru:'Природа', en:'Nature', fr:'Nature', nl:'Natuur', no:'Natur' },
            { ce:'Илли', de:'Lied', ru:'Песня', en:'Song', fr:'Chanson', nl:'Lied', no:'Sang' },
            { ce:'Синтем', de:'Ruhe / Frieden', ru:'Покой', en:'Peace', fr:'Paix', nl:'Rust', no:'Ro' },
            { ce:'Дагна тIехь', de:'im Herzen', ru:'в сердце', en:'in the heart', fr:'dans le cœur', nl:'in het hart', no:'i hjertet' }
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
        translation: {
            de: 'Meine Heimat ist Tschetschenien. Dort sind die Berge hoch. Die tschetschenische Sprache ist schön. Bruderschaft, Respekt, Geduld — das ist unser Weg. Ich liebe meine Heimat.',
            ru: 'Моя родина — Чечня. Там высокие горы. Чеченский язык красивый. Братство, уважение, терпение — это наш путь. Я люблю свою родину.',
            en: 'My homeland is Chechnya. The mountains there are high. The Chechen language is beautiful. Brotherhood, respect, patience — that is our way. I love my homeland.',
            fr: 'Ma patrie est la Tchétchénie. Les montagnes y sont hautes. La langue tchétchène est belle. Fraternité, respect, patience — c\'est notre voie. J\'aime ma patrie.',
            nl: 'Mijn vaderland is Tsjetsjenië. De bergen daar zijn hoog. De Tsjetsjeense taal is mooi. Broederschap, respect, geduld — dat is onze weg. Ik hou van mijn vaderland.',
            no: 'Mitt hjemland er Tsjetsjenia. Fjellene der er høye. Det tsjetsjenske språket er vakkert. Brorskap, respekt, tålmodighet — det er vår vei. Jeg elsker hjemlandet mitt.'
        },
        vocab: [
            { ce:'Даймохк', de:'Heimat', ru:'Родина', en:'Homeland', fr:'Patrie', nl:'Vaderland', no:'Hjemland' },
            { ce:'Нохчийчоь', de:'Tschetschenien', ru:'Чечня', en:'Chechnya', fr:'Tchétchénie', nl:'Tsjetsjenië', no:'Tsjetsjenia' },
            { ce:'Вошалла', de:'Bruderschaft', ru:'Братство', en:'Brotherhood', fr:'Fraternité', nl:'Broederschap', no:'Brorskap' },
            { ce:'Ларам', de:'Respekt', ru:'Уважение', en:'Respect', fr:'Respect', nl:'Respect', no:'Respekt' },
            { ce:'Некъ', de:'Weg', ru:'Путь', en:'Way', fr:'Chemin', nl:'Weg', no:'Vei' }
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
        translation: {
            de: 'Es waren einmal drei Brüder. Sie waren gute und fleißige Leute. Der älteste Bruder war sehr tapfer. Der mittlere Bruder war sehr klug. Der jüngste Bruder war sehr schön. Sie erinnerten sich immer an eines: Zusammenhalt ist Kraft!',
            ru: 'Жили-были три брата. Они были хорошими и трудолюбивыми. Старший брат был храбрым. Средний брат был умным. Младший брат был красивым. Они всегда помнили: Единство — это сила!',
            en: 'Once upon a time there were three brothers. They were good and hardworking. The eldest brother was brave. The middle brother was smart. The youngest brother was handsome. They always remembered: Unity is strength!',
            fr: 'Il était une fois trois frères. Ils étaient bons et travailleurs. L\'aîné était courageux. Le moyen était intelligent. Le plus jeune était beau. Ils se souvenaient toujours : L\'union fait la force !',
            nl: 'Er waren eens drie broers. Ze waren goed en ijverig. De oudste broer was moedig. De middelste broer was slim. De jongste broer was mooi. Ze onthielden altijd: Eenheid is kracht!',
            no: 'Det var en gang tre brødre. De var gode og flittige. Den eldste broren var modig. Den mellomste broren var klok. Den yngste broren var vakker. De husket alltid: Samhold er styrke!'
        },
        vocab: [
            { ce:'Кхо ваша', de:'Drei Brüder', ru:'Три брата', en:'Three Brothers', fr:'Trois frères', nl:'Drie broers', no:'Tre brødre' },
            { ce:'Майра', de:'mutig / tapfer', ru:'храбрый', en:'brave', fr:'courageux', nl:'moedig', no:'modig' },
            { ce:'Хьекъал', de:'Verstand / Weisheit', ru:'Ум / Мудрость', en:'Wisdom', fr:'Sagesse', nl:'Wijsheid', no:'Visdom' },
            { ce:'Цхьаалла', de:'Zusammenhalt / Einheit', ru:'Единство', en:'Unity', fr:'Solidarité', nl:'Saamhorigheid', no:'Samhold' },
            { ce:'Ницкъ', de:'Kraft / Stärke', ru:'Сила', en:'Strength', fr:'Force', nl:'Kracht', no:'Styrke' }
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
            { word: 'Борз', tip: 'der Wolf' }, { text: ' ' }, { word: 'меца', tip: 'hungrig' }, { text: ' ' },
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
            { word: 'Борз', tip: 'der Wolf' }, { text: ' ' }, { word: 'дохко', tip: 'reuevoll' }, { text: ' ' },
            { word: 'хилира', tip: 'wurde' }, { text: '.' }
        ],
        translation: {
            de: 'Der Fuchs war auf dem Markt und kaufte Fleisch. Da sah ihn der Wolf. Der Wolf war sehr hungrig. «Mein Freund, gib mir etwas Fleisch», sagte der Wolf. Der Fuchs antwortete: «Nur wer arbeitet, wird auch zu essen haben». Der Wolf bereute seine Faulheit.',
            ru: 'Лиса была на рынке и покупала мясо. Её увидел волк. Волк был голодный. «Мой друг, дай мне мяса», сказал волк. Лиса ответила: «Кто работает, тот и ест». Волк пожалел о своей лени.',
            en: 'The fox was at the market buying meat. The wolf saw him. The wolf was hungry. "My friend, give me some meat," said the wolf. The fox answered: "Only those who work will have food." The wolf felt regret.',
            fr: 'Le renard était au marché et achetait de la viande. Le loup l\'a vu. Le loup avait faim. «Mon ami, donne-moi de la viande», dit le loup. Le renard répondit : «Seul celui qui travaille aura à manger». Le loup regretta.',
            nl: 'De vos was op de markt en kocht vlees. De wolf zag hem. De wolf had honger. "Mijn vriend, geef me wat vlees," zei de wolf. De vos antwoordde: "Wie werkt, die eet." De wolf kreeg spijt.',
            no: 'Reven var på markedet og kjøpte kjøtt. Ulven så ham. Ulven var sulten. «Min venn, gi meg litt kjøtt,» sa ulven. Reven svarte: «Bare den som jobber, vil ha mat.» Ulven angret.'
        },
        vocab: [
            { ce:'Цхьогал', de:'Fuchs', ru:'Лиса', en:'Fox', fr:'Renard', nl:'Vos', no:'Rev' },
            { ce:'Борз', de:'Wolf', ru:'Волк', en:'Wolf', fr:'Loup', nl:'Wolf', no:'Ulv' },
            { ce:'Меца', de:'hungrig', ru:'голодный', en:'hungry', fr:'affamé', nl:'hongerig', no:'sulten' },
            { ce:'Кхача', de:'Essen / Speise', ru:'Еда', en:'Food', fr:'Nourriture', nl:'Eten', no:'Mat' },
            { ce:'Дохко', de:'reuevoll / leid', ru:'с сожалением', en:'regretful', fr:'plein de regret', nl:'berouwvol', no:'angrende' }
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
            { word: 'Иза', tip: 'Es' }, { text: ' — ' }, { word: 'собар', tip: 'Geduld' }, { text: ' ' },
            { word: 'ду', tip: 'ist' }, { text: '. ' },
            { word: 'Зеделларг', tip: 'Die Erfahrung' }, { text: ' ' },
            { word: 'олу', tip: 'sagt' }, { text: ': ' },
            { word: '«Кхетам', tip: '«Verständnis' }, { text: ' ' }, { word: 'болчохь', tip: 'wo ist' }, { text: ' ' },
            { word: 'бакъо', tip: 'Gerechtigkeit' }, { text: ' ' }, { word: 'хир', tip: 'wird' }, { text: ' ' },
            { word: 'ю»', tip: 'sein»' }, { text: '. ' },
            { word: 'ГIиллакх', tip: 'Anstand / Ethik' }, { text: ' ' },
            { word: 'ду', tip: 'ist' }, { text: ' ' }, { word: 'даиманна', tip: 'für immer' }, { text: '.' }
        ],
        translation: {
            de: 'Ein wahrer Mann (Qonakh) ist ein Mensch mit einem brennenden Herzen. Mut ist nicht nur Tapferkeit oder rohe Kraft. Es ist vor allem Standhaftigkeit und Geduld. Die Erfahrung lehrt uns: Wo Verständnis herrscht, wird auch Gerechtigkeit sein. Anstand ist der Weg, der ewig bleibt.',
            ru: 'Къонах — это человек с горящим сердцем. Мужество — это не только храбрость или грубая сила. Это прежде всего стойкость и терпение. Опыт учит нас: где есть понимание, будет и справедливость. Приличие — это путь, который вечен.',
            en: 'A true man (Qonakh) is a person with a burning heart. Courage is not just bravery or brute strength. It is above all steadfastness and patience. Experience teaches us: where there is understanding, there will also be justice. Decency is the path that lasts forever.',
            fr: 'Un vrai homme (Qonakh) est une personne au cœur brûlant. Le courage n\'est pas seulement la bravoure ou la force brute. C\'est avant tout la persévérance et la patience. L\'expérience nous enseigne : où il y a compréhension, il y aura justice. La bienséance est le chemin éternel.',
            nl: 'Een echte man (Qonakh) is een mens met een brandend hart. Moed is niet alleen dapperheid of brute kracht. Het is vooral standvastigheid en geduld. De ervaring leert ons: waar begrip heerst, zal ook rechtvaardigheid zijn. Fatsoen is de weg die eeuwig duurt.',
            no: 'En sann mann (Qonakh) er et menneske med et brennende hjerte. Mot er ikke bare tapperhet eller rå styrke. Det er fremfor alt standhaftighet og tålmodighet. Erfaringen lærer oss: der det er forståelse, vil det også være rettferdighet. Anstendighet er veien som varer evig.'
        },
        vocab: [
            { ce:'Къонах', de:'Qonakh (Idealtyp des Mannes)', ru:'Къонах (идеал мужчины)', en:'Qonakh (ideal of a man)', fr:'Qonakh (idéal masculin)', nl:'Qonakh (mannelijk ideaal)', no:'Qonakh (mannsidealet)' },
            { ce:'Доьналла', de:'Mut / Standhaftigkeit', ru:'Мужество / Стойкость', en:'Courage / Steadfastness', fr:'Courage / Fermeté', nl:'Moed / Standvastigheid', no:'Mot / Standhaftighet' },
            { ce:'Сатохар', de:'Geduld / Zurückhaltung', ru:'Терпение', en:'Patience', fr:'Patience', nl:'Geduld', no:'Tålmodighet' },
            { ce:'Бакъо', de:'Gerechtigkeit / Wahrheit', ru:'Справедливость', en:'Justice / Truth', fr:'Justice / Vérité', nl:'Gerechtigheid', no:'Rettferdighet' },
            { ce:'ГIиллакх', de:'Anstand / Etikette', ru:'Приличие / Этикет', en:'Decency / Etiquette', fr:'Bienséance', nl:'Fatsoen', no:'Anstendighet' }
        ]
    }
];

// ===================== STATE =====================
let currentLevel = 'A0';
let currentWordIndex = 0;
let isFlipped = false;
let currentQuizIndex = 0;
let score = 0;
let quizPool = [];
let currentActivity = 'flashcards';
let currentStoryIndex = 0;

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

// ===================== LANGUAGE PICKER =====================

function initLanguagePicker() {
    const picker = document.getElementById('lang-picker');
    if (!picker) return;
    picker.innerHTML = '';
    Object.entries(LANGUAGES).forEach(([code, lang]) => {
        const btn = document.createElement('button');
        btn.className = 'lang-btn' + (code === currentLang ? ' active' : '');
        btn.innerHTML = `<span class="lang-flag">${lang.flag}</span><span class="lang-name">${lang.name}</span>`;
        btn.addEventListener('click', () => {
            currentLang = code;
            localStorage.setItem('chechen-app-lang', code);
            document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            updateUILanguage();
        });
        picker.appendChild(btn);
    });
}

function updateUILanguage() {
    // Update all elements with data-t attribute
    document.querySelectorAll('[data-t]').forEach(el => {
        el.innerText = t(el.dataset.t);
    });
    // Update placeholders
    document.querySelectorAll('[data-tp]').forEach(el => {
        el.placeholder = t(el.dataset.tp);
    });
    // Update page title and lang attribute
    document.title = t('pageTitle');
    document.documentElement.lang = currentLang === 'no' ? 'nb' : currentLang;

    // Update flashcard labels if visible
    const frontType = document.getElementById('front-type');
    const backType = document.getElementById('back-type');
    if (frontType) frontType.innerText = t('langLabel');
    if (backType) backType.innerText = t('chechen');

    // If currently in flashcard view, update the card
    if (!views.flashcards.classList.contains('hidden')) {
        updateFlashcard();
    }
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
            const titleMap = {
                flashcards: 'flashcardsLevel',
                quiz: 'quizLevel',
                matching: 'matchingLevel',
                spelling: 'spellingLevel',
                listening: 'listeningLevel'
            };
            document.getElementById('level-select-title').innerText = t(titleMap[activity] || 'chooseLevel');
            switchView('selection');
        }
    });
});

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
        'A0': 'levelTitleA0', 'A1': 'levelTitleA1', 'A2': 'levelTitleA2',
        'B1': 'levelTitleB1', 'B2': 'levelTitleB2'
    };
    document.getElementById('current-level-title').innerText = t(levelTitleMap[currentLevel]);
    document.getElementById('front-type').innerText = t('langLabel');
    document.getElementById('back-type').innerText = t('chechen');
    updateFlashcard();
    switchView('flashcards');
}

function updateFlashcard() {
    isFlipped = false;
    flashcard.classList.remove('is-flipped');
    setTimeout(() => {
        const word = vocabulary[currentLevel][currentWordIndex];
        elGerman.innerText = w(word);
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
    document.getElementById('quiz-score').innerText = `${t('points')}: 0`;
    switchView('quiz');
    loadNextQuestion();
}

function loadNextQuestion() {
    if (currentQuizIndex >= 5) {
        const msg = t('quizFinished').replace('{s}', score);
        document.getElementById('quiz-question').innerText = msg;
        document.getElementById('quiz-options').innerHTML = '';
        btnNextQuestion.classList.add('hidden');
        document.getElementById('quiz-feedback').innerText = t('clickCancelBack');
        document.getElementById('quiz-feedback').classList.remove('hidden');
        return;
    }
    btnNextQuestion.classList.add('hidden');
    document.getElementById('quiz-feedback').classList.add('hidden');
    const word = quizPool[currentQuizIndex];
    document.getElementById('quiz-question').innerText = `${t('howDoYouSay')} "${w(word)}"?`;
    let wrongOptions = vocabulary[currentLevel].filter(ww => ww.ce !== word.ce)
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
        feedback.innerText = t('wellDone');
        feedback.style.color = "var(--color-dark-green)";
        score += 10;
        document.getElementById('quiz-score').innerText = `${t('points')}: ${score}`;
    } else {
        btn.classList.add('wrong');
        feedback.innerText = t('tryAgain');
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

    const pool = [...vocabulary[currentLevel]].sort(() => 0.5 - Math.random()).slice(0, 5);
    const tiles = [];
    pool.forEach(wrd => {
        tiles.push({ id: w(wrd), text: w(wrd), type: 'native', pair: w(wrd) });
        tiles.push({ id: w(wrd), text: wrd.ce, type: 'ce', pair: w(wrd) });
    });
    tiles.sort(() => 0.5 - Math.random());
    matchingPairs = pool;

    document.getElementById('matching-score').innerText = `${t('pairs')}: 0 / ${pool.length}`;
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
            matchSelected.classList.remove('selected');
            matchSelected.classList.add('matched');
            el.classList.add('matched');
            matchedCount++;
            document.getElementById('matching-score').innerText = `${t('pairs')}: ${matchedCount} / ${matchingPairs.length}`;

            if (matchedCount === matchingPairs.length) {
                clearInterval(matchInterval);
                const result = document.getElementById('matching-result');
                const msg = t('foundAllPairs').replace('{n}', matchingPairs.length).replace('{t}', matchTimer);
                result.innerHTML = `<h3>${t('superDone')}</h3><p>${msg}</p>`;
                result.classList.remove('hidden');
            }
        } else {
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
        const msg = t('youGot').replace('{s}', spellingScore).replace('{t}', spellingPool.length * 10);
        container.innerHTML = `
            <h3>${t('done')}</h3>
            <p style="font-size:1.3rem; margin:1rem 0;">${msg}</p>
            <button class="control-btn" onclick="switchView('selection')">${t('playAgain')}</button>
        `;
        return;
    }
    spellingHintLevel = 0;
    const word = spellingPool[spellingIndex];
    document.getElementById('spelling-german-word').innerText = w(word);
    document.getElementById('spelling-input').value = '';
    document.getElementById('spelling-input').className = 'spelling-input';
    document.getElementById('spelling-hint').innerText = '';
    document.getElementById('spelling-feedback').classList.add('hidden');
    document.getElementById('spelling-progress-text').innerText = `${spellingIndex + 1} / ${spellingPool.length}`;
    document.getElementById('spelling-score-text').innerText = `${t('points')}: ${spellingScore}`;
    document.getElementById('spelling-input').focus();
}

function checkSpelling() {
    const input = document.getElementById('spelling-input').value.trim();
    const word = spellingPool[spellingIndex];
    const feedback = document.getElementById('spelling-feedback');
    feedback.classList.remove('hidden');

    if (input.toLowerCase() === word.ce.toLowerCase()) {
        feedback.innerText = `${t('correct')} 🎉 ${word.ce} (${word.pro})`;
        feedback.style.color = 'var(--color-dark-green)';
        document.getElementById('spelling-input').classList.add('correct-input');
        spellingScore += 10;
        document.getElementById('spelling-score-text').innerText = `${t('points')}: ${spellingScore}`;
        setTimeout(() => nextSpellingWord(), 1200);
    } else {
        feedback.innerText = t('notQuite');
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
        const msg = t('youGot').replace('{s}', wordhuntScore).replace('{t}', wordhuntPool.length * 10);
        container.innerHTML = `
            <h3>${t('wordhuntDone')}</h3>
            <p style="font-size:1.3rem; margin:1rem 0;">${msg}</p>
            <button class="control-btn" onclick="switchView('selection')">${t('playAgain')}</button>
        `;
        return;
    }

    const word = wordhuntPool[wordhuntIndex];
    document.getElementById('wordhunt-word').innerText = word.ce;
    document.getElementById('wordhunt-pro').innerText = `(${word.pro})`;
    document.getElementById('wordhunt-feedback').classList.add('hidden');
    document.getElementById('wordhunt-progress-text').innerText = `${wordhuntIndex + 1} / ${wordhuntPool.length}`;
    document.getElementById('wordhunt-score-text').innerText = `${t('points')}: ${wordhuntScore}`;

    let wrong = vocabulary[currentLevel].filter(ww => w(ww) !== w(word))
        .sort(() => 0.5 - Math.random()).slice(0, 3);
    let options = [word, ...wrong].sort(() => 0.5 - Math.random());

    const optionsEl = document.getElementById('wordhunt-options');
    optionsEl.innerHTML = '';

    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'wordhunt-option';
        btn.innerText = w(opt);
        btn.onclick = () => handleWordHuntAnswer(btn, w(opt) === w(word), word);
        optionsEl.appendChild(btn);
    });
}

function handleWordHuntAnswer(btn, isCorrect, word) {
    document.querySelectorAll('.wordhunt-option').forEach(b => b.onclick = null);
    const feedback = document.getElementById('wordhunt-feedback');
    feedback.classList.remove('hidden');

    if (isCorrect) {
        btn.classList.add('correct');
        feedback.innerText = `${t('exactly')} ${word.ce} = ${w(word)} 🎉`;
        feedback.style.color = 'var(--color-dark-green)';
        wordhuntScore += 10;
        document.getElementById('wordhunt-score-text').innerText = `${t('points')}: ${wordhuntScore}`;
    } else {
        btn.classList.add('wrong');
        feedback.innerText = `${t('noWord')} ${word.ce} = ${w(word)} 😕`;
        feedback.style.color = '#FF4136';
        document.querySelectorAll('.wordhunt-option').forEach(b => {
            if (b.innerText === w(word)) b.classList.add('correct');
        });
    }

    wordhuntIndex++;
    setTimeout(() => loadWordHuntQuestion(), 1500);
}

// ===================== READING SECTION =====================

document.getElementById('back-from-reading').addEventListener('click', () => switchView('dashboard'));
document.getElementById('back-to-story-list').addEventListener('click', () => switchView('readingList'));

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

    // Use translated story text
    const translationText = story.translation[currentLang] || story.translation.de;
    document.getElementById('story-translation-text').innerText = translationText;

    // Update translation heading
    document.getElementById('story-translation-heading').innerText = t('translationLabel');
    document.getElementById('story-vocab-heading').innerText = t('newWords');

    const bodyEl = document.getElementById('story-body');
    bodyEl.innerHTML = '';
    story.body.forEach(seg => {
        if (seg.word) {
            const span = document.createElement('span');
            span.className = 'story-word';
            span.innerText = seg.word;
            const tip = document.createElement('span');
            tip.className = 'tooltip';
            tip.innerText = tipT(seg.tip);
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
        chip.innerText = `${v.ce} — ${w(v)}`;
        vocabList.appendChild(chip);
    });

    const prevBtn = document.getElementById('prev-story-btn');
    const nextBtn = document.getElementById('next-story-btn');
    prevBtn.disabled = currentStoryIndex === 0;
    nextBtn.disabled = currentStoryIndex === stories.length - 1;
    prevBtn.style.opacity = currentStoryIndex === 0 ? '0.5' : '1';
    nextBtn.style.opacity = currentStoryIndex === stories.length - 1 ? '0.5' : '1';
}

// ===================== INITIALIZATION =====================
initLanguagePicker();
updateUILanguage();
