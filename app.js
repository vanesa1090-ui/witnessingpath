const GOAL_START = "2026-07-01";
const GOAL_END = "2026-12-31";
const STORAGE_KEY = "witnessing-path-2026-v1";

const recoveryRank = { under1Min: 1, oneToFiveMin: 2, fiveToFifteenMin: 3, fifteenToSixtyMin: 4, overOneHour: 5 };
const recoveryLabel = { under1Min: "under 1 min", oneToFiveMin: "1-5 min", fiveToFifteenMin: "5-15 min", fifteenToSixtyMin: "15-60 min", overOneHour: "over 1 hour" };
const themeLabel = { selfCriticism: "self-criticism", fear: "fear", resentment: "resentment", planning: "planning", comparison: "comparison", regret: "regret", body: "body", relationship: "relationship", work: "work", spiritualWorry: "spiritual worry", other: "other" };
const anchorLabel = { afterWaking: "after waking", afterTea: "after tea or coffee", afterShower: "after shower", beforePhone: "before checking phone", beforeBed: "before bed", journaling: "journaling anchor", afterBreathwork: "after breathwork", afterWalk: "after walk", other: "other" };

const evidence = [
  { title: "MBSR definition of mindfulness", authors: "Jon Kabat-Zinn", year: "1990/2013", source: "Full Catastrophe Living / MBSR", summary: "Mindfulness is commonly described as awareness arising through paying attention on purpose, in the present moment, nonjudgmentally.", support: "Supports the app's emphasis on intentional observing and returning.", caution: "A definition is not evidence that any single user's outcomes were produced by practice.", url: "https://www.umassmed.edu/cfm/mindfulness-based-programs/mbsr-courses/about-mbsr/" },
  { title: "Meditation Programs for Psychological Stress and Well-being", authors: "Madhav Goyal et al.", year: "2014", source: "JAMA Internal Medicine", summary: "Systematic review and meta-analysis of meditation programs for stress-related outcomes.", support: "Supports cautious, research-informed interest in meditation practice.", caution: "Group-level study findings do not guarantee individual benefit and do not prove this app's associations are causal.", url: "https://doi.org/10.1001/jamainternmed.2013.13018" },
  { title: "Five Facet Mindfulness Questionnaire", authors: "Ruth A. Baer, Gregory T. Smith, Jaclyn Hopkins, Jennifer Krietemeyer, Leslie Toney", year: "2006", source: "Assessment", summary: "Self-report facets include observing, describing, acting with awareness, nonjudging, and nonreactivity.", support: "Informs ordinary-life witnessing prompts, especially observing and nonreactivity.", caution: "This app is not the FFMQ and should not be treated as a validated questionnaire.", url: "https://doi.org/10.1177/1073191105283504" },
  { title: "Experiences Questionnaire / Decentering", authors: "David M. Fresco et al.", year: "2007", source: "Behavior Therapy", summary: "Assesses decentering, including relating to thoughts and feelings as events in the mind.", support: "Supports the app's focus on seeing thoughts as thoughts.", caution: "Decentering is a measured construct; app badges only mark personal patterns.", url: "https://doi.org/10.1016/j.beth.2006.08.003" },
  { title: "Cognitive Fusion Questionnaire", authors: "David T. Gillanders et al.", year: "2014", source: "Behavior Therapy", summary: "Measures cognitive fusion, or being entangled with the literal believability of thoughts.", support: "Informs sticky thought believability tracking.", caution: "Lower believability in this app may suggest a pattern, not a clinical conclusion.", url: "https://doi.org/10.1016/j.beth.2013.09.001" },
  { title: "Perseverative Thinking Questionnaire", authors: "Thomas Ehring et al.", year: "2011", source: "Journal of Behavior Therapy and Experimental Psychiatry", summary: "Measures repetitive negative thinking across disorder-specific content.", support: "Informs repetition and grip tracking for sticky thoughts.", caution: "The app does not diagnose rumination or repetitive negative thinking.", url: "https://doi.org/10.1016/j.jbtep.2010.12.003" },
  { title: "Ecological Momentary Assessment", authors: "Saul Shiffman, Arthur A. Stone, Michael R. Hufford", year: "2008", source: "Annual Review of Clinical Psychology", summary: "EMA measures experiences close to real-life contexts and times.", support: "Supports Witness in the Wild as ordinary-life micro check-ins.", caution: "Personal check-ins can be useful, but they are not controlled research.", url: "https://doi.org/10.1146/annurev.clinpsy.3.022806.091415" }
];

const evidenceByKey = {
  goyal: evidence[1],
  ffmq: evidence[2],
  decentering: evidence[3],
  fusion: evidence[4],
  ptq: evidence[5],
  ema: evidence[6]
};

const rules = [
  "The daily goal is 30 minutes seated, unguided observer practice.",
  "One completed day requires at least 30 seated minutes.",
  "Support practices can be logged, but they do not replace the 30-minute seated practice.",
  "Backfill is allowed for any date from July 1, 2026 through today.",
  "Future dates cannot be logged.",
  "Backfilled sits count if they reflect a real completed practice.",
  "Badges mark practice exposure and research-linked capacities, not guaranteed outcomes.",
  "Sticky thoughts are not failures. They are material for witnessing.",
  "Missing a day does not end the path. Returning is part of the path.",
  "The app tracks associations in the user's data, not medical causation."
];

