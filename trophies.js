/* Inline ornaments, no font packs, background animation loops or media downloads. */
const XTrophies = (() => {
  const paths = {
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
  function frame(level, st, name) {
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
    return `<span class="xt-frame xt-stage-${i}" style="--gem:${h};--spark:${accent}"><svg viewBox="0 0 160 160" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round"><circle cx="80" cy="80" r="51" fill="#0e1420" stroke-width="3"/><circle cx="80" cy="80" r="57" stroke-dasharray="${i >= 8 ? "28 2" : "3 5"}" stroke-width="${1 + i * 0.18}"/>${i > 1 ? petals : ""}${sides}<g transform="translate(160 0) scale(-1 1)">${sides}</g>${crown}<circle cx="80" cy="80" r="46" stroke-opacity=".55"/><path d="M40 123 56 127 80 120 104 127 120 123 102 143 80 152 58 143Z" fill="#121b29" stroke-width="2"/></svg><b>${esc((name || "?").trim().slice(0, 1).toUpperCase())}</b><strong>${level}</strong></span>`;
  }
  function badge(a, hidden = false) {
    return `<span class="xt-badge" aria-hidden="true"><svg viewBox="0 0 72 78" fill="none" class="xt-plate"><path d="M36 2 68 17V52L57 65 36 76 15 65 4 52V17Z" fill="currentColor" opacity=".12"/><path d="M36 2 68 17V52L57 65 36 76 15 65 4 52V17Z" stroke="currentColor" stroke-width="1.4"/><path d="M9 33V20L27 11M63 33V20L45 11M14 56 23 64M58 56 49 64" stroke="currentColor" opacity=".55" stroke-width="2"/><path d="M31 64l5-4 5 4-5 4Z" fill="currentColor"/></svg>${icon(hidden ? "lock" : a.ico)}</span>`;
  }
  return { badge, frame, stages, stage, icon };
})();
