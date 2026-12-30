/* XGAMEINDEX 3.1. Pure rules. Reuses the XP / rank / threshold engine from Forza Palata.
   The site provides its actual converters. No writes to any library records. */
const XProgress = (() => {
  "use strict";
  const XP = Object.freeze({
    common: 10,
    uncommon: 20,
    rare: 40,
    epic: 80,
    legendary: 160,
    mythic: 320,
  });
  const RARITIES = Object.keys(XP);
  const rarities = [
    "Обычное|Common",
    "Необычное|Uncommon",
    "Редкое|Rare",
    "Эпическое|Epic",
    "Легендарное|Legendary",
    "Мифическое|Mythic",
  ];
  const categories = [
    "Коллекция|Collection",
    "Игровые оценки|Game ratings",
    "Оценки и вкусы|Ratings & taste",
    "Жанры и темы|Genres & themes",
    "Люди и эпохи|People & eras",
    "Вместе|Friends",
    "Секретные|Secrets",
    "Игровые серии|Game franchises",
    "Кинофраншизы|Movie franchises",
    "Студии|Studios",
  ];
  const titles = `NPC|NPC
Статист|Background Extra
Нуб|Noob
Дилетант|Amateur
Чайник|Rookie
Зевака|Bystander
Казуал|Casual
Геймер|Gamer
Парень с попкорном|Popcorn Guy
Любитель|Enthusiast
Критик по вызову|Critic on Call
Мамин геймдизайнер|Mom’s Little Game Designer
Человек-спойлер|Walking Spoiler
Диванный критик|Armchair Critic
Генератор непопулярных мнений|Hot Take Machine
Бюджетный Тарантино|Discount Tarantino
Спидраннер|Speedrunner
Искатель пасхалок|Easter Egg Hunter
Человек-каталог|Human Catalogue
Жертва распродаж|Steam Sale Victim
Лоровед|Lore Nerd
Коллекционер|Collector
Искатель сюжетных дыр|Plot Hole Detective
Человек, которому не угодить|Impossible to Please
Мастер своего жанра|Master of the Genre
Дитя Гейба|Gaben’s Chosen
Киноманьяк|Cinemaniac
Культовый персонаж|Cult Classic
Лицензированный душнила|Licensed Nitpicker
Гуру поп-культуры|Pop Culture Guru
Хранитель канона|Canon Keeper
Сертифицированный задрот|Certified Tryhard
Автор сценария|Screenwriter
Мастер лора|Lore Master
Гроза сценаристов|Screenwriter’s Nightmare
Кошмар разработчиков|Developer’s Nightmare
Человек без личной жизни|Certified No-Lifer
Главный герой|Main Character
Доктор игровых наук|PhD in Gaming
Доктор киношных наук|PhD in Cinema
Профессор задротологии|Professor of Nerdology
Человек без бэклога|Backlog Survivor
Министр субъективности|Minister of Subjectivity
Финальный босс|Final Boss
Батя индустрии|Industry Daddy
Последний адекватный критик|The Last Sane Critic
Ходячий Metacritic|Walking Metacritic
Критик всея интернета|Supreme Internet Critic
Легендарный задрот|Legendary Nerd
Душнила высшей категории|Final Boss of Nitpicking`.split("\n");
  const RANKS = titles.map((t, i) => [
    Math.round(1100 * (i / 49) ** 1.8) * 10,
    t,
    i + 1,
  ]);
  function title(x) {
    return RANKS.filter((r) => r[0] <= x).at(-1) || RANKS[0];
  }
  function nextRank(x) {
    return RANKS.find((r) => r[0] > x) || null;
  }
  function target(a, x) {
    return x?.goal || a.target || 1;
  }
  function level(a, x) {
    return x && !x.blocked && x.v >= target(a, x) ? 1 : 0;
  }
  function rarityAt(a, level = 1) {
    const ix = Math.max(0, RARITIES.indexOf(a.r));
    return RARITIES[
      Math.min(
        RARITIES.length - 1,
        ix + Math.max(0, Math.min((a.th?.length || 1) - 1, level - 1)),
      )
    ];
  }
  function xpAt(a, level = 1) {
    return XP[rarityAt(a, level)];
  }
  function reward(a, level) {
    let xp = 0;
    for (let i = 1; i <= Math.min(level, a.th?.length || 1); i++)
      xp += xpAt(a, i);
    return xp;
  }
  const defs = [],
    byId = new Map();
  function def(id, cat, n, d, xp, goal, ico, fn, extra = {}) {
    const r = RARITIES.find((k) => XP[k] === xp);
    if (!r || byId.has(id) || !n.includes("|") || !d.includes("|"))
      throw Error(id);
    const a = {
      id,
      n,
      d,
      r,
      cat,
      target: goal,
      ico,
      fn,
      secret: cat === 6,
      ...extra,
    };
    defs.push(a);
    byId.set(id, a);
  }
  const select =
    (test, pool = "all") =>
    (s) =>
      s[pool].filter(test);
  function series(
    key,
    targets,
    xps,
    ico,
    names,
    ru,
    en,
    cat = 0,
    fn = (s) => s[key],
  ) {
    names
      .split("\n")
      .forEach((n, i) =>
        def(
          key + targets[i],
          cat,
          n,
          ru.replace("#", targets[i]) + "|" + en.replace("#", targets[i]),
          xps[i],
          targets[i],
          ico,
          fn,
        ),
      );
  }
  series(
    "games",
    [1, 10, 25, 50, 100, 150, 200, 250, 300],
    [10, 10, 20, 40, 80, 160, 160, 320, 320],
    "pad",
    `Первый запуск|Press Start
Обучение пройдено|Tutorial Complete
Уже не казуал|So Much for Casual
Бэклог не уменьшается|My Backlog Is Still Growing
Сотня виртуальных жизней|A Hundred Virtual Lives
Ещё есть во что играть?|Anything Left to Play?
Геймер по профессии|Gamer by Trade
Всё ещё не наигрался|Still Not Done Playing
Игра пройдена. Жизнь — нет.|Game Beaten. Life Pending.`,
    "Оценено игр — #",
    "Games rated · #",
  );
  series(
    "movies",
    [1, 10, 25, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000],
    [10, 10, 20, 40, 80, 80, 160, 160, 160, 160, 160, 320, 320, 320],
    "film",
    `Мотор!|Action!
Киномарафон начался|Let the Movie Marathon Begin
Свет в зале погас|Lights Down
Пятьдесят сюжетов|Fifty Plots
Сотня историй|A Hundred Stories
После титров не уходить|Stick Around After the Credits
Режиссёрская версия|Director’s Cut
Жизнь как кино|Life’s a Movie
500 раз «Мотор!»|500 Takes and Counting
Почётный член киноакадемии|Honorary Academy Member
Я это уже видел|I’ve Seen This One
Ходячая фильмография|Walking Filmography
Последний зритель|Last Viewer Standing
Я и есть кинематограф|I Am Cinema`,
    "Оценено фильмов — #",
    "Movies rated · #",
  );
  series(
    "shows",
    [1, 5, 10, 25, 50, 75, 100],
    [10, 10, 20, 40, 80, 160, 320],
    "tv",
    `Ранее в сериале…|Previously On…
Ещё одну серию|Just One More Episode
Пропустить заставку|Skip Intro
Продлён на новый сезон|Renewed for Another Season
До следующего сезона|Until Next Season
Бесконечный клиффхэнгер|Never-Ending Cliffhanger
To Be Continued…|To Be Continued…`,
    "Оценено разных сериалов — #. Сезоны объединяются.",
    "Rate # distinct series. Seasons count together.",
  );
  const four = (g, test) => g.full && g.core.every(test);
  const game = (id, n, d, xp, ico, test, count = 1) =>
    def(id, 1, n, d, xp, count, ico, select(test, "games"));
  game(
    "cold",
    "Шедевр не ощутил|Masterpiece? Didn’t Feel It",
    "Три основных критерия от 9, впечатление E–C или 1–6/10|Three core scores ≥9, impression E–C or 1–6/10",
    160,
    "ice",
    (g) => g.nines >= 3 && g.low,
  );
  game(
    "against",
    "Вопреки всему|Against All Odds",
    "Три основных критерия до 5, впечатление S/👑 или 9–10|Three core scores ≤5, impression S/👑 or 9–10",
    80,
    "heart",
    (g) => g.weak >= 3 && g.high,
  );
  game(
    "graphics",
    "Графон завезли|At Least It’s Pretty",
    "Визуал от 9, геймплей до 5|Visuals ≥9, gameplay ≤5",
    40,
    "eye",
    (g) => g.v >= 9 && g.p && g.p <= 5,
  );
  game(
    "ost",
    "Саундтрек переживёт игру|The Soundtrack Will Outlive the Game",
    "Аудио от 9, сюжет, визуал и геймплей до 5|Audio ≥9, story, visuals and gameplay ≤5",
    80,
    "music",
    (g) => g.a >= 9 && g.weak === 3,
  );
  game(
    "cinematic",
    "Лучше бы сняли фильм|Should’ve Made a Movie",
    "Сюжет от 9, геймплей до 3|Story ≥9, gameplay ≤3",
    80,
    "film",
    (g) => g.s >= 9 && g.p && g.p <= 3,
  );
  game(
    "skip",
    "Сюжет? Не, не слышал|Plot? Never Heard of It",
    "Геймплей от 9, сюжет ровно 1|Gameplay ≥9, story exactly 1",
    40,
    "pad",
    (g) => g.p >= 9 && g.s === 1,
  );
  game(
    "why",
    "Не спрашивайте почему|Don’t Ask Me Why",
    "Максимум впечатления, среднее четырёх критериев до 6|Max impression, mean of all four core scores ≤6",
    160,
    "question",
    (g) =>
      g.max && g.full && g.core.reduce((x, y) => x + Math.min(y, 10), 0) <= 24,
  );
  game(
    "balance",
    "Идеальный баланс|Perfectly Balanced",
    "Все четыре основных критерия равны|All four core scores are equal",
    20,
    "scale",
    (g) => four(g, (v) => v === g.p),
  );
  game(
    "aces",
    "Четыре туза|Four Aces",
    "Все четыре основных критерия от 8|All four core scores ≥8",
    40,
    "ace",
    (g) => four(g, (v) => v >= 8),
  );
  game(
    "flawless",
    "Критик бессилен|Nothing to Nitpick",
    "5 игр со всеми четырьмя критериями от 8|5 games with all four core scores ≥8",
    80,
    "medal",
    (g) => four(g, (v) => v >= 8),
    5,
  );
  game(
    "eyes",
    "Боль для глаз|My Eyes!",
    "Визуал до 3, геймплей от 8|Visuals ≤3, gameplay ≥8",
    40,
    "eye",
    (g) => g.v && g.v <= 3 && g.p >= 8,
  );
  game(
    "mute",
    "На беззвучном|On Mute",
    "Аудио до 3, впечатление S/👑 или 9–10|Audio ≤3, impression S/👑 or 9–10",
    40,
    "mute",
    (g) => g.a && g.a <= 3 && g.high,
  );
  game(
    "daily",
    "Ежедневки сами себя не сделают|Those Dailies Won’t Grind Themselves",
    "20 игр с максимальным эндгеймом (S/👑 или 10)|20 games with max endgame (S/👑 or 10)",
    160,
    "clock",
    (g) => g.endMax,
    20,
  );
  game(
    "void",
    "Пустота после титров|Post-Credits Blues",
    "Минимальный эндгейм (C или 1) и максимум впечатления|Minimum endgame (C or 1) with max impression",
    40,
    "moon",
    (g) => g.endMin && g.max,
  );
  game(
    "almost",
    "Почти идеально|So Close to Perfect",
    "Три критерия от 9, четвёртый до 5|Three core scores ≥9 and the fourth ≤5",
    80,
    "star",
    (g) => g.nines === 3 && g.weak === 1,
  );
  game(
    "hooked",
    "Ради этого я и играю|This Is Why I Play",
    "Максимум впечатления (S/👑 или 10) у 20 игр|Max impression (S/👑 or 10) in 20 games",
    160,
    "heart",
    (g) => g.max,
    20,
  );
  game(
    "beyond",
    "За гранью совершенства|Beyond Perfection",
    "Максимум по четырём основным критериям и впечатлению|Max out all four core scores and impression",
    320,
    "crown",
    (g) => four(g, (v) => v >= 10) && g.max,
  );
  for (const [key, ico, ru, en, n] of [
    [
      "s",
      "book",
      "Сюжет",
      "Story",
      `Не ради геймплея|I’m Here for the Plot
Сценаристу — Оскар|Give That Writer an Oscar
Истории, которые остаются|Stories That Stay With You
Мастер нарратива|Master of Narrative`,
    ],
    [
      "v",
      "eye",
      "Визуал",
      "Visuals",
      `Фоторежим активирован|Photo Mode Activated
Глаз радуется|Eye Candy
Каждый кадр — обои|Every Frame a Wallpaper
Искусство в пикселях|Art in Pixels`,
    ],
    [
      "a",
      "music",
      "Аудио",
      "Audio",
      `Добавлено в плейлист|Added to Playlist
На репите|On Repeat
Мурашки по коже|Goosebumps
Симфония виртуальных миров|Symphony of Virtual Worlds`,
    ],
    [
      "p",
      "pad",
      "Геймплей",
      "Gameplay",
      `Вот это механики!|Now That’s Game Design!
На кончиках пальцев|At My Fingertips
Механика совершенства|Mechanically Perfect
Gameplay Is King|Gameplay Is King`,
    ],
  ])
    series(
      "core" + key,
      [5, 10, 15, 20],
      [20, 40, 80, 160],
      ico,
      n,
      ru + " от 9. Игр — #",
      en + " ≥9 in # games",
      1,
      select((g) => g[key] >= 9, "games"),
    );

  series(
    "top",
    [1, 5, 15, 30, 50],
    [10, 20, 40, 80, 160],
    "star",
    `Любовь с первого взгляда|Love at First Sight
Золотая коллекция|The Golden Collection
Избранные|The Chosen Few
Зал славы|Hall of Fame
Пантеон|Pantheon`,
    "Шедевры (S) — #",
    "Masterpieces (S) · #",
    2,
    select((x) => x.tier === "S"),
  );
  series(
    "bottom",
    [1, 5, 15, 25],
    [20, 40, 80, 160],
    "trash",
    `Верните мне моё время|I Want My Time Back
Лучше бы я поспал|I Could’ve Been Sleeping
Музей разочарований|Museum of Disappointments
Я повидал много дерьма|I’ve Seen Some Shit`,
    "Ужасные (E) — #",
    "Terrible (E) · #",
    2,
    select((x) => x.tier === "E"),
  );
  def(
    "bad",
    2,
    "Без розовых очков|Rose-Tinted Glasses Off",
    "20 плохих оценок (D)|20 bad ratings (D)",
    80,
    20,
    "eye",
    select((x) => x.tier === "D"),
  );
  def(
    "rainbow",
    2,
    "Весь спектр эмоций|Every Shade of Feeling",
    "По 10 оценок в каждой категории от S до E|10 ratings in every tier from S to E",
    320,
    60,
    "prism",
    (s) =>
      buckets(
        s.all.map((x) => x.tier),
        10,
        "SABCDE".split(""),
      ),
  );
  def(
    "mid",
    2,
    "Золотая середина|Right Down the Middle",
    "50 средних оценок (C)|50 average ratings (C)",
    80,
    50,
    "scale",
    select((x) => x.tier === "C"),
  );
  def(
    "rerun",
    2,
    "Второе дыхание|Second Wind",
    "Повторно посмотреть или пройти 20 разных произведений|Rewatch or replay 20 distinct titles",
    80,
    20,
    "repeat",
    select((x) => x.runs >= 2),
  );
  def(
    "love",
    2,
    "Старая любовь|Old Flame",
    "Посмотреть или пройти одно произведение 5 раз|Watch or play the same title 5 times",
    40,
    5,
    "heart",
    (s) => best(s.all, (x) => x.runs),
  );
  def(
    "again",
    2,
    "Никогда не надоест|Never Gets Old",
    "10 просмотров или прохождений одного произведения|10 watches or playthroughs of one title",
    80,
    10,
    "repeat",
    (s) => best(s.all, (x) => x.runs),
  );
  const tags = `speed;Педаль в пол|Pedal to the Metal;15;Гонки|Racing;wheel;racing|гонки
asphalt;Асфальт помнит моё имя|The Asphalt Knows My Name;30;Гонки|Racing;wheel;racing|гонки
edge;За краем карты|Off the Map;20;Приключения|Adventure;map;adventure|actionadventure|приключения
rpg;Прокачка завершена|Maxed Out;20;RPG|RPG;up;.*rpg|ролевые
souls;You Died|You Died;10;Soulslike|Soulslike;skull;soulslike|соулслайк
tactics;На три хода вперёд|Three Moves Ahead;15;Стратегии|Strategy;chess;.*strategy|rts|4x|стратегия
world;Основной квест подождёт|The Main Quest Can Wait;25;Открытый мир|Open world;map;openworld|открытыймир
coop;Друг, прикрой!|Cover Me!;20;Кооператив|Co-op;team;.*coop|cooperative|кооператив
indie;Не нужен мне ваш AAA|Triple Who?;25;Инди|Indie;pad;indie|инди
choices;Бабочка взмахнула крылом|The Butterfly Effect;15;Значимые решения|Choices matter;🦋;choicesmatter|choicesandconsequences|значимыерешения
horror;Ночник не нужен|Who Needs a Nightlight?;20;Ужасы|Horror;skull;.*horror|ужасы
scifi;Сквозь червоточину|Through the Wormhole;25;Фантастика|Science fiction;🪐;scifi|sciencefiction|фантастика
fantasy;Здесь водятся драконы|Here Be Dragons;25;Фэнтези|Fantasy;dragon;.*fantasy|фэнтези
detect;Элементарно, Ватсон|Elementary, Watson;25;Детектив|Detective;🔎;detective|mystery|crimeinvestigation|детектив
thrill;Пульс зашкаливает|Heart Rate Warning;30;Триллер|Thriller;heart;thriller|триллер
comedy;Смех за кадром|Laugh Track;30;Комедия|Comedy;🎭;comedy|комедия
drama;Стекло на десерт|Emotional Damage;30;Драма|Drama;💔;drama|драма
multi;Ошибка в таймлайне|Timeline Glitch;10;Мультивселенная|Multiverse;prism;multiverse|мультивселенная`;
  tags.split("\n").forEach((row, i) => {
    const [id, n, num, l, ico, r] = row.split(";"),
      [ru, en] = l.split("|"),
      re = new RegExp("^(" + r + ")$");
    def(
      id,
      3,
      n,
      ru +
        " · " +
        num +
        (i < 10 ? " игр" : " произведений") +
        "|" +
        en +
        " · " +
        num +
        (i < 10 ? " games" : " titles"),
      i === 1 || i === 4 || i === 17
        ? 80
        : i === 0 || [2, 3, 6, 10, 11, 15, 16].includes(i)
          ? 20
          : 40,
      +num,
      ico,
      select((x) => x.tags.some((k) => re.test(k)), i < 10 ? "games" : "all"),
    );
  });
  def(
    "more",
    3,
    "Вне жанровых рамок|Genre Hopper",
    "По 3 работы в 15 жанрах|3 titles in each of 15 genres",
    40,
    15,
    "prism",
    (s) => frequent(s.all, (x) => x.genres, 3),
  );
  def(
    "alltags",
    3,
    "Вкусовая сингулярность|Taste Singularity",
    "По 5 работ в 25 жанрах|5 titles in each of 25 genres",
    80,
    25,
    "prism",
    (s) => frequent(s.all, (x) => x.genres, 5),
  );
  series(
    "dev",
    [5, 10, 20],
    [40, 80, 160],
    "building",
    `Знакомый почерк|I Know That Style
Преданный поклонник|Loyal Fan
Студийный эксперт|Studio Expert`,
    "Игр одного разработчика — #",
    "Games from one developer · #",
    4,
    (s) => most(s.games, (x) => x.dev),
  );
  series(
    "dir",
    [5, 10],
    [40, 80],
    "film",
    `Любимый режиссёр|Favourite Director
Авторское кино|Auteur Cinema`,
    "Фильмов одного режиссёра — #",
    "Movies by one director · #",
    4,
    (s) => most(s.movies, (x) => x.dirs),
  );
  series(
    "actor",
    [10, 25],
    [80, 160],
    "team",
    `Знакомое лицо|Familiar Face
Опять это лицо|That Face Again`,
    "Фильмов с одним актёром — #",
    "Movies starring one actor · #",
    4,
    (s) => most(s.movies, (x) => x.actors),
  );
  for (const [id, n, goal, num, xp] of [
    ["time", "Машина времени|Time Machine", 5, 1, 40],
    ["ages", "Сквозь эпохи|Through the Ages", 5, 5, 80],
    ["eternal", "Вне времени|Timeless", 10, 1, 160],
  ])
    def(
      id,
      4,
      n,
      "Десятилетий выхода — " +
        goal +
        ", работ в каждом — от " +
        num +
        "|Release decades · " +
        goal +
        ", at least " +
        num +
        " title(s) each",
      xp,
      goal,
      "clock",
      (s) =>
        frequent(
          s.all,
          (x) => (x.year ? [Math.floor(x.year / 10) * 10] : []),
          num,
        ),
    );
  function social(id, n, d, xp, tri, test, num = 1, ico = "team") {
    def(
      id,
      5,
      n,
      d,
      xp,
      num,
      ico,
      (s) => bestSet((tri ? s.trios : s.pairs).map((set) => set.filter(test))),
      { tri },
    );
  }
  social(
    "exact",
    "Единогласие|Unanimous",
    "Одинаковые оценки с другом|Match a friend’s rating exactly",
    20,
    false,
    (x) => x.gap === 0,
  );
  social(
    "wave",
    "На одной волне|Same Wavelength",
    "Разница с другом до 0,3 включительно|Within 0.3 of a friend",
    10,
    false,
    (x) => x.gap <= 3,
  );
  social(
    "same",
    "Мы точно смотрели одно и то же?|Did We See the Same Thing?",
    "Разница от 1,5|At least 1.5 apart",
    20,
    false,
    (x) => x.gap >= 15,
  );
  social(
    "truth",
    "У каждого своя правда|Agree to Disagree",
    "Разница от 2,0 до 2,9 включительно|Gap ≥2.0 and <3.0",
    40,
    false,
    (x) => x.gap >= 20 && x.gap < 30,
  );
  social(
    "parallel",
    "Две разные реальности|Parallel Universes",
    "Разница от 3,0|At least 3.0 apart",
    80,
    false,
    (x) => x.gap >= 30,
  );
  social(
    "mind",
    "Коллективный разум|Hive Mind",
    "Разброс трёх оценок до 0,5|Three ratings within 0.5",
    20,
    true,
    (x) => x.gap <= 5,
  );
  social(
    "drops",
    "Три капли воды|Three Peas in a Pod",
    "Разброс трёх оценок до 0,2|Three ratings within 0.2",
    40,
    true,
    (x) => x.gap <= 2,
  );
  social(
    "alone",
    "Один против всех|One Against All",
    "От обоих друзей от 2,0, между ними до 0,5|At least 2.0 from both friends who are within 0.5",
    80,
    true,
    (x) => x.odd,
  );
  social(
    "devil",
    "Адвокат дьявола|Devil’s Advocate",
    "5 раз оказаться в меньшинстве в той же тройке|Be the odd one out 5 times in the same trio",
    160,
    true,
    (x) => x.odd,
    5,
  );
  social(
    "war",
    "Священная война|Holy War",
    "10 расхождений от 2,0 с одним другом|10 gaps of at least 2.0 with one friend",
    80,
    false,
    (x) => x.gap >= 20,
    10,
  );
  function taste(s, high) {
    const choices = s.pairs.map((arr) => {
      const sim = arr.length
        ? 100 - arr.reduce((a, x) => a + x.gap, 0) / arr.length
        : 0;
      const closeness = high ? sim / 90 : (100 - sim) / 20;
      return {
        v: arr.length,
        blocked: high ? sim < 90 : sim > 80,
        items: arr,
        progress: Math.min(1, arr.length / 30, closeness),
        stat: arr.length ? sim.toFixed(1) + "%" : "",
      };
    });
    return choices.sort((a, b) => b.progress - a.progress || b.v - a.v)[0] || 0;
  }
  def(
    "brothers",
    5,
    "Братья по вкусу|Taste Twins",
    "30 общих оценок с одним другом, сходство от 90%|30 shared ratings with a friend, similarity ≥90%",
    40,
    30,
    "heart",
    (s) => taste(s, true),
  );
  def(
    "friends",
    5,
    "Как мы вообще дружим?|How Are We Even Friends?",
    "30 общих оценок с одним другом, сходство до 80%|30 shared ratings with a friend, similarity ≤80%",
    160,
    30,
    "team",
    (s) => taste(s, false),
  );
  social(
    "fav",
    "Общий фаворит|Crowd Favourite",
    "У всех троих шедевр (S)|All three rated it a masterpiece (S)",
    80,
    true,
    (x) => x.tiers.every((t) => t === "S"),
  );
  social(
    "flop",
    "Единодушное разочарование|Universally Panned",
    "У всех троих плохо или ужасно (D/E)|All three rated it bad or terrible (D/E)",
    80,
    true,
    (x) => x.tiers.every((t) => "DE".includes(t)),
  );
  series(
    "pair",
    [25, 50, 100, 200],
    [20, 40, 80, 160],
    "team",
    `Общие интересы|Common Ground
Есть о чём поговорить|Something to Talk About
Бесконечные обсуждения|Endless Debates
Неразлучные|Inseparable`,
    "Общих оценённых работ с одним другом — #",
    "Shared titles rated with one friend · #",
    5,
    (s) => bestSet(s.pairs),
  );
  series(
    "trio",
    [25, 100],
    [40, 160],
    "team",
    `Тройной союз|Triple Alliance
Легендарное трио|Legendary Trio`,
    "Общих работ в одной тройке — #",
    "Shared ratings in one trio · #",
    5,
    (s) => bestSet(s.trios),
  );
  function secret(id, n, d, xp, fn, num = 1) {
    def(id, 6, n, d, xp, num, "diamond", fn);
  }
  secret(
    "nostalgia",
    "Ностальгия сильнее разума|Nostalgia Goggles",
    "Старше 15 лет, от 5 прохождений или просмотров и максимум впечатления или оценки фильма|Over 15 years old, 5 runs and max game impression or cinema score",
    160,
    select(
      (x) =>
        x.year &&
        new Date().getFullYear() - x.year > 15 &&
        x.runs >= 5 &&
        (x.film ? x.perfect : x.max),
    ),
  );
  secret(
    "poles",
    "Два полюса|Polar Opposites",
    "Шедевр и ужасная работа одного жанра и разработчика или режиссёра|S and E in one genre by the same developer or director",
    160,
    (s) => poles(s.all),
    2,
  );
  secret(
    "you",
    "Снова ты?|You Again?",
    "15 прохождений или просмотров одного произведения|15 runs of one title",
    160,
    (s) => best(s.all, (x) => x.runs),
    15,
  );
  secret(
    "match",
    "Идеальное совпадение|Perfect Match",
    "Три одинаковые оценки|Three identical ratings",
    320,
    (s) => bestSet(s.trios.map((a) => a.filter((x) => !x.gap))),
  );
  secret(
    "genius",
    "Непонятый гений|Misunderstood Genius",
    "Твоя S, у двух друзей C или ниже|Your S against two C or lower ratings",
    320,
    (s) =>
      bestSet(
        s.trios.map((a) =>
          a.filter(
            (x) =>
              x.tiers[0] === "S" &&
              x.tiers.slice(1).every((t) => "CDE".includes(t)),
          ),
        ),
      ),
  );
  secret(
    "hater",
    "Тот самый хейтер|That One Hater",
    "Твоя D или E, у друзей A или S|Your D or E against two A or S ratings",
    320,
    (s) =>
      bestSet(
        s.trios.map((a) =>
          a.filter(
            (x) =>
              "DE".includes(x.tiers[0]) &&
              x.tiers.slice(1).every((t) => "AS".includes(t)),
          ),
        ),
      ),
  );
  secret(
    "pain",
    "Коллекционер боли|Glutton for Punishment",
    "От 3 прохождений или просмотров плохой или ужасной работы|Play or watch a D or E title 3 times",
    160,
    select((x) => x.runs >= 3 && "DE".includes(x.tier)),
  );
  secret(
    "perfect",
    "Безупречная тройка|Flawless Three",
    "Три работы с максимальной итоговой оценкой|Three titles with the maximum overall score",
    320,
    select((x) => x.perfect),
    3,
  );
  secret(
    "turn",
    "Неожиданный поворот|Plot Twist",
    "После повтора поднять оценку с C или ниже до S|Go from C or lower to S after a replay or rewatch",
    320,
    select((x) => x.turn),
  );
  secret(
    "changed",
    "Я изменился|I’ve Changed",
    "После повтора изменить оценку на 3,0 или больше|Change a rating by at least 3.0 on a replay or rewatch",
    160,
    select((x) => x.changed),
  );

  // Each series has an explicit matcher. IDs cover irregular film titles and localisations.
  // Patterns run against word-separated names, not against a substring of the whole library.
  const gameSeries = `gta;5;Grand Theft Auto;Respect +|Respect +;💵;grand theft auto|gta
rdr;2;Red Dead Redemption;У меня есть план, Артур|I Have a Plan, Arthur;hat;red dead redemption|red dead online|rdr
ac;7;Assassin’s Creed;Ничто не истинно|Nothing Is True;🗡️;assassins creed|assassin s creed|ассасин
nfs;10;Need for Speed;Первый в чёрном списке|Blacklist #1;🚔;need for speed|nfs|shift 2 unleashed
fh;5;Forza Horizon;Хозяин фестиваля|Festival Headliner;🎡;forza horizon
fm;3;Forza Motorsport;Идеальная траектория|The Perfect Racing Line;🏎️;forza motorsport
cod;7;Call of Duty;Задание выполнено|Mission Accomplished;🎖️;call of duty|cod
bf;5;Battlefield;Только в Battlefield|Only in Battlefield;🪖;battlefield
fc;4;Far Cry;Определение безумия|The Definition of Insanity;🌴;far cry
re;5;Resident Evil;Последний сотрудник Umbrella|Umbrella’s Last Employee;☂️;resident evil|biohazard
witcher;3;The Witcher;Ведьмачий путь|The Witcher’s Path;🐺;(the )?witcher|ведьмак
tes;3;The Elder Scrolls;Довакин|Dragonborn;🐲;(the )?elder scrolls|tes|skyrim
fallout;3;Fallout;Выходец из Убежища|Vault Dweller;☢️;fallout
me;3;Mass Effect;Лучший магазин на Цитадели|My Favourite Store on the Citadel;🚀;mass effect
da;3;Dragon Age;Серый Страж|Grey Warden;🛡️;dragon age
ds;3;Dark Souls;Да восславится солнце!|Praise the Sun!;☀️;dark souls
stalker;3;S.T.A.L.K.E.R.;Меченый|Marked One;☣️;s t a l k e r|stalker|сталкер
metro;3;Metro;Последний свет|Last Light;🚇;metro (2033|last light|exodus|redux|awakening)|метро (2033|исход|луч)
bioshock;3;BioShock;Будь так любезен…|Would You Kindly…;🌊;bioshock
hl;3;Half-Life;Правильный человек не на своём месте|The Right Man in the Wrong Place;⚛️;half life
portal;2;Portal;Торт — это ложь|The Cake Is a Lie;🍰;portal(?! knights)
mafia;3;Mafia;Предложение, от которого нельзя отказаться|An Offer You Can’t Refuse;🌹;mafia(?! city)|мафия
hitman;3;Hitman;Без свидетелей|No Witnesses;👔;hitman
tomb;3;Tomb Raider;Расхититель гробниц|Tomb Raider;🏹;((rise|shadow) of the )?tomb raider|lara croft
uncharted;3;Uncharted;Великие дела начинаются с малого|Greatness from Small Beginnings;🧭;uncharted
tlou;2;The Last of Us;Выжить любой ценой|Endure and Survive;mushroom;(the )?last of us|одни из нас
gow;3;God of War;Мальчик!|Boy!;🪓;god of war
spider;3;Marvel’s Spider-Man;С большой силой…|With Great Power…;🕸️;marvel(s| s)? spider man
arkham;3;Batman Arkham;Я — Бэтмен|I’m Batman;🦇;batman (return to )?arkham
lis;3;Life Is Strange;Это действие будет иметь последствия|This Action Will Have Consequences;🦋;life is strange
twd;3;The Walking Dead;Клементина запомнит это|Clementine Will Remember That;🧢;(the )?walking dead
dl;2;Dying Light;Спокойной ночи. Удачи|Good Night. Good Luck;🌒;dying light
doom;3;DOOM;Рви и кромсай|Rip and Tear;💀;doom
wolf;3;Wolfenstein;Снова в строю|Back in Action;🔩;wolfenstein|return to castle wolfenstein
crysis;3;Crysis;Максимальная мощность|Maximum Power;🦾;crysis
deadspace;3;Dead Space;Сделай нас едиными|Make Us Whole;🪐;dead space
dirt;4;DiRT;Грязь — не помеха|Eat My Dirt;🏞️;(colin mcrae )?dirt
grid;3;GRID;На пределе сцепления|At the Limit of Grip;🏁;(race driver )?grid
wd;3;Watch Dogs;Всё под контролем|Everything Is Connected;📱;watch dogs|watchdogs
ghost;3;Ghost Recon;Призрак на задании|Ghost on Duty;👻;(tom clancy(s| s)? )?ghost recon
kcd;2;Kingdom Come: Deliverance;Я чувствую себя голодным|I Feel Quite Hungry;🍗;kingdom come deliverance|kcd
payne;3;Max Payne;Замедляя время|Bullet Time;⌛;max payne
alan;2;Alan Wake;Свет во тьме|Light in the Dark;🔦;alan wake
horizon;2;Horizon;Охотник на машины|Machine Hunter;🤖;horizon (zero dawn|forbidden west|call of the mountain)|lego horizon
sniper;3;Sniper Elite;Идеальный выстрел|The Perfect Shot;🎯;sniper elite
splinter;3;Splinter Cell;Три зелёных огонька|Three Green Lights;lights;(tom clancy(s| s)? )?splinter cell
l4d;2;Left 4 Dead;Вместе до спасения|No One Left Behind;🖐️;left 4 dead|l4d
mk;3;Mortal Kombat;Finish Him!|Finish Him!;🐉;mortal kombat
fifa;5;FIFA / EA Sports FC;Последняя минута|Last-Minute Winner;ball;fifa|((ea )?(sports )?fc) [0-9]{2,4}
f1;5;F1;Lights Out and Away We Go|Lights Out and Away We Go;🚥;(ea sports )?f1 [0-9]{2,4}
border;3;Borderlands;Искатель Хранилища|Vault Hunter;🔑;((new )?tales from the )?borderlands
cause;3;Just Cause;Контролируемый хаос|Controlled Chaos;🪂;just cause
dish;2;Dishonored;Честь превыше всего|Honour Above All;🎭;dishonored
little;3;Little Nightmares;Большие страхи маленьких людей|Little People, Big Fears;🕯️;(very )?little nightmares
plague;2;A Plague Tale;Среди крыс и пепла|Of Rats and Ashes;🐀;(a )?plague tale
payday;3;PAYDAY;Маски надеты|Masks On;💰;payday
sam;3;Serious Sam;Серьёзный разговор|Serious Business;💣;serious sam
prince;3;Prince of Persia;Пески времени|Sands of Time;🏺;prince of persia`;
  const moviesSeries = `mcu;25;Marvel Cinematic Universe;Мстители, общий сбор!|Avengers, Assemble!;🛡️;iron man|железный человек|avengers|мстители|captain america|капитан америка|thor|тор|ant man|человек муравей|guardians of the galaxy|стражи галактики|black panther|черная пантера|doctor strange|доктор стрэндж|captain marvel|капитан марвел|shang chi|шан чи|thunderbolts|громовержцы;1726 1724 10138 10195 1771 24428 68721 76338 100402 118340 99861 102899 271110 284052 283995 315635 284053 284054 299536 363088 299537 299534 429617 497698 566525 524434 634649 453395 616037 505642 640146 447365 609681 533535 822119 986056 617126 969681 1003596
dc;15;DC;На страже мультивселенной|Guarding the Multiverse;⚡;(the )?(batman|dark knight|flash|suicide squad|joker|superman|aquaman|wonder woman|shazam|justice league|man of steel|black adam|blue beetle|birds of prey)|zack snyder(s| s) justice league|бэтмен|темный рыцарь|лига справедливости|флэш|отряд самоубийц|джокер|супермен|аквамен|чудо женщина|человек из стали|шазам
fast;8;Fast & Furious;Семья|Family;🚘;форсаж|двойной форсаж|(the )?fast (and the |and )?furious|fast five|fast x|f9|furious 7|2 fast 2 furious|the fate of the furious;9799 584 9615 13804 51497 82992 168259 337339 384018 385128 385687
mi;6;Mission: Impossible;Это сообщение самоуничтожится|This Message Will Self-Destruct;💣;mission impossible|миссия невыполнима
wick;4;John Wick;Баба-яга|Baba Yaga;✏️;john wick|джон уик|from the world of john wick;541671
hp;8;Harry Potter;Письмо из Хогвартса|Your Hogwarts Letter;✉️;harry potter and|гарри поттер и
beasts;3;Fantastic Beasts;Магозоолог|Magizoologist;🧳;fantastic beasts|фантастические твари
ring;6;The Lord of the Rings / The Hobbit;Туда и обратно|There and Back Again;💍;(the )?(lord of the rings|hobbit)|властелин колец|хоббит;120 121 122 49051 57158 122917
sw;9;Star Wars;Да пребудет с тобой Сила|May the Force Be With You;🌌;star wars|звездные войны|solo a star wars story|rogue one|изгой один|хан соло;11 1891 1892 1893 1894 1895 140607 181808 181812 330459 348350
pirates;5;Pirates of the Caribbean;А где же ром?|Why Is the Rum Gone?;🏴‍☠️;pirates of the caribbean|пираты карибского моря
transformers;5;Transformers;Автоботы, трансформируемся!|Autobots, Roll Out!;🤖;transformers|трансформеры|bumblebee|бамблби
apes;4;Planet of the Apes;Обезьяны вместе сильны|Apes Together Strong;🦍;.*planet of the apes|.*планет[аы] обезьян
terminator;4;Terminator;I’ll Be Back|I’ll Be Back;🦾;(the )?terminator|терминатор
matrix;4;The Matrix;Красная таблетка|Red Pill;💊;(the )?matrix|матрица
alien;5;Alien;В космосе никто не услышит|In Space No One Can Hear You;🥚;alien(?! nation)|aliens|чужой|чужие|прометей|prometheus;348 679 8077 8078 70981 126889 945961
predator;4;Predator;Охотник стал добычей|The Hunter Becomes the Hunted;🎯;(the )?predators?|хищник|хищники;766507
jurassic;5;Jurassic Park / World;Жизнь найдёт выход|Life Finds a Way;🦖;jurassic (park|world)|the lost world jurassic park|(парк|мир) юрского периода
indy;4;Indiana Jones;Это должно быть в музее!|It Belongs in a Museum!;hat;indiana jones|raiders of the lost ark|индиана джонс
bond;5;James Bond;Лицензия на просмотр|Licence to Watch;🍸;007|james bond|джеймс бонд|casino royale|quantum of solace|skyfall|spectre|no time to die;646 657 658 660 667 681 253 682 2539 691 699 708 700 707 709 710 714 36643 36669 36557 10764 37724 206647 370172
bourne;4;Bourne;Личность установлена|Identity Confirmed;🛂;(the |jason )?bourne|.*борна|джейсон борн
kingsman;3;Kingsman;Манеры создают человека|Manners Maketh Man;☂️;kingsman|the king s man|кингсман
hunger;4;The Hunger Games;Пусть удача всегда будет с вами|May the Odds Be Ever in Your Favour;🏹;(the )?hunger games|голодные игры
maze;3;Maze Runner;Выход существует|There Is a Way Out;🌀;(the )?maze runner|бегущий в лабиринте
divergent;3;Divergent;Вне системы|Outside the System;🕊️;(the )?divergent|insurgent|allegiant|дивергент
deadpool;3;Deadpool;Четвёртая стена разрушена|Fourth Wall Down;⚔️;deadpool|дэдпул
xmen;7;X-Men;Ген Икс|The X-Gene;🧬;x men|люди икс|(the )?wolverine|росомаха|logan|логан|dark phoenix|the new mutants|новые мутанты
spiderman;6;Spider-Man;Через вселенные|Across the Spider-Verse;🕸️;(the amazing )?spider man|(новый )?человек паук
batman;6;Batman;Герой, которого заслуживает Готэм|The Hero Gotham Deserves;🦇;(the )?(batman|dark knight)|бэтмен|темный рыцарь
scream;4;Scream;Какой твой любимый фильм ужасов?|What’s Your Favourite Scary Movie?;☎️;scream|крик
saw;5;Saw;Я хочу сыграть с тобой в игру|I Want to Play a Game;🧩;saw|пила|jigsaw|spiral from the book of saw
conjuring;5;The Conjuring;Дело Уорренов|The Warren Files;🕯️;the conjuring|заклятие|annabelle|проклятие аннабель|the nun|проклятие монахини
final;5;Final Destination;Судьбу не обмануть|You Can’t Cheat Death;✈️;final destination|пункт назначения
rocky;6;Rocky / Creed;Продержаться до конца|Go the Distance;🥊;rocky|creed|рокки|крид
ocean;3;Ocean’s;Идеальное ограбление|The Perfect Heist;🎲;ocean(s| s) (eleven|twelve|thirteen|eight|8)|.*(друзей|подруг) оушена
mib;3;Men in Black;Посмотрите сюда|Look Right Here;🕶️;men in black|люди в черном
hangover;3;The Hangover;Что случилось в Вегасе…|What Happens in Vegas…;🍻;(the )?hangover|мальчишник
shrek;4;Shrek;У огров есть слои|Ogres Have Layers;🧅;shrek|шрек
cars;3;Cars;Кчау!|Ka-Chow!;🏎️;cars( [23])?$|тачки( [23])?$
toy;4;Toy Story;Бесконечность не предел|To Infinity and Beyond;🚀;toy story|история игрушек
dragon;3;How to Train Your Dragon;Последняя ночная фурия|The Last Night Fury;🐉;how to train your dragon|как приручить дракона`;
  const brands = `rockstar;8;Rockstar Games;Рок-звезда|Rock Star;⭐;rockstar.*;80
ubisoft;15;Ubisoft;Вышки синхронизированы|Towers Synchronised;🗼;ubisoft.*|ubi soft.*;160
ea;15;Electronic Arts;It’s in the Game|It’s in the Game;ball;electronic arts.*|ea( .*)?;160
bethesda;5;Bethesda Game Studios;It Just Works|It Just Works;⚙️;bethesda game studios.*;40
cdpr;4;CD Projekt RED;От Новиграда до Найт-Сити|Novigrad to Night City;🌃;cd projekt.*;40
valve;5;Valve;Считать до трёх необязательно|No Need to Count to Three;🔧;valve.*;80
nd;5;Naughty Dog;За пределами кат-сцены|Beyond the Cutscene;🐾;naughty dog.*;80
capcom;10;Capcom;Continue?|Continue?;🕹️;capcom.*;80
from;5;FromSoftware;Git Gud|Git Gud;🗡️;from ?software.*;80
sony;15;PlayStation Studios;For the Players|For the Players;pad;playstation.*|sony (computer|interactive) entertainment.*|sie( .*)?;160
xbox;15;Xbox Game Studios;Power Your Dreams|Power Your Dreams;🎮;xbox game studios.*|microsoft (studios|game studios).*;160
act;10;Activision;Миссия засчитана|Mission Complete;🎖️;activision.*;80
wb;30;Warner Bros.;Вот и всё, ребята!|That’s All, Folks!;🎞️;warner bros.*|warner brothers.*;160
uni;30;Universal Pictures;Весь мир на экране|A World on Screen;🌎;universal( pictures.*| studios.*)?;160
paramount;25;Paramount Pictures;На вершине Голливуда|Peak Hollywood;🏔️;paramount.*;80
disney;25;Walt Disney Pictures;За стенами волшебного замка|Beyond the Castle Walls;🏰;(walt )?disney( pictures.*| animation.*| studios.*)?;80
fox;25;20th Century Studios;Знакомые фанфары|Familiar Fanfare;🎺;(20th|twentieth) century (fox|studios).*;80
sonyfilm;25;Sony Pictures;Свет прожекторов|In the Spotlight;🔦;sony pictures.*|columbia pictures.*;80
pixar;15;Pixar;Лампа, камера, мотор!|Lamp, Camera, Action!;💡;pixar.*;80
dream;15;DreamWorks;Рыбак на Луне|Fishing on the Moon;🌙;dream ?works.*;80
a24;10;A24;Это вам не блокбастер|Not Your Average Blockbuster;🎥;a24.*;80
legend;15;Legendary Pictures;Легенды большого экрана|Big Screen Legends;🛡️;legendary( pictures.*| entertainment.*)?;80
netflix;25;Netflix;Ту-дум!|Ta-Dum!;📺;netflix.*;80
lions;20;Lionsgate;Врата Голливуда|Gates of Hollywood;🦁;lions ?gate.*;80`;
  const movieNamesRU =
    "Киновселенная Marvel;DC;Форсаж;Миссия невыполнима;Джон Уик;Гарри Поттер;Фантастические твари;Властелин колец / Хоббит;Звёздные войны;Пираты Карибского моря;Трансформеры;Планета обезьян;Терминатор;Матрица;Чужой;Хищник;Парк / Мир юрского периода;Индиана Джонс;Джеймс Бонд;Борн;Kingsman;Голодные игры;Бегущий в лабиринте;Дивергент;Дэдпул;Люди Икс;Человек-паук;Бэтмен;Крик;Пила;Заклятие;Пункт назначения;Рокки / Крид;Друзья Оушена;Люди в чёрном;Мальчишник в Вегасе;Шрек;Тачки;История игрушек;Как приручить дракона".split(
      ";",
    );
  const matchers = { games: [], movies: [] };
  for (const [cat, data] of [
    [7, gameSeries],
    [8, moviesSeries],
    [9, brands],
  ]) {
    data.split("\n").forEach((line, i) => {
      const [id, num, label, n, ico, pattern, extra] = line.split(";"),
        film = cat === 8 || (cat === 9 && i >= 12);
      const xp = cat === 9 ? +extra : +num >= 7 ? 160 : +num >= 4 ? 80 : 40;
      const key = film ? "movies" : "games",
        re = new RegExp("^(?:" + pattern + ")" + (cat === 9 ? "$" : "(?: |$)"));
      const ids = new Set(cat === 8 && extra ? extra.split(" ") : []);
      matchers[key].push({ id, re, ids, company: cat === 9 });
      const ru =
        cat === 9
          ? film
            ? "Кинокомпания"
            : "Разработчик или издатель"
          : "Франшиза";
      const en =
        cat === 9
          ? film
            ? "Production company"
            : "Developer or publisher"
          : "Franchise";
      def(
        id,
        cat,
        n,
        ru +
          " · " +
          (cat === 8 ? movieNamesRU[i] : label) +
          " · " +
          (film ? "фильмов" : "игр") +
          " — " +
          num +
          "|" +
          en +
          " · " +
          label +
          " · " +
          num +
          (film ? " movies" : " games"),
        xp,
        +num,
        ico,
        (s) => s.matches.get(id) || [],
        { label, film },
      );
    });
  }

  const words = (s) =>
    String(s || "")
      .normalize("NFKC")
      .toLowerCase()
      .replace(/ё/g, "е")
      .replace(/['’™®]/gu, "")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  const arr = (v) => [
    ...new Set(
      (Array.isArray(v) ? v : String(v || "").split(/[,;|]/))
        .map((x) => String(x?.name ?? x).trim())
        .filter(Boolean),
    ),
  ];
  const norm = (v) => words(v).replaceAll(" ", "");
  const split = (v) => arr(v).map(words).filter(Boolean);
  const cache = new WeakMap();
  function facts(g) {
    if (cache.has(g)) return cache.get(g);
    const film = g.kind === "film",
      tv = film && g.type === "tv",
      ten = g.kind === "maxgame";
    const r = converterRating(g, film, ten),
      score = Math.round(r.normal + 1e-9);
    const tier = gameTier(r.normal, film).key;
    const values = ten
      ? maxValues(g)
      : ["gameplay", "audio", "visual", "story", "endgame", "impression"].map(
          (k) => Number(g[k]) || 0,
        );
    const [p, a, v, s, e, o] = values,
      core = values.slice(0, 4);
    const clean = core.filter((x) => x > 0),
      year = Number(g.year) || 0;
    const raw = String((film ? g.tmdb_id : g.rawg_id) || ""),
      steam = String((!film && g.steam_id) || "");
    const prefix = tv ? "t" : film ? "m" : "g",
      season = tv ? converterSeason(g) : "";
    const base =
      prefix +
      ":" +
      (raw ||
        (steam && "steam" + steam) ||
        norm(
          tv
            ? String(g.name).replace(/\s+(?:s|season |сезон )\d+$/i, "")
            : g.name,
        ) +
          "@" +
          (tv ? "" : year));
    const names = [
      g.name,
      g.sourceTitle,
      g.original_title,
      g.original_name,
      g.english?.name,
    ]
      .filter(Boolean)
      .map((s) => words(String(s).replace(/[™®]/g, "")));
    const genres = arr(g.genre)
      .map((x) => norm(genreCanonical(x)))
      .filter((x) => x !== "indie")
      .map((x) =>
        x === "sciencefiction" ? "scifi" : x === "sports" ? "sport" : x,
      );
    const dev = split(g.studio),
      companies = [...dev, ...(film ? [] : split(g.publisher))];
    const dirs = split(g.director),
      actors = (Array.isArray(g.cast) ? g.cast : [])
        .map((x) => (x?.id ? "#" + x.id : words(x?.name || x)))
        .filter(Boolean);
    const tags = [
      ...genres,
      ...arr(g.genre).map(norm),
      ...arr(film ? g.themes : g.features).map(norm),
    ];
    let converted = score;
    if (ten) {
      const c = converterCriteria(g, "game10", "game100", []);
      if (c && Number.isFinite(c.value)) converted = Math.round(c.value + 1e-9);
    }
    const matches = [];
    if (!tv)
      for (const { id, ids, re, company } of matchers[
        film ? "movies" : "games"
      ]) {
        if (
          company
            ? companies.some((x) => re.test(x))
            : ids.has(raw) || names.some((x) => re.test(x))
        ) {
          if (
            id === "mcu" &&
            ((year && year < 2008) ||
              names.some((x) => x === "the avengers" && year === 1998))
          )
            continue;
          matches.push(id);
        }
      }
    const x = {
      g,
      film,
      tv,
      ten,
      year,
      raw,
      steam,
      base,
      key: base + ":" + season,
      season,
      prefix,
      catalogNames: names,
      titles: converterTitles(g, film),
      r,
      score,
      converted,
      tier,
      perfect: r.score >= r.scale - 1e-8,
      p,
      a,
      v,
      s,
      core,
      full: clean.length === 4,
      nines: clean.filter((x) => x >= 9).length,
      weak: clean.filter((x) => x <= 5).length,
      low: o > 0 && o <= (ten ? 6 : 1.2),
      high: o >= (ten ? 9 : 1.5),
      max: o >= (ten ? 10 : 1.5),
      endMax: e >= (ten ? 10 : 1.3),
      endMin: e === 1,
      runs: Math.max(0, +g.runs || 0),
      genres,
      dev,
      companies,
      dirs,
      actors,
      tags,
      matches,
    };
    cache.set(g, x);
    return x;
  }
  function compatible(a, b) {
    if (a.prefix !== b.prefix || a.season !== b.season) return 0;
    if (a.raw && b.raw) return a.raw === b.raw ? 4 : 0;
    if (a.steam && b.steam) return a.steam === b.steam ? 3 : 0;
    if (a.year && b.year && a.year !== b.year) return 0;
    for (const k of a.titles)
      if (b.titles.has(k)) return a.year && b.year ? 2 : 1;
    return 0;
  }
  function index() {
    const lookup = new Map();
    const keys = (x) => [
      x.key,
      ...(x.steam ? ["steam:" + x.steam] : []),
      ...[...x.titles].map((t) => x.prefix + "." + t),
    ];
    return {
      add(x) {
        for (const key of keys(x)) {
          if (!lookup.has(key)) lookup.set(key, []);
          lookup.get(key).push(x);
        }
      },
      find(x) {
        let rank = 0,
          result,
          ambiguous = false;
        for (const k of keys(x))
          for (const y of lookup.get(k) || []) {
            const r = compatible(x, y);
            if (r > rank) {
              rank = r;
              result = y;
              ambiguous = false;
            } else if (r && r === rank && y !== result) ambiguous = true;
          }
        return ambiguous ? null : result;
      },
    };
  }
  function group(a, keys) {
    const m = new Map();
    for (const x of a)
      for (const k of new Set(keys(x)))
        if (k) {
          if (!m.has(k)) m.set(k, []);
          m.get(k).push(x);
        }
    return m;
  }
  function bestSet(arr) {
    return arr.reduce((a, b) => (b.length > a.length ? b : a), []);
  }
  function best(a, get) {
    let v = 0,
      items = [];
    for (const x of a)
      if (get(x) > v) {
        v = get(x);
        items = [x];
      }
    return { v, items };
  }
  function most(a, fn) {
    return bestSet([...group(a, fn).values()]);
  }
  function frequent(a, fn, n) {
    const rows = [...group(a, fn)].filter(([k, v]) => v.length >= n);
    return {
      v: rows.length,
      stat: rows.map(([k]) => k).join(" · "),
      items: rows.map(([, a]) => a[0]),
    };
  }
  function buckets(a, n, keys) {
    const vals = keys.map((k) => Math.min(n, a.filter((x) => x === k).length));
    return {
      v: vals.reduce((a, b) => a + b, 0),
      stat: keys.map((k, i) => k + " " + vals[i] + "/" + n).join(" · "),
    };
  }
  function poles(a) {
    for (const pair of group(
      a.filter((x) => x.tier === "S" || x.tier === "E"),
      (x) =>
        (x.film ? x.dirs : x.dev).flatMap((d) =>
          x.genres.map((t) => x.prefix + "/" + d + "/" + t),
        ),
    ).values()) {
      const y = pair.find((x) => x.tier !== pair[0].tier);
      if (y) return [pair[0], y];
    }
    return [];
  }
  function summarize(u) {
    const all = [],
      idx = index(),
      matches = new Map(),
      shows = [],
      series = new Set();
    for (const g of u.library) {
      let x = facts(g);
      if (
        !x.r.score ||
        g.notWatched === true ||
        g.notWatched === "true" ||
        idx.find(x)
      )
        continue;
      const past = u.past?.get(String(g.id));
      if (
        past &&
        x.runs >= 2 &&
        x.runs > past.runs &&
        past.r.score &&
        compatible(x, past)
      ) {
        x = {
          ...x,
          turn: "CDE".includes(past.tier) && x.tier === "S",
          changed: Math.abs(x.score - past.score) >= 30,
        };
      }
      all.push(x);
      idx.add(x);
      if (x.tv && !series.has(x.base)) {
        series.add(x.base);
        shows.push(x);
      }
      for (const id of x.matches) {
        if (!matches.has(id)) matches.set(id, []);
        matches.get(id).push(x);
      }
    }
    // Keep separate editions in the owner's stats. Match releases only across users.
    const releases = gameLookup(all, x => x.g);
    return {
      id: u.id,
      name: u.name,
      all,
      games: all.filter((x) => !x.film),
      movies: all.filter((x) => x.film && !x.tv),
      shows,
      idx: {find: x => x.film ? idx.find(x) : releases.find(x.g)},
      matches,
      pairs: [],
      trios: [],
    };
  }
  function comparison(xs, people) {
    const mixed = xs.some((x) => x.ten) && xs.some((x) => !x.ten),
      points = xs.map((x) => (mixed ? x.converted : x.score));
    const [a, b, c] = points;
    return {
      g: xs[0].g,
      points,
      names: people.map((p) => p.name),
      tiers: xs.map((x) => x.tier),
      gap: Math.max(...points) - Math.min(...points),
      odd:
        Math.abs(a - b) >= 20 && Math.abs(a - c) >= 20 && Math.abs(b - c) <= 5,
    };
  }
  function relate(s, others) {
    const lists = others.map((t) => {
      const m = new Map(),
        a = [];
      for (const x of s.all) {
        const y = t.idx.find(x);
        if (!y || s.idx.find(y) !== x) continue;
        m.set(x, y);
        a.push(comparison([x, y], [s, t]));
      }
      s.pairs.push(a);
      return m;
    });
    lists.forEach((a, i) => {
      for (let j = i + 1; j < lists.length; j++) {
        const rows = [];
        for (const [x, y] of a) {
          const z = lists[j].get(x);
          if (z && others[j].idx.find(y) === z && others[i].idx.find(z) === y)
            rows.push(comparison([x, y, z], [s, others[i], others[j]]));
        }
        s.trios.push(rows);
      }
    });
  }
  function evaluate(users) {
    const stats = users.map(summarize);
    return stats.map((s) => {
      relate(
        s,
        stats.filter((t) => t !== s),
      );
      const awards = new Map();
      let xp = 0,
        unlocked = 0;
      const simple=s.games.filter(x=>x.ten&&x.g.type==="simple");
      for (const base of defs) {
        let a=base;
        const value = a.fn(s);
        let x = Array.isArray(value)
            ? { v: value.length, items: value }
            : typeof value === "number"
              ? { v: value }
              : value;
        const alt=simple.length&&simpleRoutes.get(a.id);
        if(alt&&!level(a,x)){
          const items=alt.fn(simple);
          if(simple.length===s.games.length||items.length>=alt.target||items.length/alt.target>x.v/a.target){
            a=alt;x={v:items.length,items};
          }
        }
        const earned = level(a, x);
        unlocked += earned;
        xp += reward(a, earned);
        awards.set(a.id, { ...x, a, earned: !!earned });
      }
      return {
        id: s.id,
        name: s.name,
        xp,
        rank: title(xp),
        next: nextRank(xp),
        unlocked,
        awards,
        stats: s,
      };
    });
  }
  // Catalogue expansion. Work only with the already rated, deduplicated facts.
  const simpleRoutes = new Map();
  function expandCatalogue(){
    const baseCount=defs.length;
    const distinct=(xs,fn,n=1)=>Array.from(group(xs,fn).values()).filter(rows=>rows.length>=n).map(rows=>rows[0]);
    const years=x=>x.year>0?[x.year]:[];
    const decades=x=>x.year>0?[Math.floor(x.year/10)]:[];
    const strong=x=>x.tier==='S'||x.tier==='A';

    const memo=new WeakMap();
    function cinema(s){
      if(memo.has(s))return memo.get(s);
      const films=s.movies, tv=s.all.filter(x=>x.tv);
      const cast=group(films,x=>x.actors),dirs=group(films,x=>x.dirs);
      const shows=Array.from(group(tv,x=>[x.base]).values());
      const c={films,tv,cast,dirs,shows};
      memo.set(s,c);return c;
    }
    function add(id,cat,n,d,xp,goal,ico,fn){
      def('cine_'+id,cat,n,d,xp,goal,ico,s=>fn(cinema(s)),{film:true});
    }
    // People: 15 awards, 440 XP. Repeated credits within a film only count once.
    function people(id,n,actors,min,goal,xp){
      const d=actors?'Актёры с '+min+' и более фильмами · '+goal+'|Actors with at least '+min+' films · '+goal:
        'Режиссёры с '+min+' и более фильмами · '+goal+'|Directors with at least '+min+' films · '+goal;
      add(id,4,n,d,xp,goal,actors?'team':'film',c=>[...(actors?c.cast:c.dirs).values()].filter(v=>v.length>=min).map(v=>v[0]));
    }
    people('casting','Кастинг открыт|Open Casting',true,2,15,20);
    people('face','Где-то я тебя видел|You Look Familiar',true,3,60,20);
    people('union','Профсоюз звёзд|All-Star Union',true,5,65,40);
    people('six','Шесть рукопожатий|Six Degrees of Cinema',true,6,1,20);
    people('regulars','Снова весь состав|Getting the Band Back Together',true,8,25,40);
    people('agent','Ваш агент звонил|Your Agent Called',true,10,20,40);
    people('cameo','Камео длиною в жизнь|Career Cameo',true,15,1,40);
    people('take','Дубль два|Take Two',false,2,5,20);
    people('chairs','Режиссёрских кресел не хватило|Bring More Director’s Chairs',false,3,10,20);
    people('club','Закрытый показ|Private Screening',false,4,12,40);
    people('cut','Кто дал им финальный монтаж?|Who Gave Them Final Cut?',false,5,12,40);
    add('credits',4,'Титры до утра|Credits Till Dawn','500 разных актёров в фильмах|500 distinct actors in films',20,500,'book',c=>[...c.cast.values()].map(xs=>xs[0]));
    add('school',4,'Киношкола на дому|Home Film School','100 разных режиссёров фильмов|100 distinct film directors',20,100,'quill',c=>[...c.dirs.values()].map(xs=>xs[0]));
    add('chameleon',4,'Мастер перевоплощения|Method Actor','Один актёр в фильмах десяти разных лет выпуска|One actor in films from ten different release years',20,10,'mask',c=>[...c.cast.values()].reduce((best,xs)=>{if(xs.length<=best.length)return best;const unique=distinct(xs,years);return unique.length>best.length?unique:best},[]));
    add('muse',4,'Снимаюсь только у тебя|Creative Accomplices','Один актёр и один режиссёр вместе в 6 фильмах|The same actor and director in 6 films',40,6,'twin',c=>[...c.dirs.values()].reduce((best,xs)=>{if(xs.length<=best.length)return best;const pair=most(xs,x=>x.actors);return pair.length>best.length?pair:best},[]));
    // Franchise names are matched at word boundaries, with IDs for irregular titles.
    const franchises=[
      ['arrakis','Пряность должна течь|The Spice Must Flow','Дюна|Dune',2,'moon',/^(?:dune|дюна)(?:$| (?:part|часть|2|3)(?: |$))/, [438631,693134,1170608]],
      ['pandora','Я тебя вижу|I See You','Аватар|Avatar',2,'leaf',/^(?:avatar|аватар)(?:$| (?:the way of water|fire and ash|путь воды|пламя и пепел|огонь и пепел)$)/,[19995,76600,83533]],
      ['blanc','Пончик внутри пончика|A Doughnut Within a Doughnut','Достать ножи|Knives Out',3,'clue',/^(?:достать ножи|knives out|glass onion|wake up dead man a knives out mystery)(?: |$)/,[546554,661374,812583]],
      ['trek','Живи долго и процветай|Live Long and Prosper','Звёздный путь|Star Trek',3,'ship',/^(?:star trek|стартрек|звездный путь)(?: |$)/,[54138,13475,188927]],
      ['trick','Следи за руками|Watch Closely','Иллюзия обмана|Now You See Me',3,'ace',/^(?:иллюзия обмана|now you see me)(?: |$)/,[75656,291805,425274]],
      ['delorean','88 миль в час|88 Miles per Hour','Назад в будущее|Back to the Future',3,'clock',/^(?:назад в будущее|back to the future)(?:$| (?:part |часть )?(?:ii|iii|2|3)$)/],
      ['replicant','Слёзы под дождём|Tears in Rain','Бегущий по лезвию|Blade Runner',2,'eye',/^(?:blade runner|бегущий по лезвию)(?: 2049)?$/],
      ['groot','Я есть Грут|I Am Groot','Стражи Галактики|Guardians of the Galaxy',3,'music',/^(?:guardians of the galaxy|стражи галактики)(?:$| (?:vol |часть )?[23]$)/],
      ['stark','В пещере! Из металлолома!|In a Cave! With a Box of Scraps!','Железный человек|Iron Man',3,'bot',/^(?:iron man|железный человек)(?: [23])?$/],
      ['panda','Секретного ингредиента нет|There Is No Secret Ingredient','Кунг-фу Панда|Kung Fu Panda',3,'leaf',/^(?:kung fu panda|кунг ?фу панда)(?: [234])?$/]
    ];
    for(const [id,n,label,goal,ico,re,ids=[]] of franchises){
      const [ru,en]=label.split('|');
      add(id,8,n,ru+' · фильмов — '+goal+'|'+en+' · '+goal+' films',40,goal,ico,c=>c.films.filter(x=>ids.includes(+x.raw)||x.catalogNames.some(v=>re.test(v))));
    }
    // TV: count series once, even when the library has a card per season.
    const show=(id,n,d,goal,xp,fn)=>add(id,0,n,d,xp,goal,'tv',fn);
    const seriesWhere=test=>c=>c.shows.map(xs=>xs.find(test)).filter(Boolean);
    const seasons=xs=>distinct(xs,x=>x.season && +x.season>0?[x.season]:[]);
    show('again','Заставку знаю наизусть|I Know the Intro by Heart','Пересмотреть 3 разных сериала или по сезону каждого|Rewatch at least one season or entry in 3 series',3,20,seriesWhere(x=>x.runs>=2));
    show('reruns','Синдикация|Now in Syndication','Пересмотреть 20 разных сериалов или по сезону каждого|Rewatch at least one season or entry in 20 series',20,40,seriesWhere(x=>x.runs>=2));
    show('pilot','Пилот зашёл|Sold on the Pilot','5 разных сериалов с оценкой A или S хотя бы у одной записи|5 distinct series with an A or S entry',5,20,seriesWhere(strong));
    show('emmy','Эмми в студию|And the Emmy Goes To…','5 разных сериалов с оценкой S хотя бы у одной записи|5 distinct series with an S entry',5,40,seriesWhere(x=>x.tier==='S'));
    show('sequel','Рекап не нужен|Skip Recap','Оценить 3 разных пронумерованных сезона одного сериала|Rate 3 numbered seasons of one show',3,20,c=>bestSet(c.shows.map(seasons)));
    show('parallel','Смотрю параллельно|Meanwhile, on Another Channel','По 2 пронумерованных сезона у 8 сериалов|2 numbered seasons each in 8 series',8,20,c=>c.shows.map(seasons).filter(xs=>xs.length>=2).map(xs=>xs[0]));
    show('channels','Щёлкаю каналы|Channel Surfing','10 разных жанров у сериалов|10 genres across series',10,20,c=>distinct(c.tv,x=>x.genres));
    show('vhs','Раньше по телевизору|Back on Broadcast','Сериалы из 4 десятилетий по году выхода записи|Series entries from 4 decades',4,20,c=>distinct(c.tv,decades));
    show('lineup','Плотная сетка вещания|Prime Time','5 разных сериалов одного года выхода|5 different series released in one year',5,20,c=>bestSet([...group(c.tv,years).values()].map(xs=>distinct(xs,x=>[x.base]))));
    show('theme','Любимый канал|Favourite Channel','20 разных сериалов одного жанра|20 different series in one genre',20,20,c=>bestSet([...group(c.tv,x=>x.genres).values()].map(xs=>distinct(xs,x=>[x.base]))));
    const genres=[
      ['action','Каскадёр в отпуске|Stunt Double on Holiday',40,'Боевик|Action','shield','action боевик'],
      ['crime','У меня алиби|I Have an Alibi',20,'Криминал|Crime','clue','crime криминал'],
      ['cartoon','Это вообще-то для взрослых|Animation Is for Grown-Ups',10,'Анимация|Animation','cat','animation мультфильм анимация'],
      ['romance','До аэропорта успеем|Race to the Airport',8,'Мелодрама|Romance','heart','romance мелодрама романтика'],
      ['family','Можно с родителями|Bring the Parents',8,'Семейный|Family','team','family семейный'],
      ['history','Учил историю по фильмам|My History Teacher Was a Movie',15,'История|History','book','history historical исторический история'],
      ['bio','Он ещё и существовал?|Wait, They Were Real?',8,'Биография|Biography','quill','biography biopic биография'],
      ['warfilm','До последнего кадра|To the Last Frame',15,'Военный|War','helm','war военный война'],
      ['sport','Тренировочный монтаж|Training Montage',6,'Спорт|Sport','medal','sports sport спорт'],
      ['heist','Всё шло по плану|Just as Planned',12,'Ограбление|Heist','ace','heist ограбление']
    ];
    for(const [id,n,goal,label,ico,keys] of genres){
      const [ru,en]=label.split('|'),tags=new Set(keys.split(' '));
      add(id,3,n,ru+' · фильмов — '+goal+'|'+en+' · '+goal+' films',20,goal,ico,c=>c.films.filter(x=>x.tags.some(t=>tags.has(t))));
    }
    add('repeat',2,'Прокатчик в плюсе|Box Office Regular','Пересмотреть 5 фильмов с оценкой A или S|Rewatch 5 films rated A or S',20,5,'repeat',c=>c.films.filter(x=>strong(x)&&x.runs>=2));
    add('vintage',2,'Хорошо выдержано|Aged Like Fine Cinema','10 фильмов до 2000 года с оценкой A или S|10 pre-2000 films rated A or S',20,10,'clock',c=>c.films.filter(x=>x.year>0&&x.year<2000&&strong(x)));
    add('marathon',2,'Урожайный год|A Vintage Year','10 фильмов одного года с оценкой A или S|10 films from one year rated A or S',20,10,'ticket',c=>most(c.films.filter(strong),years));
    add('fandom',2,'Только в его исполнении|Nobody Else Could Play It','5 фильмов с одним актёром и оценкой S|5 S-rated films with one actor',40,5,'star',c=>most(c.films.filter(x=>x.tier==='S'),x=>x.actors));
    add('retrospective',2,'Ретроспектива на диване|Sofa Retrospective','Пересмотреть 4 фильма одного режиссёра|Rewatch 4 films by one director',40,4,'film',c=>most(c.films.filter(x=>x.runs>=2),x=>x.dirs));

    // Each alternate route shares one ID, cosmetic unlock and XP payout with its original.
    function alt(id,n,d,target,fn,ico='pad'){
      const base=byId.get(id);
      if(!base||base.cat!==1||simpleRoutes.has(id))throw Error(id);
      const [ru,en]=d.split('|');
      simpleRoutes.set(id,{...base,n,d:'Общая оценка · '+ru+'|Overall rating · '+en,target,fn,ico,alt:true});
    }
    const score=(a,b=10)=>xs=>xs.filter(x=>x.r.score>=a&&x.r.score<=b);
    alt('cold','Не мой жанр|Not My Genre','10 игр ниже 6|10 games below 6',10,score(0,5.9),'ice');
    alt('against','А я всё равно вернулся|Back Despite Everything','Повторно пройти игру с оценкой ниже 6|Replay a game rated below 6',1,xs=>xs.filter(x=>x.r.score<6&&x.runs>=2),'repeat');
    alt('graphics','Графика не устарела|Still Looks Good','5 игр до 2010 года с оценкой от 8|5 pre-2010 games rated 8+',5,xs=>xs.filter(x=>x.year>0&&x.year<2010&&x.r.score>=8),'eye');
    alt('ost','Мой хит-парад|My Greatest Hits','3 игры одного года с оценкой от 8,5|3 games from one year rated 8.5+',3,xs=>most(score(8.5)(xs),years),'music');
    alt('cinematic','Вместо кинотеатра|Better Than Movie Night','10 приключенческих игр с оценкой от 8|10 adventure games rated 8+',10,xs=>score(8)(xs).filter(x=>x.tags.some(k=>['adventure','actionadventure','приключения'].includes(k))),'film');
    alt('skip','Пропускать не буду|Unskippable','Повторно пройти 3 игры с оценкой от 9|Replay 3 games rated 9+',3,xs=>score(9)(xs).filter(x=>x.runs>=2));
    alt('why','Разброс мнений|Mixed Reviews','10 игр с оценками от 6 до 6,9|10 games rated 6 to 6.9',10,score(6,6.9),'question');
    alt('balance','Попал в десятую|Down to a Decimal','5 разных игр с одной оценкой до десятых|5 games sharing the same score to one decimal',5,xs=>most(xs,x=>[x.r.score]),'scale');
    alt('aces','Каре из хитов|Four of a Kind','4 игры одного разработчика с оценкой от 8|4 games by one developer rated 8+',4,xs=>most(score(8)(xs),x=>x.dev),'ace');
    alt('flawless','Стабильно хороши|Consistently Good','10 игр одного жанра с оценкой от 8,5|10 games in one genre rated 8.5+',10,xs=>most(score(8.5)(xs),x=>x.genres),'medal');
    alt('eyes','Видал и получше|I’ve Seen Better','3 игры ниже 5|3 games below 5',3,score(0,4.9),'eye');
    alt('mute','Без комментариев|No Comment','5 игр с оценкой от 5 до 5,9|5 games rated 5 to 5.9',5,score(5,5.9),'mute');
    alt('daily','Снова на старте|Back to the Start','Пройти 5 игр минимум по 3 раза|Play through 5 games at least 3 times each',5,xs=>xs.filter(x=>x.runs>=3),'clock');
    alt('void','Между релизами|Between Releases','Игры из 10 разных лет выпуска|Games released in 10 different years',10,xs=>distinct(xs,years),'moon');
    alt('almost','Без одной десятой|One Tenth Short','3 игры с оценкой от 9,5|3 games rated 9.5+',3,score(9.5),'star');
    alt('hooked','Опять до рассвета|Up Till Dawn Again','20 игр с оценкой от 8,5|20 games rated 8.5+',20,score(8.5),'heart');
    alt('beyond','Зал игровой славы|Gaming Hall of Fame','10 игр с оценкой от 9,5|10 games rated 9.5+',10,score(9.5),'crown');
    const tracks=[
      ['s','Игры с оценкой от 8|Games rated 8+',score(8),'На полку избранного|On the Favourites Shelf','Список рекомендаций|My Shortlist','Высокая планка|All Killer, No Filler','Библиотека хитов|Library of Hits'],
      ['v','Разные разработчики в оценённых играх|Distinct developers represented',xs=>distinct(xs,x=>x.dev),'Первые знакомства|Introductions','Студийный тур|Studio Tour','В гостях у разработчиков|Visiting the Devs','Связи в индустрии|Industry Connections'],
      ['a','Повторно пройденные игры с оценкой от 7|Replayed games rated 7+',xs=>score(7)(xs).filter(x=>x.runs>=2),'На бис|Encore','Поставь ещё раз|Play It Again','Уже знаю наизусть|I Know This by Heart','Вечный репит|Infinite Replay'],
      ['p','Игры с оценкой от 9|Games rated 9+',score(9),'Девятый вал|Cloud Nine','Десятка фаворитов|Top Ten','Любимчиков много не бывает|Never Too Many Favourites','Высшая лига|Major League']
    ];
    for(const [key,d,fn,...names] of tracks)[5,10,15,20].forEach((n,i)=>{
      const id='core'+key+n;
      alt(id,names[i],d.split('|').map(v=>v+' · '+n).join('|'),n,fn,byId.get(id).ico);
    });
    const added=defs.slice(baseCount);
    if(added.length!==50||added.reduce((sum,a)=>sum+xpAt(a),0)!==1420||simpleRoutes.size!==33)throw Error('Unbalanced catalogue');
  }
  if (defs.length !== 260 || titles.length !== 50) throw Error('Invalid base catalogue');
  try { expandCatalogue(); }
  catch(error){
    for(const a of defs.splice(260))byId.delete(a.id);
    simpleRoutes.clear();
    console.error('Optional achievements disabled',error);
  }


  // Rebuild a short activity timeline from committed edits. Old ratings are only
  // used as evidence for replays. No XP, badges or level numbers are client-writable.
  const WAIT = 300000;
  function runBefore(past, h) {
    const k = String(h.item),
      old = h.prev && facts(h.prev),
      x = h.curr && facts(h.curr);
    if (!old || !x || !compatible(old, x) || x.runs < old.runs || !x.r.score) {
      past.delete(k);
      return;
    }
    if (x.runs > old.runs) past.set(k, old);
  }
  function changes(h) {
    if (!h.curr || h.quiet) return [];
    const x = facts(h.curr),
      y = h.prev && facts(h.prev),
      same = y && compatible(x, y);
    const kinds = [];
    if (!same) kinds.push("add");
    if (x.r.score && (!same || !y.r.score)) kinds.push("rate");
    else if (
      x.r.score &&
      same &&
      (x.score !== y.score || x.r.system !== y.r.system)
    )
      kinds.push("rerate");
    const old = same ? y.runs : 0;
    if (x.runs > old || (x.g.last && (!same || x.g.last > (y.g.last || ""))))
      kinds.push(
        x.runs > 1 || (same && y.g.last && x.runs === old) ? "again" : "watch",
      );
    return kinds;
  }
  function* scan(data) {
    const now = Date.parse(data.now),
      people = data.people.map((u) => ({
        ...u,
        items: new Map(u.library.map((g) => [String(g.id), g])),
        past: new Map(),
      }));
    const by = new Map(people.map((u) => [u.id, u]));
    const all = (data.changes || [])
      .filter((h) => by.has(h.user))
      .map((h) => ({ ...h, ts: Date.parse(h.at) + WAIT }))
      .sort((a, b) => a.ts - b.ts || a.id - b.id);
    const waiting = all.filter((h) => h.ts > now);
    for (const h of waiting.slice().reverse()) restore(h);
    function restore(h) {
      const m = by.get(h.user).items;
      if (h.prev) m.set(String(h.item), h.prev);
      else m.delete(String(h.item));
    }
    const stable = all.filter((h) => h.ts <= now),
      recent = [...group(stable, (h) => [h.user + "/" + h.at]).values()];
    const batches = recent.slice(-60);
    const tail = new Set(batches.flat());
    for (const h of [...(data.earlier || []), ...stable])
      if (by.has(h.user) && !tail.has(h)) runBefore(by.get(h.user).past, h);
    for (const h of [...tail].reverse()) restore(h);
    const measure = () =>
      evaluate(people.map((p) => ({ ...p, library: [...p.items.values()] })));
    let result = measure();
    const events = new Map();
    for (const batch of batches) {
      const first = batch[0],
        quiet = batch.length > 5 || first.quiet || by.get(first.user).feedPrivate;
      const push = (user, what, key, extra = {}, h = first) => {
        if (by.get(user)?.feedPrivate) return;
        const id = h.id + ":" + user + ":" + key;
        events.set(user + ":" + key, { id, user, what, ts: h.ts, ...extra });
      };
      for (const h of batch) {
        const u = by.get(h.user);
        runBefore(u.past, h);
        if (h.curr) u.items.set(String(h.item), h.curr);
        else u.items.delete(String(h.item));
        if (!quiet) {
          const kinds = changes(h);
          if (kinds.length)
            push(
              h.user,
              "media",
              "m" + h.id,
              { kinds, g: h.curr, prev: h.prev },
              h,
            );
        }
      }
      const next = measure();
      next.forEach((u, i) => {
        const prev = result[i];
        for (const [id, x] of u.awards) {
          if (!x.earned) events.delete(u.id + ":a" + id);
          else if (!quiet && !prev.awards.get(id).earned)
            push(u.id, "award", "a" + id, { aid: id });
        }
        for (let l = u.rank[2] + 1; l <= 50; l++)
          events.delete(u.id + ":l" + l);
        if (!quiet && u.rank[2] > prev.rank[2])
          push(u.id, "level", "l" + u.rank[2], {
            lvl: u.rank[2],
            from: prev.rank[2],
          });
      });
      result = next;
      yield;
    }
    const feed = [...events.values()]
      .filter(
        (e) => e.what !== "media" || by.get(e.user).items.has(String(e.g.id)),
      )
      .reverse();
    return { result, feed, waiting };
  }
  function timeline(data) {
    const it = scan(data);
    let step;
    do {
      step = it.next();
    } while (!step.done);
    return step.value;
  }
  async function timelineAsync(data, valid) {
    const it = scan(data);
    let start = performance.now();
    while (valid()) {
      const step = it.next();
      if (step.done) return step.value;
      if (performance.now() - start > 20) {
        await new Promise((r) => setTimeout(r, 0));
        start = performance.now();
      }
    }
  }
  return {
    timelineAsync,
    XP,
    RARITIES,
    RANKS,
    rarities,
    categories,
    title,
    nextRank,
    xpAt,
    defs,
    byId,
    evaluate,
    facts,
    changes,
    timeline,
    WAIT,
  };
})();
