import { describe, it, expect, beforeEach } from 'vitest';
import {
  STORAGE_KEY,
  INTERVAL_STEPS,
  loadSchedule,
  clearSchedule,
  scheduleReviewItem,
  recordReviewResult,
  getDueItems,
  getDueCount,
  getScheduleStats
} from '../features/review/spacedRepetition.js';

describe('Spaced Repetition Scheduler (Mastery Engine)', () => {
  const baseDate = new Date('2026-01-01T10:00:00.000Z');

  beforeEach(() => {
    clearSchedule();
  });

  it('creates a new schedule item in localStorage with 1-day initial interval', () => {
    const created = scheduleReviewItem(
      {
        id: 'day-01',
        title: 'Python Interpreter & Variables',
        unitId: 'unit-01',
        chapterId: 'day-01',
        prompt: 'How do you bind a variable in Python?',
        answer: 'Using assignment (=), e.g. x = 10'
      },
      { now: baseDate }
    );

    expect(created.id).toBe('day-01');
    expect(created.box).toBe(0);
    expect(created.intervalDays).toBe(INTERVAL_STEPS[0]);
    expect(created.repetitions).toBe(0);
    expect(created.lapses).toBe(0);
    expect(created.nextReviewAt).toBe('2026-01-02T10:00:00.000Z');

    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    expect(stored['day-01']).toBeDefined();
    expect(stored['day-01'].title).toBe('Python Interpreter & Variables');
  });

  it('preserves existing progress when updating metadata via scheduleReviewItem', () => {
    scheduleReviewItem({ id: 'day-02', title: 'Old Title' }, { now: baseDate });
    recordReviewResult('day-02', true, new Date('2026-01-02T10:00:00.000Z'));

    const updated = scheduleReviewItem({ id: 'day-02', title: 'Updated Title' }, { now: baseDate });
    expect(updated.title).toBe('Updated Title');
    expect(updated.box).toBe(1);
    expect(updated.intervalDays).toBe(3);
  });

  it('advances intervals along 1 -> 3 -> 7 -> 14 days on consecutive passes and caps at 14', () => {
    scheduleReviewItem({ id: 'day-03', title: 'Expressions' }, { now: baseDate, dueImmediately: true });

    const r1 = recordReviewResult('day-03', true, new Date('2026-01-01T12:00:00.000Z'));
    expect(r1.box).toBe(1);
    expect(r1.intervalDays).toBe(3);
    expect(r1.repetitions).toBe(1);
    expect(r1.nextReviewAt).toBe('2026-01-04T12:00:00.000Z');

    const r2 = recordReviewResult('day-03', true, new Date('2026-01-04T12:00:00.000Z'));
    expect(r2.box).toBe(2);
    expect(r2.intervalDays).toBe(7);
    expect(r2.repetitions).toBe(2);
    expect(r2.nextReviewAt).toBe('2026-01-11T12:00:00.000Z');

    const r3 = recordReviewResult('day-03', true, new Date('2026-01-11T12:00:00.000Z'));
    expect(r3.box).toBe(3);
    expect(r3.intervalDays).toBe(14);
    expect(r3.repetitions).toBe(3);
    expect(r3.nextReviewAt).toBe('2026-01-25T12:00:00.000Z');

    // Passing again stays capped at box 3 (14 days)
    const r4 = recordReviewResult('day-03', true, new Date('2026-01-25T12:00:00.000Z'));
    expect(r4.box).toBe(3);
    expect(r4.intervalDays).toBe(14);
    expect(r4.repetitions).toBe(4);
  });

  it('resets interval to 1 day and increments lapses on failed retrieval', () => {
    scheduleReviewItem({ id: 'day-04', title: 'Tuples' }, { now: baseDate, dueImmediately: true });
    recordReviewResult('day-04', true, new Date('2026-01-01T12:00:00.000Z')); // box 1 (3d)
    recordReviewResult('day-04', true, new Date('2026-01-04T12:00:00.000Z')); // box 2 (7d)

    const failed = recordReviewResult('day-04', false, new Date('2026-01-11T12:00:00.000Z'));
    expect(failed.box).toBe(0);
    expect(failed.intervalDays).toBe(1);
    expect(failed.lapses).toBe(1);
    expect(failed.nextReviewAt).toBe('2026-01-12T12:00:00.000Z');
  });

  it('filters and sorts due items accurately by nextReviewAt', () => {
    scheduleReviewItem(
      { id: 'item-future', title: 'Future Concept' },
      { now: new Date('2026-01-05T10:00:00.000Z') } // due Jan 6
    );
    scheduleReviewItem(
      { id: 'item-due-later', title: 'Due Later' },
      { now: new Date('2026-01-02T10:00:00.000Z'), dueImmediately: true }
    );
    scheduleReviewItem(
      { id: 'item-due-oldest', title: 'Due Oldest' },
      { now: new Date('2026-01-01T10:00:00.000Z'), dueImmediately: true }
    );

    const checkTime = new Date('2026-01-03T10:00:00.000Z');
    const due = getDueItems(checkTime);

    expect(due.map((i) => i.id)).toEqual(['item-due-oldest', 'item-due-later']);
    expect(getDueCount(checkTime)).toBe(2);

    const stats = getScheduleStats(checkTime);
    expect(stats).toEqual({
      total: 3,
      dueCount: 2,
      masteredCount: 0,
      learningCount: 3
    });
    expect(Object.keys(loadSchedule())).toHaveLength(3);
  });
});
