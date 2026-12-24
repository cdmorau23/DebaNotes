"use strict";

// --- src/domain/labels.js ---
/** Default tag vocabulary and palette shared by BP note applications. */
const defaultLabelNames = {
  es: {
    idea: "Argumentos",
    respuesta: "Refutaciones",
    choque: "Clashes",
    definicion: "Encuadres",
    recomendacion: "Mejoras",
    duda: "Dudas",
    poi: "POIs"
  },
  en: {
    idea: "Arguments",
    respuesta: "Rebuttals",
    choque: "Clashes",
    definicion: "Framings",
    recomendacion: "Improvements",
    duda: "Questions",
    poi: "POIs"
  }
};
const defaultLabelEmojis = {
  idea: "💡",
  respuesta: "⚔️",
  choque: "⚡",
  definicion: "🖼️",
  recomendacion: "📈",
  duda: "❓",
  poi: "🔴"
};
const defaultLabelColors = {
  idea: "#deecfb",
  choque: "#ffe5c9",
  definicion: "#eae0fa",
  respuesta: "#f7d8dc",
  recomendacion: "#faedc6",
  duda: "#f8e0eb",
  poi: "#dbe9ee"
};

// --- src/domain/bp-debate.js ---
/** BP round catalog: teams, speaker roles, comparisons, and score descriptors. */
const teamNamesByLang = {
  AG: { es: "Alta de Gobierno", en: "Opening Government" },
  AO: { es: "Alta de Oposición", en: "Opening Opposition" },
  BG: { es: "Baja de Gobierno", en: "Closing Government" },
  BO: { es: "Baja de Oposición", en: "Closing Opposition" }
};
const teamDisplayCodes = {
  AG: { es: "AG", en: "OG" },
  AO: { es: "AO", en: "OO" },
  BG: { es: "BG", en: "CG" },
  BO: { es: "BO", en: "CO" }
};
const speakerDisplayCodes = {
  PM: { es: "PM", en: "PM" },
  LO: { es: "LO", en: "LO" },
  VPM: { es: "VPM", en: "DPM" },
  VLO: { es: "VLO", en: "DLO" },
  EG: { es: "EG", en: "MG" },
  EO: { es: "EO", en: "MO" },
  LG: { es: "LG", en: "GW" },
  "LátO": { es: "LátO", en: "OW" }
};
const speakerRolesByLang = {
  PM: { es: "Primera Ministra", en: "Prime Minister" },
  LO: { es: "Líder de Oposición", en: "Leader of Opposition" },
  VPM: { es: "Vice Primera Ministra", en: "Deputy Prime Minister" },
  VLO: { es: "Vice Lideresa de Oposición", en: "Deputy Leader of Opposition" },
  EG: { es: "Extensionista de Gobierno", en: "Member of Government" },
  EO: { es: "Extensionista de Oposición", en: "Member of Opposition" },
  LG: { es: "Látigo de Gobierno", en: "Government Whip" },
  "LátO": { es: "Látigo de Oposición", en: "Opposition Whip" }
};

const teams = {
  AG: { name: teamNamesByLang.AG.es, speakers: ["PM", "VPM"] },
  AO: { name: teamNamesByLang.AO.es, speakers: ["LO", "VLO"] },
  BG: { name: teamNamesByLang.BG.es, speakers: ["EG", "LG"] },
  BO: { name: teamNamesByLang.BO.es, speakers: ["EO", "LátO"] }
};

const speakers = [
  { id: "PM", team: "AG", role: speakerRolesByLang.PM.es },
  { id: "LO", team: "AO", role: speakerRolesByLang.LO.es },
  { id: "VPM", team: "AG", role: speakerRolesByLang.VPM.es },
  { id: "VLO", team: "AO", role: speakerRolesByLang.VLO.es },
  { id: "EG", team: "BG", role: speakerRolesByLang.EG.es },
  { id: "EO", team: "BO", role: speakerRolesByLang.EO.es },
  { id: "LG", team: "BG", role: speakerRolesByLang.LG.es },
  { id: "LátO", team: "BO", role: speakerRolesByLang["LátO"].es }
];

const comparisons = [
  ["AG", "AO"], ["AG", "BG"], ["BG", "AO"],
  ["AG", "BO"], ["AO", "BO"], ["BG", "BO"]
];
const defaultComparisons = comparisons.slice();
const comparisonNodes = { AG: [7, 7], AO: [33, 7], BG: [7, 25], BO: [33, 25] };

// Tabla de oradores: Manual CMUDE 2026, apéndice A, pp. 68–69 (ES) / WUDC Ottawa 2027 Edition (EN).
const scoreRangesByLang = {
  es: [
    [95, 100, [
      "Probablemente uno de los mejores discursos de debate presentado en la historia.",
      "Es increíblemente difícil pensar en respuestas satisfactorias para cualquiera de los argumentos presentados.",
      "Argumentos perfectos y totalmente convincentes."
    ]],
    [92, 94, [
      "Un discurso increíble, indudablemente uno de los mejores que el panel ha visto jamás.",
      "Se involucra de forma increíblemente efectiva con los principales temas del debate, y presenta argumentos excepcionales que necesitan respuestas brillantes para ser vencidos.",
      "No hay errores o defectos significativos en el discurso."
    ]],
    [89, 91, [
      "Argumentos brillantes que se involucran de forma muy efectiva con los principales temas del debate.",
      "Los argumentos son significativamente bien explicados y ejemplificados, y requieren respuestas extremadamente sofisticadas para ser derrotados.",
      "Únicamente hay problemas menores, pero no afectan la fortaleza de los argumentos presentados."
    ]],
    [86, 88, [
      "Los argumentos se involucran con los temas principales del debate y son sumamente convincentes.",
      "No presenta fallas lógicas, y se requieren respuestas sofisticadas para vencer los argumentos presentados.",
      "Únicamente hay pequeñas fallas o errores mínimos, pero casi insignificantes en los argumentos."
    ]],
    [83, 85, [
      "Los argumentos se involucran con los temas principales del debate y son muy convincentes.",
      "Los argumentos tienen explicaciones muy sólidas que requieren respuestas fuertes para ser vencidos.",
      "En pocas ocasiones fallan en responder de forma suficiente a argumentos bien construidos, pero las fallas en el discurso son muy limitadas."
    ]],
    [79, 82, [
      "Los argumentos son relevantes, y se involucran con los principales temas del debate.",
      "Los argumentos están bien construidos, carecen de fallas lógicas evidentes y están bien explicados.",
      "Los argumentos podrían llegar a ser vulnerables a buenas respuestas."
    ]],
    [76, 78, [
      "Los argumentos son mayoritariamente relevantes y se involucran con la mayoría de temas principales del debate.",
      "En ocasiones, pero no con frecuencia, los argumentos pueden tener fallas en algunas explicaciones y un análisis simplista que es vulnerable a respuestas competentes.",
      "Es claro, por lo que se puede seguir y por tanto darle crédito."
    ]],
    [73, 75, [
      "Los argumentos son mayoritariamente relevantes, aunque pueden fallar en involucrarse de manera suficiente con uno o varios temas relevantes para el debate.",
      "Los argumentos son lógicos, pero tienden a ser simplistas, con algunas fallas lógicas y son vulnerables a respuestas competentes.",
      "Es suficientemente claro como para poder seguirlo y darle crédito."
    ]],
    [70, 72, [
      "Los argumentos son frecuentemente relevantes.",
      "Los argumentos tienen algunas explicaciones, pero con regularidad hay fallas lógicas evidentes y/o significativas.",
      "A veces es difícil de seguir, y por tanto, dar crédito a la totalidad del discurso."
    ]],
    [67, 69, [
      "Usualmente, los argumentos son relevantes.",
      "Casi todos los argumentos tienen algunas explicaciones, pero estas tienen fallas lógicas evidentes y significativas.",
      "A veces es claro, pero generalmente es difícil de seguir, y por tanto, es difícil dar crédito al material presentado."
    ]],
    [64, 66, [
      "Algunos de los argumentos presentados son relevantes.",
      "Los argumentos generalmente tienen pocas explicaciones, pero estas presentan fallas lógicas significativas.",
      "Frecuentemente es poco claro, lo que dificulta darle mucho crédito al discurso."
    ]],
    [61, 63, [
      "Ocasionalmente se presentan algunas afirmaciones relevantes, y la mayoría son construidas y presentadas como argumentos.",
      "Ocasionalmente, las afirmaciones se presentan como explicaciones, pero estas tienen fallas lógicas muy significativas.",
      "Frecuentemente es poco claro y confuso, lo que dificulta darle mucho crédito al discurso."
    ]],
    [58, 60, [
      "Pocas veces las afirmaciones son relevantes.",
      "Las afirmaciones no son construidas y presentadas como argumentos. Puede haber algunos esfuerzos por presentar explicaciones, pero estas son muy vagas.",
      "Es muy difícil de seguir, lo que dificulta darle mucho crédito al discurso."
    ]],
    [55, 57, [
      "Se presentan un par de afirmaciones casi nunca relevantes.",
      "Las afirmaciones no son construidas y presentadas como razonamientos. Son más observaciones.",
      "El discurso es difícil de seguir casi en su totalidad, lo que dificulta darle mucho crédito."
    ]],
    [50, 54, [
      "El contenido es irrelevante.",
      "El contenido no presenta nada que sugiera análisis.",
      "Es imposible seguir el discurso en su mayoría, lo que hace difícil darle crédito alguno."
    ]]
  ],
  en: [
    [95, 100, [
      "Plausibly one of the best debating speeches ever given.",
      "It is incredibly difficult to think up satisfactory responses to any of the arguments made.",
      "Flawless and compelling arguments."
    ]],
    [92, 94, [
      "An incredible speech, undoubtedly one of the best at the competition.",
      "Successfully engaging with the core issues of the debate, arguments exceptionally well made, and it would take a brilliant set of responses to defeat the arguments.",
      "There are no flaws of any significance."
    ]],
    [89, 91, [
      "Brilliant arguments successfully engage with the main issues in the round.",
      "Arguments are very well-explained and illustrated, and demand extremely sophisticated responses in order to be defeated.",
      "Only very minor problems, if any, but they do not affect the strength of the claims made."
    ]],
    [86, 88, [
      "Arguments engage with core issues of the debate, and are highly compelling.",
      "No logical gaps, and sophisticated responses required to defeat the arguments.",
      "Only minor flaws in arguments."
    ]],
    [83, 85, [
      "Arguments address the core issues of the debate.",
      "Arguments have strong explanations, which demand a strong response from other speakers in order to defeat the arguments.",
      "May occasionally fail to fully respond to very well-made arguments; but flaws in the speech are limited."
    ]],
    [79, 82, [
      "Arguments are relevant, and address the core issues in the debate.",
      "Arguments well made without obvious logical gaps, and are all well explained.",
      "May be vulnerable to good responses."
    ]],
    [76, 78, [
      "Arguments are almost exclusively relevant, and address most of the core issues.",
      "Occasionally, but not often, arguments may slip into: (i) deficits in explanation, (ii) simplistic argumentation vulnerable to competent responses or (iii) peripheral or irrelevant arguments.",
      "Clear to follow, and thus credit."
    ]],
    [73, 75, [
      "Arguments are almost exclusively relevant, although may fail to address one or more core issues sufficiently.",
      "Arguments are logical, but tend to be simplistic and vulnerable to competent responses.",
      "Clear enough to follow, and thus credit."
    ]],
    [70, 72, [
      "Arguments are frequently relevant.",
      "Arguments have some explanation, but there are regular significant logical gaps.",
      "Sometimes difficult to follow, and thus credit fully."
    ]],
    [67, 69, [
      "Arguments are generally relevant.",
      "Arguments almost all have explanations, but almost all have significant logical gaps.",
      "Sometimes clear, but generally difficult to follow and thus credit the speaker for their material."
    ]],
    [64, 66, [
      "Some arguments made that are relevant.",
      "Arguments generally have explanations, but have significant logical gaps.",
      "Often unclear, which makes it hard to give the speech much credit."
    ]],
    [61, 63, [
      "Some relevant claims, and most will be formulated as arguments.",
      "Arguments have occasional explanations, but these have significant logical gaps.",
      "Frequently unclear and confusing; which makes it hard to give the speech much credit."
    ]],
    [58, 60, [
      "Claims are occasionally relevant.",
      "Claims are not be formulated as arguments, but there may be some suggestion towards an explanation.",
      "Hard to follow, which makes it hard to give the speech much credit."
    ]],
    [55, 57, [
      "One or two marginally relevant claims.",
      "Claims are not formulated as arguments, and are instead are just comments.",
      "Hard to follow almost in its entirety, which makes it hard to give the speech much credit."
    ]],
    [50, 54, [
      "Content is not relevant.",
      "Content does not go beyond claims, and is both confusing and confused.",
      "Very hard to follow in its entirety, which makes it hard to give the speech any credit."
    ]]
  ]
};

// --- src/components/ranking-board.js ---
/** Accessible drag, click, and keyboard ranking board. Dependencies are supplied by the host app. */
function createRankBoard({ list, pool, positions, dragType, onChange, teams, t, teamCode, element, draggable, dropTarget }) {
  let selection = null;
  let conflicts = new Set();

  function select(position) {
    selection = position === selection ? null : position;
    for (const choice of [...list.querySelectorAll("[data-rank]"), ...pool.querySelectorAll("[data-rank]")]) {
      choice.setAttribute("aria-pressed", String(selection !== null && String(selection) === choice.dataset.rank));
    }
  }

  function move(code, position) {
    selection = null;
    const source = positions.indexOf(code);
    if (source >= 0) positions[source] = position >= 0 ? positions[position] : null;
    if (position >= 0) positions[position] = code;
    if (onChange) onChange();
    else render();
    const focus = position < 0 ? pool.querySelector(`[data-rank="${source}"]`)
      : list.querySelector(`[data-team="${code}"]`);
    focus?.focus({ preventScroll: true });
  }

  function render(nextConflicts = conflicts) {
    conflicts = nextConflicts;
    list.replaceChildren();
    pool.replaceChildren();
    for (const [code, team] of Object.entries(teams)) {
      const position = positions.indexOf(code);
      const button = element("button", "rank-tile");
      button.type = "button";
      button.dataset.team = code;
      button.toggleAttribute("data-conflict", conflicts.has(code));
      const text = position < 0 ? t("Sin puesto", "Unplaced") : t(`${position + 1}.º puesto`, `Place ${position + 1}`);
      button.title = `${teamCode(code)} · ${team.name} · ${text}`;
      button.setAttribute("aria-label", button.title + (conflicts.has(code) ? t(" · Suma incompatible", " · Incompatible sum") : ""));
      button.append(element("span", "", teamCode(code)), element("span", "rank-number", position < 0 ? "—" : position + 1));
      if (position >= 0) {
        button.dataset.rank = position;
        button.dataset.place = position + 1;
        draggable(button, dragType, String(position));
      }
      dropTarget(button, dragType, (moving) => {
        const rank = Number(moving);
        if (Number.isInteger(rank) && rank >= 0 && rank < positions.length) move(code, rank);
      });
      button.setAttribute("aria-pressed", String(position >= 0 && position === selection));
      button.addEventListener("click", () => {
        if (selection !== null) move(code, selection);
        else if (position >= 0) select(position);
      });
      if (position >= 0) button.addEventListener("dblclick", () => move(code, -1));
      button.addEventListener("keydown", (event) => {
        if (["Backspace", "Delete"].includes(event.key) && position >= 0) {
          event.preventDefault();
          move(code, -1);
        }
      });
      list.append(button);
    }
    positions.forEach((code, position) => {
      if (code) return;
      const badge = element("button", "rank-badge", position + 1);
      badge.type = "button";
      badge.dataset.rank = position;
      badge.dataset.place = position + 1;
      badge.title = t(`Asignar el ${position + 1}.º puesto`, `Assign place ${position + 1}`);
      badge.setAttribute("aria-label", badge.title);
      badge.setAttribute("aria-pressed", String(position === selection));
      draggable(badge, dragType, String(position));
      badge.addEventListener("click", () => select(position));
      pool.append(badge);
    });
    if (!pool.childElementCount) pool.append(element("span", "rank-empty", t("Suelta aquí para quitar un puesto", "Drop here to remove a place")));
  }

  dropTarget(pool, dragType, (value) => {
    const code = positions[Number(value)];
    if (code) move(code, -1);
  });
  return { render, resetSelection: () => { selection = null; } };
}

// --- src/core/notebook-model.js ---
/**
 * Build stable lookups for a notes round without tying the model to BP.
 * Hosts can provide any teams and speaker records that fit the same shape.
 */
function createNotebookModel({ teams, speakers }) {
  const speakerById = new Map(speakers.map((speaker) => [speaker.id, speaker]));
  const speakerIndexById = new Map(speakers.map((speaker, index) => [speaker.id, index]));

  return Object.freeze({
    getSpeaker(id) {
      return speakerById.get(id) ?? null;
    },
    getTeam(code) {
      return Object.hasOwn(teams, code) ? teams[code] : null;
    },
    getSpeakers(teamCode) {
      const team = this.getTeam(teamCode);
      return team ? team.speakers.map((id) => speakerById.get(id)).filter(Boolean) : [];
    },
    getTeamForSpeaker(id) {
      return speakerById.get(id)?.team ?? null;
    },
    getSpeakerIndex(id) {
      return speakerIndexById.get(id) ?? -1;
    }
  });
}

// --- src/components/app-shell.js ---
/** Navigation and fullscreen controls for a notes app with a landing page. */
function attachAppShell({ home, homeButton, enterLinks, fullscreenToggle, translate, announce }) {
  const entryKey = `debanote:home-entry:${location.pathname}`;

  function renderRoute() {
    let inApp = location.hash === "#app";
    try {
      if (inApp && sessionStorage.getItem(entryKey) !== "1") {
        history.replaceState(null, "", `${location.pathname}#home`);
        inApp = false;
      }
    } catch {}
    if (!inApp) document.querySelectorAll("dialog[open]").forEach((dialog) => dialog.close());
    home.hidden = inApp;
    document.body.style.zoom = inApp ? "var(--zoom)" : "1";
    window.scrollTo(0, 0);
  }

  function navigateTo(route) {
    try {
      if (route === "#app") sessionStorage.setItem(entryKey, "1");
      else if (route === "#home") sessionStorage.removeItem(entryKey);
    } catch {}
    if (location.hash !== route) history.pushState({ route }, "", route);
    renderRoute();
  }

  enterLinks.forEach((link) => link.addEventListener("click", (event) => {
    event.preventDefault();
    navigateTo("#app");
  }));
  homeButton.addEventListener("click", () => navigateTo("#home"));
  window.addEventListener("popstate", renderRoute);
  window.addEventListener("hashchange", renderRoute);
  renderRoute();

  function syncFullscreenButton() {
    const active = Boolean(document.fullscreenElement);
    fullscreenToggle.setAttribute("aria-label", active ? translate("Salir de pantalla completa", "Exit fullscreen") : translate("Activar pantalla completa", "Enter fullscreen"));
    fullscreenToggle.title = fullscreenToggle.getAttribute("aria-label");
  }

  fullscreenToggle.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      announce(translate("El navegador no permitió activar pantalla completa.", "The browser could not enter fullscreen."));
    }
  });
  document.addEventListener("fullscreenchange", syncFullscreenButton);
  syncFullscreenButton();

  return { navigateTo };
}

// --- src/domain/call-results.js ---
/**
 * Pairwise call analysis matching DebateProjects' callManager.logic rules.
 * A judge contributes only after assigning all four team positions.
 */
const TEAM_ORDER = ["AG", "AO", "BG", "BO"];
const PAIRS = [["AG", "AO"], ["AG", "BG"], ["AG", "BO"], ["AO", "BG"], ["AO", "BO"], ["BG", "BO"]];

function eligibleJudges(judges) {
  return judges.filter(({ active, positions }) => active && TEAM_ORDER.every((team) => Number.isInteger(positions[team])));
}

function calculateCallResults(judges) {
  const active = eligibleJudges(judges);
  const comparisons = Object.fromEntries(PAIRS.map(([a, b]) => [`${a} vs ${b}`, { teams: [a, b], details: [] }]));

  for (const judge of active) {
    for (const [a, b] of PAIRS) {
      const winner = judge.positions[a] < judge.positions[b] ? a : b;
      comparisons[`${a} vs ${b}`].details.push({ name: judge.name, role: judge.role, winner });
    }
  }

  const impactScores = {};
  for (const [key, comparison] of Object.entries(comparisons)) {
    const [a, b] = comparison.teams;
    let maxDiffA = 0;
    let maxDiffB = 0;
    for (const judge of active) {
      const difference = Math.abs(judge.positions[a] - judge.positions[b]);
      if (judge.positions[a] < judge.positions[b]) maxDiffA = Math.max(maxDiffA, difference);
      else maxDiffB = Math.max(maxDiffB, difference);
    }
    const votesForA = comparison.details.filter(({ winner }) => winner === a).length;
    const votesForB = comparison.details.length - votesForA;
    const unanimous = votesForA === comparison.details.length || votesForB === comparison.details.length;
    impactScores[key] = { score: unanimous ? 0 : maxDiffA + maxDiffB, maxDiffA, maxDiffB, votesForA, votesForB,
      voteDiff: Math.abs(votesForA - votesForB), details: comparison.details, teams: [a, b] };
  }

  const discussionOrder = Object.entries(impactScores)
    .filter(([, value]) => value.score > 0)
    .sort(([, a], [, b]) => b.score - a.score || a.voteDiff - b.voteDiff)
    .map(([key]) => key);
  for (const key of Object.keys(comparisons)) if (!discussionOrder.includes(key)) discussionOrder.push(key);

  const principal = active.find(({ role }) => role === "principal");
  const results = TEAM_ORDER.map((team) => ({ team, winsAgainst: [], lossesAgainst: [], totalWins: 0, totalLosses: 0, position: 0 }));
  const resultByTeam = new Map(results.map((result) => [result.team, result]));
  for (const comparison of Object.values(comparisons)) {
    const [a, b] = comparison.teams;
    const votesForA = comparison.details.filter(({ winner }) => winner === a).length;
    const votesForB = comparison.details.length - votesForA;
    let winner = votesForA > votesForB ? a : votesForB > votesForA ? b : null;
    if (!winner && principal) winner = comparison.details.find(({ role }) => role === "principal")?.winner ?? null;
    if (!winner) continue;
    const loser = winner === a ? b : a;
    resultByTeam.get(winner).winsAgainst.push(loser);
    resultByTeam.get(loser).lossesAgainst.push(winner);
  }
  for (const result of results) {
    result.totalWins = result.winsAgainst.length;
    result.totalLosses = result.lossesAgainst.length;
  }

  const localContradictions = [];
  for (const first of results) for (const second of results) {
    if (first !== second && first.totalWins < second.totalWins && first.winsAgainst.includes(second.team)) {
      localContradictions.push({ teamWithFewerWins: first.team, teamWithMoreWins: second.team,
        message: `${first.team} ganó menos comparativas que ${second.team} pero ${first.team} ganó a ${second.team}` });
    }
  }

  const cycles = detectCycles(results);
  const orderedResults = [...results].sort((a, b) => b.totalWins - a.totalWins);
  const hasIncoherences = localContradictions.length > 0 || cycles.length > 0;
  if (!hasIncoherences) orderedResults.forEach((result, index) => { result.position = index + 1; });
  return { comparisons: impactScores, discussionOrder, teamResults: orderedResults, localContradictions, cycles, hasIncoherences, eligibleJudgeCount: active.length };
}

function detectCycles(results) {
  const cycles = [];
  const visited = new Set();
  const recursionStack = new Set();
  function visit(team, path) {
    if (recursionStack.has(team)) {
      const start = path.indexOf(team);
      return start < 0 ? null : path.slice(start);
    }
    if (visited.has(team)) return null;
    visited.add(team);
    recursionStack.add(team);
    const result = results.find((entry) => entry.team === team);
    for (const defeated of result?.winsAgainst ?? []) {
      const cycle = visit(defeated, [...path, team]);
      if (cycle) return cycle;
    }
    recursionStack.delete(team);
    return null;
  }
  for (const team of TEAM_ORDER) {
    if (visited.has(team)) continue;
    const cycle = visit(team, []);
    if (cycle) {
      cycles.push({ cycle, message: `Ciclo de incoherencia: ${cycle.map((team, index) => `${team} ganó a ${cycle[(index + 1) % cycle.length]}`).join(", ")}` });
    }
  }
  return cycles;
}

// --- app.js ---
let lang = "es";
function t(es, en) { return lang === "en" ? en : es; }

let labels = { ...defaultLabelNames.es };
const labelColors = new Map(Object.entries(defaultLabelColors));
const labelEmojis = new Map(Object.entries(defaultLabelEmojis));
const userNamedLabels = new Set();


function teamCode(code) { return teamDisplayCodes[code]?.[lang] ?? code; }
function speakerCode(id) { return speakerDisplayCodes[id]?.[lang] ?? id; }
function labelEmoji(key) { return labelEmojis.get(key) || ""; }
function labelColor(key) { return labelColors.get(key) || defaultLabelColors[key] || "#eeeeee"; }
const notebook = createNotebookModel({ teams, speakers });

let ranges = scoreRangesByLang.es;