const definitions = [
  ["Anchor", "A stable cue or routine that helps the user enter the 30-minute seated practice. Examples: 10 minutes stream-of-consciousness journaling, upon waking, after breathwork, after walk, after tea or coffee, before checking phone, before bed."],
  ["Sticky thought", "A thought that feels gripping, believable, repetitive, emotionally charged, or hard to disengage from."],
  ["Witnessing", "Noticing thoughts, emotions, and body sensations as experiences arising in awareness, rather than immediately identifying with them."],
  ["Witness in the Wild", "Witnessing that happens outside the 30-minute sit, during ordinary life."],
  ["The Seat", "The formal 30-minute seated, unguided observer practice."],
  ["Support practice", "Helpful practices such as journaling, breathwork, walking meditation, yoga, prayer, or reading. These can support the path but do not replace the Seat."]
];

const resources = [
  { title: "Full Catastrophe Living", authors: "Jon Kabat-Zinn", year: "1990 / revised 2013", source: "Book", summary: "A foundational MBSR text on mindfulness practice in the midst of ordinary life.", support: "Useful for understanding the broader practice container around formal sitting.", caution: "A book can support practice, but reading does not replace the Seat." },
  { title: "Wherever You Go, There You Are", authors: "Jon Kabat-Zinn", year: "1994", source: "Book", summary: "Short teachings on mindfulness meditation in everyday life.", support: "Useful for the informal side of witnessing.", caution: "Inspiration is not measurement; use the app to track your own patterns." },
  { title: "MBSR-style sitting practice notes", authors: "Practice note", year: "2026", source: "App resource", summary: "Sit upright, settle attention, notice sensations, thoughts, and emotions, and return without forcing a special state.", support: "Gives a simple frame for the Seat.", caution: "This app uses unguided observer practice; adapt posture for safety and comfort." },
  { title: "Unguided timer instructions", authors: "Practice note", year: "2026", source: "App resource", summary: "Set a 30-minute timer, silence notifications, sit without audio guidance, and let the session be simple.", support: "Clarifies what counts for the core commitment.", caution: "Guided practices may support the path, but they do not replace the unguided Seat here." },
  { title: "Nonjudgmental observation instructions", authors: "Practice note", year: "2026", source: "App resource", summary: "When thoughts, emotions, or body signals arise, gently note that they are present. Return to observing without making the experience a problem.", support: "Connects the Seat with Witness in the Wild.", caution: "Nonjudgment does not mean passivity or ignoring needed care." },
  { title: "Overclaim and safety note", authors: "Practice note", year: "2026", source: "App resource", summary: "The app tracks associations in personal data. It does not diagnose, treat, or prove causation.", support: "Keeps the practice grounded and precise.", caution: "If meditation increases distress or symptoms feel unmanageable, pause and seek appropriate support." }
];

