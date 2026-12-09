/**
 * Lightweight SM-2 / Leitner spaced-retrieval scheduler for ByteLab.
 * Tracks reviewed chapter/quiz concepts in localStorage ('bytelab_sr_schedule')
 * using progressive intervals of 1, 3, 7, and 14 days.
 */

export const STORAGE_KEY = 'bytelab_sr_schedule';
export const INTERVAL_STEPS = [1, 3, 7, 14];

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function hasStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function toDate(value) {
  return value instanceof Date ? value : new Date(value);
}

/**
 * Compute an ISO timestamp `days` days after `baseDate`.
 */
export function addDaysISO(baseDate, days) {
  const date = toDate(baseDate);
  return new Date(date.getTime() + days * MS_PER_DAY).toISOString();
}

/**
 * Load the full spaced-repetition schedule map from localStorage.
 * Returns an object keyed by item id.
 */
export function loadSchedule() {
  if (!hasStorage()) return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

/**
 * Persist the schedule map to localStorage.
 */
export function saveSchedule(schedule) {
  if (!hasStorage()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(schedule));
  } catch {
    // Ignore quota / private-browsing storage errors
  }
}

/**
 * Clear all spaced-repetition schedule entries.
 */
export function clearSchedule() {
  if (!hasStorage()) return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Add or update a concept/chapter in the spaced-repetition schedule.
 * Newly scheduled items start at box 0 (1-day interval) unless already tracked.
 */
export function scheduleReviewItem(item, options = {}) {
  if (!item || !item.id) {
    throw new Error('scheduleReviewItem requires an item with a non-empty id');
  }

  const now = toDate(options.now || new Date());
  const nowIso = now.toISOString();
  const dueImmediately = Boolean(options.dueImmediately);

  const schedule = loadSchedule();
  const existing = schedule[item.id];

  if (existing) {
    const updated = {
      ...existing,
      title: item.title ?? existing.title,
      unitId: item.unitId ?? existing.unitId,
      chapterId: item.chapterId ?? existing.chapterId,
      prompt: item.prompt ?? existing.prompt,
      answer: item.answer ?? existing.answer
    };
    schedule[item.id] = updated;
    saveSchedule(schedule);
    return updated;
  }

  const initialInterval = INTERVAL_STEPS[0];
  const created = {
    id: item.id,
    title: item.title || item.id,
    unitId: item.unitId || 'unit-01',
    chapterId: item.chapterId || item.id,
    prompt: item.prompt || '',
    answer: item.answer || '',
    box: 0,
    intervalDays: initialInterval,
    repetitions: 0,
    lapses: 0,
    lastReviewedAt: null,
    nextReviewAt: dueImmediately ? nowIso : addDaysISO(now, initialInterval),
    createdAt: nowIso
  };

  schedule[item.id] = created;
  saveSchedule(schedule);
  return created;
}

/**
 * Record a retrieval attempt (pass/fail) for an item and advance or reset its interval.
 * Pass: advances box along [1, 3, 7, 14] days.
 * Fail: resets box to 0 (1-day interval).
 */
export function recordReviewResult(id, passed, nowInput = new Date(), fallbackMeta = null) {
  const now = toDate(nowInput);
  const nowIso = now.toISOString();
  const schedule = loadSchedule();
  let item = schedule[id];

  if (!item) {
    if (!fallbackMeta) return null;
    item = scheduleReviewItem({ id, ...fallbackMeta }, { now });
  }

  const currentBox = typeof item.box === 'number' ? item.box : 0;
  const nextBox = passed
    ? Math.min(currentBox + 1, INTERVAL_STEPS.length - 1)
    : 0;
  const nextInterval = INTERVAL_STEPS[nextBox];

  const updated = {
    ...item,
    box: nextBox,
    intervalDays: nextInterval,
    repetitions: passed ? (item.repetitions || 0) + 1 : item.repetitions || 0,
    lapses: passed ? item.lapses || 0 : (item.lapses || 0) + 1,
    lastReviewedAt: nowIso,
    nextReviewAt: addDaysISO(now, nextInterval)
  };

  schedule[id] = updated;
  saveSchedule(schedule);
  return updated;
}

/**
 * Return all items whose nextReviewAt <= now, sorted oldest-due first.
 */
export function getDueItems(nowInput = new Date()) {
  const nowMs = toDate(nowInput).getTime();
  const schedule = loadSchedule();

  return Object.values(schedule)
    .filter((item) => {
      if (!item || !item.nextReviewAt) return false;
      const dueMs = new Date(item.nextReviewAt).getTime();
      return !Number.isNaN(dueMs) && dueMs <= nowMs;
    })
    .sort((a, b) => new Date(a.nextReviewAt).getTime() - new Date(b.nextReviewAt).getTime());
}

/**
 * Convenience count of currently due items.
 */
export function getDueCount(nowInput = new Date()) {
  return getDueItems(nowInput).length;
}

/**
 * Summary statistics for the user's spaced-repetition deck.
 */
export function getScheduleStats(nowInput = new Date()) {
  const schedule = loadSchedule();
  const items = Object.values(schedule);
  const dueCount = getDueItems(nowInput).length;
  const maxBox = INTERVAL_STEPS.length - 1;
  const masteredCount = items.filter((item) => (item.box || 0) >= maxBox).length;

  return {
    total: items.length,
    dueCount,
    masteredCount,
    learningCount: Math.max(0, items.length - masteredCount)
  };
}

const STARTER_CONCEPTS = [
  {
    id: 'concept-19ai301-types',
    title: 'Python Dynamic Typing & Mutability',
    unitId: 'unit-01',
    chapterId: 'day-02',
    prompt: 'Which Python built-in types are immutable: list, tuple, dict, str?',
    answer: 'tuple and str are immutable; list and dict are mutable.'
  },
  {
    id: 'concept-19ai301-slicing',
    title: 'Sequence Slicing Semantics',
    unitId: 'unit-02',
    chapterId: 'day-19',
    prompt: 'What does s[::-1] return for a Python string or list s?',
    answer: 'It returns a shallow reversed copy using a step of -1.'
  },
  {
    id: 'concept-19ai301-dict-get',
    title: 'Safe Dictionary Lookup',
    unitId: 'unit-03',
    chapterId: 'day-29',
    prompt: 'How do you look up a key in a dict with a fallback without raising KeyError?',
    answer: 'Use d.get(key, default_value) instead of d[key].'
  }
];

/**
 * Ensure a starter set of due review prompts exists when a student's schedule is empty,
 * so Daily Review is immediately usable.
 */
export function ensureStarterReviewItems(nowInput = new Date()) {
  const existing = loadSchedule();
  if (Object.keys(existing).length > 0) {
    return Object.values(existing);
  }
  const now = toDate(nowInput);
  return STARTER_CONCEPTS.map((concept) =>
    scheduleReviewItem(concept, { now, dueImmediately: true })
  );
}