const byId = (id) => document.getElementById(id);
const homeFeatureDetails = {
  comparisons: {
    es: ["Elige una de las seis parejas entre AG, AO, BG y BO. La app abre ambas cámaras para leer las notas enfrentadas y sus etiquetas en contexto.", "Sigue la ronda discurso a discurso con ← y →; usa ↑ y ↓ para pasar a otra comparativa. En el panel inferior aparecen choques con su autor y fragmento original, un campo de justificación y un resultado por decidir o el equipo que prevalece.", "Puedes agrupar versiones repetidas del mismo choque, registrar conclusiones y exportar el análisis con la ronda."],
    en: ["Choose one of the six pairings among AG, AO, BG, and BO. The app opens both cameras so you can read opposing notes and their tags in context.", "Follow speeches with ← and →; use ↑ and ↓ to move to another comparison. The lower panel lists clashes with their speaker and source quote, a justification field, and a result selector.", "You can group repeated versions of a clash, record takeaways, and export the analysis with the round."]
  },
  judges: {
    es: ["Asigna los puestos 1–4 a los cuatro equipos en cada panel. Puedes hacer clic en un número y luego en un equipo, o arrastrar el puesto a su casilla.", "Cada juez activo que completa sus cuatro puestos cuenta en la mayoría. Panelistas y trainees también votan; si hay empate, solo el juez principal desempata. Sin principal, el empate queda abierto.", "La app muestra las seis comparaciones de equipos, el orden de discusión por impacto y diferencia de votos, y advierte si hay ciclos o contradicciones antes de fijar posiciones finales.", "Un panel incompleto se omite hasta asignar todos sus puestos. Solo puede haber un juez principal."] ,
    en: ["Assign places 1–4 to the four teams on each panel. Click a number and then a team, or drag the place onto its tile.", "Every active judge who assigns all four places counts toward the majority. Panelists and trainees vote too; only the Chair breaks a tie. Without a Chair, the tie stays open.", "The app shows all six team comparisons, ranks discussion by impact and vote difference, and warns about cycles or contradictions before settling final places.", "An incomplete panel is omitted until all places are assigned. There can only be one Chair."]
  },
  shortcuts: {
    es: ["/ o Alt+L abre etiquetas; Ctrl+1…9 aplica la etiqueta numerada; @ busca menciones. Tres espacios abren etiquetas sobre la línea actual.", "Shift+Enter continúa dentro de una etiqueta; Enter sale de un nivel; Esc termina la escritura o vuelve a la vista general.", "Con el foco fuera de campos editables: ← → recorre discursos, ↑ ↓ cambia comparativas y Esc vuelve a la vista general. En Mac, Ctrl sigue siendo Control, no Command.", "Los atajos de etiqueta necesitan una nota activa o texto seleccionado. @ y tres espacios requieren escribir en una nota; la navegación no funciona mientras escribes en un campo."] ,
    en: ["/ or Alt+L opens tags; Ctrl+1…9 applies a numbered tag; @ searches mentions. Three spaces open tags for the current line.", "Shift+Enter continues inside a tag; Enter exits one level; Esc ends tagged writing or returns to overview.", "With focus outside editable fields: ← → moves between speeches, ↑ ↓ changes comparisons, and Esc returns to overview. On Mac, use Control, not Command.", "Tag shortcuts need an active note or selected text. @ and three spaces need active note typing; navigation is unavailable while typing in a field."]
  }
};

function fillHomeFeatureDetails() {
  for (const feature of document.querySelectorAll(".feature[data-feature]")) {
    const panel = feature.querySelector(".feature-detail-list");
    const details = homeFeatureDetails[feature.dataset.feature];
    if (!panel || !details) continue;
    panel.replaceChildren(...details[lang].map((copy) => {
      const item = document.createElement("p");
      item.className = "feature-detail-text";
      item.textContent = copy;
      return item;
    }));
  }
}

for (const [index, feature] of [...document.querySelectorAll(".feature")].entries()) {
  const description = feature.querySelector(":scope > p");
  if (!description) continue;
  const content = document.createElement("div");
  content.className = "feature-copy";
  content.setAttribute("aria-label", `Detalle de ${feature.querySelector("h3")?.textContent ?? `función ${index + 1}`}`);
  content.append(description);
  if (feature.dataset.feature) content.append(Object.assign(document.createElement("div"), { className: "feature-detail-list" }));
  feature.append(content);
}
fillHomeFeatureDetails();
const layout = byId("layout");
byId("workspace-settings").open = !matchMedia("(max-width: 620px)").matches;
const clearDialog = byId("clear-dialog");
const commandMenu = byId("command-menu");
const commandOptions = byId("command-options");
const commandSearch = byId("command-search");
const labelMenuKey = "/";
const cards = new Map();
const dockButtons = new Map();
const comparisonButtons = new Map();
const comparisonNotes = new Map();
const clashDrafts = new Map();
const clashMerges = new Map();
const feedbackPanel = byId("comparison-notes");
const feedback = byId("comparison-feedback");
const clashSection = byId("comparison-clashes");
const clashList = byId("clash-list");
const mergeDialog = byId("clash-merge-dialog");
const mergeTarget = byId("clash-merge-target");
let mergeSource = null;
const clashObserver = new MutationObserver(renderComparisonClashes);
const comparisonReadingButton = byId("comparison-reading");
let nextClashId = 0;
let feedbackPair = null;
let readingComparison = false;

function updateComparisonReadingButton() {
  comparisonReadingButton.disabled = filters.size > 0 || organizeComparison.checked;
  comparisonReadingButton.textContent = readingComparison ? t("Editar discursos", "Edit speeches") : t("Modo lectura", "Reading mode");
  comparisonReadingButton.title = comparisonReadingButton.disabled ? t("Desactiva los filtros para editar los discursos", "Turn off filters to edit speeches") : "";
}

comparisonReadingButton.addEventListener("click", () => {
  readingComparison = !readingComparison;
  setTyping(null);
  savedSelection = null;
  updateFilter();
});

feedback.addEventListener("input", () => {
  if (view !== "comparacion") return;
  if (feedback.value) comparisonNotes.set(currentPair, feedback.value);
  else comparisonNotes.delete(currentPair);
});

function watchComparisonClashes() {
  clashObserver.disconnect();
  const pair = view === "comparacion" ? currentPair : null;
  if (feedbackPair !== pair) {
    clashList.replaceChildren();
    feedbackPanel.scrollTop = 0;
    feedbackPair = pair;
  }
  if (pair) {
    for (const { notes } of cards.values()) {
      clashObserver.observe(notes, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["data-label"] });
    }
  }
  renderComparisonClashes();
}

function roundClashes() {
  const clashes = new Map();
  for (const [speaker, { notes }] of cards) {
    for (const mark of notes.querySelectorAll('mark[data-label="choque"]')) {
      const quote = mark.textContent.trim();
      if (!quote) continue;
      if (!mark.dataset.clashId || clashes.has(mark.dataset.clashId)) mark.dataset.clashId = String(++nextClashId);
      clashes.set(mark.dataset.clashId, { speaker, quote, removed: false });
    }
  }
  return clashes;
}

function clashSideCodes(pair) {
  return pair.map((key) => Object.hasOwn(teams, key) ? key : notebook.getTeamForSpeaker(key));
}

function clashResultText(pair, result) {
  if (result === "tie") return t("Empate", "Tie");
  const loser = clashSideCodes(pair).find((code) => code !== result);
  return t(`Gana ${teamCode(result)} · pierde ${teamCode(loser)}`, `${teamCode(result)} wins · ${teamCode(loser)} loses`);
}

function saveClashDraft(pair, id, clash, justification, result) {
  if (justification.trim() || result) {
    if (!clashDrafts.has(pair)) clashDrafts.set(pair, new Map());
    clashDrafts.get(pair).set(id, { speaker: clash.speaker, quote: clash.quote, justification, result });
  } else {
    const drafts = clashDrafts.get(pair);
    if (!drafts) return;
    drafts.delete(id);
    if (!drafts.size) clashDrafts.delete(pair);
  }
}

function clashOrigin(speaker) {
  const { team } = notebook.getSpeaker(speaker);
  return `${teamCode(team)} · ${speakerCode(speaker)}`;
}

function groupedClashes(pair, round = roundClashes()) {
  const drafts = clashDrafts.get(pair);
  const clashes = new Map(round);
  for (const [id, stored] of drafts ?? []) {
    if (!clashes.has(id)) clashes.set(id, { ...stored, removed: true });
  }
  const byPrincipal = new Map();
  for (const id of clashes.keys()) {
    let principal = id;
    let target = clashMerges.get(principal);
    while (target && round.has(target)) {
      principal = target;
      target = clashMerges.get(principal);
    }
    if (!byPrincipal.has(principal)) byPrincipal.set(principal, []);
    byPrincipal.get(principal).push(id);
  }
  const byQuote = new Map();
  for (const [principal, members] of byPrincipal) {
    const clash = clashes.get(principal);
    const quote = clash.removed ? Symbol() : clash.quote.normalize("NFC").trim().replace(/\s+/gu, " ").toLocaleLowerCase("es");
    const group = byQuote.get(quote);
    if (!group) {
      byQuote.set(quote, { principal, members });
    } else {
      group.members.push(...members);
      if (drafts?.has(principal) && !drafts.has(group.principal)) group.principal = principal;
    }
  }
  return { clashes, drafts, groups: [...byQuote.values()] };
}

function mergePreview() {
  byId("clash-merge-preview").textContent = mergeTarget.selectedOptions[0]?.dataset.quote ?? "";
  byId("clash-merge-confirm").disabled = !mergeTarget.value;
}

function openClashMerge(group, groups, clashes) {
  mergeSource = group.principal;
  byId("clash-merge-source").textContent = clashes.get(mergeSource).quote;
  mergeTarget.replaceChildren(new Option(t("Elige una versión", "Choose a version"), ""));
  for (const { principal } of groups) {
    const candidate = clashes.get(principal);
    if (principal === mergeSource || candidate.removed) continue;
    const option = new Option(`${clashOrigin(candidate.speaker)} · ${candidate.quote}`, principal);
    option.dataset.quote = candidate.quote;
    mergeTarget.add(option);
  }
  mergePreview();
  mergeDialog.showModal();
}

mergeTarget.addEventListener("change", mergePreview);
byId("clash-merge-form").addEventListener("submit", (event) => {
  if (event.submitter?.value !== "combine") return;
  const target = mergeTarget.value;
  if (!target || !feedbackPair) return;
  // Both choices are visible principals of different groups. Recheck before creating an alias.
  const { groups, clashes } = groupedClashes(feedbackPair);
  const from = groups.find(({ principal }) => principal === mergeSource);
  const to = groups.find(({ principal }) => principal === target);
  if (!from || !to || from === to || clashes.get(target).removed) return;
  // Make the chosen version the root, even if an identical quote had previously been promoted.
  clashMerges.delete(target);
  for (const id of from.members) clashMerges.set(id, target);
  for (const id of to.members) {
    if (id !== target && clashMerges.has(id)) clashMerges.set(id, target);
  }
  renderComparisonClashes();
});

function renderComparisonClashes() {
  const pair = feedbackPair;
  const { clashes, drafts, groups } = pair ? groupedClashes(pair) : { groups: [] };
  clashSection.hidden = !groups.length;

  const existing = new Map([...clashList.children].map((group) => [group.dataset.clashId, group]));
  let next = clashList.firstElementChild;
  for (const group of groups) {
    const { principal, members } = group;
    const container = existing.get(principal) ?? element("div", "clash-group");
    existing.delete(principal);
    container.dataset.clashId = principal;
    const row = container.firstElementChild ?? makeClashRow(principal, pair);
    if (!row.parentElement) container.append(row);
    fillClashRow(row, principal, clashes.get(principal), pair, drafts?.get(principal));
    const merge = row.querySelector(".clash-merge");
    merge.hidden = !groups.some(({ principal: id }) => id !== principal && !clashes.get(id).removed);
    merge.onclick = () => openClashMerge(group, groups, clashes);

    const variants = container.querySelector(".clash-variants") ?? element("details", "clash-variants");
    variants.replaceChildren();
    const alternatives = members.filter((id) => id !== principal);
    variants.hidden = !alternatives.length;
    const analyzed = alternatives.filter((id) => drafts?.has(id)).length;
    const summary = t(`Versiones agrupadas (${alternatives.length})${analyzed ? ` · ${analyzed} con análisis` : ""}`,
      `Grouped versions (${alternatives.length})${analyzed ? ` · ${analyzed} with feedback` : ""}`);
    variants.append(element("summary", "", summary));
    for (const id of alternatives) {
      const alternate = makeClashRow(id, pair);
      fillClashRow(alternate, id, clashes.get(id), pair, drafts?.get(id));
      const action = alternate.querySelector(".clash-merge");
      action.textContent = t("Separar", "Separate");
      action.hidden = !clashMerges.has(id);
      action.onclick = () => {
        clashMerges.delete(id);
        renderComparisonClashes();
      };
      variants.append(alternate);
    }
    if (!variants.parentElement) container.append(variants);
    if (container !== next) clashList.insertBefore(container, next);
    next = container.nextElementSibling;
  }
  for (const container of existing.values()) container.remove();
}

function fillClashRow(row, id, clash, pair, draft) {
  const origin = clashOrigin(clash.speaker);
  row.querySelector(".clash-source").textContent = clash.removed ? `${origin} · ${t("Choque retirado", "Clash removed")}` : origin;
  row.querySelector(".clash-quote").textContent = clash.quote;
  const field = row.querySelector("textarea");
  const result = row.querySelector("select");
  const justification = draft?.justification ?? "";
  if (field.value !== justification && document.activeElement !== field) field.value = justification;
  result.value = draft?.result ?? "";
  field.setAttribute("aria-label", t(`Justificación · ${origin} · ${clash.quote}`, `Justification · ${origin} · ${clash.quote}`));
  result.setAttribute("aria-label", t(`Resultado · ${origin} · ${clash.quote}`, `Result · ${origin} · ${clash.quote}`));
  const save = () => saveClashDraft(pair, id, clash, field.value, result.value);
  field.oninput = save;
  result.onchange = save;
}

function makeClashRow(id, pair) {
  const row = element("article", "clash-feedback");
  row.dataset.clashId = id;
  const field = element("textarea");
  field.rows = 2;
  field.placeholder = t("Escribe una justificación…", "Write a justification…");
  const result = element("select", "clash-result");
  const label = element("label", "clash-result-label", t("Resultado", "Result"));
  result.add(new Option(t("Por decidir", "Undecided"), ""));
  for (const code of [...clashSideCodes(pair), "tie"]) result.add(new Option(clashResultText(pair, code), code));
  label.append(result);
  const header = element("div", "clash-header");
  const action = element("button", "button clash-merge", t("Combinar", "Merge"));
  action.type = "button";
  header.append(element("div", "clash-source"), action);
  row.append(header, element("blockquote", "clash-quote"), label, field);
  return row;
}

function exportComparisonFeedback(body) {
  const drafts = comparisons.filter((pair) => comparisonNotes.get(pair)?.trim() || clashDrafts.has(pair));
  if (!drafts.length) return;
  const section = element("section", "export-comparisons");
  section.append(element("h2", "", t("Notas de comparativas", "Comparison notes")));
  const round = roundClashes();
  for (const pair of drafts) {
    const entry = element("article");
    entry.append(element("h3", "", pair.map(teamCode).join(" vs. ")));
    const overview = comparisonNotes.get(pair);
    if (overview?.trim()) entry.append(element("p", "transcript", overview));
    const { groups, clashes, drafts: analyzed } = groupedClashes(pair, round);
    for (const { principal, members } of groups) {
      const written = members.filter((id) => analyzed?.has(id));
      if (!written.length) continue;
      const { quote, speaker, removed } = clashes.get(principal);
      const caption = `${removed ? t("Choque retirado", "Clash removed") : t("Choque", "Clash")} · ${clashOrigin(speaker)}`;
      entry.append(element("h4", "", caption), element("blockquote", "transcript", quote));
      for (const id of written) {
        const { justification, result } = analyzed.get(id);
        const alternate = clashes.get(id);
        if (id !== principal) {
          entry.append(element("h5", "", t(`Versión agrupada · ${clashOrigin(alternate.speaker)}`, `Grouped version · ${clashOrigin(alternate.speaker)}`)));
          if (alternate.quote !== quote) entry.append(element("blockquote", "transcript", alternate.quote));
        }
        if (result) entry.append(element("p", "clash-outcome", clashResultText(pair, result)));
        if (justification?.trim()) entry.append(element("p", "transcript", justification));
      }
    }
    section.append(entry);
  }
  body.append(section);
}

const sizes = new Map();
const openPoiLists = new Set();
const generalView = "camaras";
let view = generalView;
let focusedId = null;
let cameraFocus = null;
let lastSpeaker = null;
let currentPair = null;
let savedSelection = null;
let typing = null;
let spaceRun = null;
let plainAfterLabel = null;
let command = null;
const filters = new Set();
const rankings = Array(4).fill(null);
let mainJudgeRole = "principal";
let editingLabel = null;
let customLabelCount = 0;
let localSaveReady = false;
let localSaveTimer = null;

function element(tag, className, content) {
  const result = document.createElement(tag);
  if (className) result.className = className;
  if (content !== undefined) result.textContent = content;
  return result;
}

function status(message) {
  byId("status").textContent = message;
}

function iconButton(icon, label, className = "") {
  const button = element("button", ["icon-button", className].filter(Boolean).join(" "), icon);
  button.type = "button";
  button.setAttribute("aria-label", label);
  button.title = label;
  return button;
}

function icon(name) {
  const namespace = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(namespace, "svg");
  svg.setAttribute("class", "icon");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(namespace, "use");
  use.setAttribute("href", `#icon-${name}`);
  svg.append(use);
  return svg;
}

function scoreRange(score) {
  const value = Number(score);
  return /^\d{2,3}$/.test(score) && ranges.find(([min, max]) => value >= min && value <= max);
}

function rangeLabel([min, max]) {
  return `${min}–${max}`;
}

function descriptions(items) {
  const list = element("ul");
  for (const item of items) list.append(element("li", "", item));
  return list;
}

function updateScore(card) {
  const range = scoreRange(card.score.value);
  const problem = Boolean(card.score.value && !range);
  const instruction = t("Escribe un número entero entre 50 y 100.", "Enter a whole number from 50 to 100.");
  card.score.setCustomValidity(problem ? instruction : "");
  card.score.setAttribute("aria-invalid", String(problem));
  card.tip.replaceChildren();
  if (range) {
    card.tip.append(element("strong", "", t(`${rangeLabel(range)} puntos`, `${rangeLabel(range)} points`)), descriptions(range[2]));
  } else {
    card.tip.append(element("span", "", instruction));
  }
  const tableLink = element("button", "score-table-link", t("Ver tabla completa", "View full scale"));
  tableLink.type = "button";
  tableLink.addEventListener("click", () => {
    card.info.setAttribute("aria-expanded", "false");
    byId("scale-dialog").showModal();
  });
  card.tip.append(tableLink);
}

function positionScoreTip(info, tip, header) {
  const icon = info.getBoundingClientRect();
  const container = header.getBoundingClientRect();
  const left = Math.max(8, Math.min(icon.left - 4, document.documentElement.clientWidth - tip.offsetWidth - 8));
  const above = icon.bottom + tip.offsetHeight + 8 > window.innerHeight && icon.top >= tip.offsetHeight + 8;
  const top = above ? icon.top - tip.offsetHeight - 6 : icon.bottom + 6;
  tip.style.left = `${left - container.left}px`;
  tip.style.top = `${top - container.top}px`;
}

function createSpeaker(speaker) {
  const { id, role } = speaker;
  const card = element("article", "speaker");
  card.dataset.speaker = id;
  card.setAttribute("aria-label", role);
  const header = element("div", "speaker-head");
  const heading = element("h3");
  heading.title = role;
  heading.append(element("span", "role-short", speakerCode(id)), element("span", "role-full", role));

  const fields = element("div", "speaker-fields");
  const name = element("input", "name");
  name.type = "text";
  name.autocomplete = "off";
  name.placeholder = t("Nombre", "Name");
  name.setAttribute("aria-label", t(`Nombre • ${role}`, `Name • ${role}`));

  const score = element("input", "score");
  score.type = "text";
  score.inputMode = "numeric";
  score.autocomplete = "off";
  score.placeholder = t("Pts.", "Pts.");
  score.title = t("Puntaje tentativo", "Provisional score");
  score.setAttribute("aria-label", t(`Puntaje tentativo • ${role}`, `Provisional score • ${role}`));

  const info = iconButton("ⓘ", t(`Descripción del rango • ${role}`, `Range description • ${role}`), "score-info");
  info.removeAttribute("title");
  info.setAttribute("aria-expanded", "false");
  const tip = element("div", "score-tip");
  tip.id = `rango-${id}`;
  tip.setAttribute("role", "tooltip");
  info.setAttribute("aria-describedby", tip.id);
  const placeTip = () => positionScoreTip(info, tip, header);
  info.addEventListener("pointerenter", placeTip);
  info.addEventListener("focus", placeTip);
  info.addEventListener("click", () => {
    info.setAttribute("aria-expanded", String(info.getAttribute("aria-expanded") !== "true"));
    placeTip();
  });

  const focus = iconButton("⤢", t(`Enfocar • ${role}`, `Focus • ${role}`), "focus-button");
  focus.addEventListener("click", () => {
    if (view === "foco" && focusedId === id) showGeneral();
    else showSpeaker(id);
  });
  fields.append(name, score, info, tip, focus);
  header.append(heading, fields);

  const notes = element("div", "notes");
  notes.contentEditable = "true";
  notes.setAttribute("role", "textbox");
  notes.setAttribute("aria-multiline", "true");
  notes.setAttribute("aria-label", t(`Notas • ${role}`, `Notes • ${role}`));
  notes.addEventListener("paste", pastePlainText);
  notes.addEventListener("beforeinput", handleNoteInput);
  notes.addEventListener("keydown", handleNoteKey);
  notes.addEventListener("keyup", handleNoteKeyUp);
  notes.addEventListener("blur", () => { spaceRun = null; plainAfterLabel = null; });
  notes.addEventListener("drop", (event) => event.preventDefault());
  notes.addEventListener("input", (event) => {
    syncCameraShortcutControls();
    savedSelection = null;
    updateMirroredPois();
    if (view === "comparacion") renderArgumentLinks();
    if (!command && !event.isComposing && !event.target.closest(".poi-field") && event.data === labelMenuKey &&
      event.inputType.startsWith("insert")) {
      const token = findTextBeforeCaret(notes, editorRange(notes), (text) => text.endsWith(labelMenuKey), 1);
      if (token) {
        token.deleteContents();
        openLabelMenu(notes, token);
        return;
      }
    }
    if (!typing) status("");
  });
  const filtered = element("div", "filtered-notes");
  filtered.hidden = true;
  filtered.tabIndex = 0;
  filtered.setAttribute("role", "region");
  filtered.setAttribute("aria-label", t(`Fragmentos filtrados • ${role}`, `Filtered fragments • ${role}`));
  card.addEventListener("focusin", (event) => {
    lastSpeaker = id;
    updateDock();
    if (!event.target.closest(".notes, .score-info")) savedSelection = null;
    if (event.target === notes && typing && typing.editor !== notes) setTyping(null);
  });
  card.append(header, notes, filtered);

  const record = { card, name, score, info, tip, focus, notes, filtered };
  score.addEventListener("input", () => {
    updateScore(record);
    updateRankings();
  });
  score.addEventListener("blur", () => {
    if (scoreRange(score.value)) score.value = String(Number(score.value));
    updateScore(record);
    updateRankings();
  });
  updateScore(record);
  return record;
}

function pastePlainText(event) {
  if (event.target.matches("textarea")) return;
  event.preventDefault();
  const plainText = event.clipboardData?.getData("text/plain");
  if (!plainText) return;
  if (typing?.editor === event.currentTarget) {
    spaceRun = null;
    typeWithLabel(event.currentTarget, plainText);
  } else if (plainAfterLabel === event.currentTarget && editorRange(event.currentTarget)) {
    spaceRun = null;
    insertPlainText(event.currentTarget, editorRange(event.currentTarget), plainText);
  } else {
    document.execCommand("insertText", false, plainText);
  }
}

function createTeam(code, members) {
  const team = element("section", "team");
  team.dataset.team = code;
  const title = element("h2", "team-title");
  title.append(element("span", "team-code", teamCode(code)), element("span", "", teams[code].name),
    element("span", "team-summary"));
  const teamSummaryControl = title.querySelector(".team-summary");
  teamSummaryControl.setAttribute("role", "button");
  teamSummaryControl.tabIndex = 0;
  const choosePosition = () => openPositionsDialog();
  teamSummaryControl.addEventListener("click", (event) => { event.stopPropagation(); choosePosition(); });
  teamSummaryControl.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); choosePosition(); }
  });
  const shortcuts = element("span", "camera-shortcuts");
  const shortcutsLabel = element("span", "camera-shortcuts-label", t("Aprende atajos", "Shortcuts"));
  const shortcutsButton = iconButton("?", t("Ver todos los atajos de teclado", "View all keyboard shortcuts"), "camera-shortcuts-button");
  shortcutsButton.addEventListener("pointerdown", (event) => event.preventDefault());
  shortcutsButton.addEventListener("click", () => { renderShortcutHelp(); byId("shortcuts-dialog").showModal(); });
  shortcuts.append(shortcutsLabel, shortcutsButton);
  title.append(shortcuts);
  if (members.length === 2) {
    const expanded = view === "camara";
    const description = expanded ? t("Contraer cámara", "Collapse team") : t("Expandir cámara", "Expand team");
    const toggle = iconButton(expanded ? "⤡" : "⤢", `${description} · ${teams[code].name}`, "team-expand");
    toggle.setAttribute("aria-expanded", String(expanded));
    toggle.setAttribute("aria-controls", `camera-speeches-${code}`);
    toggle.addEventListener("click", () => toggleCamera(code));
    title.append(toggle);
  }
  const content = element("div", "team-cards");
  content.id = `camera-speeches-${code}`;
  const poiList = element("details", "team-pois");
  poiList.open = openPoiLists.has(code);
  poiList.hidden = true;
  poiList.append(element("summary", "", t("POI hechos", "POIs made")), element("div", "team-pois-content"));
  poiList.addEventListener("toggle", () => {
    if (poiList.open) openPoiLists.add(code);
    else openPoiLists.delete(code);
  });
  const speakerCards = members.map((id) => cards.get(id).card);
  content.append(...speakerCards);
  team.append(title, poiList, content);
  syncCameraShortcutControls();

  if (speakerCards.length === 2) {
    const teamSizes = getSizes(`${view}-${code}`, 2);
    applySizes(content, ["first", "second"], teamSizes);
    addDivider(content, speakerCards[0], speakerCards[1], "x",
      t(`Tamaño de ambos discursos de ${teamCode(code)}`, `Size of both ${teamCode(code)} speeches`), teamSizes, ["first", "second"], 0, 1, false);
  }
  return team;
}