const badgeDefs = [
  { title: "Fourteen Seats", body: "14 completed 30-minute Seats.", evidenceKey: "goyal", relevance: "Meditation program research tracks repeated practice exposure over time; 14 completed Seats marks early accumulated exposure.", caution: "Fourteen sits does not define depth or attainment. It only marks completed practice exposure.", test: (_s, a) => a.completedKeys.length >= 14 },
  { title: "Twenty Returns", body: "20 completed 30-minute Seats.", evidenceKey: "goyal", relevance: "Repeated returns are central to meditation programs; 20 completed Seats marks a stronger consistency signal in your data.", caution: "This badge does not mean meditation has produced a specific outcome.", test: (_s, a) => a.completedKeys.length >= 20 },
  { title: "Thirty Days of Exposure", body: "30 completed 30-minute Seats.", evidenceKey: "goyal", relevance: "A month of completed Seats gives a meaningful personal exposure record for comparing practice with ordinary-life measures.", caution: "Thirty completed sits is exposure, not proof of transformation.", test: (_s, a) => a.completedKeys.length >= 30 },
  { title: "The Seat Has Roots", body: "60 completed 30-minute Seats.", evidenceKey: "goyal", relevance: "Many meditation studies examine repeated practice across weeks; 60 completed Seats marks sustained exposure across a substantial portion of the path.", caution: "More sits may be associated with patterns in your data, but the badge does not claim guaranteed progress.", test: (_s, a) => a.completedKeys.length >= 60 },
  { title: "A Season of Witnessing", body: "90 completed 30-minute Seats.", evidenceKey: "goyal", relevance: "Ninety completed Seats marks extended practice exposure, useful for looking at longer patterns in Witness Transfer, stickiness, and recovery.", caution: "The app cannot define inner maturity; it can only mark practice exposure and measured associations.", test: (_s, a) => a.completedKeys.length >= 90 },
  { title: "Half the Path Walked", body: "92 completed 30-minute Seats.", evidenceKey: "goyal", relevance: "Half of the July-December journey completed gives a clear adherence milestone for the chosen practice period.", caution: "Half completion is a path milestone, not a clinical or spiritual score.", test: (_s, a) => a.completedKeys.length >= 92 },
  { title: "The Path Completed", body: "Every day from July 1 through December 31 completed with a 30-minute Seat.", evidenceKey: "goyal", relevance: "Full completion marks total exposure to the chosen daily practice plan, creating the strongest within-app record for pattern review.", caution: "Completing the path is significant adherence; it does not guarantee any specific outcome.", test: (_s, a) => a.completedKeys.length >= goalKeys(GOAL_START).length },
  { title: "Witness in the Wild", body: "First sticky thought logged.", evidenceKey: "ema", relevance: "Ecological Momentary Assessment supports measuring experience close to daily-life context rather than relying only on memory after meditation.", caution: "This badge means daily-life data collection has begun; it does not mean witnessing has increased.", test: (s) => s.thoughtLogs.length >= 1 },
  { title: "Caught It Earlier", body: "Five logs where the thought was witnessed while happening.", evidenceKey: "decentering", relevance: "Decentering research concerns relating to thoughts as mental events; catching a thought while it is happening is a practical marker of that capacity in your data.", caution: "The badge marks repeated observations, not proof of trait-level decentering.", test: (s) => s.thoughtLogs.filter((l) => l.witnessedWhen === "whileHappening").length >= 5 },
  { title: "Thoughts Lost Some Grip", body: "Seven-day average believability decreases compared with the prior seven days.", evidenceKey: "fusion", relevance: "The Cognitive Fusion Questionnaire studies entanglement with thoughts; lower believability in your logs may suggest less fusion-like grip.", caution: "This is a personal trend signal, not a clinical CFQ score.", test: (_s, a) => a.believabilityImproved },
  { title: "Recovery Is Shortening", body: "Recovery time improves over two weekly reviews.", evidenceKey: "ptq", relevance: "Perseverative thinking research focuses on repetitive, hard-to-disengage cognition; shorter recovery time may suggest less persistence in your logs.", caution: "Recovery bands are rough self-ratings and do not diagnose rumination.", test: (_s, a) => a.recoveryImproved },
  { title: "Paused Before Reacting", body: "Ten sticky thought logs with paused or chose deliberately.", evidenceKey: "ffmq", relevance: "The FFMQ includes nonreactivity and acting with awareness; repeated pauses are a behaviorally relevant marker for those capacities.", caution: "The app is not the FFMQ; this badge only marks logged moments of pausing.", test: (s) => s.thoughtLogs.filter((l) => l.response === "paused" || l.response === "choseDeliberately").length >= 10 },
  { title: "Anchor Proved Useful", body: "One anchor is associated with higher sit completion.", evidenceKey: "goyal", relevance: "Meditation program research studies repeated practice over time; an anchor that appears linked with completion may support consistency in your data.", caution: "The anchor is associated with completion; the app does not show that the anchor produced completion.", test: (_s, a) => Boolean(a.bestAnchor) },
  { title: "Friction Did Not Decide", body: "Completed sits on five high-friction days.", evidenceKey: "goyal", relevance: "Repeated meditation practice is the exposure being tracked; completing high-friction days marks practice exposure despite difficulty.", caution: "This badge honors adherence under friction, not a guaranteed psychological outcome.", test: (s) => Object.values(s.sits).filter((e) => e.completedThirtyMinuteSit && isHighFriction(e.frictionLevel)).length >= 5 },
  { title: "The Seat Followed You", body: "Witness Transfer Score improves over 14 days.", evidenceKey: "ema", relevance: "EMA-style daily-life sampling is suited to noticing whether formal practice is associated with changes outside the sit.", caution: "This badge marks a pattern noticed in your data, not medical causation.", test: (_s, a) => a.transferImproved14 }
];

const els = {
  todayDate: document.querySelector("#todayDate"),
  todayStatus: document.querySelector("#todayStatus"),
  patternLine: document.querySelector("#patternLine"),
  onboarding: document.querySelector("#onboarding"),
  customStartForm: document.querySelector("#customStartForm"),
  sitForm: document.querySelector("#sitForm"),
  backfillForm: document.querySelector("#backfillForm"),
  supportForm: document.querySelector("#supportForm"),
  wildForm: document.querySelector("#wildForm"),
  thoughtForm: document.querySelector("#thoughtForm"),
  installButton: document.querySelector("#installButton"),
  resetApp: document.querySelector("#resetApp"),
  completed: document.querySelector("#completed"),
  completedDetail: document.querySelector("#completedDetail"),
  streak: document.querySelector("#streak"),
  progressPct: document.querySelector("#progressPct"),
  transferScore: document.querySelector("#transferScore"),
  stickinessScore: document.querySelector("#stickinessScore"),
  recoveryScore: document.querySelector("#recoveryScore"),
  wildList: document.querySelector("#wildList"),
  thoughtList: document.querySelector("#thoughtList"),
  backfillList: document.querySelector("#backfillList"),
  weeklyReview: document.querySelector("#weeklyReview"),
  correlationDashboard: document.querySelector("#correlationDashboard"),
  badgeList: document.querySelector("#badgeList"),
  rulesList: document.querySelector("#rulesList"),
  definitionsList: document.querySelector("#definitionsList"),
  resourceList: document.querySelector("#resourceList"),
  evidenceList: document.querySelector("#evidenceList")
};

