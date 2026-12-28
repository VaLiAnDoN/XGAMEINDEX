/* XGAMEINDEX 3.1 — account, achievements, community feed. */
window.XHub = (() => {
  "use strict";
/* Inline ornaments, no font packs, background animation loops or media downloads. */
const XTrophies = (() => {
  const paths = {
    dragon:
      "M4 28Q6 20 14 17L9 15 14 11 6 10 3 7l6-1 8 1-4-5q11 3 12 12l4-2-2 8-4-2q2 5-1 10Zm8-1Q13 23 17 21M15 11h2",
    palm: "M12 29Q18 22 16 11M15 10Q6 8 4 17q6-4 12-4m0-3Q6 1 2 9l10 1m4 0q-1-8 7-8l-4 7q8-4 11 4l-10-1q8 2 6 9l-9-9M4 29h24",
    ghost: "M5 28V13a11 11 0 0 1 22 0v15l-6-4-5 4-5-4ZM12 12v4m8-4v4",
    bot: "M6 10h20q3 0 3 4v10l-4 3H7l-4-3V14q0-4 3-4ZM16 10V5m-2-2h4M10 16v3m12-3v3M13 23h6",
    cat: "M4 14 3 3l9 6h8l9-6-1 11q4 14-12 14T4 14ZM9 16l2 2m12-2-2 2M14 22l2 1 2-1",
    planet:
      "M25 14A10 10 0 1 0 8 22m2 2a10 10 0 0 0 16-8M6 18c-15 17 34-5 22-9l-3 .4M26 1v5m-2-2h4",
    ship: "M3 22l5 6h16l5-6ZM15 3v19m3-16 9 12H18ZM12 8 5 19h7Z",
    ticket:
      "M2 10 25 3l2 7q-5 2 1 6l2 7-23 6-2-6q5-3-1-6ZM18 7l1 3m1 4 1 3m1 4 1 3",
    index: "M3 5h7l18 22h-7ZM3 27h7l3-4-4-4Zm16-17 4 4 6-9h-7Z",
    pad: "M9 13h6m-3-3v6m9-5h.1M24 14h.1M10 7h12q4 0 5 5l2 10q0 6-5 3l-4-5h-8l-4 5q-5 3-5-3l2-10q1-5 5-5Z",
    film: "M4 10h24v16H4zM4 10 3 5l24-3 1 5ZM9 9l3-5m5 4 3-5M7 15h18M14 19h4",
    tv: "M11 3l5 5 5-5M4 8h24v17H4zM13 13v7l7-3.5ZM11 28h10",
    book: "M16 9C12 5 6 5 3 6v18q9-2 13 2 4-4 13-2V6q-8-2-13 3v17M7 12l5 1M7 16l5 1",
    crown: "M6 23 3 8l8 6 5-10 5 10 8-6-3 15ZM8 27h16M16 16v2",
    shield: "M16 2 4 7v9q1 8 12 14 11-6 12-14V7ZM11 16l4 4 7-8",
    star: "m16 3 4 8 9 1-7 7 2 9-8-4-8 4 2-9-7-7 9-1Z",
    heart: "M16 28C-10 11 10-3 16 10 22-3 42 11 16 28Z",
    question: "M10 11c0-10 15-9 12 0-1 4-6 3-6 9M16 26v.5",
    lock: "M9 14V9a7 7 0 0 1 14 0v5M6 14h20v14H6zM16 19v4",
    eye: "M2 16Q16-4 30 16 16 36 2 16ZM21 16a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z",
    ice: "M16 2v28M4 9l24 14M4 23 28 9M12 5l4 4 4-4m-8 22 4-4 4 4M5 14l5-2-1-5m14 18-1-5 5-2M5 18l5 2-1 5m14-18-1 5 5 2",
    music:
      "M12 23V8l14-4v16M12 12l14-4M12 23c0-5-9-3-9 1 0 5 9 4 9-1ZM26 20c0-5-9-3-9 1 0 5 9 4 9-1Z",
    mute: "M14 5 7 12H3v8h4l7 7ZM21 12l8 8m-8 0 8-8",
    scale: "M16 4v23M9 27h14M4 9h24M7 9 2 20q5 6 10 0ZM25 9l-5 11q5 6 10 0Z",
    clock: "M29 16a13 13 0 1 1-26 0 13 13 0 1 1 26 0M16 8v9l6 3",
    moon: "M21 26A13 13 0 0 1 11 3C8 20 24 21 29 17a13 13 0 0 1-8 9ZM22 4v8M18 8h8",
    team: "M14 11a5 5 0 1 1-10 0 5 5 0 1 1 10 0M28 11a5 5 0 1 1-10 0 5 5 0 1 1 10 0M2 25q7-13 14 0 7-13 14 0",
    medal:
      "M11 16 4 3h8l4 8 4-8h8l-7 13M24 21a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 19v4m-2-2h4",
    trash: "M4 8h24m-17 0V4h10v4M7 8l2 20h14l2-20M13 13v10m6-10v10",
    repeat: "M7 10q11-12 21 1l-6 1m6-1-1-6M25 22Q14 34 4 21l6-1m-6 1 1 6",
    prism: "m3 24 13-21 13 21ZM10 24l6-10 6 10M3 28h26",
    diamond: "M3 12 9 4h14l6 8-13 16ZM3 12h26M16 4l-5 8 5 16 5-16Z",
    building: "M3 12 16 4l13 8ZM7 15v9m6-9v9m6-9v9m6-9v9M4 27h24",
    map: "M3 7 11 4l10 4 8-3v20l-8 3-10-4-8 3ZM11 4v20M21 8v20",
    wheel:
      "M29 16a13 13 0 1 1-26 0 13 13 0 1 1 26 0ZM4 14q12-4 24 0M7 14l7 5 1 9m10-14-7 5-1 9M16 15h.2",
    up: "M5 25 16 15l11 10M5 15 16 5l11 10",
    skull: "M10 26v-4C-4-4 36-4 22 22v4h-12M10 14l2 1m10-1-2 1M14 26v-3m4 3v-3",
    chess: "m10 25 1-6q9-2 5-7l-7 4-4-3 7-7V3q14 1 12 22ZM8 28h18M13 9h.1",
    ace: "M7 3h18v26H7ZM16 10l-5 7 5 6 5-6Z",
    cup: "M8 4h16v6q0 10-8 11-8-1-8-11ZM8 7H3q0 9 7 9M24 7h5q0 9-7 9M16 21v6m-6 1h12",
    feed: "M4 5h24v22H4ZM9 10h6v6H9zM19 10h5m-5 5h5M9 21h15",
    check: "M5 16l7 7L27 8",
  };
  function icon(s) {
    let inner = "";
    if (s === "ball")
      inner =
        '<circle cx="16" cy="16" r="14" fill="#edf5ff" stroke="#9eb3c5"/><path d="M16 9l6 5-2 7h-8l-2-7ZM12 3h8l-4 3ZM3 12l3-4v5l-4 4Zm26 0-3-4v5l4 4ZM6 25l3-2 3 6ZM26 25l-3-2-3 6Z" fill="#142637" stroke="#142637"/><path d="M16 4v6m-6 5-5-2m17 2 5-2M12 20l-3 4m11-4 3 4M6 8l6-5m14 5-6-5M2 17l4 8m24-8-4 8m-14 4h8" stroke="#142637" stroke-width="1.25"/>';
    else if (s === "hat")
      inner =
        '<path d="M8 17 11 7q2-3 5 0 4-3 6 0l3 10" fill="#dba165"/><path d="M2 15q14 7 28 0-1 12-14 9T2 15Z" fill="#a55c31"/><path d="M9 14q7 3 14 0" stroke="#593121" stroke-width="3"/>';
    else if (s === "mushroom")
      inner =
        '<path d="M13 15 9 26q7 5 14 0l-4-11" fill="#fff1cd"/><path d="M2 19Q4 3 16 3t14 16Z" fill="#dc6942"/><path d="M9 13h1m5-5h1m6 5h1" stroke="#fff6dc" stroke-width="4"/>';
    else if (s === "lights")
      inner =
        '<rect x="2" y="10" width="28" height="13" rx="5" fill="#213030"/><path d="M8 16h.1m8 0h.1m8 0h.1" stroke="#adff75" stroke-width="5"/>';
    else if (paths[s]) inner = '<path d="' + paths[s] + '"/>';
    else return '<span class="xt-emoji" aria-hidden="true">' + s + "</span>";
    return (
      '<svg aria-hidden="true" class="xt-ico" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      inner +
      "</svg>"
    );
  }
  const colors = [
    "#9fb5cd",
    "#d69a69",
    "#b6dcf5",
    "#ffcf64",
    "#6fe1b8",
    "#66c7ff",
    "#bf99ff",
    "#ff7a99",
    "#ff9958",
    "#ffe483",
    "#94ffeb",
  ];
  const stages = [
    "Искра|Spark",
    "Бронза|Bronze",
    "Серебро|Silver",
    "Золото|Gold",
    "Изумруд|Emerald",
    "Сапфир|Sapphire",
    "Аметист|Amethyst",
    "Рубин|Ruby",
    "Феникс|Phoenix",
    "Солнечная корона|Solar Crown",
    "Сверхновая|Supernova",
  ];
  const stage = (l) => 1 + Math.floor(l / 5);
  function frame(level, st, name, emblem = "initial") {
    const i = Math.max(0, Math.min(10, st - 1)),
      h = colors[i],
      accent = i === 10 ? "#c29dff" : colors[Math.max(0, i - 2)];
    let petals = "",
      sides = "";
    for (let n = 0; n < (i >= 8 ? 12 : i >= 4 ? 8 : 4); n++) {
      const angle = n * (i >= 8 ? 30 : i >= 4 ? 45 : 90);
      petals +=
        '<g transform="rotate(' +
        angle +
        ' 80 80)"><path d="M72 25 80 ' +
        (i >= 8 ? 5 : i >= 4 ? 10 : 17) +
        ' 88 25 80 30Z" fill="#151e2c" stroke-width="1.6"/><path d="M77 23 80 15 83 23 80 26Z" fill="' +
        h +
        '" stroke="none"/></g>';
    }
    for (let n = 0; n < Math.min(6, i); n++) {
      const x = 19 - Math.max(0, i - 3) * 1.8,
        y = 46 + n * 10;
      sides +=
        '<path d="M31 ' +
        (y + 21) +
        " Q" +
        x +
        " " +
        (y + 15) +
        " " +
        x +
        " " +
        (y - 7) +
        "L30 " +
        (y + 5) +
        'Z" fill="' +
        (n % 2 ? accent : "#192238") +
        '" stroke-width="1.4"/>';
    }
    if (i === 10)
      sides =
        '<path d="M39 121 Q11 111 2 58L21 73 4 36 29 60 15 13 42 42 32 75Z" fill="#31254f" stroke-width="2"/><path d="M33 106 9 73 29 87 11 49 27 62 21 33 38 58Z" fill="#8affee"/><path d="M5 24l5-15 5 15-5 10Z" fill="#dcb6ff"/>';
    const crown =
      i === 10
        ? '<path d="M39 34 29 7 58 21 80 1 102 21 131 7 121 34 80 22Z" fill="#ab85df" stroke-width="2"/><path d="M72 14 80 3 88 14 80 25Z" fill="#affff6"/>'
        : i >= 6
          ? '<path d="M55 22 48 5 69 15 80 2 91 15 112 5 105 22 80 28Z" fill="#172134" stroke-width="2"/><path d="M75 16l5-8 5 8-5 7Z" fill="' +
            accent +
            '"/>'
          : "";
    return `<span class="xt-frame xt-stage-${i}" style="--gem:${h};--spark:${accent}"><svg viewBox="0 0 160 160" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round"><circle cx="80" cy="80" r="51" fill="#0e1420" stroke-width="3"/><circle cx="80" cy="80" r="57" stroke-dasharray="${i >= 8 ? "28 2" : "3 5"}" stroke-width="${1 + i * 0.18}"/>${i > 1 ? petals : ""}${sides}<g transform="translate(160 0) scale(-1 1)">${sides}</g>${crown}<circle cx="80" cy="80" r="46" stroke-opacity=".55"/><path d="M40 123 56 127 80 120 104 127 120 123 102 143 80 152 58 143Z" fill="#121b29" stroke-width="2"/></svg><b data-emblem="${esc(emblem)}">${emblem !== "initial" ? icon(emblem) : esc(Array.from((name || "?").trim())[0]?.toUpperCase())}</b><strong>${level}</strong></span>`;
  }
  function badge(a, hidden = false) {
    return `<span class="xt-badge" aria-hidden="true"><svg viewBox="0 0 72 78" fill="none" class="xt-plate"><path d="M36 2 68 17V52L57 65 36 76 15 65 4 52V17Z" fill="currentColor" opacity=".12"/><path d="M36 2 68 17V52L57 65 36 76 15 65 4 52V17Z" stroke="currentColor" stroke-width="1.4"/><path d="M9 33V20L27 11M63 33V20L45 11M14 56 23 64M58 56 49 64" stroke="currentColor" opacity=".55" stroke-width="2"/><path d="M31 64l5-4 5 4-5 4Z" fill="currentColor"/></svg>${icon(hidden ? "lock" : a.ico)}</span>`;
  }
  return { badge, frame, stages, stage, icon };
})();

  const P = XProgress,
    T = XTrophies,
    t = storageText,
    L = (s) => s?.split("|")[siteLanguage === "en" ? 1 : 0] || "",
    H = esc;
  const HUB = "Достижения",
    FEED = "Лента",
    reactions = ["🔥", "❤️", "😂", "🤝", "💀"];
  const onPage = () => page === HUB || page === FEED;
  const initial = () => ({
    cat: -1,
    rarity: "",
    filter: "all",
    sort: "progress",
    q: "",
    person: 0,
    type: "",
    author: 0,
    limit: 36,
    tab: "catalog",
  });
  let ui = initial(),
    data = null,
    model = null,
    epoch = 0,
    timer,
    saveTimer,
    chain = Promise.resolve(),
    local = false,
    syncError = false,
    panel = null,
    toastTimer,
    ai = null,
    knownEvents = null,
    shown = [],
    sounding = null;
  const who = (id) => data?.people.find((u) => u.id === id),
    me = () => data?.people.find((u) => u.mine);
  const user = (id) => model?.result.find((u) => u.id === id);
  const mine = () => user(me()?.id);
  const focused = () => user(ui.person) || mine();
  const option = (v, n, x) =>
    `<option value="${H(v)}" ${String(v) === String(x) ? "selected" : ""}>${H(n)}</option>`;
  const btn = (key, txt, cls = "", attrs = "") =>
    `<button type="button" data-x="${key}" class="${cls}" ${attrs}>${txt}</button>`;
  const pill = (n) => (n > 0 ? ' <i class="xt-count">' + n + "</i>" : "");
  const pct = (v, max) => Math.max(0, Math.min(100, (100 * v) / (max || 1)));
  const bar = (v, max) =>
    `<span class="xt-bar"><i style="width:${pct(v, max)}%"></i></span>`;
  const score = (g) => {
    const r = P.facts(g).r;
    return r.score
      ? r.score.toFixed(r.scale === 10 ? 1 : 0) + "/" + r.scale
      : "—";
  };
  const cover = (g) =>
    /^https:\/\//i.test(g?.cover || "")
      ? `<img loading="lazy" class="xt-cover" alt="" src="${H(g.cover)}" referrerpolicy="no-referrer">`
      : '<span class="xt-cover">' +
        T.icon(g?.kind === "film" ? "film" : "pad") +
        "</span>";
  const when = (ts) =>
    new Date(ts).toLocaleString(siteLanguage === "en" ? "en-GB" : "ru-RU", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  const nameOf = (g) =>
    displayTitle(g) +
    (siteLanguage === "en" &&
    g.type === "tv" &&
    converterSeason(g) &&
    !/\bs\d+|season\s*\d+/i.test(displayTitle(g))
      ? " S" + converterSeason(g)
      : "");
  const key = (k) => "xgi3:" + reportUser + ":" + k;
  function read(k, d) {
    try {
      return JSON.parse(localStorage.getItem(key(k))) ?? d;
    } catch {
      return d;
    }
  }
  function store(k, v) {
    try {
      localStorage.setItem(key(k), JSON.stringify(v));
      return true;
    } catch { return false; }
  }
  const secret = (a) => a.secret && !mine()?.awards.get(a.id)?.earned;
  const name = (a) =>
    secret(a) ? t("Секретное достижение", "Secret achievement") : L(a.n);
  const rarity = (a) => (secret(a) ? "hidden" : a.r);
  const rName = (a) =>
    secret(a) ? t("Секрет", "Secret") : L(P.rarities[P.RARITIES.indexOf(a.r)]);
  const detail = (a) =>
    secret(a)
      ? t(
          "Условие откроется после получения.",
          "Unlock to reveal the condition.",
        )
      : L(a.d);

  // A shared, finite catalogue. No user-supplied markup or asset URLs.
  const banners = [
    ["off", "Без баннера|No banner"],
    ["index", "XGAMEINDEX|XGAMEINDEX"],
    ["terrain", "Рельеф|Contour"],
    ["pad", "На паузе|On Pause", "games1"],
    ["film", "Киноплёнка|Film Strip", "movies1"],
    ["audio", "Эквалайзер|Equalizer", "corea5"],
    ["orbit", "Орбиты|Orbits", "wave"],
    ["west", "Red Dead Redemption|Red Dead Redemption", "rdr", 0],
    ["green", "The Last of Us|The Last of Us", "tlou", 1],
    ["vice", "Grand Theft Auto|Grand Theft Auto", "gta", 2],
    ["castle", "Драконий перевал|Dragon Pass", "fantasy", 3],
    ["road", "Forza Horizon|Forza Horizon", "fh", 4],
    ["lunar", "За горизонтом|Beyond the Horizon", "scifi", 5],
    ["north", "Северное сияние|Northern Lights", 5, 6],
    ["premiere", "Премьера|Premiere", 10, 7],
    ["ronin", "Путь ронина|Way of the Ronin", 20, 8],
    ["metropolis", "Город будущего|Future City", 30, 9],
    ["ocean", "На всех парусах|Full Sail", 40, 10],
    ["eclipse", "Золотое затмение|Golden Eclipse", 50, 11],
  ];
  const emblems = [
    ["initial", "Буква имени|Initial"],
    ["index", "XGI|XGI"],
    ["pad", "Геймпад|Controller"],
    ["film", "Хлопушка|Clapperboard"],
    ["cat", "Кот|Cat"],
    ["bot", "Робот|Robot"],
    ["ghost", "Призрак|Ghost"],
    ["star", "Звезда|Star", "top1"],
    ["heart", "Сердце|Heart", "love"],
    ["music", "Музыка|Music", "corea5"],
    ["wheel", "Руль|Steering wheel", "speed"],
    ["ball", "Футбольный мяч|Football", "fifa"],
    ["hat", "Ковбой|Cowboy", "rdr"],
    ["mushroom", "Споры|Spores", "tlou"],
    ["palm", "Пальма|Palm", "gta"],
    ["dragon", "Дракон|Dragon", "fantasy"],
    ["planet", "Планета|Planet", "scifi"],
    ["moon", "Луна|Moon", 5],
    ["ticket", "Билет|Ticket", 10],
    ["chess", "Конь|Knight", 20],
    ["diamond", "Кристалл|Crystal", 30],
    ["ship", "Корабль|Ship", 40],
    ["crown", "Корона|Crown", 50],
  ];
  const unlocked = (u, row) => {
    if (!row) return false;
    const gate = row[2];
    if (!gate) return true;
    if (typeof gate === "number") return u.rank[2] >= gate;
    const award = u.awards.get(gate);
    // Playing one part unlocks its backdrop. Full-series badges grant the emblems.
    return (
      !!award &&
      (award.earned || (row[3] != null && award.a.cat === 7 && award.v > 0))
    );
  };
  const allowed = (list, k, u, otherwise) =>
    unlocked(
      u,
      list.find((row) => row[0] === k),
    )
      ? k
      : otherwise;
  function cosmeticHint(row) {
    const gate = row[2];
    if (!gate) return "";
    if (typeof gate === "number") return t("Уровень ", "Level ") + gate;
    const a = P.byId.get(gate);
    if (row[3] != null && a?.cat === 7)
      return t("Оценить одну игру серии", "Rate a game in this series");
    return name(a);
  }
  const repeatShape = (n, f) =>
    Array.from({ length: n }, (_, i) => f(i)).join("");
  function pattern(k) {
    const ox = 397,
      oy = 50;
    const orbit =
      k === "orbit" &&
      repeatShape(
        6,
        (i) =>
          `<ellipse cx="${ox}" cy="50" rx="${80 + i * 12}" ry="${22 + 4 * i}" transform="rotate(${-18 + i * 3} ${ox} 50)" opacity="${0.85 - i * 0.11}"/>`,
      );
    const base = `<path d="M0 20H600M0 80H600M340 0V100M458 0V100" opacity=".15"/>
      <path d="M336 20h8m-4-4v8m114 56h8m-4-4v8" stroke-width="1.5" opacity=".85"/>`;
    if (k === "index")
      return (
        base +
        repeatShape(
          16,
          (i) =>
            `<path d="M${160 + i * 17} 105l88-110M${450 + i * 17} -5l-88 110" opacity="${i % 5 === 0 ? 0.27 : 0.08}"/>`,
        ) +
        '<path d="M359 14h24l54 72h-24ZM359 86l24-32 13 16-12 16ZM401 30l12-16h24l-24 32Z" fill="currentColor" fill-opacity=".16" stroke-width="1.8"/><path d="M389 18l47 63m-75 5h24" stroke-width="2.6"/>'
      );
    if (k === "terrain")
      return repeatShape(
        25,
        (i) =>
          `<path d="M90 ${100 - i * 2}C210 ${150 - i * 5} 275 ${120 - i * 6} 325 ${48 - i * 3}S420 ${202 - i * 6} 494 ${80 - i * 6}S584 ${22 - i * 2} 630 ${40 - i * 4}" opacity="${i % 5 == 0 ? 0.8 : 0.28}" stroke-width="${i % 5 == 0 ? 1.4 : 0.8}"/>`,
      );
    if (k === "audio")
      return (
        base +
        repeatShape(92, (i) => {
          const h = Math.abs(Math.sin(i * 0.51) * Math.cos(i * 0.14)) * 40 + 3;
          return `<path d="M${158 + i * 5} ${oy - h}v${2 * h}" opacity="${0.25 + 0.65 * Math.abs(Math.sin(i * 0.22))}" stroke-width="2.7" stroke-linecap="round"/>`;
        })
      );
    if (k === "orbit")
      return (
        base +
        orbit +
        '<circle cx="397" cy="50" r="30" fill="currentColor" fill-opacity=".15"/><circle cx="397" cy="50" r="37" stroke-dasharray="1 4"/><circle cx="321" cy="70" r="4" fill="currentColor"/><circle cx="480" cy="25" r="3" fill="currentColor"/>'
      );
    if (k === "film")
      return (
        '<g transform="rotate(-10 388 50)"><path d="M120 9H640M120 91H640M120 16H640M120 84H640" opacity=".55"/><path d="M120 12H640M120 88H640" stroke-width="3" stroke-dasharray="5 6"/>' +
        repeatShape(
          6,
          (i) =>
            `<rect x="${152 + i * 80}" y="21" width="73" height="58" rx="4" opacity=".5" fill="currentColor" fill-opacity=".12"/>`,
        ) +
        '<path d="M381 37v26l22-13Z" fill="currentColor"/></g>'
      );
    return (
      base +
      repeatShape(
        10,
        (i) =>
          `<circle cx="397" cy="50" r="${39 + i * 8}" opacity="${0.5 - i * 0.045}" stroke-dasharray="3 5"/>`,
      ) +
      '<g transform="translate(344 -3) scale(3.3)" fill="#18262a" stroke-width="1.15"><path d="M9 7h14q3 0 4 5l2 10q0 6-5 3l-4-5h-8l-4 5q-5 3-5-3l2-10q1-5 4-5Z"/><path d="M9 13h6m-3-3v6m9-5h.1M24 14h.1" stroke-linecap="round" stroke-width="1.9"/></g>'
    );
  }
  const patternCache = new Map();
  function art(k) {
    const row = banners.find((r) => r[0] === k);
    if (!row || k === "off") return "";
    const panel = row[3];
    if (panel != null)
      return `<span aria-hidden="true" class="xg-art xg-scene xg-${panel < 6 ? "worlds" : "levels"}" style="--offset:${(panel % 6) * 20}%"></span>`;
    if (!patternCache.has(k))
      patternCache.set(
        k,
        `<span class="xg-art xg-vector xg-v-${k}" aria-hidden="true"><svg viewBox="0 0 600 100" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor">${pattern(k)}</svg></span>`,
      );
    return patternCache.get(k);
  }
  function libraryOwner() {
    if (!peerActive) return mine();
    return peerUser(peerLibraries[ownView?.peer]);
  }
  function peerUser(peer) {
    if (!peer || !data) return null;
    const candidates = data.people.filter(
      (p) => !p.mine && p.name === peer.name,
    );
    if (candidates.length === 1) return user(candidates[0].id);
    if (!candidates.length || !Array.isArray(peer.library)) return null;
    const ids = new Set(peer.library.map((g) => g.id));
    const matches = candidates.filter(
      (p) =>
        p.library.length === ids.size && p.library.every((g) => ids.has(g.id)),
    );
    return matches.length === 1 ? user(matches[0].id) : null;
  }
  function identityIcon(u, initial = "") {
    const k = u && style(u).emblem;
    return k && k !== "initial" ? T.icon(k) : H(initial);
  }
  function decorateTab(button) {
    const i = Number(button.dataset.libraryIndex);
    const u = i < 0 ? mine() : peerUser(peerLibraries[i]);
    const stamp = identityIcon(u);
    const prev = button.querySelector(".xg-tab-icon");
    if (!stamp) {
      prev?.remove();
      return;
    }
    const icon = prev || document.createElement("span");
    icon.className = "xg-tab-icon";
    if (icon.innerHTML !== stamp) icon.innerHTML = stamp;
    if (!prev) button.prepend(icon);
  }
  function mark(n, own, letter = false) {
    const u = own ? mine() : peerUser({ name: n });
    return `<span class="xg-mark" data-mine="${own ? 1 : 0}" data-label="${H(n)}" data-letter="${letter ? 1 : 0}" aria-hidden="true">${identityIcon(u, letter ? Array.from((n || "?").trim())[0]?.toUpperCase() : "")}</span>`;
  }
  function refreshIcons() {
    document
      .querySelectorAll("#peer-tabs [data-library-index]")
      .forEach(decorateTab);
    document.querySelectorAll(".xg-mark").forEach((el) => {
      const { mine: own, label, letter } = el.dataset;
      const u = own === "1" ? mine() : peerUser({ name: label });
      el.innerHTML = identityIcon(
        u,
        letter === "1" ? Array.from(label.trim())[0]?.toUpperCase() : "",
      );
    });
  }
  function badgeStrip(u, p) {
    const slots = p.pins.map((id) => {
      const a = P.byId.get(id);
      return btn(
        "libAward",
        T.badge(a, secret(a)),
        "xg-mini xt-" + rarity(a),
        `data-id="${id}" data-owner="${u.id}" title="${H(name(a))}" aria-label="${H(name(a))}"`,
      );
    });
    return slots.length
      ? '<span class="xg-strip">' + slots.join("") + "</span>"
      : "";
  }
  function signature(u, p, preview = false) {
    const lvl = u.rank[2],
      n = L(P.RANKS[(p.title || lvl) - 1][1]);
    const head =
      avatar(u, p) +
      `<span class="xg-sign"><span class="xg-name">${H(u.name)}</span><span class="xg-title">${H(n)}</span><span class="xg-xp">${t("Ур. ", "Lv. ")}${lvl} <i>·</i> ${u.xp.toLocaleString(siteLanguage)} XP <i>·</i> ${T.icon("cup")} ${u.unlocked}</span></span>`;
    return (
      art(p.banner) +
      (preview
        ? '<span class="xg-open">' + head + "</span>"
        : btn(
            "profile",
            head,
            "xg-open",
            `data-id="${u.id}" aria-label="${H(u.name)} · ${t("Открыть достижения", "View achievements")}"`,
          ) + badgeStrip(u, p))
    );
  }
  function libraryCard() {
    const header = document.querySelector("main > header");
    const u =
      peerActive &&
      reportUser &&
      ["Библиотека", "Фильмы", "Сериалы"].includes(page) &&
      libraryOwner();
    let box = $("xg-library");
    if (!header || !u) {
      box?.remove();
      return;
    }
    const p = style(u);
    if (!box) {
      box = document.createElement("div");
      box.id = "xg-library";
      box.dataset.localizedLabel = "";
      $("addmedia").before(box);
      box.onclick = dispatch;
    }
    const sig = JSON.stringify([
      siteLanguage,
      u.id,
      u.name,
      u.xp,
      u.unlocked,
      p,
      p.pins.map((id) => secret(P.byId.get(id))),
    ]);
    if (box.dataset.signature === sig) return;
    box.dataset.signature = sig;
    box.className = "xt xg-pass" + (p.banner === "off" ? " xg-plain" : "");
    box.innerHTML = signature(u, p);
  }

  function style(u) {
    const p = who(u.id),
      lvl = u.rank[2],
      max = T.stage(lvl);
    return {
      banner: allowed(banners, p.banner, u, "index"),
      emblem: allowed(emblems, p.emblem, u, "initial"),
      title: p.title > 0 && p.title <= lvl ? p.title : 0,
      frame: p.frame > 0 && p.frame <= max ? p.frame : 0,
      pins: [...new Set(p.pins || [])]
        .filter((id) => u.awards.get(id)?.earned)
        .slice(0, 3),
    };
  }
  const avatar = (u, p = style(u)) =>
    T.frame(u.rank[2], p.frame || T.stage(u.rank[2]), u.name, p.emblem);
  const userTitle = (u) => L(P.RANKS[(style(u).title || u.rank[2]) - 1][1]);
  function dialog(html, cls = "") {
    if (!panel) {
      const d = document.createElement("dialog");
      panel = d;
      d.dataset.localizedLabel = "";
      d.id = "xt-modal";
      d.addEventListener("click", dispatch);
      d.onclose = () => {
        if (panel === d) panel = null;
        d.remove();
      };
      document.body.append(d);
    }
    panel.className = "xt " + cls;
    panel.innerHTML = `<div class="xt-modal-inner">${btn("close", "×", "xt-close", 'aria-label="' + t("Закрыть", "Close") + '"')}${html}</div>`;
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
    return panel;
  }
  function close() {
    const d = panel;
    panel = null;
    d?.close();
  }
  function toast(text, badge = "") {
    $("xt-toast")?.remove();
    clearTimeout(toastTimer);
    const el = document.createElement("div");
    el.id = "xt-toast";
    el.className = "xt";
    el.setAttribute("role", "status");
    el.dataset.localizedLabel = "";
    el.innerHTML = badge + "<span>" + H(text) + "</span>";
    document.body.append(el);
    toastTimer = setTimeout(() => el.remove(), 5200);
  }
  function effect() {
    if (!read("sound", false)) return;
    try {
      sounding ||= new AudioContext();
      const c = sounding,
        osc = c.createOscillator(),
        amp = c.createGain(),
        now = c.currentTime;
      osc.connect(amp).connect(c.destination);
      osc.frequency.setValueAtTime(610, now);
      osc.frequency.exponentialRampToValueAtTime(1200, now + 0.12);
      amp.gain.setValueAtTime(0.038, now);
      amp.gain.exponentialRampToValueAtTime(0.0001, now + 0.31);
      osc.start();
      osc.stop(now + 0.33);
    } catch {}
  }
  function pop() {
    if (!shown.length) return;
    const e = shown.shift();
    if (!model?.feed.some((f) => f.id === e.id)) return pop();
    const u = user(e.user),
      a = P.byId.get(e.aid);
    if (u) {
      effect();
      toast(
        u.name +
          " · " +
          (a
            ? name(a) + "  +" + P.xpAt(a) + " XP"
            : t("Уровень ", "Level ") +
              e.lvl +
              " · " +
              L(P.RANKS[e.lvl - 1][1])),
        a
          ? '<span class="xt-' +
              rarity(a) +
              '">' +
              T.badge(a, secret(a)) +
              "</span>"
          : avatar(u),
      );
    }
    if (shown.length) setTimeout(pop, 5600);
  }
  function reset() {
    toggleShortcuts(false);
    notices.hidden = true;
    $("xg-library")?.remove();
    epoch++;
    clearTimeout(timer);
    clearTimeout(saveTimer);
    clearTimeout(toastTimer);
    $("xt-toast")?.remove();
    close();
    if (ai) ai.stop = true;
    ui = initial();
    knownEvents = null;
    shown = [];
    ai = null;
    model = data = null;
    refreshIcons();
    local = syncError = false;
    chain = Promise.resolve();
  }
  function unread() {
    const last = Date.parse(me()?.seen) || 0;
    return (
      model?.feed.filter(
        (e) =>
          e.ts > last ||
          data.social.some(
            (x) =>
              x.event === e.id && x.user !== me().id && Date.parse(x.at) > last,
          ),
      ).length || 0
    );
  }
  function install(d, fallback = false, view = P.timeline(d)) {
    if (!d.people?.some((u) => u.mine)) throw Error("Missing profile");
    const self = d.people.find((u) => u.mine);
    if (!fallback && self.banner == null) {
      const prefs = read("profile", read("look", {}));
      self.emblem = prefs.emblem;
      self.banner = prefs.banner;
      self.oldSchema = true;
    }
    if (!fallback && !read("outbox",false)) {
      const {pins,title,frame,banner,emblem} = self;
      store("profile", {pins,title,frame,banner,emblem});
    }
    const privateIds = new Set(d.people.filter(p=>p.feedPrivate).map(p=>p.id));
    if (privateIds.has(ui.author)) ui.author=0;
    if (privateIds.size) {
      d.social=(d.social||[]).filter(x=>!privateIds.has(x.user) && !privateIds.has(Number(x.event.split(":")[1])));
      view={...view,feed:view.feed.filter(e=>!privateIds.has(e.user))};
    }
    if (self.feedPrivate) ui.talk=null;
    const previous = knownEvents;
    model = view;
    data = d;
    local = fallback;
    syncError = false;
    knownEvents = new Set(view.feed.map((e) => e.id));
    if (previous && !fallback && read("alerts", true)) {
      const fresh = view.feed.filter(
        (e) => e.user === me().id && e.what !== "media" && !previous.has(e.id),
      );
      const start = !shown.length;
      shown.push(...fresh.slice(0, 4));
      if (start) pop();
    }
    refreshIcons();
    if (!user(ui.person))
      ui.person = (page === HUB && libraryOwner()?.id) || me().id;
    mount();
    if (onPage()) draw();
  }
  function fallback() {
    if (!confirmedLibrary || !reportUser) return;
    const people = [
      {
        id: 1,
        name: peerOwnName || t("Я", "Me"),
        mine: true,
        library: confirmedLibrary,
        ...read("look", {}), ...read("profile", {}),
      },
      ...peerLibraries.map((p, i) => ({
        id: i + 2,
        name: p.name,
        library: p.library,
      })),
    ];
    install(
      { now: new Date().toISOString(), people, changes: [], social: [] },
      true,
    );
  }
  function schedule() {
    clearTimeout(timer);
    if (!reportUser || !confirmedLibrary) return;
    const delay = data?.due
      ? Math.min(
          45000,
          Math.max(600, Date.parse(data.due) - Date.parse(data.now) + 350),
        )
      : 45000;
    timer = setTimeout(
      () => {
        if (document.visibilityState === "visible") sync();
        else schedule();
      },
      local ? 120000 : delay,
    );
  }
  function sync(action = {}) {
    const v = epoch;
    const task = async () => {
      if (v !== epoch || !reportUser || !confirmedLibrary) return false;
      try {
        if (local && action.op === "profile") {
          if (!store("profile", {
            pins: action.pins,
            title: action.title,
            frame: action.frame,
            banner: action.banner,
            emblem: action.emblem,
          })) return false;
          store("outbox", true);
          fallback();
          return true;
        }
        const pending = read("outbox", false) && !action.op ? read("profile", null) : null;
        const { data: d, error } = await db.rpc("xgi3_sync", {
          known: pending ? "" : data?.rev || "",
          action,
        });
        if (v !== epoch) return false;
        if (error || !d?.rev) throw error || Error("No stream");
        if (
          action.op === "profile" &&
          d.people?.find((u) => u.mine)?.banner == null
        )
          {
            const look = { banner: action.banner, emblem: action.emblem };
            if (!store("look", look)) return false;
            store("profile", {...read("profile", {}), ...look});
          }
        if (d.people) {
          if (d.sameBooks && data && model) {
            const merged = {
              ...d,
              changes: data.changes,
              people: d.people.map((p) => ({
                ...p,
                library: who(p.id).library,
              })),
            };
            install(merged, false, model);
          } else {
            const view = await P.timelineAsync(d, () => epoch === v);
            if (!view || epoch !== v) return false;
            install(d, false, view);
          }
          // Revoke invalid pins. Keep earlier title/frame preferences on file after rebalancing.
          const active = style(mine());
          if (action.op === "profile") {
            store("outbox", false);
            const {pins,title,frame,banner,emblem} = me();
            store("profile",{pins,title,frame,banner,emblem});
          }
          if (pending) {
            store("profile",pending);
            const u=mine(), patch={
              banner:allowed(banners,pending.banner,u,active.banner),
              emblem:allowed(emblems,pending.emblem,u,active.emblem),
              title:pending.title>=0 && pending.title<=u.rank[2]?pending.title:active.title,
              frame:pending.frame>=0 && pending.frame<=T.stage(u.rank[2])?pending.frame:active.frame,
              pins:Array.isArray(pending.pins)?pending.pins.filter(k=>u.awards.get(k)?.earned).slice(0,3):active.pins
            };
            sync({op:"profile",...patch});
          } else if (!action.op && active.pins.length !== (me().pins || []).length)
            sync({
              op: "profile",
              ...active,
              title: me().title || 0,
              frame: me().frame || 0,
            });
        } else {
          data.now = d.now;
          data.due = d.due;
          if (syncError) {
            syncError = false;
            if (onPage()) draw();
          }
        }
        return true;
      } catch (e) {
        if (v !== epoch) return false;
        if (!data || local) fallback();
        else {
          syncError = true;
          if (onPage()) draw();
        }
        if (action.op)
          toast(
            t(
              "Не удалось сохранить. Обновите ленту.",
              "Could not save. Refresh your feed.",
            ),
          );
        console.warn("XGI Community", e?.code || e?.message);
        return false;
      } finally {
        if (v === epoch) schedule();
      }
    };
    chain = chain.then(task, task);
    return chain;
  }
  function saved() {
    clearTimeout(saveTimer);
    const flush = () => {
      if (busy || coverRunning) saveTimer = setTimeout(flush, 750);
      else sync();
    };
    saveTimer = setTimeout(flush, 100);
  }
  function peers() {
    if (local) fallback();
    else if (peerActive) libraryCard();
  }
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && confirmedLibrary) sync();
  });
  // One persistent trigger. On narrow screens it moves into the sticky top bar.
  const compactHeader = matchMedia("(max-width: 800px)");
  const notices = document.createElement("div");
  notices.id = "xt-notices";
  notices.dataset.localizedLabel = "";
  notices.innerHTML = `
    <button id="xt-bell" type="button" aria-expanded="false" aria-controls="xt-shortcuts">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 3V2M5.6 10a6.4 6.4 0 0 1 12.8 0c0 3 .9 4.3 1.9 5.9a1.3 1.3 0 0 1-1.1 2H4.8a1.3 1.3 0 0 1-1.1-2c1-1.6 1.9-2.9 1.9-5.9ZM10 21a3 3 0 0 0 4 0"/>
      </svg>
      <span id="xt-unread" aria-hidden="true" hidden></span>
    </button>
    <div id="xt-shortcuts" role="group" hidden>
      <button type="button" data-page="${HUB}">${T.icon("cup")}<span></span><small></small></button>
      <button type="button" data-page="${FEED}">${T.icon("feed")}<span></span><small></small></button>
    </div>`;
  const bell = notices.querySelector("#xt-bell");
  const counter = notices.querySelector("#xt-unread");
  const shortcuts = notices.querySelector("#xt-shortcuts");
  const links = [...shortcuts.querySelectorAll("button")];

  function toggleShortcuts(show, focus = false) {
    if (show && (busy || !reportUser)) return;
    if (show && compactHeader.matches) mobileMenu(false);
    shortcuts.hidden = !show;
    bell.setAttribute("aria-expanded", String(show));
    if (focus) bell.focus({ preventScroll: true });
  }
  function positionBell() {
    const parent = compactHeader.matches
      ? $("mobile-bar")
      : document.querySelector("main > header");
    if (parent && parent !== notices.parentElement) {
      toggleShortcuts(false);
      parent.append(notices);
    }
  }
  compactHeader.addEventListener("change", positionBell);
  bell.onclick = () => toggleShortcuts(shortcuts.hidden);
  shortcuts.onclick = (event) => {
    const link = event.target.closest("button[data-page]");
    if (!link || !reportUser || busy) return;
    toggleShortcuts(false, true);
    groupFilter = null;
    page = link.dataset.page;
    if (page === HUB) ui.person = libraryOwner()?.id;
    if (!model || syncError) sync();
    render();
    window.scrollTo(0, 0);
  };
  notices.addEventListener("keydown", (event) => {
    if (!["ArrowDown", "ArrowUp"].includes(event.key) || busy) return;
    event.preventDefault();
    toggleShortcuts(true);
    const pos = links.indexOf(event.target);
    const step = event.key === "ArrowDown" ? 1 : -1;
    links[
      pos < 0
        ? step === 1
          ? 0
          : links.length - 1
        : (pos + step + links.length) % links.length
    ].focus();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !shortcuts.hidden) {
      event.preventDefault();
      toggleShortcuts(false, true);
    }
  });
  const dismissOutside = (event) => {
    if (!shortcuts.hidden && !notices.contains(event.target))
      toggleShortcuts(false);
  };
  document.addEventListener("click", dismissOutside, true);
  document.addEventListener("focusin", dismissOutside);
  function mount() {
    libraryCard();
    positionBell();
    notices.hidden = !reportUser;
    const count = unread(),
      lvl = libraryOwner()?.rank[2];
    const label = t("Уведомления", "Notifications");
    bell.title = t("Достижения и лента", "Achievements and feed");
    bell.setAttribute(
      "aria-label",
      label + (count ? t(". Новых событий — ", ". New events — ") + count : ""),
    );
    shortcuts.setAttribute("aria-label", bell.title);
    counter.hidden = !count;
    counter.textContent = count ? (count > 99 ? "99+" : String(count)) : "";
    for (const link of links) {
      const key = link.dataset.page;
      const tag =
        key === HUB ? (lvl ? t("Ур. ", "Lv. ") + lvl : "") : count || "";
      link.querySelector("span").textContent =
        key === HUB ? t("Достижения", "Achievements") : t("Лента", "Feed");
      const badge = link.querySelector("small");
      badge.hidden = !tag;
      badge.textContent = tag;
      if (page === key) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
  }

  function route() {
    toggleShortcuts(false);
    motion();
    mount();
    document.body.classList.toggle("xt-active", onPage());
    if (!onPage()) return false;
    $("stats").hidden = true;
    $("tools").hidden = true;
    $("content").onclick = null;
    document
      .querySelectorAll("nav button")
      .forEach((b) => b.classList.toggle("active", b.dataset.page === page));
    $("heading").textContent =
      page === HUB ? t("Достижения", "Achievements") : t("Лента", "Feed");
    document.querySelector(".page-eyebrow").textContent =
      "XGAMEINDEX  /  " + t("СООБЩЕСТВО", "COMMUNITY");
    draw();
    localizePage();
    return true;
  }
  function draw() {
    if (!onPage()) return;
    const c = $("content"),
      draft = $("xt-comment"),
      wasActive = document.activeElement === draft;
    const warning = local
      ? t(
          "Лента временно недоступна. Изменения профиля хранятся на устройстве.",
          "Feed unavailable. Profile changes are stored on this device.",
        )
      : syncError
        ? t(
            "Нет связи. Показаны последние полученные данные.",
            "Offline. Showing the last successful update.",
          )
        : "";
    const pending =
      model?.waiting.filter((x) => x.user === me()?.id).length || 0;
    c.innerHTML = `<div id="xt-root" class="xt" data-localized-label>
 ${warning ? '<div class="xt-note">' + warning + btn("refresh", "↻ " + t("Обновить", "Refresh")) + "</div>" : ""}
 ${pending ? '<div class="xt-note">' + t("На подтверждении · ", "Pending · ") + pending + t(". XP и лента обновятся через 5 минут после последней правки.", ". XP and activity update 5 minutes after the last edit.") + "</div>" : ""}
 ${!model ? '<div class="xt-empty">' + t("Считаю прогресс…", "Calculating progress…") + "</div>" : page === HUB ? profile(focused()) : feed()}
 </div>`;
    const root = $("xt-root");
    root.onclick = dispatch;
    root.onchange = change;
    if ($("xt-query"))
      $("xt-query").oninput = (e) => {
        ui.q = e.target.value;
        fillCards();
      };
    if ($("xt-results")) fillCards();
    if (
      draft &&
      $("xt-comment") &&
      draft.closest("[data-event]")?.dataset.event === ui.talk
    ) {
      $("xt-comment").value = draft.value;
      if (wasActive) $("xt-comment").focus();
    }
  }
  function profile(u) {
    const own = u === mine(),
      lvl = u.rank[2],
      next = u.next,
      p = style(u);
    const tips = next
      ? t("До уровня ", "To level ") +
        next[2] +
        " · " +
        (next[0] - u.xp) +
        " XP"
      : t("Максимальный уровень", "Level cap reached");
    const slots = Array.from({ length: 3 }, (_, i) => {
      const a = P.byId.get(p.pins[i]);
      return a
        ? btn(
            "info",
            T.badge(a, secret(a)),
            "xt-pin xt-" + rarity(a),
            'data-id="' +
              a.id +
              '" title="' +
              H(name(a)) +
              '" aria-label="' +
              H(name(a)) +
              '"',
          )
        : btn(
            "pinHelp",
            "＋",
            "xt-pin xt-slot",
            'aria-label="' +
              t("Закрепить достижение", "Pin achievement") +
              '" ' +
              (own ? "" : "disabled"),
          );
    }).join("");
    return `<div class="xt-row xt-toolbar">
 <select data-control="person" aria-label="${t("Профиль", "Profile")}">${data.people.map((p) => option(p.id, p.name + (p.mine ? t(" · я", " · me") : ""), u.id)).join("")}</select>
 <div class="xt-row">${own ? btn("customize", t("Оформление", "Customize")) : ""}${btn("settings", t("Настройки", "Settings"))}</div></div>
 <section class="xt-profile ${p.banner === "off" ? "xg-plain" : ""}">${art(p.banner)}${avatar(u)}
 <div class="xt-main"><div class="xt-label">${H(u.name)} <span> / </span> ${t("Уровень", "Level")} ${lvl}</div>
 <h2>${H(userTitle(u))}</h2><div class="xt-row xt-small"><strong>${u.xp.toLocaleString(siteLanguage)} XP</strong><span>${tips}</span></div>${bar(next ? u.xp - u.rank[0] : 1, next ? next[0] - u.rank[0] : 1)}</div>
 <div class="xt-showcase"><div class="xt-label">${t("Витрина", "Showcase")}</div><div>${slots}</div></div></section>
 <div class="xt-row xt-tabs"><div class="xt-row">${[
   [
     "catalog",
     t("Достижения", "Achievements") +
       " <i>" +
       u.unlocked +
       " / " +
       P.defs.length +
       "</i>",
   ],
   ["levels", t("Уровни", "Levels") + " <i>" + lvl + " / 50</i>"],
 ]
   .map(([k, v]) =>
     btn("tab", v, ui.tab === k ? "xt-on" : "", 'data-id="' + k + '"'),
   )
   .join("")}</div>
 </div>
 ${ui.tab === "catalog" ? catalog(u) : levels(u)}`;
  }
  function levels(u) {
    const st = style(u),
      lvl = u.rank[2];
    return `<div class="xt-levels">${P.RANKS.map(([xp, n, l]) =>
      l > lvl
        ? `<article class="xt-off"><span class="xg-future">?</span><span class="xt-label">${t("Уровень ", "Level ")}${l}</span></article>`
        : `<article class="${lvl === l ? "xt-current" : ""}">${T.frame(l, T.stage(l), u.name, st.emblem)}<div><span class="xt-label">${t("Уровень ", "Level ")}${l} · ${xp} XP</span><h3>${L(n)}</h3>${l === 1 || l % 5 === 0 ? '<span class="xt-small">' + t("Рамка · ", "Frame · ") + L(T.stages[T.stage(l) - 1]) + "</span>" : ""}
 ${banners.some((row) => row[2] === l) ? '<span class="xg-reward">' + t("Баннер и эмблема", "Banner & emblem") + "</span>" : ""}${u === mine() ? btn("title", st.title === l || (!st.title && l === lvl) ? "✓ " + t("Выбран", "Equipped") : t("Выбрать титул", "Use title"), "xt-link", 'data-id="' + l + '"') : ""}</div></article>`,
    ).join("")}</div>`;
  }
  function catalog(u) {
    const choices = (k, l) =>
      `<select aria-label="${l[0][1]}" data-control="${k}">${l.map(([x, n]) => option(x, n, ui[k])).join("")}</select>`;
    return `<div class="xt-filters"><input type="search" id="xt-query" autocomplete="off" value="${H(ui.q)}" placeholder="${t("Найти достижение или серию…", "Find an achievement or franchise…")}">
 ${choices("cat", [[-1, t("Все категории", "All categories")], ...P.categories.map((c, i) => [i, L(c) + " · " + [...u.awards.values()].filter((x) => x.a.cat === i && x.earned).length + "/" + P.defs.filter((a) => a.cat === i).length])])}
 ${choices("filter", [
   ["all", t("Все статусы", "All states")],
   ["earned", t("Получены", "Unlocked")],
   ["near", t("В процессе", "In progress")],
   ["locked", t("Закрыты", "Locked")],
 ])}
 ${choices("rarity", [["", t("Все редкости", "All rarities")], ...P.RARITIES.map((r, i) => [r, L(P.rarities[i])])])}
 ${choices("sort", [
   ["progress", t("Ближе к цели", "Closest first")],
   ["group", t("По категориям", "By category")],
   ["xp", t("Больше XP", "Most XP")],
   ["name", t("По названию", "By name")],
 ])}</div>
 <div id="xt-results"></div>`;
  }
  function fillCards() {
    const el = $("xt-results"),
      u = focused();
    if (!el || !u) return;
    const frac = (x) =>
      secret(x.a)
        ? 0
        : x.earned
          ? -1
          : (x.progress ?? Math.min(0.999, x.v / x.a.target));
    const q = ui.q.trim().toLowerCase();
    let a = [...u.awards.values()].filter(
      (x) =>
        (ui.cat < 0 || x.a.cat === +ui.cat) &&
        (!ui.rarity || rarity(x.a) === ui.rarity) &&
        (ui.filter === "all" ||
          (ui.filter === "earned"
            ? x.earned
            : ui.filter === "locked"
              ? !x.earned
              : frac(x) > 0)) &&
        (secret(x.a) ? name(x.a) : x.a.n + " " + x.a.d)
          .toLowerCase()
          .includes(q),
    );
    if (ui.sort === "progress") a.sort((x, y) => frac(y) - frac(x));
    if (ui.sort === "xp")
      a.sort(
        (x, y) =>
          (secret(y.a) ? 0 : P.xpAt(y.a)) - (secret(x.a) ? 0 : P.xpAt(x.a)),
      );
    if (ui.sort === "name")
      a.sort((x, y) => name(x.a).localeCompare(name(y.a), siteLanguage));
    const pins = new Set(style(u).pins);
    const earned = a.filter((x) => x.earned),
      locked = a.filter((x) => !x.earned);
    function shelf(rows, done) {
      if (!rows.length) return "";
      const jump =
        done && locked.length
          ? btn(
              "jump",
              t("К закрытым ↓", "Jump to locked ↓"),
              "xt-link",
              'data-id="locked"',
            )
          : !done && earned.length
            ? btn(
                "jump",
                t("К полученным ↑", "Jump to unlocked ↑"),
                "xt-link",
                'data-id="earned"',
              )
            : "";
      return `<section class="xg-shelf" id="xg-${done ? "earned" : "locked"}"><div class="xt-row"><h3 tabindex="-1">${T.icon(done ? "cup" : "lock")} ${done ? t("Полученные", "Unlocked") : t("Ещё не получены", "Locked")} <span>${rows.length}</span></h3>${jump}</div><div class="xt-grid">${rows.map((x) => card(x, pins)).join("")}</div></section>`;
    }
    el.innerHTML = `<div class="xt-row xt-summary"><span>${t("Найдено", "Results")} · ${a.length}</span>${btn("clear", t("Сбросить фильтры", "Reset filters"), "xt-link")}</div>${shelf(earned, true)}${shelf(locked, false)}${!a.length ? '<div class="xt-empty">' + t("Нет совпадений", "No matches") + "</div>" : ""}`;
  }
  function card(x, pins) {
    const a = x.a,
      hidden = secret(a),
      pin = pins.has(a.id);
    return btn(
      "info",
      `<span class="xt-row xt-meta"><span>${rName(a)}</span><b>${hidden ? "?" : P.xpAt(a)} XP</b></span>
 <span class="xt-body">${T.badge(a, hidden)}<span><strong>${H(name(a))}${pin ? " ◆" : ""}</strong><span class="xt-desc">${H(detail(a))}</span></span></span>
 <span class="xt-row xt-counter"><span>${L(P.categories[a.cat])}</span><b>${x.earned ? "✓ " + t("Получено", "Unlocked") : hidden ? "•••" : x.blocked && x.v >= a.target ? H(x.stat) : Math.min(a.target, x.v) + " / " + a.target}</b></span>
 ${bar(hidden && !x.earned ? 0 : (x.progress ?? x.v / a.target), 1)}`,
      "xt-card xt-" + rarity(a) + (x.earned ? " xt-earned" : " xg-locked"),
      'data-id="' + a.id + '"',
    );
  }

  function titlesList(items) {
    return items
      .slice(0, 75)
      .map(
        (x) =>
          `<div class="xt-evidence">${cover(x.g)}<span><b>${H(nameOf(x.g))}</b><span class="xt-desc">${x.points ? x.points.map((p, i) => H(x.names[i]) + " " + (p / 10).toFixed(1)).join(" · ") : H(x.g.year || "") + " · " + score(x.g)}</span></span></div>`,
      )
      .join("");
  }
  function info(id, uid) {
    const u = user(uid) || focused(),
      x = u.awards.get(id);
    if (!x) return;
    const { a, earned } = x,
      hidden = secret(a),
      pins = style(u).pins;
    const date = model.feed.find((e) => e.user === u.id && e.aid === id)?.ts;
    const items = x.items || [];
    dialog(`<section class="xt-focus xt-${rarity(a)} ${earned ? "" : "xg-locked"}">${T.badge(a, hidden)}
 <div class="xt-label">${H(u.name)} · ${rName(a)} · ${hidden ? "?" : P.xpAt(a)} XP</div>
 <h2>${H(name(a))}</h2><p>${H(detail(a))}</p>
 ${!hidden ? bar(x.progress ?? x.v / a.target, 1) + "<p>" + Math.min(x.v, a.target) + " / " + a.target + (earned ? " · ✓ " + (date ? when(date) : t("Получено", "Unlocked")) : "") + "</p>" : ""}
 ${x.stat && !hidden ? '<p class="xt-small">' + (x.blocked ? t("Пока не выполнено · ", "Not met yet · ") : "") + H(x.stat) + "</p>" : ""}
 ${earned && u === mine() ? btn("pin", pins.includes(id) ? t("Открепить", "Unpin") : t("На витрину", "Pin to showcase") + " · " + pins.length + "/3", "xt-primary", 'data-id="' + id + '"') : ""}
 </section>${!hidden && items.length ? '<div class="xt-label">' + t("В зачёте", "Contributors") + " · " + items.length + "</div>" + titlesList(items) + (items.length > 75 ? "<p>" + t("Показаны первые 75", "Showing the first 75") + "</p>" : "") : ""}`);
  }

  function customize() {
    const u = mine(),
      p = style(u),
      lvl = u.rank[2];
    const group = (label, rows, kind) => {
      const isBanner = kind === "banner";
      return `<div class="xg-group"><h3>${label} <span>${rows.filter((row) => unlocked(u, row)).length} / ${rows.length}</span></h3><div class="xg-${kind}-choices">${rows
        .map((row) => {
          const [k, n, gate] = row,
            open = unlocked(u, row);
          const text = !open && typeof gate === "number" ? "?" : L(n);
          const hint = cosmeticHint(row);
          const shape = !open
            ? '<span class="xg-mystery">?</span>'
            : isBanner
              ? k === "off"
                ? '<span class="xg-none">∅</span>'
                : art(k)
              : k === "initial"
                ? H(Array.from(u.name)[0]?.toUpperCase())
                : T.icon(k);
          const caption =
            (open ? "" : t("Закрыто · ", "Locked · ")) +
            text +
            (hint ? " · " + hint : "");
          return `<button type="button" data-look="${kind}" value="${k}" aria-pressed="${p[kind] === k}" ${open ? "" : "disabled"} title="${H(caption)}" aria-label="${H(caption)}"><span class="xg-thumb">${shape}</span><span class="xg-caption">${H(text)}${!open ? "<small>" + H(hint) + "</small>" : ""}</span></button>`;
        })
        .join("")}</div></div>`;
    };
    const d = dialog(
      `<h2>${t("Оформление профиля", "Profile style")}</h2>
    <div id="xg-sample" class="xg-pass"></div>
    <div class="xg-controls">
      <label>${t("Титул", "Title")}<select id="xt-title">${option(0, t("По уровню", "Follow level"), p.title)}${P.RANKS.slice(
        0,
        lvl,
      )
        .map(([, n, i]) => option(i, i + " · " + L(n), p.title))
        .join("")}</select></label>
      <label>${t("Рамка", "Frame")}<select id="xt-frame">${option(0, t("По уровню", "Follow level"), p.frame)}${T.stages
        .slice(0, T.stage(lvl))
        .map((n, i) => option(i + 1, L(n), p.frame))
        .join("")}</select></label>
    </div>
    <div class="xg-switch"><button type="button" data-mode="banner" aria-pressed="true">${t("Баннеры", "Banners")}</button><button type="button" data-mode="emblem" aria-pressed="false">${t("Эмблемы", "Emblems")}</button><button type="button" class="xg-off" data-look="banner" value="off" aria-pressed="${p.banner === "off"}">${L(banners[0][1])}</button></div>
    <div class="xg-picker">
     <div data-options="banner">${group("XGAMEINDEX", banners.slice(1, 7), "banner")}${group(t("Игры и достижения", "Games & achievements"), banners.slice(7, 13), "banner")}${group(t("Уровни", "Levels"), banners.slice(13), "banner")}</div>
     <div data-options="emblem" hidden>${group(t("Базовые", "Starter emblems"), emblems.slice(0, 7), "emblem")}${group(t("За достижения", "From achievements"), emblems.slice(7, 17), "emblem")}${group(t("За уровни", "From levels"), emblems.slice(17), "emblem")}</div>
    </div><div class="xg-actions"><span id="xg-status" role="status"></span>${btn("close", t("Отмена", "Cancel"))}${btn("applyStyle", t("Сохранить", "Save"), "xt-primary")}</div>`,
      "xg-custom",
    );
    const update = () => {
      p.title = +$("xt-title").value;
      p.frame = +$("xt-frame").value;
      $("xg-sample").innerHTML = signature(u, p, true);
      $("xg-sample").classList.toggle("xg-plain", p.banner === "off");
    };
    $("xt-title").onchange = $("xt-frame").onchange = update;
    d.querySelectorAll("[data-mode]").forEach(
      (button) =>
        (button.onclick = () => {
          d.querySelectorAll("[data-mode]").forEach((el) =>
            el.setAttribute("aria-pressed", el === button),
          );
          d.querySelectorAll("[data-options]").forEach(
            (el) => (el.hidden = el.dataset.options !== button.dataset.mode),
          );
          d.querySelector(".xg-off").hidden = button.dataset.mode !== "banner";
          d.querySelector(".xg-picker").scrollTop = 0;
        }),
    );
    d.querySelectorAll("[data-look]").forEach(
      (button) =>
        (button.onclick = () => {
          const field = button.dataset.look;
          p[field] = button.value;
          d.querySelectorAll('[data-look="' + field + '"]').forEach((el) =>
            el.setAttribute("aria-pressed", el === button),
          );
          update();
        }),
    );
    update();
  }

  // Account privacy must remain available even when the shared timeline fails.
  let privacyQueue = Promise.resolve();
  function requestPrivacy(d, requested=null) {
    const input=d.querySelector("[data-privacy]"), msg=d.querySelector("[data-privacy-message]");
    const retry=d.querySelector("[data-privacy-retry]"), session=epoch;
    const writing=requested!==null;
    input.disabled=true;
    input.indeterminate=!writing;
    retry.hidden=true;
    msg.textContent=writing?t("Сохраняем…","Saving…"):t("Проверяем настройку…","Checking setting…");
    const run=async()=>{
      if(session!==epoch)return;
      try {
        const {data:value,error}=await db.rpc("xgi_feed_privacy",{requested});
        if(session!==epoch)return;
        if(error)throw error;
        if(typeof value!=="boolean" || (writing && value!==requested))throw Error("Unconfirmed");
        input.indeterminate=false;
        input.checked=value;
        input.disabled=false;
        const label=value?t("Активность скрыта","Activity hidden"):t("Активность видна","Activity visible");
        msg.textContent=label;
        if(writing && !msg.isConnected)toast(label);
        const self=me();
        if(self && self.feedPrivate!==value){
          self.feedPrivate=value;
          if(value && model){
            ui.talk=null;
            model.feed=model.feed.filter(e=>e.user!==self.id);
            data.social=(data.social||[]).filter(x=>x.user!==self.id);
            if(onPage())draw();
          }
          data.rev="";
        }
        if(writing || local || syncError)sync();
      }catch(err){
        if(session!==epoch)return;
        input.indeterminate=true;
        input.disabled=true;
        retry.hidden=false;
        const code=String(err?.code||"").slice(0,20);
        msg.textContent=code==="PGRST202"?
          t("Сервер пока не поддерживает настройку. Нужен SQL 3.2.5.","Server update required. Apply SQL 3.2.5."):
          t("Статус не подтверждён. Проверьте подключение и повторите.","Status unconfirmed. Check your connection and retry.")+(code?" ("+code+")":"");
        if(writing&&!msg.isConnected)toast(msg.textContent);
      }
    };
    privacyQueue=privacyQueue.then(run,run);
  }
  function settings() {
    const boxes = [
      ["alerts", t("Уведомления о достижениях", "Unlock notifications"), true],
      ["sound", t("Звук уведомлений", "Notification sound"), false],
      ["motion", t("Эффекты значков и рамок", "Badge and frame effects"), true],
    ];
    const d = dialog(`<h2>${t("Достижения и XP", "Achievements & XP")}</h2>
 <label class="xt-checkbox"><input type="checkbox" data-privacy disabled>${t("Скрыть мою активность в ленте","Hide my activity in the feed")}</label>
 <div data-privacy-message role="status" aria-live="polite"></div><button type="button" hidden data-privacy-retry>${t("Повторить","Retry")}</button>
 <p>${t("Старые записи, комментарии и реакции скроются до отключения режима. Новые события за это время останутся скрытыми. Библиотека и профиль останутся видны.","Past posts, comments and reactions are hidden until you turn this off. Activity during this period stays hidden. Your library and profile remain visible.")}</p>
 ${boxes.map(([k, n, v]) => '<label class="xt-checkbox"><input type="checkbox" data-pref="' + k + '" ' + (read(k, v) ? "checked" : "") + ">" + n + "</label>").join("")}
 <p>${t("Уровни зависят от действующих наград. Через 5 минут после правки условия проверяются заново. Потеря награды снимает её с витрины и уменьшает XP.", "Levels depend on current awards. Conditions are checked 5 minutes after an edit. Losing an award removes it from your showcase and reduces XP.")}</p>
 <div class="xt-matrix">${P.RARITIES.map((k, i) => '<span class="xt-' + k + '">' + L(P.rarities[i]) + " · " + P.XP[k] + " XP</span>").join("")}</div>
 <p>${t("Сравнения идут в десятых. Для разных игровых шкал переводим критерии в систему с коэффициентами. Если критериев не хватает, используем итоговую оценку. Сходство равно 100% минус средний разрыв по стобалльной шкале.", "We compare in tenths. Mixed game scales use the coefficient-based converter when all criteria are available, otherwise the final score. Similarity is 100% minus the mean gap out of 100.")}</p>
 <p>${t("Основные критерии — сюжет, геймплей, визуал и аудио. Максимум впечатления и эндгейма — S или корона, на десятибалльной шкале — 10.", "Core scores cover story, gameplay, visuals and audio. Max impression and endgame mean S or crown, or 10 on a ten-point scale.")}</p>
 `);
    d.querySelector("[data-privacy-retry]").onclick=()=>requestPrivacy(d);
    requestPrivacy(d);
    d.onchange = (e) => {
      if(e.target.matches("[data-privacy]")){
        requestPrivacy(d,e.target.checked);
        return;
      }
      const k = e.target.dataset.pref;
      if (!k) return;
      store(k, e.target.checked);
      motion();
      if (k === "sound" && e.target.checked) effect();
    };
  }
  function motion() {
    document.body.classList.toggle("xt-static", !read("motion", true));
  }
  const actions = () => ({
    add: t("В библиотеке", "Added"),
    rate: t("Оценка", "Rated"),
    rerate: t("Новая оценка", "Re-rated"),
    watch: t("Просмотр / прохождение", "Watched / played"),
    again: t("Повтор", "Revisited"),
    award: t("Достижение", "Achievement"),
    level: t("Уровень", "Level"),
  });
  function mediaText(e) {
    const { g, prev, kinds } = e,
      film = g.kind === "film",
      v = score(g),
      items = [];
    if (kinds.includes("add")) items.push(t("Добавлено", "Added"));
    if (kinds.includes("rate")) items.push(t("Оценка ", "Rated ") + v);
    if (kinds.includes("rerate")) items.push(score(prev) + " → " + v);
    if (kinds.includes("watch"))
      items.push(film ? t("Просмотр", "Watched") : t("Прохождение", "Played"));
    if (kinds.includes("again"))
      items.push(
        (film
          ? t("Пересмотр", "Rewatched")
          : t("Повторное прохождение", "Replayed")) +
          (g.runs ? " ×" + Number(g.runs) : ""),
      );
    return items.join(" · ");
  }
  function feed() {
    const rows = model.feed.filter(
      (e) =>
        (!ui.author || e.user === ui.author) &&
        (!ui.type || e.what === ui.type || e.kinds?.includes(ui.type)),
    );
    return `<div class="xt-row xt-toolbar"><div class="xt-row">
 <select data-control="author" aria-label="${t("Автор", "Author")}">${option(0, t("Все участники", "Everyone"), ui.author)}${data.people.filter(p=>!p.feedPrivate).map((p) => option(p.id, p.name, ui.author)).join("")}</select>
 <select data-control="type" aria-label="${t("Событие", "Event")}">${option("", t("Все события", "All activity"), ui.type)}${Object.entries(
   actions(),
 )
   .map(([k, v]) => option(k, v, ui.type))
   .join("")}</select></div>
 <div class="xt-row">${unread() ? btn("read", t("Прочитано", "Mark as read") + pill(unread())) : ""}${btn("refresh", "↻ " + t("Обновить", "Refresh"))}</div></div>
 <div class="xt-feed-layout"><div class="xt-posts">${rows.length ? rows.slice(0, ui.limit).map(post).join("") : '<div class="xt-empty">' + T.icon("feed") + "<h3>" + t("Пока нет событий", "No activity yet") + "</h3>" + t("Новые оценки, просмотры и награды появятся здесь после подтверждения. Старые библиотеки уже учтены в профиле.", "New ratings, watches and awards will appear after confirmation. Existing libraries already count towards your profile.") + "</div>"}
 ${rows.length > ui.limit ? btn("more", t("Показать ещё", "Show more"), "xt-more") : ""}</div>
 <div class="xt-board"><div class="xt-label">${t("Участники", "Members")}</div>${[
   ...model.result.filter(u=>!who(u.id)?.feedPrivate),
 ]
   .sort((a, b) => b.xp - a.xp)
   .map((u) =>
     btn(
       "profile",
       avatar(u) +
         "<span><strong>" +
         H(u.name) +
         '</strong><span class="xt-desc">' +
         H(userTitle(u)) +
         "</span><b>" +
         u.xp +
         " XP</b></span>",
       "xt-person",
       'data-id="' + u.id + '"',
     ),
   )
   .join("")}</div></div>`;
  }
  function post(e) {
    const u = user(e.user),
      a = P.byId.get(e.aid),
      entries = data.social.filter((x) => x.event === e.id),
      notes = entries.filter((x) => x.body),
      readAt = Date.parse(me().seen) || 0;
    const fresh =
      e.ts > readAt ||
      entries.some((x) => x.user !== me().id && Date.parse(x.at) > readAt);
    let body;
    if (a)
      body = btn(
        "eventInfo",
        T.badge(a, secret(a)) +
          '<span><span class="xt-label">' +
          rName(a) +
          (secret(a) ? "" : " · +" + P.xpAt(a) + " XP") +
          "</span><strong>" +
          H(name(a)) +
          '</strong><span class="xt-desc">' +
          H(detail(a)) +
          "</span></span>",
        "xt-item xt-" + rarity(a),
      );
    else if (e.g)
      body = btn(
        "media",
        cover(e.g) +
          '<span><span class="xt-label">' +
          (e.g.kind !== "film"
            ? t("Игра", "Game")
            : e.g.type === "tv"
              ? t("Сериал", "TV series")
              : t("Фильм", "Movie")) +
          " · " +
          H(e.g.year || "") +
          "</span><strong>" +
          H(nameOf(e.g)) +
          '</strong><span class="xt-value">' +
          H(mediaText(e)) +
          "</span></span>",
        "xt-item",
      );
    else
      body = btn(
        "profile",
        T.frame(e.lvl, T.stage(e.lvl), u.name, style(u).emblem) +
          '<span><span class="xt-label">' +
          t("Новый уровень ", "New level ") +
          e.lvl +
          "</span><strong>" +
          H(L(P.RANKS[e.lvl - 1][1])) +
          "</strong>" +
          (T.stage(e.lvl) > T.stage(e.from)
            ? t("Новая рамка · ", "New frame · ") +
              L(T.stages[T.stage(e.lvl) - 1])
            : "") +
          "</span>",
        "xt-item",
        'data-id="' + u.id + '"',
      );
    return `<article class="xt-post ${fresh ? "xt-fresh" : ""}" data-event="${H(e.id)}"><div class="xt-row">${btn("profile", avatar(u) + "<strong>" + H(u.name) + "</strong>", "xt-who", 'data-id="' + u.id + '"')}<time>${when(e.ts)}</time></div>${body}
 <div class="xt-row xt-social"><div>${(me().feedPrivate?[]:reactions)
   .map((v, i) => {
     const group = entries.filter((x) => x.emoji === v);
     return btn(
       "react",
       v + (group.length ? " " + group.length : ""),
       group.some((x) => x.user === me().id) ? "xt-on" : "",
       'data-id="' +
         i +
         '" title="' +
         H(group.map((x) => who(x.user)?.name).join(", ") || v) +
         '"',
     );
   })
   .join(
     "",
   )}</div>${me().feedPrivate&&!notes.length?"":btn("talk", (me().feedPrivate?t("Комментарии","Comments"):t("Ответить","Reply")) + pill(notes.length), "xt-link")}</div>
 ${notes.length || ui.talk === e.id ? '<div class="xt-notes">' + (ui.talk === e.id ? notes : notes.slice(-2)).map((x) => "<div><b>" + mark(who(x.user)?.name || "", x.user === me().id) + H(who(x.user)?.name) + "</b> " + H(x.body) + (x.user === me().id ? btn("delete", "×", "xt-link", 'data-id="' + x.id + '" aria-label="' + t("Удалить", "Delete") + '"') : "") + "</div>").join("") + "</div>" : ""}
 ${!me().feedPrivate && ui.talk === e.id ? '<div class="xt-row"><input id="xt-comment" autocomplete="off" maxlength="500" placeholder="' + t("Комментарий…", "Comment…") + '">' + btn("send", t("Отправить", "Send"), "xt-primary") + "</div>" : ""}</article>`;
  }
  function media(e) {
    const g = e.g,
      x = P.facts(g),
      rows = x.film
        ? []
        : [
            t("Геймплей", "Gameplay"),
            t("Аудио", "Audio"),
            t("Визуал", "Visuals"),
            t("Сюжет", "Story"),
          ].map((label, i) => label + " · " + (x.core[i] || "—"));
    dialog(`<div class="xt-item">${cover(g)}<div><div class="xt-label">${H(user(e.user).name)} · ${H(g.year)}</div><h2>${H(nameOf(g))}</h2>${H(mediaText(e))}</div></div>
 <p>${H(parts(g.genre).map(genreLabel).join(" · "))}</p><p>${H(g.studio)}</p><div class="xt-matrix">${rows.map((v) => "<span>" + H(v) + "</span>").join("")}</div>
 <p>${t("Оценка на момент события", "Rating at the time")} · ${score(g)}</p>${g.last ? "<p>" + t("Последняя дата", "Last date") + " · " + H(g.last) + "</p>" : ""}`);
  }

  function movieKey(g) {
    return {
      name: String(
        g.english?.name || g.original_title || g.sourceTitle || g.name || "",
      )
        .trim()
        .slice(0, 200),
      year: +g.year,
    };
  }
  function pendingMovies() {
    return films.filter(
      (g) =>
        g.type !== "tv" &&
        !String(g.studio || "").trim() &&
        movieKey(g).name &&
        +g.year >= 1870 &&
        +g.year <= 2100,
    );
  }
  function studios() {
    if (peerActive || !writeAllowed()) return;
    if (!ai)
      ai = {
        owner: reportUser,
        rows: new Map(),
        stop: false,
        running: false,
        status: "",
      };
    const left = pendingMovies().filter((g) => !ai.rows.has(g.id)).length;
    const ready = [...ai.rows.values()];
    const d = dialog(
      `<div class="xt-label">XGAMEINDEX / AI</div><h2>${t("Киностудии с ИИ", "AI movie studios")}</h2>
 <p>${t("Отправляются только название и год фильмов без студии. До 5 фильмов за запрос. Используется лимит классификации. Перед применением проверьте названия компаний.", "Only the title and year of movies without a studio are sent. Up to 5 titles per request, using the classification quota. Check the companies before applying.")}</p>
 <div class="xt-row"><b>${t("Осталось", "Remaining")} · ${left}</b><div class="xt-row">${ai.running ? btn("stopAI", t("Остановить", "Stop")) : left ? btn("ask5", t("Первые 5", "Next 5")) + btn("askAll", t("Загрузить все", "Fetch all"), "xt-primary") : ""}</div></div>
 <p class="xt-small" role="status">${H(ai.status)}</p>
 ${ready.length ? '<div class="xt-row">' + btn("checkAI", t("Отметить уверенные", "Select confident")) + btn("uncheckAI", t("Снять все", "Clear selection")) + btn("retryAI", t("Повторить пустые", "Retry missing")) + "</div>" : ""}
 <div class="xt-studios">${ready
   .map(
     (
       row,
       i,
     ) => `<div class="xt-studio" data-row="${i}"><input aria-label="${t("Применить", "Apply")}" type="checkbox" ${row.use ? "checked" : ""}><div><b>${H(row.name)} (${row.year})</b>
 <span>${row.confident ? "" : t(" · проверить", " · review")}</span><input type="text" maxlength="480" value="${H(row.studio)}" placeholder="${t("Указать студию вручную", "Enter a studio manually")}"></div></div>`,
   )
   .join("")}</div>
 ${ready.length ? '<div class="xt-row xt-ai-foot">' + btn("exportAI", t("Выгрузить JSON", "Export JSON")) + btn("applyAI", t("Применить выбранные", "Apply selected"), "xt-primary", ai.running ? "disabled" : "") + "</div>" : ""}`,
      "xt-wide",
    );
    d.oninput = (e) => {
      const el = e.target,
        row = ready[+el.closest("[data-row]")?.dataset.row];
      if (!row) return;
      if (el.type === "checkbox") row.use = el.checked;
      else {
        row.studio = el.value;
        row.use = !!row.studio.trim();
        el.closest("[data-row]").querySelector("input").checked = row.use;
      }
    };
  }
  async function askAI(all) {
    const q = ai;
    if (!q || q.running || peerActive || !writeAllowed()) return;
    q.running = true;
    q.stop = false;
    q.status = t("Запрашиваю данные…", "Requesting data…");
    const list = pendingMovies()
      .filter((g) => !q.rows.has(g.id))
      .slice(0, all ? Infinity : 5);
    studios();
    try {
      for (let i = 0; i < list.length && !q.stop && q === ai; i += 5) {
        const group = list.slice(i, i + 5),
          items = group.map(movieKey);
        const { data: d, error } = await db.functions.invoke("ai-proxy", {
          body: { action: "studios_v3", items },
        });
        if (q !== ai || q.owner !== reportUser) return;
        if (error || !d?.ok || !Array.isArray(d.results))
          throw Error(
            t(
              "Проверьте подключение и версию ai-proxy 3.0.",
              "Check your connection and ai-proxy 3.0 deployment.",
            ),
          );
        for (const [i, g] of group.entries()) {
          const { name, year } = items[i];
          const rows = d.results.filter(
            (v) => v?.index === i && v.name === name && v.year === year,
          );
          if (!rows.length && d.blocked) continue;
          const row = rows.length === 1 ? rows[0] : null;
          const studio = Array.isArray(row?.studios)
            ? row.studios
                .filter((s) => typeof s === "string")
                .join(", ")
                .slice(0, 480)
            : "";
          q.rows.set(g.id, {
            id: g.id,
            name,
            year,
            studio,
            confident: !!studio && row?.confident === true,
            use: false,
          });
        }
        if (d.blocked) {
          q.status = aiErrorMessage(d.blocked);
          break;
        }
        q.status =
          t("Обработано ", "Processed ") +
          Math.min(i + 5, list.length) +
          " / " +
          list.length;
        if (panel?.querySelector(".xt-studios")) {
          const p = panel.querySelector("[role=status]");
          if (p) p.textContent = q.status;
        }
        if (i + 5 < list.length) await new Promise((r) => setTimeout(r, 650));
      }
    } catch (e) {
      q.status = e.message;
    } finally {
      q.running = false;
      if (q === ai && panel?.querySelector(".xt-studios")) studios();
    }
  }
  async function applyAI() {
    if (
      !ai ||
      ai.running ||
      ai.owner !== reportUser ||
      !writeAllowed() ||
      busy ||
      peerActive
    )
      return;
    const selected = [];
    for (const g of pendingMovies()) {
      const x = ai.rows.get(g.id),
        m = movieKey(g);
      if (x?.use && x.studio.trim() && x.name === m.name && x.year === m.year)
        selected.push([g, x]);
    }
    if (!selected.length) {
      ai.status = t("Отметьте подходящие студии.", "Select studios to apply.");
      studios();
      return;
    }
    const q = ai;
    for (const [g, x] of selected) g.studio = x.studio.trim();
    const ok = await save();
    if (q !== ai) return;
    if (ok) {
      for (const [, x] of selected) ai.rows.delete(x.id);
      ai.status = t("Сохранено · ", "Saved · ") + selected.length;
    } else {
      ai.status = t("Сохранение не подтверждено.", "Save was not confirmed.");
    }
    studios();
  }
  function change(e) {
    const k = e.target.dataset.control;
    if (!k) return;
    ui[k] = ["person", "author", "cat"].includes(k)
      ? Number(e.target.value)
      : e.target.value;
    ui.limit = 36;
    draw();
    window.xgiNav?.visit(k==="person");
  }
  async function updateStyle(p) {
    const ok = await sync({ op: "profile", ...style(mine()), ...p });
    if (ok) {close(); if(local) saved();}
  }
  async function dispatch(e) {
    const b = e.target.closest("button[data-x]");
    if (!b || b.disabled) return;
    const k = b.dataset.x,
      id = b.dataset.id,
      ev = model?.feed.find(
        (x) => x.id === b.closest("[data-event]")?.dataset.event,
      );
    const u = mine(),
      p = u && style(u);
    if (k === "close") {
      close();
      return;
    }
    if (k === "refresh") return sync();
    if (!u) return;
    switch (k) {
      case "settings":
        return settings();
      case "customize":
        return customize();
      case "applyStyle": {
        const pick = (k) =>
          panel.querySelector('[data-look="' + k + '"][aria-pressed="true"]')
            .value;
        const next = {
          title: +$("xt-title").value,
          frame: +$("xt-frame").value,
          banner: pick("banner"),
          emblem: pick("emblem"),
        };
        if (
          allowed(banners, next.banner, u) !== next.banner ||
          allowed(emblems, next.emblem, u) !== next.emblem ||
          next.title > u.rank[2] ||
          next.frame > T.stage(u.rank[2])
        ) {
          $("xg-status").textContent = t(
            "Условия изменились. Выберите доступный вариант.",
            "Unlocks changed. Choose an available option.",
          );
          return;
        }
        b.disabled = true;
        await updateStyle(next);
        b.disabled = false;
        if (b.isConnected && $("xg-status"))
          $("xg-status").textContent = t(
            "Не удалось сохранить. Повторите позже.",
            "Could not save. Please retry.",
          );
        return;
      }
      case "libAward":
        return info(id, +b.dataset.owner);
      case "jump": {
        const target = $("xg-" + id);
        target?.querySelector("h3").focus({ preventScroll: true });
        target?.scrollIntoView({ block: "start" });
        return;
      }
      case "title":
        return updateStyle({ title: +id });
      case "info":
        return info(id);
      case "eventInfo":
        return info(ev.aid, ev.user);
      case "media":
        return media(ev);
      case "pinHelp":
        ui.filter = "earned";
        ui.tab = "catalog";
        ui.cat = -1;
        ui.q = ui.rarity = "";
        draw();
        toast(
          t(
            "Откройте награду и нажмите «На витрину».",
            "Open an award and select Pin to showcase.",
          ),
        );
        return;
      case "pin": {
        if (!u.awards.get(id)?.earned) return;
        if (p.pins.includes(id))
          return updateStyle({ pins: p.pins.filter((v) => v !== id) });
        if (p.pins.length >= 3) {
          dialog(
            "<h2>" +
              t("Что заменить?", "Which pin to replace?") +
              "</h2>" +
              p.pins
                .map((key, i) =>
                  btn(
                    "replace",
                    H(name(P.byId.get(key))),
                    "xt-more",
                    'data-id="' + id + '" data-pos="' + i + '"',
                  ),
                )
                .join(""),
          );
          return;
        }
        return updateStyle({ pins: p.pins.concat(id) });
      }
      case "replace":
        p.pins[+b.dataset.pos] = id;
        return updateStyle({ pins: p.pins });
      case "profile":
        if (busy) return;
        ui = { ...initial(), person: +id };
        page = HUB;
        render();
        window.scrollTo(0, 0);
        return;
      case "tab":
        ui.tab = id;
        draw();
        window.xgiNav?.visit();
        return;
      case "more":
        ui.limit += 36;
        draw();
        return;
      case "clear":
        ui = { ...initial(), person: ui.person };
        draw();
        return;
      case "read":
        return sync({ op: "read", until: data.now });
      case "talk":
        ui.talk = ui.talk === ev.id ? "" : ev.id;
        draw();
        $("xt-comment")?.focus();
        return;
      case "send": {
        const body = $("xt-comment")?.value.trim();
        if (!body) return;
        b.disabled = true;
        const ok = await sync({ op: "comment", event: ev.id, body });
        b.disabled = false;
        if (ok && ui.talk === ev.id && $("xt-comment")?.value.trim() === body)
          $("xt-comment").value = "";
        return;
      }
      case "delete":
        return sync({ op: "delete", id: +id });
      case "react": {
        const emoji = reactions[+id],
          active = data.social.some(
            (x) => x.event === ev.id && x.user === me().id && x.emoji === emoji,
          );
        return sync({ op: "react", event: ev.id, emoji: active ? "" : emoji });
      }
      case "studios":
        return studios();
      case "askAll":
      case "ask5":
        return askAI(k === "askAll");
      case "stopAI":
        ai.stop = true;
        return;
      case "retryAI":
        for (const [id, x] of ai.rows) if (!x.studio.trim()) ai.rows.delete(id);
        return studios();
      case "checkAI":
      case "uncheckAI":
        for (const x of ai.rows.values())
          x.use = k === "checkAI" && x.confident && !!x.studio.trim();
        return studios();
      case "applyAI":
        return applyAI();
      case "exportAI": {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(
          new Blob(
            [
              JSON.stringify(
                [...ai.rows.values()].map(
                  ({ name, year, studio, confident }) => ({
                    name,
                    year,
                    studio,
                    confident,
                  }),
                ),
                null,
                2,
              ),
            ],
            { type: "application/json" },
          ),
        );
        a.download = "movie-studios.json";
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 30000);
        return;
      }
    }
  }
  const boot = () => {
    motion();
    mount();
    if (confirmedLibrary && !data) saved();
  };
  boot();
  function navigation(){return onPage()?{...ui}:null}
  function restoreNavigation(state){ui={...state}}
  return { studios, settings, saved, peers, route, reset, decorateTab, mark, navigation, restoreNavigation };
})();