function getSizes(key, count) {
  if (!sizes.has(key)) sizes.set(key, Array(count).fill(1));
  return sizes.get(key);
}

function applySizes(grid, keys, values) {
  keys.forEach((key, index) => grid.style.setProperty(`--${key}`, `${values[index]}fr`));
}

function setSplit(values, index, other, ratio, total) {
  const bounded = Math.max(.28, Math.min(.72, ratio));
  values[index] = total * bounded;
  values[other] = total * (1 - bounded);
}

function addDivider(grid, first, second, axis, label, values, keys, index, other, outer) {
  const divider = element("div", "divider");
  divider.dataset.axis = axis;
  if (outer === "overview") divider.dataset.overviewSize = "";
  divider.tabIndex = 0;
  divider.setAttribute("role", "separator");
  divider.setAttribute("aria-label", label);
  divider.setAttribute("aria-orientation", axis === "x" ? "vertical" : "horizontal");
  const location = () => axis === "x"
    ? [first.offsetLeft + first.offsetWidth, second.offsetLeft, grid.clientHeight]
    : [first.offsetTop + first.offsetHeight, second.offsetTop, grid.clientWidth];
  function position() {
    if (!divider.isConnected) return;
    const [start, end, span] = location();
    const midpoint = (start + end) / 2;
    if (axis === "x") {
      divider.style.left = `${midpoint}px`;
      divider.style.top = "0";
      divider.style.height = `${span}px`;
    } else {
      divider.style.top = `${midpoint}px`;
      divider.style.left = "0";
      divider.style.width = `${span}px`;
    }
    divider.setAttribute("aria-valuenow", Math.round(values[index] * 100 / (values[index] + values[other])));
  }
  divider.setAttribute("aria-valuemin", "28");
  divider.setAttribute("aria-valuemax", "72");
  function resize(ratio, total) {
    setSplit(values, index, other, ratio, total);
    applySizes(grid, keys, values);
    position();
  }
  let drag = null;
  const coordinate = (event) => axis === "x" ? event.clientX : event.clientY;
  divider.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    const pixels = axis === "x"
      ? first.offsetWidth + second.offsetWidth
      : first.offsetHeight + second.offsetHeight;
    if (!pixels) return;
    const total = values[index] + values[other];
    drag = { id: event.pointerId, origin: coordinate(event), ratio: values[index] / total, pixels, total };
    divider.setPointerCapture(event.pointerId);
    divider.dataset.dragging = "";
    document.body.dataset.resizing = axis;
    event.preventDefault();
  });
  divider.addEventListener("pointermove", (event) => {
    if (event.pointerId !== drag?.id) return;
    resize(drag.ratio + (coordinate(event) - drag.origin) / drag.pixels, drag.total);
  });
  const endDrag = (event) => {
    if (event.pointerId !== drag?.id) return;
    drag = null;
    delete divider.dataset.dragging;
    delete document.body.dataset.resizing;
  };
  divider.addEventListener("lostpointercapture", endDrag);
  divider.addEventListener("pointercancel", endDrag);
  divider.addEventListener("pointerup", endDrag);
  divider.addEventListener("dblclick", () => resize(.5, values[index] + values[other]));
  divider.addEventListener("keydown", (event) => {
    const [back, forward] = axis === "x" ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"];
    const total = values[index] + values[other];
    const ratio = values[index] / total;
    const steps = { [back]: ratio - .05, [forward]: ratio + .05, Home: .5 };
    if (!Object.hasOwn(steps, event.key)) return;
    event.preventDefault();
    resize(steps[event.key], total);
  });
  divider.title = t(`${label}. Arrastra o usa las flechas. Doble clic para centrar.`, `${label}. Drag or use the arrow keys. Double-click to center.`);
  grid.append(divider);
  dividerObserver.observe(grid);
  dividerObserver.observe(first);
  dividerObserver.observe(second);
  activeDividers.push(position);
  position();
}

function addCrossGrip(groups, widths, heights, widthKeys, heightKeys) {
  const [topLeft, topRight, bottomLeft] = groups;
  const hint = t("Mover los cuatro recuadros. Arrastra o usa las flechas. Doble clic para centrar.", "Resize the four panels. Drag or use the arrow keys. Double-click to center.");
  const grip = element("button", "cross-grip");
  grip.type = "button";
  grip.title = hint;
  grip.setAttribute("aria-label", hint);
  grip.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#icon-grip"/></svg>';
  layout.append(grip);
  function position() {
    grip.style.left = `${(topLeft.offsetLeft + topLeft.offsetWidth + topRight.offsetLeft) / 2}px`;
    grip.style.top = `${(topLeft.offsetTop + topLeft.offsetHeight + bottomLeft.offsetTop) / 2}px`;
  }
  const split = (values) => values[0] / (values[0] + values[1]);
  function adjust(x, y) {
    setSplit(widths, 0, 1, x, widths[0] + widths[1]);
    setSplit(heights, 0, 1, y, heights[0] + heights[1]);
    applySizes(layout, widthKeys, widths);
    applySizes(layout, heightKeys, heights);
    activeDividers.forEach((place) => place());
  }
  let drag = null;
  grip.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    drag = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      width: topLeft.offsetWidth + topRight.offsetWidth,
      height: topLeft.offsetHeight + bottomLeft.offsetHeight,
      xRatio: split(widths), yRatio: split(heights)
    };
    grip.setPointerCapture(event.pointerId);
    grip.dataset.dragging = "";
    document.body.dataset.resizing = "xy";
    event.preventDefault();
  });
  grip.addEventListener("pointermove", (event) => {
    if (event.pointerId !== drag?.id) return;
    adjust(drag.xRatio + (event.clientX - drag.x) / drag.width,
      drag.yRatio + (event.clientY - drag.y) / drag.height);
  });
  grip.addEventListener("lostpointercapture", () => {
    drag = null;
    delete grip.dataset.dragging;
    delete document.body.dataset.resizing;
  });
  grip.addEventListener("dblclick", () => adjust(.5, .5));
  grip.addEventListener("keydown", (event) => {
    const x = split(widths);
    const y = split(heights);
    const steps = { ArrowLeft: [x - .05, y], ArrowRight: [x + .05, y],
      ArrowUp: [x, y - .05], ArrowDown: [x, y + .05], Home: [.5, .5] };
    if (!Object.hasOwn(steps, event.key)) return;
    event.preventDefault();
    adjust(...steps[event.key]);
  });
  activeDividers.push(position);
  position();
}

let activeDividers = [];
const dividerObserver = new ResizeObserver(() => activeDividers.forEach((position) => position()));

function teamScores() {
  return Object.fromEntries(Object.entries(teams).map(([code, team]) => {
    const scores = team.speakers.map((id) => cards.get(id).score.value)
      .map((value) => scoreRange(value) ? Number(value) : null);
    return [code, { scores, total: scores.includes(null) ? null : scores[0] + scores[1] }];
  }));
}

function rankWarnings(totals) {
  const conflicts = new Set();
  const tied = [];
  for (const [index, higher] of rankings.entries()) {
    if (!higher || totals[higher].total === null) continue;
    for (const lower of rankings.slice(index + 1)) {
      if (!lower || totals[lower].total === null || totals[higher].total > totals[lower].total) continue;
      conflicts.add(higher).add(lower);
      if (totals[higher].total === totals[lower].total) tied.push(`${higher}–${lower}`);
    }
  }
  return { conflicts, tied };
}

function teamSummary(code, totals) {
  const rank = rankings.indexOf(code) + 1;
  const { scores, total } = totals[code];
  const sum = total ?? (scores.some((score) => score !== null) ? scores.map((score) => score ?? "—").join(" + ") : "—");
  return { rank, position: rank ? t(`${rank}.º`, `${rank}.`) : t("Sin puesto", "Unplaced"), sum };
}