let deferredInstallPrompt;

function parseDate(value) { const [y, m, d] = value.split("-").map(Number); return new Date(y, m - 1, d); }
function formatKey(date) { return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0"); }
function addDays(date, days) { const copy = new Date(date); copy.setDate(copy.getDate() + days); return copy; }
function daysBetween(start, end) { return Math.floor((parseDate(end) - parseDate(start)) / 86400000); }
function uid(prefix) { return prefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8); }
function todayKey() { const key = formatKey(new Date()); if (key < GOAL_START) return GOAL_START; if (key > GOAL_END) return GOAL_END; return key; }
function goalKeys(start = GOAL_START) { return Array.from({ length: daysBetween(start, GOAL_END) + 1 }, (_, i) => formatKey(addDays(parseDate(start), i))); }
function clampScore(value) { return Math.max(0, Math.min(4, Number(value) || 0)); }
function avg(values) { const clean = values.filter((v) => Number.isFinite(v)); return clean.length ? clean.reduce((a, b) => a + b, 0) / clean.length : null; }
function fmt(value, digits = 1) { return value === null || value === undefined || Number.isNaN(value) ? "--" : Number(value).toFixed(digits); }
function isHighFriction(value) { return value === "strong" || value === "veryStrong"; }
function transferScore(log) { return avg([log.noticedThoughtAsThought, log.noticedEmotionBeforeReaction, log.noticedBodySignal, log.pausedBeforeActing]); }
function stickiness(log) { return avg([log.believability, log.repetition, log.emotionalCharge, log.bodyIntensity]); }

function loadState() {
  try { return normalize(JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}); }
  catch { return normalize({}); }
}

function normalize(raw) {
  const legacy = raw.meditationEntries || raw.entries || {};
  const sits = raw.sits || {};
  Object.keys(legacy).forEach((key) => {
    if (sits[key]) return;
    const old = legacy[key];
    const seatedMinutes = Number(old.seatedMinutes ?? old.minutes ?? 0);
    sits[key] = {
      dateISO: key,
      practiceDate: key,
      entryCreatedAt: old.entryCreatedAt || old.createdAt || old.updatedAt || old.completedAt || new Date().toISOString(),
      completedThirtyMinuteSit: seatedMinutes >= 30,
      seatedMinutes,
      anchorUsed: Boolean(old.anchorUsed),
      anchorType: old.anchorType || "other",
      frictionLevel: old.frictionLevel || "none",
      effortRating: Number(old.effortRating || 3),
      postSitObserverScore: Number(old.postSitObserverScore ?? 2),
      postSitThoughtStickiness: Number(old.postSitThoughtStickiness ?? 2),
      reflection: old.reflection || old.note || "",
      backfilled: Boolean(old.backfilled)
    };
  });
  Object.keys(sits).forEach((key) => {
    const entry = sits[key];
    entry.dateISO ||= key;
    entry.practiceDate ||= entry.dateISO || key;
    entry.entryCreatedAt ||= entry.createdAt || entry.updatedAt || new Date().toISOString();
    entry.completedThirtyMinuteSit = Number(entry.seatedMinutes || 0) >= 30;
    entry.backfilled = Boolean(entry.backfilled);
  });
  return {
    onboardingComplete: Boolean(raw.onboardingComplete),
    journeyStart: normalizeStartDate(raw.journeyStart || GOAL_START),
    sits,
    wildLogs: raw.wildLogs || [],
    thoughtLogs: raw.thoughtLogs || [],
    supportPractices: raw.supportPractices || []
  };
}

function normalizeStartDate(value) {
  if (!value || value < GOAL_START) return GOAL_START;
  const today = todayKey();
  if (value > today) return today;
  if (value > GOAL_END) return GOAL_END;
  return value;
}

function saveState(state) { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function getInput(id) { return document.querySelector("#" + id); }
function getValue(id) { return getInput(id).value; }

function buildAnalytics(state) {
  const keys = goalKeys(GOAL_START);
  const today = todayKey();
  const completedKeys = keys.filter((key) => key <= today && state.sits[key]?.completedThirtyMinuteSit);
  const streak = getActiveStreak(keys, state.sits, today);
  const wildByDate = groupBy(state.wildLogs, "dateISO");
  const thoughtByDate = groupBy(state.thoughtLogs, "dateISO");
  const supportByDate = groupBy(state.supportPractices, "dateISO");
  const daily = keys.filter((key) => key <= today).map((key) => {
    const sit = state.sits[key];
    const wild = wildByDate[key] || [];
    const thoughts = thoughtByDate[key] || [];
    const supports = supportByDate[key] || [];
    return {
      dateISO: key,
      sit,
      completed: Boolean(sit?.completedThirtyMinuteSit),
      transfer: avg(wild.map(transferScore)),
      recovery: avg(thoughts.map((l) => recoveryRank[l.recoveryTime])),
      stickiness: avg(thoughts.map(stickiness)),
      paused: avg(wild.map((l) => l.pausedBeforeActing)),
      supports
    };
  });
  const weekDates = lastNDates(7, today);
  const priorWeekDates = dateRange(addDays(parseDate(today), -13), addDays(parseDate(today), -7));
  const last14 = lastNDates(14, today);
  const prior14 = dateRange(addDays(parseDate(today), -27), addDays(parseDate(today), -14));
  const weekSits = weekDates.map((d) => state.sits[d]).filter(Boolean);
  const weekThoughts = state.thoughtLogs.filter((l) => weekDates.includes(l.dateISO));
  const weekWild = state.wildLogs.filter((l) => weekDates.includes(l.dateISO));
  const anchorStats = summarizeBy(Object.values(state.sits), "anchorType", (rows) => percent(rows.filter((r) => r.completedThirtyMinuteSit).length, rows.length));
  const bestAnchor = anchorStats.length ? anchorStats.sort((a, b) => b.value - a.value)[0] : null;
  const analyses = {
    completedKeys,
    streak,
    progressPct: percent(completedKeys.length, keys.length),
    daily,
    weekDates,
    completedThisWeek: weekDates.filter((d) => state.sits[d]?.completedThirtyMinuteSit).length,
    anchorCompletionRate: percent(weekSits.filter((s) => s.anchorUsed).length, weekSits.length),
    weekTransfer: avg(weekWild.map(transferScore)),
    weekStickiness: avg(weekThoughts.map(stickiness)),
    weekRecovery: avg(weekThoughts.map((l) => recoveryRank[l.recoveryTime])),
    themes: topCounts(weekThoughts.map((l) => themeLabel[l.thoughtTheme] || l.thoughtTheme), 3),
    usefulAnchors: topCounts(weekSits.filter((s) => s.completedThirtyMinuteSit).map((s) => anchorLabel[s.anchorType] || s.anchorType), 3),
    usefulResponses: topCounts(weekThoughts.map((l) => l.response), 3),
    completedTransfer: compare(daily, (d) => d.completed, "transfer"),
    completedRecovery: compare(daily, (d) => d.completed, "recovery", true),
    anchorCompletion: bestAnchor,
    frictionCompletion: summarizeBy(Object.values(state.sits), "frictionLevel", (rows) => percent(rows.filter((r) => r.completedThirtyMinuteSit).length, rows.length)),
    journalingBelievability: compareThoughtsByAnchor(state),
    consecutivePaused: consecutiveAssociation(daily),
    supportFriction: supportFrictionAssociation(daily),
    believabilityImproved: improvedDown(avgForDates(state.thoughtLogs, lastNDates(7, today), "believability"), avgForDates(state.thoughtLogs, priorWeekDates, "believability")),
    recoveryImproved: improvedDown(avgForDates(state.thoughtLogs, lastNDates(7, today), (l) => recoveryRank[l.recoveryTime]), avgForDates(state.thoughtLogs, priorWeekDates, (l) => recoveryRank[l.recoveryTime])),
    transferImproved14: improvedUp(avgForDates(state.wildLogs, last14, transferScore), avgForDates(state.wildLogs, prior14, transferScore)),
    bestAnchor: bestAnchor && bestAnchor.value >= 60 ? bestAnchor : null
  };
  return analyses;
}

function groupBy(rows, key) { return rows.reduce((acc, row) => { (acc[row[key]] ||= []).push(row); return acc; }, {}); }
function getActiveStreak(keys, sits, today) {
  const completed = keys.filter((key) => key <= today && sits[key]?.completedThirtyMinuteSit);
  if (!completed.length) return 0;
  let streak = 0;
  for (let cursor = parseDate(completed[completed.length - 1]); formatKey(cursor) >= GOAL_START; cursor = addDays(cursor, -1)) {
    if (!sits[formatKey(cursor)]?.completedThirtyMinuteSit) break;
    streak += 1;
  }
  return streak;
}
function percent(part, whole) { return whole ? Math.round((part / whole) * 100) : null; }
function lastNDates(n, endKey) { return dateRange(addDays(parseDate(endKey), -(n - 1)), parseDate(endKey)); }
function dateRange(startDate, endDate) { const out = []; for (let d = new Date(startDate); d <= endDate; d = addDays(d, 1)) out.push(formatKey(d)); return out; }
function topCounts(items, limit) { const counts = {}; items.filter(Boolean).forEach((x) => counts[x] = (counts[x] || 0) + 1); return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, limit).map(([name, count]) => `${name} (${count})`); }
function summarizeBy(rows, key, fn) { return Object.entries(groupBy(rows.filter((r) => r[key]), key)).map(([name, grouped]) => ({ name, value: fn(grouped), count: grouped.length })); }
function compare(rows, predicate, metric, lowerIsBetter = false) {
  const yes = avg(rows.filter(predicate).map((r) => r[metric]));
  const no = avg(rows.filter((r) => !predicate(r)).map((r) => r[metric]));
  if (yes === null || no === null) return null;
  const better = lowerIsBetter ? yes < no : yes > no;
  return { yes, no, diff: yes - no, better };
}
function avgForDates(rows, dates, getter) {
  const fn = typeof getter === "function" ? getter : (row) => row[getter];
  return avg(rows.filter((row) => dates.includes(row.dateISO)).map(fn));
}
function compareThoughtsByAnchor(state) {
  const journalingDates = Object.values(state.sits).filter((s) => s.anchorType === "journaling").map((s) => s.dateISO);
  const yes = avgForDates(state.thoughtLogs, journalingDates, "believability");
  const no = avg(state.thoughtLogs.filter((l) => !journalingDates.includes(l.dateISO)).map((l) => l.believability));
  if (yes === null || no === null) return null;
  return { yes, no, diff: yes - no, better: yes < no };
}
function consecutiveAssociation(daily) {
  let run = 0;
  const rows = daily.map((d) => { run = d.completed ? run + 1 : 0; return { run, paused: d.paused }; });
  const long = avg(rows.filter((r) => r.run >= 2).map((r) => r.paused));
  const short = avg(rows.filter((r) => r.run < 2).map((r) => r.paused));
  if (long === null || short === null) return null;
  return { yes: long, no: short, diff: long - short, better: long > short };
}
function supportFrictionAssociation(daily) {
  const withSupport = avg(daily.filter((d) => d.supports.length).map((d) => frictionNumber(d.sit?.frictionLevel)));
  const withoutSupport = avg(daily.filter((d) => !d.supports.length).map((d) => frictionNumber(d.sit?.frictionLevel)));
  if (withSupport === null || withoutSupport === null) return null;
  return { yes: withSupport, no: withoutSupport, diff: withSupport - withoutSupport, better: withSupport < withoutSupport };
}
function frictionNumber(value) { return ({ none: 0, mild: 1, moderate: 2, strong: 3, veryStrong: 4 })[value] ?? null; }
function improvedDown(current, previous) { return current !== null && previous !== null && current < previous; }
function improvedUp(current, previous) { return current !== null && previous !== null && current > previous; }