function dropTarget(target, type, drop) {
  target.addEventListener("dragover", (event) => {
    if (!Array.from(event.dataTransfer.types).includes(type)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    target.dataset.dropTarget = "";
  });
  target.addEventListener("dragleave", (event) => {
    if (!event.relatedTarget || !(event.relatedTarget instanceof Node) || !target.contains(event.relatedTarget)) {
      delete target.dataset.dropTarget;
    }
  });
  target.addEventListener("drop", (event) => {
    delete target.dataset.dropTarget;
    const value = event.dataTransfer.getData(type);
    if (!value) return;
    event.preventDefault();
    drop(value);
  });
}

function draggable(button, type, value) {
  button.draggable = true;
  button.addEventListener("dragstart", (event) => {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData(type, value);
  });
}

const rankDragType = "application/x-bp-rank";
const comparisonDragType = "application/x-bp-comparison";


const sidebarRankBoard = createRankBoard({ list: byId("rank-list"), pool: byId("sidebar-rank-pool"), positions: rankings, dragType: rankDragType, onChange: updateRankings, teams, t, teamCode, element, draggable, dropTarget });
const dialogRankBoard = createRankBoard({ list: byId("dialog-rank-list"), pool: byId("dialog-rank-pool"), positions: rankings, dragType: rankDragType, onChange: updateRankings, teams, t, teamCode, element, draggable, dropTarget });
const positionsDialog = byId("positions-dialog");
const judgeStrip = byId("judge-strip");
const addJudgeButton = byId("add-judge");
const maxJudges = 4;
const judgePanels = [];

function judgeDefaultName(number) { return t(`Juez ${number}`, `Judge ${number}`); }
function judgeName(judge) { return judge.custom ? judge.name : judgeDefaultName(judge.number); }

function openPositionsDialog() {
  updateRankings();
  if (!positionsDialog.open) positionsDialog.showModal();
}

function renderSidebarRankings(conflicts = new Set()) {
  sidebarRankBoard.render(conflicts);
}

byId("open-positions").addEventListener("click", openPositionsDialog);
positionsDialog.addEventListener("click", (event) => {
  if (event.target === positionsDialog) positionsDialog.close();
});

function refreshJudgeLabels(judge) {
  const name = judgeName(judge);
  judge.caption.textContent = name;
  judge.toggle.title = t(`Posiciones preliminares · ${name}`, `Preliminary positions · ${name}`);
  judge.toggle.setAttribute("aria-label", judge.toggle.title);
  judge.remove.setAttribute("aria-label", t(`Quitar ${name}`, `Remove ${name}`));
  judge.remove.title = judge.remove.getAttribute("aria-label");
  judge.list.setAttribute("aria-label", t(`Posiciones por cámara · ${name}`, `Team positions · ${name}`));
  judge.pool.setAttribute("aria-label", t(`Puestos libres · ${name}`, `Open places · ${name}`));
  judge.field.placeholder = t("Nombre del juez", "Judge name");
  judge.field.setAttribute("aria-label", t(`Nombre · ${name}`, `Name · ${name}`));
  judge.roleSelect?.setAttribute("aria-label", t(`Tipo de juez · ${name}`, `Judge type · ${name}`));
}

function setJudgeRole(judge, role, control) {
  const existingPrincipal = judge
    ? (mainJudgeRole === "principal" ? "main" : judgePanels.find((candidate) => candidate !== judge && candidate.role === "principal"))
    : judgePanels.find((candidate) => candidate.role === "principal");
  if (role === "principal" && existingPrincipal) {
    control.value = judge ? judge.role : mainJudgeRole;
    byId("judge-role-status").textContent = t("Ya hay un juez principal. Cámbialo primero para asignar otro.", "A principal judge is already set. Change that role first to assign another.");
    return;
  }
  byId("judge-role-status").textContent = "";
  if (judge) judge.role = role;
  else mainJudgeRole = role;
  byId("main-judge-role").value = mainJudgeRole;
  for (const panelist of judgePanels) if (panelist.roleSelect) panelist.roleSelect.value = panelist.role;
  updateRankings();
}

function addJudgePanel(open = false, preferredNumber = null) {
  if (judgePanels.length >= maxJudges) return;
  const number = preferredNumber && !judgePanels.some((judge) => judge.number === preferredNumber)
    ? preferredNumber
    : Array.from({ length: maxJudges }, (_, index) => index + 1)
      .find((candidate) => !judgePanels.some((judge) => judge.number === candidate));
  const ranks = Array(rankings.length).fill(null);
  const panel = element("details", "judge-panel");
  panel.open = open;
  const toggle = element("summary");
  const caption = element("span", "judge-name");
  toggle.append(element("span", "judge-short", `J${number}`), caption);
  const list = element("div", "rank-list");
  list.setAttribute("role", "group");
  const pool = element("div", "rank-pool");
  pool.setAttribute("role", "group");
  const body = element("div", "judge-rank");
  const actions = element("div", "judge-actions");
  const field = element("input", "judge-input");
  field.type = "text";
  field.maxLength = 60;
  const roleField = element("label", "judge-role-field");
  roleField.append(element("span", "", t("Tipo", "Type")));
  const roleSelect = element("select", "judge-role-select");
  for (const [value, label] of [["panelista", t("Panelista", "Panelist")], ["principal", t("Principal", "Chair")], ["trainee", "Trainee"]]) {
    const option = element("option", "", label);
    option.value = value;
    roleSelect.append(option);
  }
  roleSelect.setAttribute("aria-label", t(`Tipo de juez · J${number}`, `Judge type · J${number}`));
  roleField.append(roleSelect);
  const remove = iconButton("×", "", "judge-remove");
  const judge = { number, name: "", custom: false, role: "panelista", ranks, panel, toggle, caption, field, roleSelect, remove, list, pool };
  refreshJudgeLabels(judge);
  roleSelect.addEventListener("change", () => setJudgeRole(judge, roleSelect.value, roleSelect));
  field.addEventListener("input", () => {
    judge.custom = Boolean(field.value.trim());
    judge.name = field.value.trim();
    refreshJudgeLabels(judge);
    updateRankings();
  });
  remove.addEventListener("click", () => {
    const name = judgeName(judge);
    if ((judge.custom || ranks.some(Boolean)) &&
        !window.confirm(t(`¿Quitar a ${name} y sus posiciones preliminares?`, `Remove ${name} and their preliminary positions?`))) return;
    judgePanels.splice(judgePanels.indexOf(judge), 1);
    panel.remove();
    addJudgeButton.disabled = false;
    addJudgeButton.focus({ preventScroll: true });
    updateRankings();
  });
  actions.append(field, remove);
  body.append(actions, roleField, list, pool);
  panel.append(toggle, body);
  judgePanels.push(judge);
  judgeStrip.append(panel);
  judge.board = createRankBoard({ list, pool, positions: ranks, dragType: `${rankDragType}-judge-${number}`, onChange: updateRankings, teams, t, teamCode, element, draggable, dropTarget });
  judge.board.render();
  addJudgeButton.disabled = judgePanels.length === maxJudges;
  if (open) {
    toggle.focus({ preventScroll: true });
    judgeStrip.scrollLeft = judgeStrip.scrollWidth;
  }
}

function resetJudgePanels() {
  judgePanels.length = 0;
  judgeStrip.replaceChildren();
  addJudgePanel();
}

function exportJudgePositions(body) {
  const filledPanels = judgePanels.filter((judge) => judge.custom || judge.ranks.some(Boolean));
  if (!filledPanels.length) return;
  const section = element("section", "export-judges");
  section.append(element("h2", "", t("Posiciones preliminares del panel", "Panel preliminary positions")));
  for (const judge of filledPanels) {
    const entry = element("article");
    const order = element("ol");
    judge.ranks.forEach((code, index) => {
      if (!code) return;
      const team = element("li", "", `${teamCode(code)} · ${teams[code].name}`);
      team.value = index + 1;
      order.append(team);
    });
    entry.append(element("h3", "", judgeName(judge)));
    if (order.childElementCount) entry.append(order);
    section.append(entry);
  }
  body.append(section);
}

addJudgeButton.addEventListener("click", () => addJudgePanel(true));
addJudgeButton.addEventListener("click", updateRankings);
resetJudgePanels();
byId("main-judge-role").addEventListener("change", (event) => setJudgeRole(null, event.currentTarget.value, event.currentTarget));

function updateRankings() {
  byId("sidebar-rank-note").textContent = t("Arrastra un equipo a otra posición o pulsa un número y luego un equipo.", "Drag a team to another place or tap a number, then a team.");
  const hasChair = mainJudgeRole === "principal" || judgePanels.some((judge) => judge.role === "principal");
  byId("judge-role-help").textContent = hasChair
    ? t("Principal, Panelista y Trainee cuentan en la mayoría si tienen los cuatro puestos. Solo Principal desempata.", "Chair, Panelist and Trainee all count in the majority once all four places are set. Only the Chair breaks ties.")
    : t("Todos los roles cuentan con cuatro puestos completos. No hay Principal: los empates quedan sin resolver.", "All roles count with four places set. No Chair is assigned, so ties remain unresolved.");
  const totals = teamScores();
  const { conflicts, tied } = rankWarnings(totals);
  renderSidebarRankings(conflicts);
  dialogRankBoard.render(conflicts);
  for (const judge of judgePanels) judge.board?.render(conflicts);
  const missing = Object.values(totals).flatMap(({ scores }) => scores).filter((score) => score === null).length;
  byId("dialog-rank-auto").disabled = missing > 0;
  const notice = byId("dialog-rank-status");
  const messages = [];
  if (missing) messages.push(t(`Faltan ${missing} ${missing === 1 ? "speak válido" : "speaks válidos"}. Las sumas incompletas se omiten.`,
    `${missing} valid ${missing === 1 ? "speak is" : "speaks are"} missing. Incomplete sums are omitted.`));
  if (conflicts.size) messages.push(t(`Sumas incompatibles con las posiciones${tied.length ? ` · empate ${tied.join(", ")}` : ""}.`,
    `Sums incompatible with positions${tied.length ? ` · tie ${tied.join(", ")}` : ""}.`));
  notice.textContent = messages.join(" ");
  notice.toggleAttribute("data-warning", conflicts.size > 0);
  for (const team of layout.querySelectorAll(".team")) {
    const code = team.dataset.team;
    const summary = team.querySelector(".team-summary");
    const { rank, position, sum } = teamSummary(code, totals);
    summary.replaceChildren();
    if (rank) {
      const badge = element("span", "position-badge", rank);
      badge.dataset.place = rank;
      badge.setAttribute("aria-label", t(`${position} puesto`, `Place ${rank}`));
      summary.append(badge);
    } else {
      summary.append(element("span", "", position));
    }
    summary.append(element("span", "", `Σ ${sum}${conflicts.has(code) ? " ⚠" : ""}`));
    summary.title = conflicts.has(code) ? t("Suma incompatible con la posición", "Sum incompatible with position") :
      (totals[code].total === null ? t("Suma pendiente de completar", "Sum pending completion") : t("Posición y suma de speaks", "Position and speaker points sum"));
    summary.setAttribute("aria-label", t(`${teamCode(code)}: posición actual ${position}, pulsa para abrir los puestos`, `${teamCode(code)}: current place ${position}, press to open rankings`));
    summary.toggleAttribute("data-conflict", conflicts.has(code));
  }
  renderCallAnalysis();
  scheduleLocalSave();
}

function currentJudgeRecords() {
  const toPositions = (ranks) => Object.fromEntries(Object.keys(teams).map((code) => {
    const index = ranks.indexOf(code);
    return [code, index < 0 ? null : index + 1];
  }));
  const records = [{ name: t("Juez principal", "Main judge"), role: mainJudgeRole, positions: toPositions(rankings) }];
  for (const judge of judgePanels) records.push({ name: judgeName(judge), role: judge.role, positions: toPositions(judge.ranks) });
  return records.map((judge) => ({ ...judge, active: Object.values(judge.positions).every(Number.isInteger) }));
}

function renderCallAnalysis() {
  const results = calculateCallResults(currentJudgeRecords());
  byId("call-panel-count").textContent = t(
    `${results.eligibleJudgeCount} ${results.eligibleJudgeCount === 1 ? "juez válido" : "jueces válidos"} con las cuatro posiciones completas`,
    `${results.eligibleJudgeCount} ${results.eligibleJudgeCount === 1 ? "eligible judge" : "eligible judges"} with all four places set`
  );
  const discussion = byId("discussion-order-list");
  discussion.replaceChildren();
  for (const key of results.discussionOrder) {
    const comparison = results.comparisons[key];
    const [a, b] = comparison.teams;
    const row = element("article", "discussion-row");
    row.toggleAttribute("data-contested", comparison.votesForA > 0 && comparison.votesForB > 0);
    row.append(element("span", "discussion-pair", `${teamCode(a)} · ${teams[a].name} vs ${teamCode(b)} · ${teams[b].name}`));
    row.append(element("span", "discussion-votes", `${comparison.votesForA}–${comparison.votesForB}`));
    const details = element("details", "discussion-details");
    details.append(element("summary", "", t("Ver votos del panel", "View panel votes")));
    const votes = element("ul", "discussion-judges");
    if (!comparison.details.length) votes.append(element("li", "", t("Sin jueces con las cuatro posiciones completas", "No judges with all four places set")));
    for (const vote of comparison.details) {
      const roleName = vote.role === "principal" ? t("principal", "chair") : vote.role === "trainee" ? "trainee" : t("panelista", "panelist");
      votes.append(element("li", "", `${vote.name} · ${roleName}: ${teamCode(vote.winner)}`));
    }
    details.append(votes);
    row.append(details);
    discussion.append(row);
  }

  const voting = byId("voting-result-list");
  voting.replaceChildren();
  for (const result of results.teamResults) {
    const card = element("article", "voting-result-card");
    if (result.position) card.dataset.place = result.position;
    const place = result.position ? String(result.position) : "—";
    card.append(element("span", "voting-place", place), element("strong", "voting-team", `${teamCode(result.team)} · ${teams[result.team].name}`));
    const outcomes = [];
    if (result.winsAgainst.length) outcomes.push(`${t("Victorias", "Wins")}: ${result.winsAgainst.map(teamCode).join(", ")}`);
    if (result.lossesAgainst.length) outcomes.push(`${t("Derrotas", "Losses")}: ${result.lossesAgainst.map(teamCode).join(", ")}`);
    card.append(element("span", "voting-outcomes", outcomes.join(" · ") || t("Sin comparativas decididas", "No decided comparisons")));
    voting.append(card);
  }
  const warning = byId("voting-incoherences");
  warning.replaceChildren();
  if (results.hasIncoherences) warning.append(element("p", "voting-warning", t(
    "Hay contradicciones o ciclos entre los resultados. El gestor no fija un orden final.",
    "The results contain contradictions or cycles. The manager leaves the final order unresolved."
  )));
}

function rankByScores() {
  const totals = teamScores();
  if (Object.values(totals).some(({ total }) => total === null)) return;
  const ordered = [...rankings.filter(Boolean), ...Object.keys(teams).filter((code) => !rankings.includes(code))];
  ordered.sort((a, b) => totals[b].total - totals[a].total);
  rankings.splice(0, rankings.length, ...ordered);
  dialogRankBoard.resetSelection();
  updateRankings();
}

function focusCameraControl(code) {
  layout.querySelector(`[data-team="${code}"] .team-expand`).focus({ preventScroll: true });
}

function toggleCamera(code) {
  if (view === "camara") {
    if (cameraFocus.returnPair) {
      openComparison(cameraFocus.returnPair);
      focusCameraControl(code);
    } else showGeneral();
    return;
  }
  cameraFocus = { code, returnPair: view === "comparacion" ? currentPair : null };
  focusedId = null;
  view = "camara";
  renderLayout();
  focusCameraControl(code);
  status(teams[code].name);
}

function renderLayout() {
  if (view !== "camara") cameraFocus = null;
  dismissArgumentLinks();
  if (command) closeCommand(false);
  setTyping(null);
  savedSelection = null;
  dividerObserver.disconnect();
  activeDividers = [];
  delete document.body.dataset.resizing;
  layout.replaceChildren();
  layout.removeAttribute("style");
  layout.dataset.view = view;
  feedbackPanel.hidden = view !== "comparacion";
  const draft = feedbackPanel.hidden ? "" : comparisonNotes.get(currentPair) ?? "";
  if (feedback.value !== draft) feedback.value = draft;
  byId("feedback-pair").textContent = feedbackPanel.hidden ? "" : currentPair.map(teamCode).join(" vs. ");

  if (view === "foco") {
    const speaker = notebook.getSpeaker(focusedId);
    layout.append(createTeam(speaker.team, [speaker.id]));
  } else if (view === "camara") {
    const { code } = cameraFocus;
    layout.append(createTeam(code, teams[code].speakers));
  } else {
    const codes = view === "comparacion" ? currentPair : Object.keys(teams);
    const groups = codes.map((code) => createTeam(code, teams[code].speakers));
    layout.append(...groups);

    if (view === "camaras") {
      const widthKeys = ["width-AG-AO", "width-AO"];
      const heightKeys = ["height-alta", "height-baja"];
      const widths = getSizes("camaras-ancho", 2);
      const heights = getSizes("camaras-alto", 2);
      applySizes(layout, widthKeys, widths);
      applySizes(layout, heightKeys, heights);
      addDivider(layout, groups[0], groups[1], "x", t("Ancho de las columnas de cámaras", "Width of team columns"), widths, widthKeys, 0, 1, "overview");
      addDivider(layout, groups[0], groups[2], "y", t("Altura de cámaras altas y bajas", "Height of opening and closing teams"), heights, heightKeys, 0, 1, "overview");
      addCrossGrip(groups, widths, heights, widthKeys, heightKeys);
    } else {
      const widthKeys = ["width-izquierda", "width-derecha"];
      const widths = getSizes(`comparacion-${codes.join("-")}`, 2);
      applySizes(layout, widthKeys, widths);
      addDivider(layout, groups[0], groups[1], "x", t(`Ancho de ${codes.map(teamCode).join(" y ")}`, `Width of ${codes.map(teamCode).join(" and ")}`),
        widths, widthKeys, 0, 1, true);
    }
  }

  activeDividers.forEach((position) => position());
  for (const [id, record] of cards) {
    const expanded = view === "foco" && id === focusedId;
    const role = notebook.getSpeaker(id).role;
    const label = expanded ? t("Volver a vista general", "Back to overview") : t(`Enfocar • ${role}`, `Focus • ${role}`);
    record.info.setAttribute("aria-expanded", "false");
    record.focus.textContent = expanded ? "▦" : "⤢";
    record.focus.title = label;
    record.focus.setAttribute("aria-label", label);
  }
  updateFilter();
  updateRankings();
  updateDock();
  watchComparisonClashes();
}

function currentIndex() {
  return notebook.getSpeakerIndex(focusedId ?? lastSpeaker);
}

function updateDock() {
  const index = currentIndex();
  byId("previous").disabled = !cameraFocus && view !== "comparacion" && index === 0;
  byId("next").disabled = !cameraFocus && view !== "comparacion" && index === speakers.length - 1;
  byId("overview").disabled = view === generalView;
  byId("sidebar-overview").disabled = view === generalView;
  const comparisonIndex = view === "comparacion" ? comparisons.indexOf(currentPair) : -1;
  byId("comparison-up").disabled = comparisonIndex <= 0;
  byId("comparison-down").disabled = comparisons.length === 0 || (comparisonIndex >= 0 && comparisonIndex >= comparisons.length - 1);
  for (const [id, button] of dockButtons) {
    button.setAttribute("aria-pressed", String(view === "foco" && id === focusedId));
    button.toggleAttribute("data-compared", view === "comparacion" && currentPair.includes(button.dataset.team));
  }
  for (const [pair, button] of comparisonButtons) {
    button.setAttribute("aria-pressed", String(view === "comparacion" && currentPair === pair));
  }
}

function showSpeaker(id, focusNotes = true) {
  focusedId = id;
  lastSpeaker = id;
  view = "foco";
  renderLayout();
  if (focusNotes) {
    const record = cards.get(id);
    (filters.size ? record.filtered : record.notes).focus();
  }
  const speaker = speakers[currentIndex()];
  status(t(`${currentIndex() + 1} de ${speakers.length} · ${speaker.role}`, `${currentIndex() + 1} of ${speakers.length} · ${speaker.role}`));
}

function showGeneral() {
  const wasFocused = focusedId;
  const previousCamera = cameraFocus?.code;
  view = generalView;
  focusedId = null;
  renderLayout();
  status("");
  if (wasFocused) cards.get(wasFocused).focus.focus({ preventScroll: true });
  else if (previousCamera) focusCameraControl(previousCamera);
  else dockButtons.get(lastSpeaker ?? speakers[0].id).focus({ preventScroll: true });
}

function openComparison(pair, focusControl = false) {
  currentPair = pair;
  readingComparison = false;
  view = "comparacion";
  focusedId = null;
  renderLayout();
  status(t(`${teamCode(currentPair[0])} frente a ${teamCode(currentPair[1])}`, `${teamCode(currentPair[0])} vs. ${teamCode(currentPair[1])}`));
  if (focusControl) comparisonButtons.get(pair).focus({ preventScroll: true });
}

function stepComparison(direction) {
  const anchor = focusedId ?? lastSpeaker;
  const team = cameraFocus?.code ?? notebook.getTeamForSpeaker(anchor);
  const pair = view === "comparacion" ? comparisons[comparisons.indexOf(currentPair) + direction]
    : comparisons.find((match) => !team || match.includes(team));
  if (pair) openComparison(pair, true);
}

function stepSpeech(direction, focusNotes = false) {
  const index = currentIndex();
  let id;
  if (view === "comparacion") {
    const code = direction < 0 ? currentPair[0] : currentPair[1];
    id = teams[code].speakers[direction < 0 ? 0 : 1];
  } else if (cameraFocus) {
    id = teams[cameraFocus.code].speakers[direction < 0 ? 0 : 1];
  } else {
    id = speakers[index < 0 ? (direction < 0 ? speakers.length - 1 : 0) : index + direction]?.id;
  }
  if (!id) return;
  showSpeaker(id, focusNotes);
  if (!focusNotes) dockButtons.get(id).focus({ preventScroll: true });
}

function comparisonDiagram(pair) {
  const namespace = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(namespace, "svg");
  svg.setAttribute("viewBox", "0 0 40 32");
  svg.setAttribute("aria-hidden", "true");
  for (const match of defaultComparisons) {
    const [[x1, y1], [x2, y2]] = match.map((code) => comparisonNodes[code]);
    const ellipse = document.createElementNS(namespace, "ellipse");
    const rotation = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    const x = (x1 + x2) / 2;
    const y = (y1 + y2) / 2;
    ellipse.setAttribute("class", "comp-edge");
    ellipse.setAttribute("cx", x);
    ellipse.setAttribute("cy", y);
    ellipse.setAttribute("rx", Math.hypot(x2 - x1, y2 - y1) / 2 + 3);
    ellipse.setAttribute("ry", "4.6");
    ellipse.setAttribute("transform", `rotate(${rotation} ${x} ${y})`);
    ellipse.toggleAttribute("data-match", pair === match);
    svg.append(ellipse);
  }
  for (const [code, [x, y]] of Object.entries(comparisonNodes)) {
    const node = document.createElementNS(namespace, "circle");
    node.setAttribute("class", "comp-node");
    node.setAttribute("cx", x);
    node.setAttribute("cy", y);
    node.setAttribute("r", "1.75");
    node.toggleAttribute("data-match", pair.includes(code));
    svg.append(node);
  }
  return svg;
}

function reorderComparison(from, to) {
  if (from < 0 || to < 0 || to >= comparisons.length || from === to) return;
  const [pair] = comparisons.splice(from, 1);
  comparisons.splice(to, 0, pair);
  byId("comparison-list").append(...comparisons.map((match) => comparisonButtons.get(match)));
  comparisonButtons.get(pair).focus({ preventScroll: true });
  status(t(`Comparativa ${to + 1} de ${comparisons.length} · ${pair.map(teamCode).join(" vs. ")}`, `Comparison ${to + 1} of ${comparisons.length} · ${pair.map(teamCode).join(" vs. ")}`));
}

function createComparisonButtons() {
  for (const pair of comparisons) {
    const key = pair.join("-");
    const title = pair.map((code) => teams[code].name).join(t(" frente a ", " vs. "));
    const button = element("button", "comparison-tile");
    button.type = "button";
    button.dataset.pair = key;
    button.title = title;
    button.setAttribute("aria-label", title);
    button.append(comparisonDiagram(pair));
    button.addEventListener("click", () => openComparison(pair, true));
    draggable(button, comparisonDragType, key);
    dropTarget(button, comparisonDragType, (moving) => {
      reorderComparison(comparisons.findIndex((match) => match.join("-") === moving), comparisons.indexOf(pair));
    });
    button.addEventListener("keydown", (event) => {
      if (!event.shiftKey || !["ArrowUp", "ArrowDown"].includes(event.key)) return;
      event.preventDefault();
      const index = comparisons.indexOf(pair);
      reorderComparison(index, index + (event.key === "ArrowUp" ? -1 : 1));
    });
    comparisonButtons.set(pair, button);
    byId("comparison-list").append(button);
  }
}

function keepSelection() {
  const selection = window.getSelection();
  if (!selection.rangeCount || selection.isCollapsed) {
    if (document.activeElement?.classList.contains("notes")) savedSelection = null;
    return;
  }
  const range = selection.getRangeAt(0);
  const start = range.startContainer.parentElement?.closest(".notes");
  const end = range.endContainer.parentElement?.closest(".notes");
  const target = (node, parent) => node.nodeType === Node.ELEMENT_NODE ? node.closest(".notes") : parent;
  const editor = target(range.startContainer, start);
  const sameEditor = editor && editor === target(range.endContainer, end);
  savedSelection = sameEditor ? { range: range.cloneRange(), editor } : null;
}

function textNodes(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  return nodes;
}

function makeMark(label) {
  const mark = element("mark", label);
  mark.dataset.label = label;
  mark.dataset.emoji = labelEmoji(label);
  mark.title = labels[label] ?? "";
  mark.style.backgroundColor = labelColor(label);
  return mark;
}

function updateFilter() {
  for (const { notes, filtered } of cards.values()) {
    const reading = view === "comparacion" && readingComparison && layout.contains(notes);
    notes.hidden = reading || filters.size > 0;
    filtered.hidden = !notes.hidden;
    filtered.replaceChildren();
    if (reading && !filters.size) {
      copyNotes(notes, filtered, true);
      continue;
    }
    if (!filters.size) continue;
    forEachFilteredFragment(notes, filters, (_key, fragment) => filtered.append(fragment));
    if (!filtered.childElementCount) {
      filtered.append(element("p", "filter-empty", t("Sin fragmentos de las etiquetas seleccionadas.", "No fragments for the selected tags.")));
    }
  }
  updateMirroredPois();
  renderArgumentLinks();
  renderOrganizedComparison();
}

const organizeComparison = byId("organize-comparison");
const organizedComparison = byId("organized-comparison");
const comparisonLabelOrder = ["definicion", "choque", "idea", "respuesta"];
function renderOrganizedComparison() {
  const comparing = view === "comparacion";
  organizeComparison.disabled = !comparing;
  organizeComparison.parentElement.title = comparing ? "" : t("Abre una comparativa para organizarla", "Open a comparison to organize it");
  const show = comparing && organizeComparison.checked;
  layout.hidden = show;
  organizedComparison.hidden = !show;
  updateComparisonReadingButton();
  organizedComparison.replaceChildren();
  if (!show) return;

  const extraLabels = [...Object.keys(labels).filter((key) => !comparisonLabelOrder.includes(key)), "others"];
  const activeLabels = [...comparisonLabelOrder, ...extraLabels].filter((key) => !filters.size || filters.has(key));
  const selection = new Set(activeLabels);
  const sides = [...layout.querySelectorAll(":scope > .team")].map((team) => {
    const groups = new Map(activeLabels.map((key) => [key, element("div", "organized-entries")]));
    for (const card of team.querySelectorAll(".speaker")) {
      const id = card.dataset.speaker;
      forEachFilteredFragment(cards.get(id).notes, selection, (key, fragment) => {
        const entry = element("div", "organized-entry");
        entry.dataset.speaker = id;
        entry.append(fragment, element("small", "organized-source", speakerCode(id)));
        groups.get(key).append(entry);
      }, false);
    }
    return { code: team.dataset.team, groups };
  });

  for (const key of activeLabels) {
    const columns = sides.map(({ groups }) => groups.get(key));
    if (!columns.some((entries) => entries.childElementCount)) continue;
    const section = element("section", "organized-label");
    section.dataset.label = key;
    const heading = key === "others" ? t("Sin etiqueta", "Untagged") : labels[key];
    const row = element("div", "organized-sides");
    row.append(...columns);
    const headingEl = element("h3");
    if (key !== "others") {
      const emoji = element("span", "label-emoji", labelEmoji(key));
      emoji.setAttribute("aria-hidden", "true");
      headingEl.append(emoji, " ");
    }
    headingEl.append(heading);
    section.append(headingEl, row);
    organizedComparison.append(section);
  }
  if (!organizedComparison.childElementCount) {
    organizedComparison.append(element("p", "filter-empty", t("Aún no hay fragmentos para mostrar en esta comparativa.", "There are no fragments to show in this comparison yet.")));
    return;
  }
  const sideNames = element("header", "organized-sides organized-side-names");
  for (const { code } of sides) {
    const heading = element("strong", "", `${teamCode(code)} · ${teams[code].name}`);
    heading.dataset.team = code;
    sideNames.append(heading);
  }
  organizedComparison.prepend(sideNames);
}

organizeComparison.addEventListener("change", () => {
  setTyping(null);
  savedSelection = null;
  renderOrganizedComparison();
});

function forEachFilteredFragment(notes, activeFilters, append, removable = true) {
  let run = [];
  let key = "others";
  function flush() {
    if (run.some((part) => typeof part !== "string" || part.trim()) && activeFilters.has(key)) {
      const fragment = element("p");
      if (key === "others") fragment.append(...run);
      else {
        const highlight = makeMark(key);
        highlight.append(...run);
        fragment.append(highlight);
      }
      append(key, fragment);
    }
    run = [];
  }
  function visit(node, label = "others") {
    if (node.nodeType === Node.TEXT_NODE) {
      if (key !== label) flush();
      key = label;
      run.push(node.data);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (node.matches(".poi-block[data-poi]")) {
      flush();
      if (activeFilters.has("poi")) {
        const copy = document.createDocumentFragment();
        addPoiCopy(node, copy, { removable });
        if (copy.firstElementChild) append("poi", copy.firstElementChild);
      }
      return;
    }
    if (node.matches(".label-box[data-label]")) {
      flush();
      if (node.textContent.trim() && activeFilters.has(node.dataset.label)) append(node.dataset.label, summarizeLabelBox(node));
      return;
    }
    if (node.matches(mentionSelector)) {
      if (key !== label) flush();
      key = label;
      run.push(makeArgumentMention(node.dataset.argumentTarget, node.dataset.team, node.dataset.mentionId));
      return;
    }
    if (node.matches("mark[data-link-id][data-label]")) {
      flush();
      if (activeFilters.has(node.dataset.label)) {
        const paragraph = element("p");
        paragraph.append(copyLabelMark(node));
        append(node.dataset.label, paragraph);
      }
      return;
    }
    const block = node.matches("div, p, br");
    if (block) flush();
    for (const child of node.childNodes) visit(child, node.matches("mark[data-label]") ? node.dataset.label : label);
    if (block) flush();
  }
  for (const node of notes.childNodes) visit(node);
  flush();
}

function setTyping(editor, label) {
  spaceRun = null;
  plainAfterLabel = null;
  typing = editor && label ? { editor, label } : null;
  syncCameraShortcutControls();
  for (const button of byId("labels").querySelectorAll(".label-button")) {
    button.setAttribute("aria-pressed", String(button.dataset.label === typing?.label));
  }
}

function syncCameraShortcutControls() {
  for (const team of document.querySelectorAll(".team")) {
    const occupied = (teams[team.dataset.team]?.speakers ?? []).some((id) => {
      const record = cards.get(id);
      return record && (record.notes.textContent.length > 0 || typing?.editor === record.notes);
    });
    const controls = team.querySelector(".camera-shortcuts");
    if (controls) controls.hidden = occupied;
  }
}

function editorRange(editor) {
  const selection = window.getSelection();
  if (!selection.rangeCount) return null;
  const range = selection.getRangeAt(0);
  return editor.contains(range.commonAncestorContainer) ? range.cloneRange() : null;
}

function selectRange(editor, range) {
  editor.focus({ preventScroll: true });
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}

function targetElement(node) {
  return node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
}

function containingMark(range) {
  return targetElement(range.startContainer)?.closest("mark[data-label]");
}

function leaveMark(range) {
  const mark = containingMark(range);
  if (!mark) return;
  const rest = document.createRange();
  rest.selectNodeContents(mark);
  rest.setStart(range.startContainer, range.startOffset);
  const tail = mark.cloneNode(false);
  tail.append(rest.extractContents());
  const boxed = mark.matches(".label-box");
  if (mark.textContent.trim()) {
    delete tail.dataset.linkId;
    delete tail.dataset.clashId;
  }
  if (tail.textContent || (!boxed && tail.querySelector("br"))) mark.after(tail);
  range.setStartAfter(mark);
  range.collapse(true);
  if (boxed && mark.lastElementChild?.matches(".label-point") && !mark.lastElementChild.textContent.trim()) {
    mark.lastElementChild.remove();
  }
  if (!mark.textContent && (boxed || !mark.querySelector("br"))) mark.remove();
}

function stopTyping(editor, separator = "") {
  const range = editorRange(editor);
  setTyping(null);
  if (range) {
    if (separator === "\n") range.deleteContents();
    range.collapse(false);
    const originalMark = containingMark(range);
    const boxed = originalMark?.matches(".label-box");
    leaveMark(range);
    if (separator === "\n") {
      const remaining = containingMark(range);
      if (remaining?.matches(".label-box")) {
        const point = element("span", "label-point");
        point.append(element("br"));
        const currentPoint = targetElement(range.startContainer)?.closest(".label-point");
        if (currentPoint && remaining.contains(currentPoint)) currentPoint.after(point);
        else remaining.append(point);
        range.setStart(point, 0);
        range.collapse(true);
      } else {
        const line = element("div");
        if (!boxed) {
          const tail = logicalLineRange(editor, range);
          tail.setStart(range.startContainer, range.startOffset);
          line.append(tail.extractContents());
        }
        if (!line.hasChildNodes()) line.append(element("br"));
        range.insertNode(line);
        range.setStart(line, 0);
        range.collapse(true);
      }
    } else if (separator) {
      const text = document.createTextNode(separator);
      if (boxed) {
        const line = element("div");
        line.append(text);
        range.insertNode(line);
      } else range.insertNode(text);
      range.setStart(text, text.length);
      range.collapse(true);
    }
    selectRange(editor, range);
    plainAfterLabel = editor;
  }
  status(t("Etiqueta cerrada.", "Tag closed."));
}

function startTyping(editor, label) {
  setTyping(editor, label);
  beginLabelBox(editor, label);
  status(t(`Etiqueta activa · ${labels[label]} · Triple espacio o Enter para cerrar`, `Tag active · ${labels[label]} · Triple space or Enter to close`));
}

function typeWithLabel(editor, value) {
  const range = editorRange(editor);
  if (!range) return;
  const { label } = typing;
  if (boxedLabels.has(label)) {
    const mark = containingMark(range);
    if (mark?.dataset.label !== label || !mark.contains(range.endContainer)) {
      range.deleteContents();
      selectRange(editor, range);
      beginLabelBox(editor, label);
    }
    document.execCommand("insertText", false, value);
    return;
  }
  if (range.collapsed && containingMark(range)?.dataset.label === label) {
    document.execCommand("insertText", false, value);
    return;
  }
  range.deleteContents();
  selectRange(editor, range);
  const mark = makeMark(label);
  mark.textContent = value;
  range.insertNode(mark);
  range.selectNodeContents(mark);
  range.collapse(false);
  selectRange(editor, range);
}

function findTextBeforeCaret(editor, caret, matches, length) {
  if (!caret?.collapsed) return null;
  const block = targetElement(caret.startContainer)?.closest(".label-point, .label-box, div, p");
  if (!block || !editor.contains(block)) return null;
  const prefix = caret.cloneRange();
  prefix.setStart(block, 0);
  if (!matches(prefix.toString())) return null;
  let remaining = length;
  for (const node of textNodes(block).reverse()) {
    if (!prefix.intersectsNode(node)) continue;
    const count = node === prefix.endContainer ? prefix.endOffset : node.length;
    if (count >= remaining) {
      prefix.setStart(node, count - remaining);
      return prefix;
    }
    remaining -= count;
  }
  return null;
}

function findPoiToken(editor, caret) {
  return findTextBeforeCaret(editor, caret, (text) => /(?:^|[^\p{L}\p{N}_])poi$/iu.test(text), 3);
}

function makePoi(code, direction, values = null) {
  const received = direction === "recibido";
  const block = element("div", "poi-block");
  block.contentEditable = "false";
  block.dataset.label = "poi";
  block.dataset.poi = code;
  block.dataset.direction = direction;
  const token = element("span", "poi-token");
  token.dataset.team = code;
  const header = element("div", "poi-head");
  header.append(token);
  block.append(header);
  for (const [index, key] of ["Question", "Answer"].entries()) {
    const line = element(values ? "div" : "label", "poi-line");
    line.dataset.poiLine = key.toLowerCase();
    line.append(element("strong", ""));
    if (values) {
      line.append(element("span", "", values[index]));
    } else {
      const field = element("textarea", "poi-field");
      field.rows = 1;
      field.dataset.poiField = key.toLowerCase();
      line.append(field);
    }
    block.append(line);
  }
  fillPoiLanguage(block);
  return block;
}

function fillPoiLanguage(block) {
  const code = block.dataset.poi;
  const received = block.dataset.direction === "recibido";
  const token = block.querySelector(".poi-token");
  const receiver = block.dataset.receiver;
  if (token) {
    token.textContent = received
      ? t(`POI recibido · de ${teamCode(code)}`, `POI received · from ${teamCode(code)}`)
      : t(`POI hecho · a ${teamCode(code)}`, `POI made · to ${teamCode(code)}`);
    if (receiver) token.textContent += ` · ${speakerCode(receiver)}`;
    token.title = received
      ? t(`Punto de información recibido de ${teams[code].name}`, `Point of information received from ${teams[code].name}`)
      : t(`Punto de información hecho a ${teams[code].name}`, `Point of information made to ${teams[code].name}`);
  }
  for (const line of block.querySelectorAll(".poi-line")) {
    const question = line.dataset.poiLine === "question";
    const strong = line.querySelector("strong");
    if (strong) strong.textContent = question ? t("Pregunta", "Question") : t("Respuesta", "Answer");
    const field = line.querySelector("textarea.poi-field");
    if (field) {
      field.placeholder = question
        ? (received ? t(`Pregunta de ${teamCode(code)}…`, `Question from ${teamCode(code)}…`) : t(`Pregunta a ${teamCode(code)}…`, `Question to ${teamCode(code)}…`))
        : t("Anota la respuesta…", "Write the answer…");
    }
  }
  const remove = block.querySelector(".poi-remove");
  if (remove) {
    remove.title = t("Borrar POI de ambas cámaras", "Delete POI from both teams");
    remove.setAttribute("aria-label", remove.title);
  }
}

function enablePoiRemoval(block, source) {
  const remove = iconButton("×", t("Borrar POI de ambas cámaras", "Delete POI from both teams"), "poi-remove");
  remove.addEventListener("click", () => {
    if (!source.parentNode) return;
    const origin = block.closest(".notes, .filtered-notes, .team-pois");
    const caret = document.createRange();
    caret.setStartBefore(source);
    caret.collapse(true);
    source.remove();
    updateFilter();
    if (origin?.matches(".notes")) {
      selectRange(origin, caret);
    } else {
      const focusTarget = origin?.matches(".filtered-notes") ? origin
        : origin?.hidden ? origin.closest(".team")?.querySelector(".notes:not([hidden]), .filtered-notes:not([hidden])")
        : origin?.querySelector("summary");
      focusTarget?.focus({ preventScroll: true });
    }
    status(t("POI borrado de ambas cámaras.", "POI deleted from both teams."));
  });
  block.querySelector(".poi-head").append(remove);
}

function addPoiCopy(source, destination, { receiver = null, removable = false } = {}) {
  const code = receiver?.team ?? source.dataset.poi;
  if (!Object.hasOwn(teams, code)) return;
  const fields = [...source.querySelectorAll("textarea.poi-field")];
  const direction = receiver || source.dataset.direction === "hecho" ? "hecho" : "recibido";
  const block = makePoi(code, direction, [fields[0]?.value ?? "", fields[1]?.value ?? ""]);
  if (receiver) {
    block.dataset.receiver = receiver.id;
    fillPoiLanguage(block);
  }
  if (removable) enablePoiRemoval(block, source);
  destination.append(block);
}

function collectMadePois() {
  const made = new Map(Object.keys(teams).map((code) => [code, []]));
  for (const receiver of speakers) {
    const notes = cards.get(receiver.id).notes;
    for (const block of notes.querySelectorAll('.poi-block[data-direction="recibido"]')) {
      made.get(block.dataset.poi)?.push({ block, receiver });
    }
  }
  return made;
}

function updateMirroredPois() {
  const made = collectMadePois();
  const visible = !filters.size || filters.has("poi");
  for (const team of layout.querySelectorAll(".team")) {
    const section = team.querySelector(".team-pois");
    const records = made.get(team.dataset.team);
    section.hidden = !visible || !records.length;
    const content = section.querySelector(".team-pois-content");
    content.replaceChildren();
    if (section.hidden) continue;
    section.querySelector("summary").textContent = t(`POI hechos · ${records.length}`, `POIs made · ${records.length}`);
    for (const { block, receiver } of records) addPoiCopy(block, content, { receiver, removable: true });
  }
}

function insertPoi(editor, tokenRange, code) {
  tokenRange.deleteContents();
  leaveMark(tokenRange);
  const block = makePoi(code, "recibido");
  enablePoiRemoval(block, block);
  const continuation = element("div");
  continuation.append(element("br"));
  const contents = document.createDocumentFragment();
  contents.append(block, continuation);
  tokenRange.insertNode(contents);
  updateMirroredPois();
  setTyping(null);
  const [question, answer] = block.querySelectorAll("textarea");
  question.focus();
  answer.addEventListener("keydown", (event) => {
    if (event.key !== "Tab" || event.shiftKey) return;
    event.preventDefault();
    const range = document.createRange();
    range.selectNodeContents(continuation);
    range.collapse(true);
    selectRange(editor, range);
  });
  status(t(`POI recibido · ${teams[code].name}`, `POI received · ${teams[code].name}`));
}

function placeCommand() {
  if (!command) return;
  const caret = command.range.getBoundingClientRect();
  const editor = command.editor.getBoundingClientRect();
  const anchor = caret.width || caret.height ? caret : editor;
  const left = Math.max(8, Math.min(anchor.left, document.documentElement.clientWidth - commandMenu.offsetWidth - 8));
  const below = caret.height ? caret.bottom + 6 : editor.top + 12;
  const top = Math.max(8, Math.min(below, window.innerHeight - commandMenu.offsetHeight - 8));
  commandMenu.style.left = `${left}px`;
  commandMenu.style.top = `${top}px`;
}

function openLabelMenu(editor = null, range = null, lineOffset = null, lineCaret = null) {
  if (filters.size) {
    status(t("Desmarca los filtros para etiquetar las notas.", "Uncheck the filters to tag notes."));
    return;
  }
  if (!editor && savedSelection?.editor.isConnected && !savedSelection.editor.hidden) {
    ({ editor, range } = savedSelection);
  }
  if (!editor) {
    const activeNotes = cards.get(focusedId ?? lastSpeaker)?.notes;
    editor = activeNotes?.isConnected ? activeNotes : layout.querySelector(".notes");
  }
  if (!editor) return;
  range ??= editorRange(editor);
  if (!range) {
    range = document.createRange();
    range.selectNodeContents(editor);
    range.collapse(false);
  }
  spaceRun = null;
  openCommand("labels", editor, range);
  if (lineCaret) Object.assign(command, { lineOffset, lineCaret });
}

function handleLabelShortcut(event) {
  if (event.defaultPrevented || event.isComposing || command || document.querySelector("dialog[open]")) return;
  const target = event.target instanceof Element ? event.target : null;
  if (target?.closest("input:not([type=checkbox]), textarea, select")) return;
  if (event.ctrlKey && !event.altKey && !event.metaKey && /^[1-9]$/.test(event.key)) {
    const key = Object.keys(labels)[Number(event.key) - 1];
    if (key) {
      event.preventDefault();
      if (!event.repeat) sidebarLabel(key);
    }
    return;
  }
  const slash = event.key === labelMenuKey || (event.key === "Unidentified" && event.code === "Slash");
  const alternate = event.altKey && !event.shiftKey && event.code === "KeyL";
  if ((!slash && !alternate) || event.metaKey || (event.ctrlKey && !event.getModifierState("AltGraph"))) return;
  event.preventDefault();
  if (!event.repeat) openLabelMenu(target?.closest(".notes"));
}

function openCommand(type, editor, range, tokenRange = null) {
  command = { type, editor, range, tokenRange };
  commandSearch.hidden = type !== "labels";
  commandSearch.value = "";
  byId("command-empty").hidden = true;
  byId("command-heading").textContent = type === "labels"
    ? (range.collapsed ? t("Etiqueta para seguir escribiendo", "Tag to keep typing") : t("Etiquetar selección", "Tag selection"))
    : t("¿Qué cámara hizo el POI?", "Which team made the POI?");
  const options = [];
  if (type === "labels") {
    for (const [key, name] of Object.entries(labels)) options.push({ key, name });
    options.push({ key: "", name: range.collapsed ? t("Terminar etiqueta", "End tag") : t("Quitar etiqueta", "Remove tag") });
  } else {
    const currentTeam = notebook.getTeamForSpeaker(editor.closest(".speaker").dataset.speaker);
    const opponents = currentTeam.endsWith("G") ? ["AO", "BO"] : ["AG", "BG"];
    for (const code of opponents) options.push({ key: code, name: `${teamCode(code)} · ${teams[code].name}` });
  }
  commandOptions.replaceChildren();
  options.forEach(({ key, name }, index) => {
    const button = element("button", `command-option${type === "labels" && key ? ` label-option ${key}` : ""}`);
    button.type = "button";
    button.dataset.shortcut = String(index + 1);
    button.dataset.searchName = normalizeLabelSearch(name);
    button.append(element("kbd", "", index + 1));
    if (key) {
      if (type === "labels") {
        button.style.backgroundColor = labelColors.get(key) ?? labelColor(key);
        const emoji = element("span", "label-emoji", labelEmoji(key));
        emoji.setAttribute("aria-hidden", "true");
        button.append(emoji);
      } else {
        const swatch = element("span", "swatch");
        swatch.setAttribute("aria-hidden", "true");
        swatch.dataset.team = key;
        button.append(swatch);
      }
    }
    button.append(element("span", "", name));
    button.addEventListener("click", () => chooseCommand(key || null));
    commandOptions.append(button);
  });
  commandMenu.hidden = false;
  placeCommand();
  (commandSearch.hidden ? commandOptions.firstElementChild : commandSearch).focus({ preventScroll: true });
}

function normalizeLabelSearch(text) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").trim().toLocaleLowerCase("es");
}

function filterCommand() {
  const query = normalizeLabelSearch(commandSearch.value);
  const number = /^\d+$/.test(query);
  let matches = 0;
  for (const option of commandOptions.children) {
    const visible = number ? option.dataset.shortcut.startsWith(query) : option.dataset.searchName.includes(query);
    option.hidden = !visible;
    if (visible) matches++;
  }
  byId("command-empty").hidden = matches > 0;
  placeCommand();
}

function closeCommand(restore, addSeparator = false) {
  if (!command) return;
  const { type, editor, range, lineCaret } = command;
  command = null;
  commandMenu.hidden = true;
  if (!restore || !editor.isConnected) return;
  selectRange(editor, lineCaret ?? range);
  if (type === "poi" && addSeparator) document.execCommand("insertText", false, " ");
}

function chooseCommand(key) {
  const selected = command;
  if (!selected) return;
  closeCommand(true);
  const { type, editor, range, tokenRange, lineOffset = null } = selected;
  if (type === "poi") {
    insertPoi(editor, tokenRange, key);
  } else if (!range.collapsed) {
    savedSelection = { editor, range };
    setTyping(null);
    applyLabel(key, lineOffset);
    if (key && lineOffset !== null) startTyping(editor, key);
  } else if (key) {
    startTyping(editor, key);
  } else {
    stopTyping(editor);
  }
}

function offerPoi(editor, caret) {
  const token = caret && findPoiToken(editor, caret);
  if (!token) return false;
  openCommand("poi", editor, caret, token);
  return true;
}

const boxedLabels = new Set(["idea", "respuesta", "definicion"]);

function makeLabelBox(label) {
  const box = makeMark(label);
  box.classList.add("label-box");
  return box;
}

function beginLabelBox(editor, label) {
  const caret = editorRange(editor);
  if (!caret?.collapsed) return;
  const mark = containingMark(caret);
  if (mark?.dataset.label === label) return;
  if (boxedLabels.has(label)) {
    const container = caret.startContainer;
    if (container.childNodes.length === 1 && container.firstChild.nodeName === "BR") {
      container.firstChild.remove();
    }
    const box = makeLabelBox(label);
    box.append(element("br"));
    caret.insertNode(box);
    caret.setStart(box, 0);
    caret.collapse(true);
  }
  selectRange(editor, caret);
}

function addLabelPoint(editor, caret, label) {
  if (!boxedLabels.has(label)) return false;
  let box = containingMark(caret);
  if (!box && caret.collapsed) {
    const prior = previousMarkOnLine(editor, caret);
    if (prior?.classList.contains("label-box")) {
      box = prior;
      caret.selectNodeContents(box.lastElementChild?.matches(".label-point") ? box.lastElementChild : box);
      caret.collapse(false);
    }
  }
  if (!box?.classList.contains("label-box") || box.dataset.label !== label || !box.contains(caret.endContainer)) {
    return false;
  }

  caret.deleteContents();
  let current = targetElement(caret.startContainer).closest(".label-point");
  if (!current && caret.startContainer === box) {
    const previous = box.childNodes[caret.startOffset - 1];
    if (previous?.nodeType === Node.ELEMENT_NODE && previous.matches(".label-point")) {
      current = previous;
      caret.setStart(current, current.childNodes.length);
    }
  }
  const firstPoint = box.querySelector(":scope > .label-point");
  const tail = caret.cloneRange();
  if (current) tail.setEnd(current, current.childNodes.length);
  else if (firstPoint) tail.setEndBefore(firstPoint);
  else tail.setEnd(box, box.childNodes.length);
  const point = element("span", "label-point");
  point.append(tail.extractContents());
  if (!point.textContent) point.replaceChildren(element("br"));
  if (current) {
    if (!current.textContent) current.replaceChildren(element("br"));
    current.after(point);
  } else {
    if (!box.firstChild || box.firstChild === firstPoint) box.prepend(element("br"));
    box.insertBefore(point, firstPoint);
  }
  caret.setStart(point, 0);
  caret.collapse(true);
  selectRange(editor, caret);
  startTyping(editor, label);
  return true;
}

function unwrapLabelMark(mark) {
  if (mark.matches(".label-box")) {
    for (const point of mark.querySelectorAll(":scope > .label-point")) {
      const line = element("div");
      line.append(...point.childNodes);
      point.replaceWith(line);
    }
  }
  mark.replaceWith(...mark.childNodes);
}

function copyLabelMark(source) {
  const label = source.dataset.label;
  const mark = source.matches(".label-box") ? makeLabelBox(label) : makeMark(label);
  if (source.dataset.linkId) mark.dataset.linkId = source.dataset.linkId;
  copyNotes(source, mark);
  return mark;
}

function labelBoxLead(box) {
  const parts = [];
  for (const node of box.childNodes) {
    if (node.nodeType === Node.ELEMENT_NODE && node.matches(".label-point")) break;
    parts.push(node);
  }
  return parts;
}

function labelBoxTitle(box) {
  return labelBoxLead(box).filter((node) => !node.matches?.(".argument-mention")).map((node) => node.textContent).join("").trim();
}

function summarizeLabelBox(source) {
  const copy = copyLabelMark(source);
  const points = Array.from(copy.querySelectorAll(":scope > .label-point"));
  if (!points.length) return copy;
  const details = element("details", copy.className + " filtered-label-box");
  if (copy.dataset.linkId) details.dataset.linkId = copy.dataset.linkId;
  const title = element("summary");
  title.append(...labelBoxLead(copy));
  if (!title.textContent.trim()) title.textContent = labels[copy.dataset.label];
  details.append(title, ...points);
  return details;
}

const linkMenu = byId("link-menu");
const linkSearch = byId("link-search");
const linkChoices = byId("link-choices");
const comparisonLinks = byId("comparison-links");
const mentionSelector = ".argument-mention[data-argument-target]";
let linkSession = null;
let nextLinkId = 0;

function makeArgumentMention(targetId, team, mentionId = String(++nextLinkId)) {
  const mention = element("span", "argument-mention", teamCode(team));
  mention.dataset.argumentTarget = targetId;
  mention.dataset.mentionId = mentionId;
  mention.dataset.team = team;
  mention.contentEditable = "false";
  return mention;
}

function relationshipIndex() {
  const records = new Map();
  for (const [team, { name }] of Object.entries(teams)) {
    records.set(`team-${team}`, { team, title: name, detail: teamCode(team), kind: t("Cámara", "Team"), terms: normalizeLabelSearch(`camara cámara equipo team ${teamCode(team)} ${team} ${name}`) });
  }
  for (const { id, team, role } of speakers) {
    const { notes, card, name } = cards.get(id);
    const detail = `${teamCode(team)} · ${speakerCode(id)}`;
    const title = name.value.trim() || role;
    records.set(`speaker-${id}`, { card, id, team, title, detail, kind: t("Orador", "Speaker"), terms: normalizeLabelSearch(`orador speaker ${detail} ${id} ${title} ${role}`) });
    for (const mark of notes.querySelectorAll("mark[data-label]")) {
      if (!mark.textContent.trim()) continue;
      if (!mark.dataset.linkId || records.has(mark.dataset.linkId)) mark.dataset.linkId = String(++nextLinkId);
      const fragments = textNodes(mark).filter((node) => !node.parentElement.closest(mentionSelector)).map((node) => node.data);
      const kind = labels[mark.dataset.label];
      const title = mark.matches(".label-box") ? labelBoxTitle(mark) || fragments.join("").trim() : fragments.join("").trim();
      const terms = normalizeLabelSearch(`${detail} ${teamCode(team)} ${teams[team].name} ${kind} ${fragments.join(" ")}`);
      records.set(mark.dataset.linkId, { mark, card, id, team, title: title || kind, detail, kind, terms });
    }
  }
  return records;
}

function openArgumentLinks(editor, range) {
  if (!editor || !range || command || linkSession) return false;
  const mark = containingMark(range);
  const alreadyLinked = new Set([...(mark?.querySelectorAll(mentionSelector) ?? [])].map((item) => item.dataset.argumentTarget));
  const targets = [...relationshipIndex()].filter(([id, record]) =>
    (!mark || record.mark !== mark) && !alreadyLinked.has(id));
  const caret = range.cloneRange();
  caret.collapse(false);
  linkSession = { editor, range: caret, targets, options: [], active: -1 };
  linkSearch.value = "";
  linkMenu.hidden = false;
  linkSearch.setAttribute("aria-expanded", "true");
  renderLinkChoices();
  linkSearch.focus({ preventScroll: true });
  return true;
}

function renderLinkChoices() {
  if (!linkSession) return;
  const words = normalizeLabelSearch(linkSearch.value).trim().split(/\s+/).filter(Boolean);
  const matches = linkSession.targets.filter(([, { terms }]) => words.every((word) => terms.includes(word)));
  const suggestions = words.length ? matches : [
    ...matches.filter(([, record]) => !record.card),
    ...matches.filter(([, record]) => record.mark).slice(0, 3),
    ...matches.filter(([, record]) => record.card && !record.mark)
  ];
  linkSession.options = suggestions.slice(0, 10);
  linkChoices.replaceChildren();
  for (const [index, [id, { team, title, kind, detail }]] of linkSession.options.entries()) {
    const row = element("div", "link-choice");
    row.id = `link-option-${id}`;
    row.setAttribute("role", "option");
    const code = element("span", "argument-mention", teamCode(team));
    code.dataset.team = team;
    const description = element("span");
    description.append(element("strong", "", title), element("small", "", `${kind} · ${detail}`));
    row.append(code, description);
    row.addEventListener("pointerdown", (event) => event.preventDefault());
    row.addEventListener("click", () => pickArgument(index));
    linkChoices.append(row);
  }
  if (!linkSession.options.length) {
    linkChoices.append(element("p", "link-empty", t("Sin coincidencias", "No matches")));
  }
  linkChoices.scrollTop = 0;
  setActiveLink(linkSession.options.length ? 0 : -1);
  placeArgumentMenu();
}

function setActiveLink(index) {
  linkSession.active = index;
  for (const [position, row] of [...linkChoices.querySelectorAll('[role="option"]')].entries()) {
    row.setAttribute("aria-selected", String(position === index));
  }
  if (index < 0) linkSearch.removeAttribute("aria-activedescendant");
  else {
    const row = linkChoices.children[index];
    linkSearch.setAttribute("aria-activedescendant", row.id);
    if (row.offsetTop < linkChoices.scrollTop) linkChoices.scrollTop = row.offsetTop;
    const bottom = row.offsetTop + row.offsetHeight;
    if (bottom > linkChoices.scrollTop + linkChoices.clientHeight) linkChoices.scrollTop = bottom - linkChoices.clientHeight;
  }
}

function placeArgumentMenu() {
  if (!linkSession) return;
  const { editor, range } = linkSession;
  const caret = range.getBoundingClientRect();
  const anchor = caret.height ? caret : editor.getBoundingClientRect();
  const width = document.documentElement.clientWidth;
  const height = window.innerHeight;
  const top = anchor.bottom + 5 + linkMenu.offsetHeight <= height ? anchor.bottom + 5 : anchor.top - linkMenu.offsetHeight - 5;
  linkMenu.style.left = `${Math.max(8, Math.min(anchor.left, width - linkMenu.offsetWidth - 8))}px`;
  linkMenu.style.top = `${Math.max(8, Math.min(top, height - linkMenu.offsetHeight - 8))}px`;
}

function dismissArgumentLinks(restore = false) {
  if (!linkSession) return;
  const { editor, range } = linkSession;
  linkSession = null;
  linkMenu.hidden = true;
  linkSearch.setAttribute("aria-expanded", "false");
  linkSearch.removeAttribute("aria-activedescendant");
  if (restore && editor.isConnected) selectRange(editor, range);
}

function pickArgument(index) {
  const choice = linkSession?.options[index];
  if (!choice) return;
  const [id, { team, mark, card }] = choice;
  const { editor, range } = linkSession;
  dismissArgumentLinks();
  if (!editor.isConnected || !editor.contains(range.commonAncestorContainer) || (mark && !card.contains(mark))) return;
  const insertion = document.createDocumentFragment();
  const gap = document.createTextNode(" ");
  insertion.append(makeArgumentMention(id, team), gap);
  range.insertNode(insertion);
  range.setStart(gap, gap.length);
  range.collapse(true);
  selectRange(editor, range);
  renderArgumentLinks();
}

function* liveArgumentLinks() {
  if (![...cards.values()].some(({ notes }) => notes.querySelector(mentionSelector))) return;
  const records = relationshipIndex();
  for (const [id, { notes }] of cards) {
    for (const mention of notes.querySelectorAll(mentionSelector)) {
      const target = records.get(mention.dataset.argumentTarget);
      if (!target) continue;
      const mark = mention.closest("mark[data-label]");
      const base = records.get(`speaker-${id}`);
      let source = records.get(mark?.dataset.linkId);
      if (!source) {
        const caret = document.createRange();
        caret.setStartBefore(mention);
        caret.collapse(true);
        const line = logicalLineRange(notes, caret).cloneContents();
        for (const token of line.querySelectorAll(mentionSelector)) token.remove();
        source = { ...base, title: line.textContent.trim() || base.title, kind: t("Nota", "Note"), mention };
      }
      yield { source, target, mention };
    }
  }
}

function relationshipVerb(source) {
  return source.mark?.dataset.label === "respuesta" ? t("responde a", "responds to") : t("se vincula con", "links to");
}

function revealLinkedBlock(record) {
  const organized = !organizedComparison.hidden;
  let destination;
  if (!record.card) {
    const region = organized ? organizedComparison : layout;
    destination = region.querySelector(`[data-team="${CSS.escape(record.team)}"]`);
  } else if (record.mark || record.mention) {
    const { notes, filtered } = cards.get(record.id);
    const preview = organized ? organizedComparison : notes.hidden ? filtered : null;
    const selector = record.mark ? `[data-link-id="${record.mark.dataset.linkId}"]` : `[data-mention-id="${record.mention.dataset.mentionId}"]`;
    destination = preview ? preview.querySelector(selector) : record.mark ?? record.mention;
  } else {
    destination = organized ? organizedComparison.querySelector(`[data-speaker="${CSS.escape(record.id)}"]`) : record.card;
  }
  if (!destination) {
    status(t("El destino está oculto con estos filtros.", "The destination is hidden by these filters."));
    return;
  }
  if (destination.matches("details")) destination.open = true;
  destination.scrollIntoView({ block: "nearest", inline: "nearest" });
  destination.classList.add("linked-highlight");
  window.setTimeout(() => destination.classList.remove("linked-highlight"), 1200);
}

function renderArgumentLinks() {
  comparisonLinks.replaceChildren();
  comparisonLinks.hidden = true;
  if (view !== "comparacion") return;
  const matches = element("ul", "comparison-link-list");
  for (const { source, target, mention } of liveArgumentLinks()) {
    const targetVisible = target.card ? layout.contains(target.card) :
      [...layout.querySelectorAll(":scope > .team")].some((side) => side.dataset.team === target.team);
    if (!layout.contains(source.card) || !targetVisible) continue;
    const row = element("li");
    for (const record of [source, target]) {
      if (record === target) {
        const arrow = element("span", "link-verb");
        arrow.append(element("span", "link-arrow", "↓"), element("span", "", relationshipVerb(source)));
        arrow.firstElementChild.setAttribute("aria-hidden", "true");
        row.append(arrow);
      }
      const jump = element("button", "comparison-link-target");
      jump.type = "button";
      jump.dataset.team = record.team;
      jump.title = t(`Ver ${record.title} · ${record.detail}`, `View ${record.title} · ${record.detail}`);
      jump.append(element("small", "", `${record.detail} · ${record.kind}`), element("span", "", record.title));
      jump.addEventListener("click", () => revealLinkedBlock(record));
      row.append(jump);
    }
    const remove = iconButton("×", t(`Quitar vínculo entre «${source.title}» y «${target.title}»`, `Remove link between “${source.title}” and “${target.title}”`));
    remove.addEventListener("click", () => {
      mention.remove();
      updateFilter();
      byId("comparison-feedback").focus({ preventScroll: true });
    });
    row.append(remove);
    matches.append(row);
  }
  if (!matches.childElementCount) return;
  comparisonLinks.append(element("h3", "", t("Relaciones", "Relations")), matches);
  comparisonLinks.hidden = false;
}

function exportArgumentLinks(body) {
  const list = element("ul");
  for (const { source, target } of liveArgumentLinks()) {
    list.append(element("li", "", `${source.detail} · «${source.title}» → ${target.detail} · «${target.title}» (${relationshipVerb(source)})`));
  }
  if (!list.childElementCount) return;
  const section = element("section", "export-links");
  section.append(element("h2", "", t("Relaciones", "Relations")), list);
  body.append(section);
}

linkSearch.addEventListener("input", renderLinkChoices);
linkSearch.addEventListener("keydown", (event) => {
  if (!linkSession || event.isComposing) return;
  const { active, options } = linkSession;
  if (event.key === "Escape") {
    event.preventDefault();
    dismissArgumentLinks(true);
  } else if (["ArrowUp", "ArrowDown"].includes(event.key)) {
    event.preventDefault();
    if (options.length) setActiveLink((active + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
  } else if (event.key === "Enter" || (event.key === "Tab" && !event.shiftKey && active >= 0)) {
    event.preventDefault();
    pickArgument(active);
  }
});
linkSearch.addEventListener("blur", () => dismissArgumentLinks());
window.addEventListener("resize", placeArgumentMenu);
window.addEventListener("scroll", placeArgumentMenu, true);

function logicalLineRange(editor, caret) {
  const block = targetElement(caret.startContainer)?.closest(".label-point, .label-box, div, p");
  const container = block && editor.contains(block) ? block : editor;
  const line = document.createRange();
  line.selectNodeContents(container);

  function boundary(startNode, startOffset, endNode, endOffset) {
    if (caret.comparePoint(startNode, startOffset) >= 0) {
      line.setEnd(startNode, startOffset);
      return true;
    }
    if (caret.comparePoint(endNode, endOffset) <= 0) line.setStart(endNode, endOffset);
    return false;
  }

  function visit(parent) {
    for (const [index, node] of [...parent.childNodes].entries()) {
      if (node.nodeType === Node.TEXT_NODE) {
        for (let offset = node.data.indexOf("\n"); offset >= 0; offset = node.data.indexOf("\n", offset + 1)) {
          if (boundary(node, offset, node, offset + 1)) return true;
        }
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.matches("div, p, br, .label-point, .poi-block")) {
          if (boundary(parent, index, parent, index + 1)) return true;
        } else if (!node.matches(".label-box") && visit(node)) {
          return true;
        }
      }
    }
    return false;
  }

  visit(container);
  return line;
}

function previousMarkOnLine(editor, caret) {
  const line = logicalLineRange(editor, caret);
  const prefix = line.cloneRange();
  prefix.setEnd(caret.startContainer, caret.startOffset);
  const text = prefix.toString();
  const trimmed = text.trimEnd();
  if (!trimmed) return null;
  const previous = findTextBeforeCaret(editor, caret, () => true, text.length - trimmed.length + 1);
  return previous ? containingMark(previous) : null;
}

function runSpaceShortcut(editor, caret, spacesBefore = 2) {
  if (!caret?.collapsed) return false;
  const tagged = typing?.editor === editor || Boolean(containingMark(caret));
  const spaces = new RegExp(`[ \\u00a0]{${spacesBefore}}$`);
  const preceding = findTextBeforeCaret(editor, caret, (text) => spaces.test(text), spacesBefore);
  if (!preceding) return false;

  const line = logicalLineRange(editor, caret);
  if (line.comparePoint(preceding.startContainer, preceding.startOffset) !== 0) return false;
  if (!tagged && line.cloneContents().querySelector("mark[data-label]")) return false;

  preceding.deleteContents();
  spaceRun = null;
  selectRange(editor, preceding);
  if (tagged) {
    const hasText = logicalLineRange(editor, preceding).toString().trim();
    stopTyping(editor, hasText ? " " : "");
  } else {
    const wholeLine = logicalLineRange(editor, preceding);
    if (wholeLine.toString().trim()) {
      const prefix = wholeLine.cloneRange();
      prefix.setEnd(preceding.startContainer, preceding.startOffset);
      openLabelMenu(editor, wholeLine, prefix.toString().length, preceding);
    } else {
      wholeLine.collapse(true);
      openLabelMenu(editor, wholeLine);
    }
  }
  return true;
}

function labelForBreak(editor, caret) {
  if (!caret) return null;
  if (typing?.editor === editor) return typing.label;
  if (plainAfterLabel === editor) return null;
  return containingMark(caret)?.dataset.label ??
    targetElement(caret.endContainer)?.closest("mark[data-label]")?.dataset.label ??
    previousMarkOnLine(editor, caret)?.dataset.label ?? null;
}

function continueLabelOnNewLine(editor, caret, label) {
  caret.deleteContents();
  leaveMark(caret);
  const lineBreak = element("br");
  caret.insertNode(lineBreak);
  let next = lineBreak.nextSibling;
  while (next?.nodeType === Node.TEXT_NODE && !next.data) next = next.nextSibling;
  if (!next) lineBreak.after(element("br"));
  caret.setStartAfter(lineBreak);
  caret.collapse(true);
  selectRange(editor, caret);
  startTyping(editor, label);
}

function handleNoteBreak(editor, caret, soft) {
  spaceRun = null;
  if (!soft && offerPoi(editor, caret)) return true;
  const label = labelForBreak(editor, caret);
  const inMark = caret && containingMark(caret);
  if (soft) {
    if (!label) return false;
    if (!addLabelPoint(editor, caret, label)) continueLabelOnNewLine(editor, caret, label);
    return true;
  }
  if (typing?.editor === editor || inMark || label) {
    stopTyping(editor, "\n");
    return true;
  }
  return false;
}

function insertPlainText(editor, range, text) {
  plainAfterLabel = null;
  range.deleteContents();
  leaveMark(range);
  const node = document.createTextNode(text);
  range.insertNode(node);
  range.setStart(node, node.length);
  range.collapse(true);
  selectRange(editor, range);
}

function isSpaceKey(event) {
  return event.code === "Space" || [" ", "\u00a0", "Space", "Spacebar"].includes(event.key);
}

function handleNoteKey(event) {
  const editor = event.currentTarget;
  if (event.defaultPrevented || event.isComposing || event.target.closest(".poi-block")) return;
  const range = editorRange(editor);
  if (event.key === "@" && !event.repeat && openArgumentLinks(editor, range)) {
    event.preventDefault();
    return;
  }
  if (event.key === "Enter" || event.key === "Return" || event.code === "NumpadEnter") {
    if (handleNoteBreak(editor, range, event.shiftKey || event.getModifierState("Shift"))) event.preventDefault();
    return;
  }
  if (isSpaceKey(event) && !event.altKey && !event.metaKey && !event.ctrlKey) {
    if (event.repeat) {
      spaceRun = null;
    } else if (range?.collapsed && findTextBeforeCaret(editor, range, (text) => /[ \u00a0]{2}$/.test(text), 2) &&
      runSpaceShortcut(editor, range, 2)) {
      event.preventDefault();
    } else {
      spaceRun = { editor, pendingKeyboardInput: true };
    }
  } else if (!["Alt", "Control", "Meta", "Shift"].includes(event.key)) {
    spaceRun = null;
    if (event.key.startsWith("Arrow") || ["Home", "End", "PageUp", "PageDown", "Backspace", "Delete"].includes(event.key)) {
      plainAfterLabel = null;
    }
  }
}

function handleNoteKeyUp(event) {
  if (isSpaceKey(event) && spaceRun?.editor === event.currentTarget) spaceRun.pendingKeyboardInput = false;
}

function handleNoteInput(event) {
  if (event.target.closest(".poi-field")) return;
  if (event.isComposing) {
    spaceRun = null;
    return;
  }
  const editor = event.currentTarget;
  const insertsText = event.inputType === "insertText" || event.inputType === "insertReplacementText";
  const text = insertsText ? event.data : null;
  const newline = text === "\n" || ["insertParagraph", "insertLineBreak"].includes(event.inputType);
  const range = editorRange(editor);
  const keyboardSpace = spaceRun?.editor === editor && spaceRun.pendingKeyboardInput;
  const space = text === " " || text === "\u00a0" || (keyboardSpace && insertsText && text === null);
  if (!space) spaceRun = null;
  if (text === "@" && event.cancelable && openArgumentLinks(editor, range)) {
    event.preventDefault();
    return;
  }
  if (text === labelMenuKey && event.cancelable) {
    event.preventDefault();
    openLabelMenu(editor, range);
    return;
  }
  if (newline && !event.cancelable) {
    const label = labelForBreak(editor, range);
    if (label && event.inputType === "insertLineBreak") setTyping(editor, label);
    else if (label || containingMark(range)) {
      setTyping(null);
      plainAfterLabel = editor;
    }
    return;
  }
  if (newline && handleNoteBreak(editor, range, event.inputType === "insertLineBreak")) {
    event.preventDefault();
    return;
  }
  if (space && offerPoi(editor, range)) {
    spaceRun = null;
    event.preventDefault();
    return;
  }
  if (space) {
    if (range?.collapsed && findTextBeforeCaret(editor, range, (text) => /[ \u00a0]{3}$/.test(text), 3) &&
      runSpaceShortcut(editor, range, 3)) {
      if (event.cancelable) event.preventDefault();
      return;
    }
    spaceRun = { editor, pendingKeyboardInput: false };
  }
  if (typing?.editor === editor && text && range && (!range.collapsed || containingMark(range)?.dataset.label !== typing.label)) {
    event.preventDefault();
    typeWithLabel(editor, text);
  } else if (plainAfterLabel === editor && text && range && event.cancelable && !containingMark(range)) {
    event.preventDefault();
    insertPlainText(editor, range, text);
  }
}

function sidebarLabel(label) {
  if (savedSelection?.editor.isConnected && !savedSelection.range.collapsed) {
    setTyping(null);
    applyLabel(label);
  } else if (document.activeElement?.matches(".notes")) {
    const editor = document.activeElement;
    if (label) startTyping(editor, label);
    else stopTyping(editor);
  } else if (!label && typing?.editor.isConnected) {
    stopTyping(typing.editor);
  } else {
    status(t("Pon el cursor en un discurso o selecciona un fragmento.", "Place the cursor in a speech or select a fragment."));
  }
}

function applyLabel(label, cursorOffset = null) {
  if (!savedSelection?.editor.isConnected || savedSelection.range.collapsed || !savedSelection.range.toString().trim()) {
    status(t("Selecciona texto de un discurso para aplicar o quitar una etiqueta.", "Select text in a speech to apply or remove a tag."));
    return;
  }
  const { editor, range } = savedSelection;
  const selected = [];
  for (const node of textNodes(editor)) {
    if (!range.intersectsNode(node) || node.parentElement.closest(".poi-block, .argument-mention")) continue;
    const start = node === range.startContainer ? range.startOffset : 0;
    const end = node === range.endContainer ? range.endOffset : node.length;
    if (end > start) selected.push({ node, start, end });
  }
  if (!selected.length) return;

  const changes = new Set();
  for (const { node, start, end } of selected) {
    if (end < node.length) node.splitText(end);
    changes.add(start ? node.splitText(start) : node);
  }
  const markOf = (node) => node.parentElement.closest("mark[data-label]");
  if (label) {
    for (const node of changes) {
      if (!node.length) continue;
      let ancestor = markOf(node);
      let already = false;
      while (ancestor) {
        if (ancestor.dataset.label === label) { already = true; break; }
        ancestor = ancestor.parentElement?.closest("mark[data-label]") ?? null;
      }
      if (already) continue;
      const mark = boxedLabels.has(label) ? makeLabelBox(label) : makeMark(label);
      node.replaceWith(mark);
      mark.append(node);
    }
  } else {
    const touchedMarks = new Set([...changes].map(markOf).filter(Boolean));
    const plannedMarks = textNodes(editor).flatMap((node) => {
      if (node.parentElement.closest(mentionSelector)) return [];
      const mark = markOf(node);
      if (mark && !touchedMarks.has(mark)) return [];
      return [[node, changes.has(node) ? null : mark?.dataset.label]];
    });
    for (const mark of touchedMarks) unwrapLabelMark(mark);
    for (const [node, tag] of plannedMarks) {
      if (!tag || !node.length) continue;
      const mark = boxedLabels.has(tag) ? makeLabelBox(tag) : makeMark(tag);
      node.replaceWith(mark);
      mark.append(node);
    }
  }

  const last = [...changes].at(-1);
  const caret = document.createRange();
  caret.setStartAfter(label ? markOf(last) ?? last : last);
  if (cursorOffset !== null) {
    for (const node of changes) {
      if (cursorOffset <= node.length) {
        caret.setStart(node, cursorOffset);
        break;
      }
      cursorOffset -= node.length;
    }
  }
  caret.collapse(true);
  editor.focus({ preventScroll: true });
  window.getSelection().removeAllRanges();
  window.getSelection().addRange(caret);
  savedSelection = null;
  status(label ? t(`Etiqueta aplicada · ${labels[label]}`, `Tag applied · ${labels[label]}`)
    : t("Etiqueta quitada del fragmento.", "Tag removed from selection."));
}

function validationFailure() {
  for (const { id } of speakers) {
    const record = cards.get(id);
    if (!record.score.validity.valid) return id;
  }
  return null;
}

function copyNotes(from, to, foldBoxes = false) {
  for (const source of from.childNodes) {
    if (source.nodeType === Node.TEXT_NODE) {
      to.append(document.createTextNode(source.data));
      continue;
    }
    if (source.nodeType !== Node.ELEMENT_NODE) continue;
    if (source.matches(".poi-block[data-poi]")) {
      addPoiCopy(source, to);
    } else if (source.matches("mark[data-label]") && Object.hasOwn(labels, source.dataset.label)) {
      if (source.matches(".label-box")) {
        if (source.textContent.trim()) to.append(foldBoxes ? summarizeLabelBox(source) : copyLabelMark(source));
      } else to.append(copyLabelMark(source));
    } else if (source.matches(".label-point")) {
      const point = element("span", "label-point");
      copyNotes(source, point, foldBoxes);
      to.append(point);
    } else if (source.matches(mentionSelector)) {
      to.append(makeArgumentMention(source.dataset.argumentTarget, source.dataset.team, source.dataset.mentionId));
    } else if (source.matches("br")) {
      to.append(element("br"));
    } else if (source.matches("div, p")) {
      const paragraph = element(source.localName);
      copyNotes(source, paragraph, foldBoxes);
      to.append(paragraph);
    } else {
      copyNotes(source, to, foldBoxes);
    }
  }
}

function buildExport() {
  const exported = document.implementation.createHTMLDocument(t("Debanote · Notas de BP", "Debanote · BP notes"));
  exported.documentElement.lang = lang;
  const charset = element("meta");
  charset.setAttribute("charset", "utf-8");
  const viewport = element("meta");
  Object.assign(viewport, { name: "viewport", content: "width=device-width, initial-scale=1" });
  const writingStyles = getComputedStyle(document.documentElement);
  const font = writingStyles.getPropertyValue("--writing-font");
  const noteSize = writingStyles.getPropertyValue("--note-size") || "1rem";
  const noteLeading = writingStyles.getPropertyValue("--note-leading") || "1.5";
  const css = element("style", "", `
    * { box-sizing: border-box; }
    body { margin: auto; padding: 24px; max-width: 1100px; background: #f3f3ee;
      color: #252822; font: 16px/1.5 ${font}; overflow-wrap: anywhere; }
    h1 { margin: 0 0 12px; }
    h2 { margin: 0 0 8px; font-size: 1.08rem; color: #254a3d; }
    h3 { margin: 0 0 4px; font-size: 1rem; }
    p { margin: 0 0 8px; color: #4d5a50; }
    .export-motion { white-space: pre-wrap; }
    .export-motion-image { margin: 8px 0 12px; }
    .export-motion-image img { display: block; max-width: 100%; max-height: 480px; border: 1px solid #d8ddd6; border-radius: 7px; background: #f4f4f1; }
    mark[data-label]::before, .label-box[data-label]::before {
      content: attr(data-emoji); margin-inline-end: .26em;
      font-family: "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif;
      font-weight: 400; font-size: .94em; line-height: 1;
    }
    main { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
    section { min-width: 0; background: white; padding: 12px; border: 1px solid #d8ddd6; border-radius: 9px; }
    article + article { margin-top: 15px; padding-top: 12px; border-top: 1px solid #d8ddd6; }
    .export-comparisons, .export-judges { margin-top: 12px; }
    .transcript { white-space: pre-wrap; font-size: ${noteSize}; line-height: ${noteLeading}; }
    .transcript p { margin: 0; }
    .export-links { margin-top: 12px; }
    .argument-mention {
      display: inline-block; padding-inline: .35em; border-radius: .3em;
      background: var(--tint, #eef0f6); color: var(--team, #252c3e);
      font: 700 .74em/1.45 system-ui, sans-serif;
    }
  .label-box {
    display: block;
    margin: .28em 0;
    padding: .32em .5em;
    border: 1px solid var(--box-edge);
    border-inline-start-width: 3px;
    border-radius: 6px;
    color: inherit;
    font-size: 1.16em;
    font-weight: 650;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }
  .label-box.idea { --box-edge: #7ba1cc; background: #deecfb; }
  .label-box.respuesta { --box-edge: #cd8895; background: #f7d8dc; }
  .label-box.definicion { --box-edge: #aa93c8; background: #eae0fa; }
  .label-box > .label-point {
    display: block;
    position: relative;
    padding-inline-start: .95em;
    font-size: .87em;
    font-weight: 400;
  }
  .label-box > .label-point::before {
    content: "";
    position: absolute;
    inset-inline-start: .18em;
    top: .5em;
    width: .3em;
    height: .3em;
    border-radius: 50%;
    background: currentColor;
  }
  .filtered-label-box summary { cursor: pointer; }
    .legend { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 16px; }
    mark { color: inherit; border-radius: 3px; padding: 0 .1em; }
    .legend mark { padding: 2px 5px; font-size: .85rem; }
    .poi-token { display: inline-block; padding: 0 5px; border-radius: 3px;
      font: 700 .79em/1.65 ui-monospace, monospace; max-width: 100%; overflow-wrap: anywhere; }
    .poi-block { margin: 6px 0; padding: 6px 8px; border-left: 2px solid #789eae;
      border-radius: 3px; background: #dbe9ee; white-space: normal; break-inside: avoid; }
    .poi-block[data-direction="hecho"] { border-left: 4px double #465f8d; }
    .poi-line { display: grid; gap: 2px; margin-top: 4px; white-space: pre-wrap; font-size: .9em; }
    ${Object.keys(labels).map((label) => `.${label} { background-color: ${labelColors.get(label) ??
      getComputedStyle(document.documentElement).getPropertyValue(`--${label}`)}; }`).join("\n")}
    ${Object.entries(teams).map(([code, team]) => {
      const colors = getComputedStyle(dockButtons.get(team.speakers[0]));
      return `[data-team="${code}"] { --team: ${colors.getPropertyValue("--team")}; --tint: ${colors.getPropertyValue("--tint")}; }
        .poi-token[data-team="${code}"] { color: var(--team); background: var(--tint); }`;
    }).join("\n")}
    @media (max-width: 630px) { main { grid-template-columns: minmax(0, 1fr); } }
    @media print { body { background: white; print-color-adjust: exact; } article { break-inside: avoid; } }
  `);
  exported.head.prepend(charset);
  exported.head.append(viewport, css);
  const legend = element("div", "legend");
  legend.setAttribute("aria-label", t("Leyenda de etiquetas", "Tag legend"));
  for (const [label, text] of Object.entries(labels)) {
    const mark = makeMark(label);
    mark.textContent = text;
    legend.append(mark);
  }
  const exportedTeams = element("main");
  const totals = teamScores();
  const made = collectMadePois();
  for (const [code, team] of Object.entries(teams)) {
    const section = element("section");
    section.append(element("h2", "", `${teamCode(code)} · ${team.name}`));
    const { position, sum } = teamSummary(code, totals);
    section.append(element("p", "", t(`${position} · Suma de speaks ${sum}`, `${position} · Speaks sum ${sum}`)));
    for (const id of team.speakers) {
      const { name, score, notes } = cards.get(id);
      const { role } = notebook.getSpeaker(id);
      const entry = element("article");
      entry.append(element("h3", "", name.value.trim() ? `${role} · ${name.value.trim()}` : role));
      if (score.value) entry.append(element("p", "", t(`Puntaje tentativo ${Number(score.value)}`, `Provisional score ${Number(score.value)}`)));
      const transcript = element("div", "transcript");
      copyNotes(notes, transcript);
      entry.append(transcript);
      section.append(entry);
    }
    const records = made.get(code);
    if (records.length) {
      const poiList = element("div", "export-pois");
      poiList.append(element("h3", "", t("POI hechos", "POIs made")));
      for (const { block, receiver } of records) addPoiCopy(block, poiList, { receiver });
      section.append(poiList);
    }
    exportedTeams.append(section);
  }
  exported.body.append(element("h1", "", t("Notas de debate BP", "BP debate notes")));
  const motion = byId("motion").value.trim();
  if (motion) exported.body.append(element("p", "export-motion", t(`Moción · ${motion}`, `Motion · ${motion}`)));
  if (motionImage) {
    const figure = element("figure", "export-motion-image");
    const img = element("img");
    img.src = motionImage;
    img.alt = t("Imagen de la moción", "Motion image");
    figure.append(img);
    exported.body.append(figure);
  }
  exported.body.append(legend, exportedTeams);
  exportComparisonFeedback(exported.body);
  exportArgumentLinks(exported.body);
  exportJudgePositions(exported.body);
  return "<!doctype html>\n" + exported.documentElement.outerHTML;
}

const exportFilename = "debanote-bp.html";

const saveDialog = byId("save-dialog");
let savingNotes = false;

function showManualSave(file, clearAfterSave) {
  const preview = byId("save-preview");
  const url = URL.createObjectURL(file);
  preview.href = url;
  byId("confirm-saved").hidden = !clearAfterSave;
  saveDialog.returnValue = "";
  saveDialog.showModal();

  return new Promise((resolve) => {
    saveDialog.addEventListener("close", () => {
      preview.removeAttribute("href");
      URL.revokeObjectURL(url);
      resolve(saveDialog.returnValue === "saved");
    }, { once: true });
  });
}

async function downloadNotes(clearAfterSave = false) {
  if (savingNotes) return;
  const badScore = validationFailure();
  if (badScore) {
    showSpeaker(badScore, false);
    const score = cards.get(badScore).score;
    score.focus();
    score.reportValidity();
    status(t("Revisa el puntaje antes de guardar.", "Check the score before saving."));
    return;
  }

  savingNotes = true;
  try {
    const snapshot = buildExport();
    const file = new File([snapshot], exportFilename, { type: "text/html;charset=utf-8" });
    let handle;
    // El selector de archivos se abre desde la ventana principal.
    if (typeof window.parent.showSaveFilePicker === "function") {
      try {
        handle = await window.parent.showSaveFilePicker({
          suggestedName: exportFilename,
          types: [{ description: t("Notas HTML", "HTML notes"), accept: { "text/html": [".html"] } }]
        });
      } catch (error) {
        if (error.name === "AbortError") {
          status(t("Guardado cancelado.", "Save cancelled."));
          return;
        }
      }
    }

    if (handle) {
      const writable = await handle.createWritable();
      try {
        await writable.write(file);
        await writable.close();
      } catch (error) {
        await writable.abort().catch(() => {});
        throw error;
      }
    } else if (!await showManualSave(file, clearAfterSave)) {
      return;
    }

    if (clearAfterSave) {
      if (buildExport() === snapshot) {
        clearNotes();
        status(t("Notas guardadas y ronda limpia.", "Notes saved and round cleared."));
      } else {
        status(t("Se guardó una copia. Los cambios recientes siguen en la mesa.", "A copy was saved. Recent changes are still on the table."));
      }
    } else {
      status(t("Notas guardadas.", "Notes saved."));
    }
  } catch {
    status(t("No se pudo guardar el archivo. Intenta con otra ubicación.", "The file could not be saved. Try another location."));
  } finally {
    savingNotes = false;
  }
}

function hasRoundContent() {
  if (byId("motion").value.trim() || motionImage || rankings.some(Boolean)) return true;
  if (mainJudgeRole !== "principal" || judgePanels.some((judge) => judge.role !== "panelista" || judge.custom || judge.ranks.some(Boolean))) return true;
  if (clashDrafts.size) return true;
  for (const draft of comparisonNotes.values()) {
    if (draft.trim()) return true;
  }
  for (const { name, score, bonus, notes } of cards.values()) {
    if (name.value.trim() || score.value.trim() || Number(bonus?.value) ||
      notes.textContent.trim() || notes.querySelector(".poi-block")) return true;
  }
  return false;
}

function clearNotes() {
  comparisonNotes.clear();
  organizeComparison.checked = false;
  nextLinkId = 0;
  clashDrafts.clear();
  clashMerges.clear();
  nextClashId = 0;
  for (const record of cards.values()) {
    record.name.value = "";
    record.score.value = "";
    record.notes.replaceChildren();
    updateScore(record);
  }
  syncCameraShortcutControls();
  lastSpeaker = null;
  focusedId = null;
  byId("motion").value = "";
  byId("motion-full").value = "";
  motionImage = null;
  renderMotionImage();
  rankings.fill(null);
  mainJudgeRole = "principal";
  byId("main-judge-role").value = mainJudgeRole;
  dialogRankBoard.resetSelection();
  resetJudgePanels();
  openPoiLists.clear();
  filters.clear();
  renderLabels();
  showGeneral();
  updateRankings();
  removeLocalRound();
  status(t("Ronda limpia.", "Round cleared."));
}

const defaultLabelKeys = new Set(Object.keys(defaultLabelNames.es));
let labelSettingsDraft = [];

function updateLabelAppearance(key) {
  for (const { notes } of cards.values()) {
    for (const mark of notes.querySelectorAll("mark[data-label]")) {
      if (mark.dataset.label !== key) continue;
      mark.title = labels[key] ?? "";
      mark.dataset.emoji = labelEmoji(key);
      mark.style.backgroundColor = labelColor(key);
    }
  }
}

function openLabelSettings() {
  labelSettingsDraft = Object.keys(labels).map((key) => ({
    key, name: labels[key], emoji: labelEmoji(key), color: labelColor(key), isNew: false
  }));
  byId("label-settings-error").textContent = "";
  renderLabelSettings();
  byId("label-dialog").showModal();
}

function renderLabelSettings() {
  const list = byId("label-settings-list");
  list.replaceChildren();
  labelSettingsDraft.forEach((row, index) => {
    const line = element("div", "label-setting-row");
    const color = element("input");
    color.type = "color";
    color.value = /^#[0-9a-f]{6}$/i.test(row.color) ? row.color : "#e4e7fb";
    color.title = t("Color de la etiqueta", "Tag color");
    color.setAttribute("aria-label", t(`Color de ${row.name || "la etiqueta"}`, `Color of ${row.name || "tag"}`));
    color.addEventListener("input", () => {
      row.color = color.value;
      line.style.backgroundColor = `${color.value}55`;
    });
    const name = element("input", "label-setting-name");
    name.type = "text";
    name.maxLength = 40;
    name.value = row.name;
    name.placeholder = t("Nombre de la etiqueta", "Tag name");
    name.setAttribute("aria-label", t("Nombre de la etiqueta", "Tag name"));
    name.addEventListener("input", () => {
      row.name = name.value;
      byId("label-settings-error").textContent = "";
    });
    const emoji = element("input", "emoji-input");
    emoji.type = "text";
    emoji.maxLength = 12;
    emoji.value = row.emoji;
    emoji.placeholder = "🏷️";
    emoji.title = t("Emoji indicador", "Indicator emoji");
    emoji.setAttribute("aria-label", t(`Emoji de ${row.name || "la etiqueta"}`, `Emoji for ${row.name || "tag"}`));
    emoji.addEventListener("input", () => { row.emoji = emoji.value; });
    const remove = element("button", "icon-button label-setting-delete", "×");
    remove.type = "button";
    remove.title = t("Eliminar etiqueta", "Delete tag");
    remove.setAttribute("aria-label", t(`Eliminar ${row.name || "etiqueta"}`, `Delete ${row.name || "tag"}`));
    if (defaultLabelKeys.has(row.key)) remove.hidden = true;
    remove.addEventListener("click", () => {
      labelSettingsDraft.splice(index, 1);
      renderLabelSettings();
    });
    line.append(color, name, emoji, remove);
    list.append(line);
  });
}

byId("add-label-row").addEventListener("click", () => {
  let key;
  do { key = `custom-${++customLabelCount}`; } while (Object.hasOwn(labels, key) || labelSettingsDraft.some((row) => row.key === key));
  labelSettingsDraft.push({ key, name: "", emoji: "🏷️", color: customColors[(customLabelCount - 1) % customColors.length], isNew: true });
  renderLabelSettings();
  const rows = byId("label-settings-list").querySelectorAll(".label-setting-row");
  rows[rows.length - 1]?.querySelector(".label-setting-name")?.focus();
});

byId("cancel-label").addEventListener("click", () => byId("label-dialog").close());

byId("label-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const error = byId("label-settings-error");
  const seen = new Set();
  for (const row of labelSettingsDraft) {
    const name = row.name.trim();
    const normalized = normalizeLabelSearch(name);
    if (!name) {
      error.textContent = t("Escribe un nombre para cada etiqueta.", "Enter a name for every tag.");
      return;
    }
    if (seen.has(normalized) || normalized === normalizeLabelSearch(t("Otros", "Untagged"))) {
      error.textContent = t(`Ya existe una etiqueta con el nombre «${name}».`, `A tag named “${name}” already exists.`);
      return;
    }
    seen.add(normalized);
  }
  const kept = new Set(labelSettingsDraft.map((row) => row.key));
  const removedKeys = Object.keys(labels).filter((key) => !kept.has(key));
  const nextLabels = {};
  for (const row of labelSettingsDraft) {
    const key = row.key;
    const name = row.name.trim();
    nextLabels[key] = name;
    labelColors.set(key, row.color || labelColors.get(key) || "#e4e7fb");
    labelEmojis.set(key, row.emoji.trim() || "🏷️");
    if (!defaultLabelKeys.has(key)) userNamedLabels.add(key);
    else if (name !== defaultLabelNames[lang][key]) userNamedLabels.add(key);
    else userNamedLabels.delete(key);
  }
  labels = nextLabels;
  for (const key of removedKeys) {
    delete labels[key];
    labelColors.delete(key);
    labelEmojis.delete(key);
    userNamedLabels.delete(key);
    filters.delete(key);
    for (const { notes } of cards.values()) {
      for (const mark of notes.querySelectorAll(`mark[data-label="${key}"]`)) unwrapLabelMark(mark);
    }
  }
  for (const key of Object.keys(labels)) updateLabelAppearance(key);
  byId("label-dialog").close();
  renderLabels();
  updateFilter();
  status(t("Etiquetas guardadas.", "Tags saved."));
});

function renderLabels() {
  const container = byId("labels");
  container.replaceChildren();
  for (const [index, [key, text]] of [...Object.entries(labels), ["others", t("Otros", "Untagged")]].entries()) {
    const number = index + 1;
    const row = element("div", `label-row ${key === "others" ? "label-other" : key}`);
    if (key !== "others") row.style.setProperty("--label-bg", labelColor(key));
    const checkbox = element("input");
    checkbox.type = "checkbox";
    checkbox.id = `filter-${key}`;
    checkbox.checked = filters.has(key);
    const filterLabel = key === "others" ? t("Mostrar texto sin etiqueta", "Show untagged text") : t(`Mostrar ${text}`, `Show ${text}`);
    checkbox.setAttribute("aria-label", filterLabel);
    checkbox.title = key === "others" ? filterLabel : `${number} · ${filterLabel}`;
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) filters.add(key);
      else filters.delete(key);
      setTyping(null);
      savedSelection = null;
      updateFilter();
      status(filters.size ? t("Vista filtrada · Desmarca las casillas para editar", "Filtered view · Uncheck boxes to edit") : "");
    });
    row.append(checkbox);
    if (key === "others") {
      const caption = element("label", "label-name label-text", text);
      caption.htmlFor = checkbox.id;
      row.append(caption);
    } else {
      const button = element("button", "label-button");
      button.type = "button";
      button.dataset.label = key;
      button.title = number <= 9
        ? t(`Aplicar ${text} (Ctrl+${number})`, `Apply ${text} (Ctrl+${number})`)
        : t(`Aplicar ${text}`, `Apply ${text}`);
      button.setAttribute("aria-label", `${number} · ${t(`Aplicar ${text}`, `Apply ${text}`)}`);
      const emoji = element("span", "label-emoji", labelEmoji(key));
      emoji.setAttribute("aria-hidden", "true");
      button.append(element("kbd", "", number), emoji, element("span", "label-text", text));
      button.setAttribute("aria-pressed", String(key === typing?.label));
      button.addEventListener("pointerdown", (event) => event.preventDefault());
      button.addEventListener("click", () => sidebarLabel(key));
      row.append(button);
    }
    container.append(row);
  }
}