function render() {
  const state = loadState();
  const today = todayKey();
  const analytics = buildAnalytics(state);
  const sit = state.sits[today];
  const completed = Boolean(sit?.completedThirtyMinuteSit);
  els.todayDate.textContent = parseDate(today).toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" });
  els.todayStatus.textContent = completed ? "Complete" : sit?.seatedMinutes ? "Partial" : "Open";
  els.todayStatus.className = "status-pill " + (completed ? "complete" : sit?.seatedMinutes ? "partial" : "");
  els.patternLine.textContent = analytics.completedTransfer ? associationText("In your data so far, completed sits", analytics.completedTransfer, "Witness Transfer Score") : "Patterns will appear as your data gathers.";
  els.completed.textContent = analytics.completedKeys.length;
  els.completedDetail.textContent = "of " + goalKeys(GOAL_START).length;
  els.streak.textContent = analytics.streak;
  els.progressPct.textContent = (analytics.progressPct ?? 0) + "%";
  els.transferScore.textContent = fmt(avg(state.wildLogs.map(transferScore)));
  els.stickinessScore.textContent = fmt(avg(state.thoughtLogs.map(stickiness)));
  els.recoveryScore.textContent = fmt(avg(state.thoughtLogs.map((l) => recoveryRank[l.recoveryTime])));
  renderRecentLogs(state);
  renderBackfills(state);
  renderWeekly(analytics);
  renderDashboard(analytics);
  renderBadges(state, analytics);
  renderRulesAndDefinitions();
  renderResources();
  renderEvidence();
  renderOnboarding(state);
  configureDateInputs();
}

function associationText(prefix, comparison, label, lowerIsBetter = false) {
  const direction = lowerIsBetter ? (comparison.diff < 0 ? "lower" : "higher") : (comparison.diff > 0 ? "higher" : "lower");
  return `${prefix} are associated with ${direction} ${label}: ${fmt(comparison.yes)} vs ${fmt(comparison.no)}.`;
}

function renderRecentLogs(state) {
  els.wildList.innerHTML = state.wildLogs.slice(-5).reverse().map((log) => `<article><strong>${log.dateISO} ${log.timeOfDay}</strong><p>Witness Transfer Score: ${fmt(transferScore(log))}. ${escapeHtml(log.note || "")}</p></article>`).join("") || "<p class=\"empty-note\">No wild check-ins yet.</p>";
  els.thoughtList.innerHTML = state.thoughtLogs.slice(-5).reverse().map((log) => `<article><strong>${log.dateISO} ${log.time}</strong><p>${themeLabel[log.thoughtTheme] || log.thoughtTheme}; believability ${log.believability}/4; recovery ${recoveryLabel[log.recoveryTime]}. ${escapeHtml(log.note || "")}</p></article>`).join("") || "<p class=\"empty-note\">No sticky thoughts logged yet.</p>";
}

function renderBackfills(state) {
  const backfilled = Object.values(state.sits).filter((entry) => entry.backfilled).sort((a, b) => b.practiceDate.localeCompare(a.practiceDate));
  els.backfillList.innerHTML = backfilled.slice(0, 8).map((entry) => `<article><strong>${entry.practiceDate}</strong><p>${entry.seatedMinutes} seated minutes; ${entry.completedThirtyMinuteSit ? "completed" : "partial"}. Entered ${new Date(entry.entryCreatedAt).toLocaleDateString()}.</p></article>`).join("") || "<p class=\"empty-note\">No backfilled sits yet.</p>";
}