function rebuildScoreTable() {
  ranges = scoreRangesByLang[lang];
  const tbody = byId("score-ranges");
  tbody.replaceChildren();
  for (const range of ranges) {
    const row = element("tr");
    const points = element("th", "", rangeLabel(range));
    points.scope = "row";
    const description = element("td");
    description.append(descriptions(range[2]));
    row.append(points, description);
    tbody.append(row);
  }
}

function renderHelp() {
  const en = lang === "en";
  const group = (title, body, open = false) => `<details class="shortcut-section"${open ? " open" : ""}><summary>${title}</summary><div class="shortcut-grid">${body}</div></details>`;
  const item = (keys, title, description, color) => `<article class="shortcut-card" data-tone="${color}"><div class="shortcut-keys">${keys.split("|").map((key) => `<kbd>${key}</kbd>`).join("")}</div><div><h3>${title}</h3><p>${description}</p></div></article>`;
  byId("help-content").innerHTML = en ? `
    <p class="shortcut-intro">A practical tour of the workspace: write notes, connect ideas, compare teams and record the panel’s decision.</p>
    ${group("Round setup", [
      item("Motion", "Set the motion and reference image", "Write or paste the motion in the sidebar. The eye button opens the full editor. Paste an image with Ctrl/⌘+V; its thumbnail is saved with the round.", "blue"),
      item("Speakers", "Record each speech", "Each camera has two speeches. Enter speaker names and scores in the speech cards; the round’s speaking order is available in the bottom bar. Click a speech tile to focus its notes.", "violet"),
      item("Tags", "Structure notes as you write", "Use the colored tag list or shortcuts. Edit names, colors and emojis with the gear button; custom tags can be added for a round’s needs.", "green")
    ].map((x) => x).join(""), true)}
    ${group("Notes and links", [
      item("/ · Ctrl+1…9", "Tag a point or selected text", "Slash opens the picker; number shortcuts use the current sidebar order. Search by name, move through results with arrows and choose a row. With text selected, the tag wraps that text.", "blue"),
      item("@", "Link teams, speakers and arguments", "While editing a note, type @, search and press Enter. The inserted reference links to its source and preserves team context. It helps connect related claims across speeches.", "green"),
      item("Nested", "Build a tag inside another tag", "Place the caret in the outer tag and choose another tag with / or Ctrl+number. Enter exits one level at a time, starting with the inner tag. Shift+Enter continues within the current tag.", "violet"),
      item("Filters", "Find a kind of note", "Choose a tag in the sidebar to filter the visible notes. Clear the active filter to return to editing all notes. Search and tag shortcuts respect focus: they do not hijack typing in other fields.", "orange")
    ].join(""))}
    ${group("Views and comparisons", [
      item("▦", "Overview and focused speech", "The overview shows all four teams together. Select a speech to focus it; use the camera’s expand control to inspect that team. The overview button returns to the full board from either the sidebar or bottom bar.", "blue"),
      item("Comparisons", "Review a team pairing", "Choose a pairing from the comparison rail to open its two teams side by side. Read and edit their notes, organize the comparison by tag, and record takeaways and clash justifications for that pairing.", "green"),
      item("← → · ↑ ↓", "Move through the round", "Left and right move to the previous or next speech. Up and down move between available comparisons. These keys work outside editable fields; the arrows beside the vertical comparison rail can also be clicked.", "orange")
    ].join(""))}
    ${group("Positions and decision", [
      item("AG · AO · BG · BO", "Assign team positions", "Drag a numbered place onto a team, or select a place then a team. The same assignment mechanic is available in the sidebar and the positions window. Double-click or Delete clears a place.", "blue"),
      item("Chair · Panel · Trainee", "Set the panel roles", "Add judges and choose each role. A judge with all four positions contributes a complete ballot, including a trainee. The Chair breaks a tie; if no Chair is assigned, a tied result stays unresolved.", "violet"),
      item("Speaks · Vote", "Sort and review the result", "Enter each judge’s positions and speech scores, then sort positions by speaks when enough valid scores are present. The comparison result follows the saved ballots and role rules; incomplete ballots are omitted.", "green")
    ].join(""))}
    ${group("Round tools", [
      item("Save", "Keep a copy of the round", "Notes and round state are stored in this browser so a refresh on the same device can restore them. Use Save to export an HTML copy. Clear removes the current round from this browser.", "green"),
      item("EN · ⛶ · Manual", "Language, fullscreen and help", "Switch interface language from the header, use the fullscreen control for more room, and reopen this manual or the shortcut guide from the sidebar. Esc returns to the overview when no editor or dialog is using it.", "neutral")
    ].join(""))}` : `
    <p class="shortcut-intro">Recorrido práctico del espacio de trabajo: toma notas, conecta ideas, compara equipos y registra la decisión del panel.</p>
    ${group("Preparar la ronda", [
      item("Moción", "Escribir la moción y añadir una imagen", "Escribe o pega la moción en la barra lateral. El botón del ojo abre el editor completo. Pega una imagen con Ctrl/⌘+V; la miniatura se guarda junto a la ronda.", "blue"),
      item("Oradores", "Registrar cada discurso", "Cada cámara tiene dos discursos. Registra nombre y puntaje en sus tarjetas; el orden de intervención aparece en la barra inferior. Pulsa una ficha para enfocar sus notas.", "violet"),
      item("Etiquetas", "Organizar las notas al escribir", "Usa la lista de colores o los atajos. Cambia nombres, colores y emojis con el engranaje; puedes añadir etiquetas propias según las necesidades de la ronda.", "green")
    ].join(""), true)}
    ${group("Notas y vínculos", [
      item("/ · Ctrl+1…9", "Etiquetar un punto o texto", "La barra abre el selector; los números siguen el orden actual de la barra lateral. Busca por nombre, recorre los resultados con flechas y elige una fila. Si seleccionaste texto, la etiqueta lo envuelve.", "blue"),
      item("@", "Vincular equipos, oradores y argumentos", "Mientras editas una nota, escribe @, busca y pulsa Enter. La referencia insertada enlaza con su origen y conserva el contexto del equipo. Sirve para relacionar argumentos entre discursos.", "green"),
      item("Anidadas", "Crear etiquetas dentro de otras", "Deja el cursor dentro de la etiqueta exterior y elige otra con / o Ctrl+número. Enter sale de un nivel por vez, empezando por la etiqueta interior. Shift+Enter continúa dentro de la etiqueta activa.", "violet"),
      item("Filtros", "Encontrar un tipo de nota", "Elige una etiqueta en la barra lateral para filtrar las notas visibles. Quita el filtro activo para volver a editar todas las notas. Las búsquedas y etiquetas respetan el foco y no interceptan otros campos.", "orange")
    ].join(""))}
    ${group("Vistas y comparativas", [
      item("▦", "Vista general y discurso enfocado", "La vista general muestra juntas las cuatro cámaras. Elige un discurso para enfocarlo; usa el control de ampliar de la cámara para inspeccionar ese equipo. El botón de vista general vuelve al tablero completo desde la barra lateral o inferior.", "blue"),
      item("Comparativas", "Analizar un cruce de equipos", "Elige un cruce en la barra de comparativas para ver sus dos equipos lado a lado. Lee y edita sus notas, organízalas por etiqueta y registra conclusiones y justificaciones de choques para ese cruce.", "green"),
      item("← → · ↑ ↓", "Recorrer la ronda", "Izquierda y derecha cambian al discurso anterior o siguiente. Arriba y abajo recorren las comparativas disponibles. Funcionan fuera de campos editables; también puedes pulsar las flechas junto a la barra vertical.", "orange")
    ].join(""))}
    ${group("Posiciones y decisión", [
      item("AG · AO · BG · BO", "Asignar las posiciones", "Arrastra un número sobre un equipo o selecciona primero el número y luego el equipo. La misma mecánica está en la barra lateral y en la ventana de posiciones. Doble clic o Supr quita un puesto.", "blue"),
      item("Principal · Panel · Trainee", "Definir los roles del panel", "Agrega jueces y elige el rol de cada uno. Un juez con las cuatro posiciones completas aporta un voto, también si es trainee. El juez principal desempata; sin él, el empate queda sin resolver.", "violet"),
      item("Speaks · Voto", "Ordenar y revisar el resultado", "Registra las posiciones y los puntajes de cada juez; ordena por speaks cuando hay suficientes puntajes válidos. El resultado sigue las papeletas y roles asignados; se omiten papeletas incompletas.", "green")
    ].join(""))}
    ${group("Herramientas de ronda", [
      item("Guardar", "Conservar una copia de la ronda", "Las notas y el estado se guardan en este navegador para restaurarlos al recargar desde el mismo dispositivo. Usa Guardar para exportar una copia HTML. Limpiar borra la ronda de este navegador.", "green"),
      item("EN · ⛶ · Manual", "Idioma, pantalla completa y ayuda", "Cambia el idioma desde el encabezado, activa pantalla completa para ganar espacio y vuelve a abrir el manual o la guía de atajos desde la barra lateral. Esc vuelve a la vista general si ningún editor o diálogo la está usando.", "neutral")
    ].join(""))}`;
}