function renderWeekly(a) {
  const rows = [
    ["Completed sits this week", `${a.completedThisWeek} of 7`],
    ["Anchor completion rate", a.anchorCompletionRate === null ? "--" : `${a.anchorCompletionRate}% of logged sits used an anchor`],
    ["Average Witness Transfer Score", fmt(a.weekTransfer)],
    ["Average Thought Stickiness", fmt(a.weekStickiness)],
    ["Average Recovery Time", fmt(a.weekRecovery) + " band"],
    ["Most common sticky thought themes", a.themes.join(", ") || "--"],
    ["Most useful anchors", a.usefulAnchors.join(", ") || "--"],
    ["Most useful responses", a.usefulResponses.join(", ") || "--"]
  ];
  els.weeklyReview.innerHTML = rows.map(metricCard).join("");
}

function renderDashboard(a) {
  const cards = [
    ["Completed sits and Witness Transfer Score", a.completedTransfer ? associationText("In your data so far, completed sits", a.completedTransfer, "Witness Transfer Score") : "More wild check-ins are needed before this association can be described."],
    ["Completed sits and recovery time", a.completedRecovery ? associationText("In your data so far, completed sits", a.completedRecovery, "recovery time", true) : "More sticky thought logs are needed before this pattern can be described."],
    ["Anchor used and sit completion", a.anchorCompletion ? `Your ${anchorLabel[a.anchorCompletion.name] || a.anchorCompletion.name} appears linked with ${a.anchorCompletion.value}% completion across ${a.anchorCompletion.count} logged sits.` : "Log sits with anchors to see whether one anchor appears linked with completion."],
    ["Friction level and completion", a.frictionCompletion.length ? a.frictionCompletion.map((x) => `${x.name}: ${x.value}%`).join(", ") : "More sit logs are needed."],
    ["Journaling anchor and thought believability", a.journalingBelievability ? `Your journaling anchor appears linked with believability ${fmt(a.journalingBelievability.yes)} vs ${fmt(a.journalingBelievability.no)} on other days.` : "Use the journaling anchor and log sticky thoughts to see this pattern."],
    ["Consecutive completed sits and paused-before-acting score", a.consecutivePaused ? associationText("Consecutive completed sits", a.consecutivePaused, "paused-before-acting score") : "More paired sit and wild check-in data is needed."],
    ["Support practices and friction level", a.supportFriction ? `Support-practice days are associated with friction level ${fmt(a.supportFriction.yes)} vs ${fmt(a.supportFriction.no)} on days without support practices.` : "Log support practices and sit friction to see this association."]
  ];
  els.correlationDashboard.innerHTML = cards.map(metricCard).join("");
}

function renderBadges(state, analytics) {
  els.badgeList.innerHTML = badgeDefs.map((badge) => {
    const earned = badge.test(state, analytics);
    const source = evidenceByKey[badge.evidenceKey];
    return `<article class="benefit${earned ? "" : " locked"}"><strong>${earned ? "Earned" : "Locked"} - ${badge.title}</strong><p>${badge.body}</p><p><b>Research relevance:</b> ${badge.relevance}</p><p><b>Peer-reviewed link:</b> ${source.authors} (${source.year}), ${source.source}.</p><p><b>Caution:</b> ${badge.caution}</p></article>`;
  }).join("");
}

function renderEvidence() {
  els.evidenceList.innerHTML = evidence.map((item) => `<article><strong>${item.title}</strong><p><b>${item.authors}</b> (${item.year}), ${item.source}.</p><p>${item.summary}</p><p><b>Supports:</b> ${item.support}</p><p><b>Caution:</b> ${item.caution}</p><a href="${item.url}" target="_blank" rel="noreferrer">Source</a></article>`).join("");
}

function renderRulesAndDefinitions() {
  els.rulesList.innerHTML = rules.map((rule, index) => `<article><strong>${index + 1}. ${rule}</strong></article>`).join("");
  els.definitionsList.innerHTML = definitions.map(([term, body]) => `<article><strong>${term}</strong><p>${body}</p></article>`).join("");
}

function renderResources() {
  els.resourceList.innerHTML = resources.map((item) => `<article><strong>${item.title}</strong><p><b>${item.authors}</b> (${item.year}), ${item.source}.</p><p>${item.summary}</p><p><b>Supports:</b> ${item.support}</p><p><b>Caution:</b> ${item.caution}</p></article>`).join("");
}

function renderOnboarding(state) {
  els.onboarding.hidden = state.onboardingComplete;
}

function configureDateInputs() {
  const today = todayKey();
  ["customStartDate", "backfillDate"].forEach((id) => {
    const input = getInput(id);
    if (!input) return;
    input.min = GOAL_START;
    input.max = today;
    if (!input.value) input.value = id === "backfillDate" ? today : GOAL_START;
  });
}

function metricCard([title, body]) { return `<article><strong>${title}</strong><p>${body}</p></article>`; }
function escapeHtml(text) { return text.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]); }

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
    tab.classList.add("active");
    document.querySelector("#" + tab.dataset.view).classList.add("active");
  });
});