function renderShortcutHelp() {
  const en = lang === "en";
  const group = (title, body, open = false) => `<details class="shortcut-section"${open ? " open" : ""}><summary>${title}</summary><div class="shortcut-grid">${body}</div></details>`;
  const item = (keys, title, description, color) => `<article class="shortcut-card" data-tone="${color}"><div class="shortcut-keys">${keys.split("|").map((key) => `<kbd>${key}</kbd>`).join("")}</div><div><h3>${title}</h3><p>${description}</p></div></article>`;
  byId("shortcuts-content").innerHTML = en ? `
    <p class="shortcut-intro">Quick reference for writing, tagging, and moving through a round. Open a section for details and edge cases.</p>
    ${group("Write and tag", [
      item("/|Alt+L", "Open tags", "Open the tag picker. Search by name, move with ↑ / ↓, or choose the number shown beside a tag. Choose a tag to start typing, or select text first to wrap it. The picker does not open over another dialog or picker.", "blue"),
      item("Ctrl+1 … Ctrl+9", "Apply a numbered tag", "Starts the tag in a note or applies it to selected note text. Numbers follow the current sidebar order. Use Control on Mac; Command is not mapped. It does not run while a text field or search box has focus.", "violet"),
      item("@", "Link a mention", "While writing in a note, search for a team, speaker, or argument and press Enter. The reference stays linked to the source note and its team context.", "green"),
      item("Space × 3", "Tag the current line", "After two spaces in a note, the third opens the tag picker for that line. Inside an active tag, it closes that tag instead. It only triggers after spaces and does not replace a tag already on the line.", "orange"),
      item("Shift+Enter|Enter|Esc", "Continue or finish a tag", "Shift+Enter adds a line while keeping the tag open; in a block tag it adds another point. Enter closes one tag level. Esc ends tag typing or returns focus to the active speech.", "rose")
    ].join(""), true)}
    ${group("Nested tags", item("/ or Ctrl+number", "Add a tag inside another", "Place the caret inside the outer tag, open another tag, then choose the inner one. New text belongs to the inner tag. Enter exits one level at a time, starting from the innermost. Applying a tag to selected text that is already tagged also nests it." , "violet"))}
    ${group("Move through the debate", [
      item("← / →", "Previous or next speech", "Use these arrows with dialogs closed and focus outside editable fields. The bottom navigation arrows do the same when clicked or activated with Enter / Space.", "blue"),
      item("↑ / ↓", "Previous or next comparison", "In comparison view, move through the available team pairings. Esc returns to the overview.", "green")
    ].join(""))}
    ${group("When shortcuts work", item("Ready state", "Focus and filters matter", "Navigation needs dialogs closed and focus outside text fields and note editors. Tag shortcuts need a note caret or selected note text. @ and three spaces need active typing in a note. Clear filters to edit notes again.", "neutral"))}` : `
    <p class="shortcut-intro">Guía rápida para escribir, etiquetar y recorrer la ronda. Abre una sección para ver el uso y sus casos especiales.</p>
    ${group("Escritura y etiquetas", [
      item("/|Alt+L", "Abrir etiquetas", "Abre el selector. Busca por nombre, recorre con ↑ / ↓ o elige el número de la izquierda. Elige una etiqueta para empezar a escribir o selecciona texto antes para envolverlo. No se abre sobre otro diálogo o selector.", "blue"),
      item("Ctrl+1 … Ctrl+9", "Aplicar una etiqueta numerada", "Inicia la etiqueta en una nota o la aplica al texto seleccionado. Los números siguen el orden actual de la barra lateral. En Mac usa Control; Command no está vinculado. No funciona con el foco en campos o búsquedas.", "violet"),
      item("@", "Vincular una mención", "Mientras escribes en una nota, busca un equipo, orador o argumento y pulsa Enter. La referencia queda vinculada a la nota de origen y al contexto de su equipo.", "green"),
      item("Espacio × 3", "Etiquetar la línea actual", "Después de dos espacios en una nota, el tercero abre el selector para esa línea. Dentro de una etiqueta activa, la cierra. Solo se activa después de espacios y no reemplaza una etiqueta que ya esté en la línea.", "orange"),
      item("Shift+Enter|Enter|Esc", "Continuar o terminar una etiqueta", "Shift+Enter inserta una línea y mantiene abierta la etiqueta; en una etiqueta de bloque agrega otro punto. Enter cierra un nivel. Esc termina la escritura con etiqueta o devuelve el foco al discurso activo.", "rose")
    ].join(""), true)}
    ${group("Etiquetas anidadas", item("/ o Ctrl+número", "Añadir una etiqueta dentro de otra", "Deja el cursor dentro de la etiqueta exterior, abre otra y elige la interior. El texto nuevo queda dentro de la etiqueta interior. Enter sale de un nivel por vez, empezando por la más interna. Aplicar una etiqueta a texto que ya estaba etiquetado también la anida.", "violet"))}
    ${group("Recorrer el debate", [
      item("← / →", "Discurso anterior o siguiente", "Usa estas flechas con los diálogos cerrados y el foco fuera de campos editables. Las flechas de navegación inferior hacen lo mismo al pulsarlas o activarlas con Enter / espacio.", "blue"),
      item("↑ / ↓", "Comparativa anterior o siguiente", "En la vista comparativa, recorre los cruces disponibles entre equipos. Esc vuelve a la vista general.", "green")
    ].join(""))}
    ${group("Cuándo se activan", item("Estado listo", "El foco y los filtros importan", "La navegación requiere los diálogos cerrados y el foco fuera de campos y notas. Los atajos de etiquetas necesitan el cursor en una nota o texto seleccionado. @ y los tres espacios requieren escribir en una nota. Quita los filtros para volver a editar.", "neutral"))}`;
}

function applyStaticLanguage() {
  fillHomeFeatureDetails();
  const en = lang === "en";
  const txt = (selector, es, enText) => {
    const el = typeof selector === "string" ? document.querySelector(selector) : selector;
    if (el) el.textContent = en ? enText : es;
  };
  const html = (selector, es, enHtml) => {
    const el = document.querySelector(selector);
    if (el) el.innerHTML = en ? enHtml : es;
  };
  const attr = (selector, name, es, enText) => {
    const el = typeof selector === "string" ? document.querySelector(selector) : selector;
    if (el) el.setAttribute(name, en ? enText : es);
  };
  document.documentElement.lang = lang;
  attr(".tools", "aria-label", "Kit de herramientas", "Toolkit");
  attr(".brand-controls", "aria-label", "Controles de la aplicación", "App controls");
  attr(".tool-actions", "aria-label", "Acciones de la ronda", "Round actions");
  attr("#link-choices", "aria-label", "Sugerencias de menciones", "Mention suggestions");
  attr("#link-choices", "role", "listbox", "listbox");
  attr(".organize-toggle", "title", "Disponible al abrir una comparativa", "Available when a comparison is open");
  attr(".surface", "aria-label", "Discursos", "Speeches");
  txt("#language-toggle", "EN", "ES");
  attr("#language-toggle", "aria-label", "Cambiar a inglés", "Switch to Spanish");
  attr("#language-toggle", "title", "Cambiar a inglés", "Switch to Spanish");
  const collapsed = byId("workspace").dataset.tools === "closed";
  const toggleLabel = collapsed ? t("Expandir etiquetas", "Expand tags") : t("Comprimir etiquetas", "Collapse tags");
  attr("#toggle-tools", "aria-label", toggleLabel, toggleLabel);
  attr("#toggle-tools", "title", toggleLabel, toggleLabel);
  txt("#settings-summary", "Moción", "Motion");
  txt("#motion-label", "Moción", "Motion");
  attr("#motion", "placeholder", "Moción o pega imagen…", "Motion or paste image…");
  attr("#motion", "aria-label", "Moción", "Motion");
  attr("#show-motion", "aria-label", "Ver y editar la moción completa", "View and edit the full motion");
  attr("#show-motion", "title", "Ver moción completa", "View full motion");
  txt("#motion-hint", "📋 Pega imagen: Ctrl/⌘ + V", "📋 Paste image: Ctrl/⌘ + V");
  attr("#motion-thumb", "alt", "Imagen de la moción", "Motion image");
  attr("#motion-thumb-button", "title", "Ver imagen de la moción", "View motion image");
  txt("#motion-preview-label", "Imagen pegada", "Pasted image");
  txt("#motion-remove", "Quitar", "Remove");
  txt("#labels-heading", "Etiquetas", "Tags");
  attr("#label-settings", "title", "Configurar etiquetas", "Configure tags");
  attr("#label-settings", "aria-label", "Configurar etiquetas", "Configure tags");
  txt(".organize-toggle .label-name", "Organizar comparativa", "Organize comparison");
  attr("#organize-comparison", "aria-label", "Organizar comparativa", "Organize comparison");
  txt("#rank-heading", "Posiciones", "Positions");
  attr("#open-positions", "title", "Ver posiciones y jueces", "View positions and judges");
  attr("#open-positions", "aria-label", "Abrir posiciones y jueces", "Open positions and judges");
  txt("#sidebar-rank-note", "Arrastra un equipo a otra posición o pulsa un número y luego un equipo.", "Drag a team to another place or tap a number, then a team.");
  attr("#rank-list", "aria-label", "Posiciones del juez principal", "Main judge positions");
  attr("#sidebar-rank-pool", "aria-label", "Puestos libres del juez principal", "Main judge open places");
  txt("#main-judge-role-label", "Tipo de juez", "Judge type");
  attr("#main-judge-role", "aria-label", "Tipo de juez principal", "Main judge type");
  const roleLabels = { principal: t("Principal", "Chair"), panelista: t("Panelista", "Panelist"), trainee: "Trainee" };
  document.querySelectorAll("#main-judge-role option, .judge-role-select option").forEach((option) => { option.textContent = roleLabels[option.value]; });
  document.querySelectorAll(".judge-role-field > span").forEach((label) => { if (label.id !== "main-judge-role-label") label.textContent = t("Tipo", "Type"); });
  txt("#judge-role-help", "Todos los jueces con cuatro posiciones cuentan en la mayoría. Trainee también vota; solo Principal desempata. Sin Principal, los empates quedan abiertos.", "All judges with four places set count toward the majority. Trainees also vote; only the Chair breaks ties. Without a Chair, ties stay unresolved.");
  for (const button of document.querySelectorAll(".camera-shortcuts-button")) {
    button.setAttribute("aria-label", t("Ver todos los atajos de teclado", "View all keyboard shortcuts"));
    button.title = button.getAttribute("aria-label");
  }
  for (const label of document.querySelectorAll(".camera-shortcuts-label")) label.textContent = t("Aprende atajos", "Shortcuts");
  attr("#show-help", "aria-label", "Abrir manual de la aplicación", "Open app manual");
  attr("#show-help", "title", "Manual de la aplicación", "App manual");
  txt("#show-help .tool-text", "Manual", "Manual");
  attr("#download", "aria-label", "Guardar notas en HTML", "Save notes as HTML");
  attr("#download", "title", "Guardar notas en HTML", "Save notes as HTML");
  txt("#download .tool-text", "Guardar", "Save");
  attr("#clear", "aria-label", "Limpiar la ronda", "Clear the round");
  attr("#clear", "title", "Limpiar la ronda", "Clear the round");
  txt("#clear .tool-text", "Limpiar", "Clear");
  attr(".dock", "aria-label", "Navegación de discursos en orden de intervención", "Speech navigation in speaking order");
  attr("#overview", "title", "Vista general (Esc)", "Overview (Esc)");
  attr("#overview", "aria-label", "Volver a vista general", "Back to overview");
  attr("#sidebar-overview", "aria-label", "Volver a vista general", "Back to overview");
  attr("#sidebar-overview", "title", "Volver a vista general", "Back to overview");
  txt("#sidebar-overview .sidebar-overview-text", "Vista general", "Overview");
  attr("#comparison-up", "aria-label", "Comparativa anterior", "Previous comparison");
  attr("#comparison-up", "title", "Comparativa anterior", "Previous comparison");
  attr("#comparison-down", "aria-label", "Comparativa siguiente", "Next comparison");
  attr("#comparison-down", "title", "Comparativa siguiente", "Next comparison");
  attr("#previous", "title", "Discurso anterior", "Previous speech");
  attr("#previous", "aria-label", "Discurso anterior", "Previous speech");
  attr("#next", "title", "Discurso siguiente", "Next speech");
  attr("#next", "aria-label", "Discurso siguiente", "Next speech");
  txt("#feedback-label", "Conclusiones", "Takeaways");
  attr("#comparison-feedback", "placeholder", "Escribe aquí tu devolución…", "Write your feedback here…");
  txt("#clash-heading", "Justificaciones por choque", "Justifications by clash");
  attr("#comparison-dock", "aria-label", "Comparativas de equipos", "Team comparisons");
  attr("#organized-comparison", "aria-label", "Comparativa organizada por etiqueta", "Comparison organized by tag");
  attr("#comparison-feedback", "aria-label", "Conclusiones de la comparativa", "Comparison takeaways");
  // Dialogs
  attr("#link-search", "placeholder", "Cámara, orador o nota…", "Team, speaker or note…");
  attr("#link-search", "aria-label", "Buscar una mención", "Search for a mention");
  attr("#command-search", "placeholder", "Número o nombre de etiqueta", "Tag number or name");
  attr("#command-search", "aria-label", "Buscar etiqueta por número o nombre", "Search tag by number or name");
  txt("#command-empty", "No hay etiquetas que coincidan.", "No matching tags.");
  txt("#positions-dialog-heading", "Posiciones y jueces", "Positions and judges");
  txt("#positions-close", "Volver a las notas", "Back to notes");
  txt("#positions-main-heading", "Juez principal", "Main judge");
  txt("#positions-note", "Arrastra los números o pulsa uno y luego una cámara. Doble clic o Supr quita un puesto.", "Drag the numbers or tap one and then a team. Double-click or Delete removes a place.");
  attr("#dialog-rank-list", "aria-label", "Posiciones por cámara del juez principal", "Main judge team positions");
  attr("#dialog-rank-pool", "aria-label", "Puestos libres del juez principal", "Main judge open places");
  txt("#dialog-rank-auto", "Ordenar por speaks", "Sort by speaks");
  txt("#judges-heading", "Jueces adicionales", "Additional judges");
  txt("#discussion-order-heading", "Orden de discusión", "Discussion order");
  txt("#voting-result-heading", "Resultado de la votación", "Voting result");
  document.querySelectorAll(".call-analysis-note").forEach((note, index) => {
    note.textContent = index === 0
      ? t("Choques más divididos primero; después, los resultados unánimes.", "Most contested clashes first, followed by unanimous results.")
      : t("Mayoría por comparativas directas; los empates usan el voto del juez principal.", "Majority of head-to-head results; ties use the chair's vote.");
  });
  attr("#add-judge", "aria-label", "Agregar juez", "Add judge");
  attr("#add-judge", "title", "Agregar juez (máximo 4)", "Add judge (maximum 4)");
  txt("#motion-heading", "Moción completa", "Full motion");
  attr("#motion-dialog .dialog-header button", "aria-label", "Cerrar moción", "Close motion");
  attr("#motion-full", "placeholder", "Moción o pega imagen…", "Motion or paste image…");
  attr("#motion-full", "aria-label", "Texto de la moción", "Motion text");
  txt("#motion-dialog-hint", "📋 También puedes pegar una imagen aquí con Ctrl/⌘ + V.", "📋 You can also paste an image here with Ctrl/⌘ + V.");
  txt("#motion-dialog-label", "Imagen pegada", "Pasted image");
  attr("#motion-full-image", "alt", "Imagen de la moción", "Motion image");
  txt("#motion-full-remove", "Quitar", "Remove");
  txt("#motion-dialog .dialog-actions button", "Listo", "Done");
  txt("#label-heading", "Configurar etiquetas", "Configure tags");
  attr("#label-dialog .dialog-header button", "aria-label", "Cerrar configuración", "Close settings");
  txt("#label-settings-intro", "Cambia el nombre, el emoji y el color de cada etiqueta. Los emojis aparecen como indicador en las notas y en la lista de etiquetas.", "Change each tag's name, emoji and colour. Emojis appear as indicators in notes and in the tag list.");
  txt("#add-label-row", "+ Agregar etiqueta", "+ Add tag");
  txt("#cancel-label", "Cancelar", "Cancel");
  txt("#label-dialog .dialog-actions button[type=submit]", "Guardar", "Save");
  txt("#help-heading", "Manual de la mesa de debate", "Debate table manual");
  txt("#shortcuts-heading", "Atajos de teclado", "Keyboard shortcuts");
  attr("#shortcuts-dialog .dialog-header button", "aria-label", "Cerrar atajos", "Close shortcuts");
  attr("#help-dialog .dialog-header button", "aria-label", "Cerrar manual", "Close manual");
  txt("#scale-heading", "Tabla de oradores", "Speaker scale");
  attr("#scale-dialog .dialog-header button", "aria-label", "Cerrar tabla", "Close table");
  txt("#scale-source", "Manual CMUDE 2026, apéndice A, pp. 68–69. Los rangos son aproximados y reúnen características que pueden aparecer en distintos grados en un mismo discurso.",
    "WUDC · Score Qualitative Comments. Ranges are approximate and group characteristics that may appear to different degrees in the same speech.");
  txt("#scale-col-points", "Puntos", "Points");
  txt("#scale-col-comments", "Comentarios cualitativos", "Qualitative comments");
  txt("#clash-merge-dialog h2", "Combinar choques", "Merge clashes");
  txt("#clash-merge-dialog .dialog-body strong", "Choque que se agrupará", "Clash to be grouped");
  txt("#clash-merge-label", "Versión principal en el feedback", "Main version in the feedback");
  txt("#clash-merge-form .dialog-actions button[value=cancel]", "Cancelar", "Cancel");
  txt("#clash-merge-confirm", "Combinar", "Merge");
  txt("#save-heading", "Guardar notas en HTML", "Save notes as HTML");
  html("#save-dialog .dialog-body > p",
    "Abre la copia de tus notas y usa <strong>Archivo → Guardar como…</strong> en el navegador para elegir el nombre y la carpeta. En Mac puedes pulsar <kbd>⌘</kbd> + <kbd>S</kbd> y en Windows, <kbd>Ctrl</kbd> + <kbd>S</kbd>.",
    "Open the notes copy and use <strong>File → Save As…</strong> in your browser to choose the name and folder. On Mac you can press <kbd>⌘</kbd> + <kbd>S</kbd> and on Windows, <kbd>Ctrl</kbd> + <kbd>S</kbd>.");
  txt("#save-dialog .dialog-actions button[value=cancel]", "Cerrar", "Close");
  txt("#save-preview", "Abrir copia HTML ↗", "Open HTML copy ↗");
  txt("#confirm-saved", "Ya guardé, limpiar", "I saved it, clear");
  txt("#clear-dialog h2", "¿Estás seguro de que quieres limpiar la ronda?", "Are you sure you want to clear the round?");
  const clearParagraphs = document.querySelectorAll("#clear-dialog .dialog-body > p");
  if (clearParagraphs[0]) clearParagraphs[0].textContent = t("Se borrarán la moción, las posiciones, los nombres, los puntajes y las notas de los ocho discursos.", "The motion, positions, names, scores and notes for all eight speeches will be deleted.");
  if (clearParagraphs[1]) clearParagraphs[1].textContent = t("También se borrarán las notas de las comparativas, sus justificaciones y las posiciones preliminares de los jueces.", "Comparison notes, their justifications and the judges' preliminary positions will also be deleted.");
  txt("#clear-dialog .dialog-actions button[value=cancel]", "Cancelar", "Cancel");
  txt("#clear-dialog .dialog-actions button[value=clear]", "Vaciar celdas", "Clear cells");
  txt("#clear-dialog .dialog-actions button[value=download]", "Guardar y limpiar", "Save and clear");
  for (const judge of judgePanels) refreshJudgeLabels(judge);
}