els.sitForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const state = loadState();
  const dateISO = todayKey();
  const seatedMinutes = Number(getValue("seatedMinutes")) || 0;
  state.sits[dateISO] = {
    dateISO,
    practiceDate: dateISO,
    entryCreatedAt: currentEntryCreatedAt(state.sits[dateISO]),
    completedThirtyMinuteSit: seatedMinutes >= 30,
    seatedMinutes,
    anchorUsed: getInput("anchorUsed").checked,
    anchorType: getValue("anchorType"),
    frictionLevel: getValue("frictionLevel"),
    effortRating: Number(getValue("effortRating")),
    postSitObserverScore: clampScore(getValue("postSitObserverScore")),
    postSitThoughtStickiness: clampScore(getValue("postSitThoughtStickiness")),
    reflection: getValue("sitReflection").trim(),
    backfilled: false
  };
  saveState(state);
  getInput("sitReflection").value = "";
  render();
});

els.backfillForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const state = loadState();
  const practiceDate = getValue("backfillDate");
  if (!isLoggablePracticeDate(practiceDate)) {
    alert("Backfill is allowed only from July 1, 2026 through today. Future dates cannot be logged.");
    return;
  }
  const seatedMinutes = Number(getValue("backfillMinutes")) || 0;
  state.sits[practiceDate] = {
    dateISO: practiceDate,
    practiceDate,
    entryCreatedAt: currentEntryCreatedAt(state.sits[practiceDate]),
    completedThirtyMinuteSit: seatedMinutes >= 30,
    seatedMinutes,
    anchorUsed: getInput("backfillAnchorUsed").checked,
    anchorType: getValue("backfillAnchorType"),
    frictionLevel: getValue("backfillFrictionLevel"),
    effortRating: Number(getValue("backfillEffortRating")),
    postSitObserverScore: clampScore(getValue("backfillObserverScore")),
    postSitThoughtStickiness: clampScore(getValue("backfillThoughtStickiness")),
    reflection: getValue("backfillReflection").trim(),
    backfilled: true
  };
  saveState(state);
  getInput("backfillReflection").value = "";
  render();
});

function currentEntryCreatedAt(existing) {
  return existing?.entryCreatedAt || new Date().toISOString();
}

function isLoggablePracticeDate(value) {
  return Boolean(value) && value >= GOAL_START && value <= todayKey();
}

els.supportForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const state = loadState();
  state.supportPractices.push({ id: uid("support"), dateISO: todayKey(), type: getValue("supportType"), minutes: Number(getValue("supportMinutes")) || 1, reflection: getValue("supportReflection").trim(), createdAt: new Date().toISOString() });
  saveState(state);
  getInput("supportReflection").value = "";
  render();
});

els.wildForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const state = loadState();
  state.wildLogs.push({
    id: uid("wild"),
    dateISO: todayKey(),
    timeOfDay: getValue("wildTime") || new Date().toTimeString().slice(0, 5),
    context: getValue("wildContext"),
    noticedThoughtAsThought: clampScore(getValue("noticedThoughtAsThought")),
    noticedEmotionBeforeReaction: clampScore(getValue("noticedEmotionBeforeReaction")),
    noticedBodySignal: clampScore(getValue("noticedBodySignal")),
    pausedBeforeActing: clampScore(getValue("pausedBeforeActing")),
    note: getValue("wildNote").trim()
  });
  saveState(state);
  getInput("wildNote").value = "";
  render();
});

els.thoughtForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const state = loadState();
  state.thoughtLogs.push({
    id: uid("thought"),
    dateISO: todayKey(),
    time: getValue("thoughtTime") || new Date().toTimeString().slice(0, 5),
    thoughtTheme: getValue("thoughtTheme"),
    believability: clampScore(getValue("believability")),
    repetition: clampScore(getValue("repetition")),
    emotionalCharge: clampScore(getValue("emotionalCharge")),
    bodyIntensity: clampScore(getValue("bodyIntensity")),
    recoveryTime: getValue("recoveryTime"),
    witnessedWhen: getValue("witnessedWhen"),
    response: getValue("response"),
    whatHelped: getValue("whatHelped"),
    note: getValue("thoughtNote").trim()
  });
  saveState(state);
  getInput("thoughtNote").value = "";
  render();
});

document.querySelectorAll("[data-start-choice]").forEach((button) => {
  button.addEventListener("click", () => {
    const state = loadState();
    state.journeyStart = button.dataset.startChoice === "today" ? todayKey() : GOAL_START;
    state.onboardingComplete = true;
    saveState(state);
    render();
  });
});

els.customStartForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const chosen = normalizeStartDate(getValue("customStartDate"));
  const state = loadState();
  state.journeyStart = chosen;
  state.onboardingComplete = true;
  saveState(state);
  render();
});

els.resetApp.addEventListener("click", () => {
  if (!confirm("Reset all Witnessing Path data?")) return;
  saveState({ onboardingComplete: false, journeyStart: GOAL_START, sits: {}, wildLogs: [], thoughtLogs: [], supportPractices: [] });
  render();
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  els.installButton.hidden = false;
});

els.installButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  els.installButton.hidden = true;
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

render();