function updatePoiLanguage() {
  for (const { notes } of cards.values()) {
    for (const block of notes.querySelectorAll(".poi-block[data-poi]")) fillPoiLanguage(block);
  }
}

function refreshCardLanguage(record, speaker) {
  const { id, team, role } = speaker;
  const heading = record.card.querySelector(".speaker-head h3");
  if (heading) {
    heading.title = role;
    heading.querySelector(".role-short").textContent = speakerCode(id);
    heading.querySelector(".role-full").textContent = role;
  }
  record.card.setAttribute("aria-label", role);
  record.name.placeholder = t("Nombre", "Name");
  record.name.setAttribute("aria-label", t(`Nombre • ${role}`, `Name • ${role}`));
  record.score.title = t("Puntaje tentativo", "Provisional score");
  record.score.setAttribute("aria-label", t(`Puntaje tentativo • ${role}`, `Provisional score • ${role}`));
  record.info.setAttribute("aria-label", t(`Descripción del rango • ${role}`, `Range description • ${role}`));
  record.notes.setAttribute("aria-label", t(`Notas • ${role}`, `Notes • ${role}`));
  record.filtered.setAttribute("aria-label", t(`Fragmentos filtrados • ${role}`, `Filtered fragments • ${role}`));
}

function applyLanguage(next, announce = false) {
  lang = next;
  for (const key of Object.keys(labels)) {
    if (!userNamedLabels.has(key) && defaultLabelNames[lang][key]) labels[key] = defaultLabelNames[lang][key];
  }
  for (const key of Object.keys(labels)) updateLabelAppearance(key);
  for (const [code, team] of Object.entries(teams)) team.name = teamNamesByLang[code][lang];
  for (const speaker of speakers) speaker.role = speakerRolesByLang[speaker.id][lang];
  for (const speaker of speakers) {
    const record = cards.get(speaker.id);
    if (record) refreshCardLanguage(record, speaker);
    const button = dockButtons.get(speaker.id);
    if (button) {
      button.textContent = speakerCode(speaker.id);
      button.title = `${teamCode(speaker.team)} · ${speaker.role}`;
      button.setAttribute("aria-label", t(`Enfocar ${speaker.role} de ${teamCode(speaker.team)}`, `Focus ${speaker.role} of ${teamCode(speaker.team)}`));
    }
  }
  for (const [pair, button] of comparisonButtons) {
    const title = pair.map((code) => teams[code].name).join(t(" frente a ", " vs. "));
    button.title = title;
    button.setAttribute("aria-label", title);
  }
  setTyping(null);
  if (command) closeCommand(false);
  for (const judge of judgePanels) judge.board?.render();
  applyStaticLanguage();
  renderHelp();
  rebuildScoreTable();
  for (const record of cards.values()) updateScore(record);
  updatePoiLanguage();
  for (const mention of document.querySelectorAll(".argument-mention[data-team]")) {
    mention.textContent = teamCode(mention.dataset.team);
  }
  renderLabels();
  renderLayout();
  updateRankings();
  renderShortcutHelp();
  byId("feedback-pair").textContent = feedbackPanel.hidden ? "" : currentPair.map(teamCode).join(" vs. ");
  clashList.replaceChildren();
  renderComparisonClashes();
  updateComparisonReadingButton();
  updateDock();
  updateFilter();
  if (announce) status(t("Idioma cambiado al español.", "Language switched to English."));
}

byId("language-toggle").addEventListener("click", () => {
  applyLanguage(lang === "es" ? "en" : "es", true);
  byId("language-toggle").focus({ preventScroll: true });
});

for (const speaker of speakers) {
  const { id, role, team } = speaker;
  cards.set(id, createSpeaker(speaker));
  const button = element("button", "", id);
  button.type = "button";
  button.dataset.team = team;
  button.title = `${team} · ${role}`;
  button.setAttribute("aria-label", `Enfocar ${role} de ${team}`);
  button.addEventListener("click", () => showSpeaker(id, false));
  byId("dock-speakers").append(button);
  dockButtons.set(id, button);
}

createComparisonButtons();
renderLabels();

rebuildScoreTable();

byId("label-settings").addEventListener("click", openLabelSettings);

let motionImage = null;

function renderMotionImage() {
  const hasImage = Boolean(motionImage);
  byId("motion-preview").hidden = !hasImage;
  byId("motion-dialog-preview").hidden = !hasImage;
  for (const img of [byId("motion-thumb"), byId("motion-full-image")]) {
    if (hasImage) img.src = motionImage;
    else img.removeAttribute("src");
  }
  scheduleLocalSave();
}

function handleMotionPaste(event) {
  const items = [...(event.clipboardData?.items ?? [])];
  const imageItem = items.find((item) => item.type.startsWith("image/"));
  const file = imageItem?.getAsFile() ?? [...(event.clipboardData?.files ?? [])].find((f) => f.type.startsWith("image/"));
  if (!file) return;
  event.preventDefault();
  const reader = new FileReader();
  reader.onload = () => {
    motionImage = String(reader.result);
    renderMotionImage();
    status(t("Imagen pegada en la moción.", "Image pasted into the motion."));
  };
  reader.readAsDataURL(file);
}

function openMotionDialog() {
  const full = byId("motion-full");
  full.value = byId("motion").value;
  byId("motion-dialog").showModal();
  full.setSelectionRange(0, 0);
  full.scrollTop = 0;
}

byId("show-motion").addEventListener("click", openMotionDialog);
byId("motion-thumb-button").addEventListener("click", openMotionDialog);
for (const id of ["motion", "motion-full"]) {
  byId(id).addEventListener("paste", handleMotionPaste);
}
byId("motion").addEventListener("input", (event) => {
  if (byId("motion-full").value !== event.target.value) byId("motion-full").value = event.target.value;
});
byId("motion-full").addEventListener("input", (event) => {
  byId("motion").value = event.target.value;
});
for (const id of ["motion-remove", "motion-full-remove"]) {
  byId(id).addEventListener("click", () => {
    motionImage = null;
    renderMotionImage();
    status(t("Imagen de la moción quitada.", "Motion image removed."));
  });
}
byId("dialog-rank-auto").addEventListener("click", rankByScores);
byId("overview").addEventListener("click", showGeneral);
byId("sidebar-overview").addEventListener("click", showGeneral);
byId("comparison-up").addEventListener("click", () => stepComparison(-1));
byId("comparison-down").addEventListener("click", () => stepComparison(1));
byId("previous").addEventListener("click", () => stepSpeech(-1));
byId("next").addEventListener("click", () => stepSpeech(1));
byId("show-help").addEventListener("click", () => {
  renderHelp();
  byId("help-dialog").showModal();
});
byId("toggle-tools").addEventListener("click", (event) => {
  const tools = byId("workspace");
  const closed = tools.dataset.tools !== "closed";
  if (closed) tools.dataset.tools = "closed";
  else delete tools.dataset.tools;
  const label = closed ? t("Expandir etiquetas", "Expand tags") : t("Comprimir etiquetas", "Collapse tags");
  event.currentTarget.setAttribute("aria-expanded", String(!closed));
  event.currentTarget.setAttribute("aria-label", label);
  event.currentTarget.title = label;
});
byId("download").addEventListener("click", () => downloadNotes());
byId("clear").addEventListener("click", () => {
  clearDialog.returnValue = "cancel";
  clearDialog.showModal();
});
clearDialog.addEventListener("close", () => {
  if (clearDialog.returnValue === "clear") clearNotes();
});
clearDialog.querySelector('[value="download"]').addEventListener("click", (event) => {
  event.preventDefault();
  clearDialog.close("cancel");
  downloadNotes(true);
});
document.addEventListener("selectionchange", keepSelection);
document.addEventListener("keydown", handleLabelShortcut, true);
window.addEventListener("resize", () => {
  placeCommand();
  for (const info of layout.querySelectorAll('.score-info:is(:hover, :focus-visible, [aria-expanded="true"])')) {
    positionScoreTip(info, info.nextElementSibling, info.closest(".speaker-head"));
  }
});
document.addEventListener("pointerdown", (event) => {
  if (command && !event.target.closest("#command-menu")) closeCommand(false);
  spaceRun = null;
  plainAfterLabel = null;
  if (typing && event.target.closest(".notes") && typing.editor !== event.target.closest(".notes")) {
    setTyping(null);
  }
  if (!event.target.closest(".score-info, .score-tip")) {
    for (const { info } of cards.values()) info.setAttribute("aria-expanded", "false");
  }
  if (!event.target.closest(".notes, #labels, #label-settings")) savedSelection = null;
});
commandSearch.addEventListener("input", filterCommand);
commandMenu.addEventListener("keydown", (event) => {
  if (event.isComposing) return;
  const searching = !commandSearch.hidden;
  const options = [...commandOptions.children].filter((option) => !option.hidden);
  const active = document.activeElement;
  const finish = () => {
    event.preventDefault();
    event.stopPropagation();
  };
  if (event.key === "Escape") {
    finish();
    closeCommand(true, true);
  } else if (event.key === "Enter" && active === commandSearch) {
    finish();
    const number = commandSearch.value.trim();
    (options.find((option) => option.dataset.shortcut === number) ?? options[0])?.click();
  } else if (event.key === "ArrowUp" || event.key === "ArrowDown" || event.key === "Tab") {
    finish();
    const choices = searching && event.key === "Tab" ? [commandSearch, ...options] : options;
    if (!choices.length) return;
    const index = choices.indexOf(active);
    const direction = event.key === "ArrowUp" || event.shiftKey ? -1 : 1;
    const next = index < 0 ? (direction < 0 ? choices.length - 1 : 0) : (index + direction + choices.length) % choices.length;
    choices[next].focus();
  } else {
    const numberMatches = (!searching || !commandSearch.value) &&
      options.filter((option) => /^\d$/.test(event.key) && option.dataset.shortcut.startsWith(event.key));
    if (numberMatches?.length === 1 && numberMatches[0].dataset.shortcut === event.key) {
      finish();
      numberMatches[0].click();
    } else if (searching && active !== commandSearch && event.key.trim().length === 1 &&
      !event.altKey && !event.ctrlKey && !event.metaKey) {
      finish();
      commandSearch.value += event.key;
      filterCommand();
      commandSearch.focus({ preventScroll: true });
    }
  }
});
document.addEventListener("keydown", (event) => {
  if (event.defaultPrevented || event.isComposing || document.querySelector("dialog[open]")) return;
  const editing = event.target instanceof HTMLElement &&
    (event.target.isContentEditable || event.target.matches('input:not([type="checkbox"]), textarea, select'));
  if (event.key === "Escape") {
    if (editing) {
      event.preventDefault();
      if (typing && event.target === typing.editor) stopTyping(typing.editor);
      const control = view === "comparacion" ? comparisonButtons.get(currentPair)
        : cameraFocus ? layout.querySelector(".team-expand")
        : dockButtons.get(focusedId ?? lastSpeaker ?? speakers[0].id);
      control.focus({ preventScroll: true });
      return;
    }
    const openTip = document.querySelector('.score-info[aria-expanded="true"]');
    if (openTip) openTip.setAttribute("aria-expanded", "false");
    else if (view !== generalView) showGeneral();
    return;
  }
  if ((editing && !event.altKey) || event.shiftKey || event.metaKey || event.ctrlKey) return;
  const moves = { ArrowUp: () => stepComparison(-1), ArrowDown: () => stepComparison(1),
    ArrowLeft: () => stepSpeech(-1, editing), ArrowRight: () => stepSpeech(1, editing) };
  if (!Object.hasOwn(moves, event.key)) return;
  event.preventDefault();
  moves[event.key]();
});

const localRoundKey = `debanote:round:v1:${location.pathname}`;
function scheduleLocalSave() {
  if (!localSaveReady) return;
  clearTimeout(localSaveTimer);
  localSaveTimer = setTimeout(persistLocalRound, 300);
}

function removeLocalRound() {
  try { localStorage.removeItem(localRoundKey); } catch {}
}

function persistLocalRound() {
  if (!localSaveReady) return;
  if (!hasRoundContent()) { removeLocalRound(); return; }
  const snapshot = {
    version: 1,
    language: lang,
    motion: byId("motion").value,
    motionImage,
    labels,
    labelColors: [...labelColors],
    labelEmojis: [...labelEmojis],
    userNamedLabels: [...userNamedLabels],
    rankings,
    mainJudgeRole,
    speakers: Object.fromEntries([...cards].map(([id, card]) => [id, {
      name: card.name.value, score: card.score.value, notes: card.notes.innerHTML
    }])),
    judges: judgePanels.map((judge) => ({ number: judge.number, name: judge.name, custom: judge.custom, role: judge.role, ranks: judge.ranks })),
    comparisonNotes: [...comparisonNotes].map(([pair, note]) => [pair.join("|"), note]),
    clashDrafts: [...clashDrafts].map(([pair, drafts]) => [pair.join("|"), [...drafts]])
  };
  try {
    localStorage.setItem(localRoundKey, JSON.stringify(snapshot));
  } catch {
    if (snapshot.motionImage) {
      snapshot.motionImage = null;
      try {
        localStorage.setItem(localRoundKey, JSON.stringify(snapshot));
        status(t("Notas guardadas localmente; la imagen de la moción es demasiado grande para la caché del navegador.", "Notes saved locally; the motion image is too large for browser storage."));
        return;
      } catch {}
    }
    status(t("No se pudo guardar la caché local. Exporta las notas en HTML.", "Local browser storage is full. Export the notes as HTML."));
  }
}

function readLocalRound() {
  try {
    const parsed = JSON.parse(localStorage.getItem(localRoundKey) || "null");
    return parsed?.version === 1 ? parsed : null;
  } catch { return null; }
}

function restoreLocalRound(snapshot) {
  if (!snapshot) return;
  lang = snapshot.language === "en" ? "en" : "es";
  labels = snapshot.labels && typeof snapshot.labels === "object" ? { ...snapshot.labels } : { ...defaultLabelNames[lang] };
  labelColors.clear();
  for (const [key, value] of snapshot.labelColors ?? Object.entries(defaultLabelColors)) labelColors.set(key, value);
  labelEmojis.clear();
  for (const [key, value] of snapshot.labelEmojis ?? Object.entries(defaultLabelEmojis)) labelEmojis.set(key, value);
  userNamedLabels.clear();
  for (const key of snapshot.userNamedLabels ?? []) userNamedLabels.add(key);

  byId("motion").value = snapshot.motion ?? "";
  byId("motion-full").value = snapshot.motion ?? "";
  motionImage = snapshot.motionImage ?? null;
  mainJudgeRole = ["principal", "panelista", "trainee"].includes(snapshot.mainJudgeRole) ? snapshot.mainJudgeRole : "principal";
  byId("main-judge-role").value = mainJudgeRole;
  rankings.splice(0, rankings.length, ...(Array.isArray(snapshot.rankings) ? snapshot.rankings.slice(0, 4) : Array(4).fill(null)));
  while (rankings.length < 4) rankings.push(null);
  for (const [id, values] of Object.entries(snapshot.speakers ?? {})) {
    const card = cards.get(id);
    if (!card) continue;
    card.name.value = values.name ?? "";
    card.score.value = values.score ?? "";
    card.notes.innerHTML = values.notes ?? "";
    updateScore(card);
  }
  syncCameraShortcutControls();

  judgeStrip.replaceChildren();
  judgePanels.length = 0;
  const savedJudges = Array.isArray(snapshot.judges) ? snapshot.judges.slice(0, maxJudges) : [];
  if (!savedJudges.length) addJudgePanel();
  for (const saved of savedJudges) {
    const preferred = Number(saved.number);
    addJudgePanel(false, preferred >= 1 && preferred <= maxJudges ? preferred : null);
    const judge = judgePanels[judgePanels.length - 1];
    judge.field.value = saved.name ?? "";
    judge.name = saved.name ?? "";
    judge.custom = Boolean(saved.custom);
    judge.role = ["principal", "panelista", "trainee"].includes(saved.role) ? saved.role : "panelista";
    judge.roleSelect.value = judge.role;
    judge.ranks.splice(0, judge.ranks.length, ...(Array.isArray(saved.ranks) ? saved.ranks.slice(0, 4) : Array(4).fill(null)));
    while (judge.ranks.length < 4) judge.ranks.push(null);
    refreshJudgeLabels(judge);
    judge.board.render();
  }
  addJudgeButton.disabled = judgePanels.length >= maxJudges;

  comparisonNotes.clear();
  const resolvePair = (key) => comparisons.find((pair) => pair.join("|") === key);
  for (const [key, note] of snapshot.comparisonNotes ?? []) {
    const pair = resolvePair(key);
    if (pair) comparisonNotes.set(pair, note);
  }
  clashDrafts.clear();
  for (const [key, drafts] of snapshot.clashDrafts ?? []) {
    const pair = resolvePair(key);
    if (pair) clashDrafts.set(pair, new Map(drafts));
  }
  applyLanguage(lang);
  renderMotionImage();
  updateRankings();
}

applyLanguage(lang);
restoreLocalRound(readLocalRound());
localSaveReady = true;
document.addEventListener("input", scheduleLocalSave, true);
document.addEventListener("change", scheduleLocalSave, true);
const localNotesObserver = new MutationObserver(scheduleLocalSave);
for (const card of cards.values()) localNotesObserver.observe(card.notes, { subtree:true, childList:true, characterData:true, attributes:true });
window.addEventListener("pagehide", persistLocalRound);
attachAppShell({
  home: byId("home"),
  homeButton: byId("home-button"),
  enterLinks: [...document.querySelectorAll("[data-enter-app]")],
  fullscreenToggle: byId("fullscreen-toggle"),
  translate: t,
  announce: status
});

// Introduce the keyboard controls once per browser, then leave the guide available on demand.
try {
  const guideKey = "debanote:shortcuts-intro:v1";
  if (!localStorage.getItem(guideKey)) {
    renderShortcutHelp();
    byId("shortcuts-dialog").showModal();
    localStorage.setItem(guideKey, "seen");
  }
} catch { /* The guide remains available from each camera when storage is disabled. */ }
