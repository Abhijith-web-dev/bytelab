import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Eye,
  Flame,
  RotateCcw,
  Sparkles,
  Trophy
} from 'lucide-react';
import { Button } from '../ui/Button.jsx';
import { Badge } from '../ui/Badge.jsx';
import { useProgressStore } from '../../stores/progressStore.js';
import { getCourse, getNavigationHierarchy } from '../../content/loader/index.js';
import {
  ensureStarterReviewItems,
  getDueItems,
  getScheduleStats,
  recordReviewResult
} from '../../features/review/spacedRepetition.js';

function findNextRecommendedChapter(course, completedChapters = []) {
  const completedSet = new Set(completedChapters);
  const units = course?.units || [];

  for (const unit of units) {
    for (const chapterId of unit.chapters || []) {
      if (!completedSet.has(chapterId)) {
        return {
          unitId: unit.id,
          unitLabel: unit.romanNumber || unit.id,
          unitTitle: unit.title,
          chapterId,
          isCompletedAll: false
        };
      }
    }
  }

  const firstUnit = units[0];
  const firstChapter = firstUnit?.chapters?.[0] || 'day-01';
  return {
    unitId: firstUnit?.id || 'unit-01',
    unitLabel: firstUnit?.romanNumber || 'Unit I',
    unitTitle: firstUnit?.title || 'Python Programming',
    chapterId: firstChapter,
    isCompletedAll: true
  };
}

function formatChapterLabel(chapterId) {
  if (!chapterId) return 'Chapter 1';
  if (chapterId.startsWith('day-')) {
    return `Day ${Number(chapterId.replace('day-', ''))}`;
  }
  return chapterId
    .replace('supplementary-', '')
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function ContinueLearningCard() {
  const { completedChapters = [], totalPoints = 0, streakDays = 1 } = useProgressStore();
  const course = useMemo(() => getCourse('python-programming'), []);

  const hierarchy = useMemo(() => getNavigationHierarchy('python-programming'), []);
  const coreDays = useMemo(
    () => hierarchy.filter((h) => !h.isSupplementary && /^day-\d+/.test(h.chapterId)),
    [hierarchy]
  );
  const totalCoreDays = coreDays.length || 46;
  const completedCoreCount = useMemo(
    () => coreDays.filter((h) => completedChapters.includes(h.chapterId)).length,
    [coreDays, completedChapters]
  );

  const nextChapter = useMemo(
    () => findNextRecommendedChapter(course, completedChapters),
    [course, completedChapters]
  );

  // Initialize starter review items if schedule is empty, then track due items in state
  const [reviewTick, setReviewTick] = useState(0);
  const [showReviewPanel, setShowReviewPanel] = useState(false);
  const [answerRevealed, setAnswerRevealed] = useState(false);

  const { dueItems, stats } = useMemo(() => {
    ensureStarterReviewItems();
    return {
      dueItems: getDueItems(),
      stats: getScheduleStats()
    };
  }, [reviewTick]);

  const activeReviewItem = dueItems[0] || null;
  const dueCount = dueItems.length;

  const handleReviewOutcome = (passed) => {
    if (!activeReviewItem) return;
    recordReviewResult(activeReviewItem.id, passed);
    setAnswerRevealed(false);
    setReviewTick((t) => t + 1);
  };

  return (
    <section
      aria-label="Continue learning and daily review"
      className="w-full bg-[#fafafa] py-10 sm:py-12 px-4 md:px-8 border-b border-[#e5e5e5]"
    >
      <div className="max-w-[1100px] mx-auto">
        <div className="rounded-[16px] bg-white border border-[#e5e5e5] p-6 sm:p-8 shadow-xs space-y-6">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="co">Saveetha 19AI301 / CS3301</Badge>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-[#fafafa] border border-[#e5e5e5] text-[#525252]">
                  <Brain className="w-3.5 h-3.5 text-[#ff7759]" />
                  <span>{dueCount} due for Daily Review</span>
                </span>
              </div>
              <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-tight text-[#000000]">
                Continue Where You Left Off &amp; Daily Review
              </h2>
              <p className="text-[14px] text-[#525252]">
                Pick up your next Python Programming module or lock in retention with spaced-retrieval practice.
              </p>
            </div>

            {/* Quick Progress Metrics */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-[10px] bg-[#fafafa] border border-[#e5e5e5]">
                <BookOpen className="w-4 h-4 text-[#17171c]" />
                <div className="text-[12px]">
                  <span className="font-semibold text-[#000000]">{completedCoreCount}</span>
                  <span className="text-[#737373]">/{totalCoreDays} days</span>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-[10px] bg-[#fafafa] border border-[#e5e5e5]">
                <Trophy className="w-4 h-4 text-amber-600" />
                <div className="text-[12px]">
                  <span className="font-semibold text-[#000000]">{totalPoints}</span>
                  <span className="text-[#737373]"> XP</span>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-[10px] bg-[#fafafa] border border-[#e5e5e5]">
                <Flame className="w-4 h-4 text-[#ff7759]" />
                <div className="text-[12px]">
                  <span className="font-semibold text-[#000000]">{streakDays}</span>
                  <span className="text-[#737373]">d streak</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Columns: Next Chapter + Daily Review Trigger */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#f0f0f0]">
            {/* Next Recommended Chapter */}
            <div className="p-5 rounded-[12px] bg-[#fafafa] border border-[#e5e5e5] flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#737373] font-semibold">
                  {nextChapter.isCompletedAll ? 'Track Complete • Suggested Review' : 'Next Recommended Chapter'}
                </span>
                <div className="text-[16px] font-semibold text-[#000000]">
                  {nextChapter.unitLabel}: {formatChapterLabel(nextChapter.chapterId)}
                </div>
                <p className="text-[13px] text-[#525252] line-clamp-2">
                  {nextChapter.unitTitle}
                </p>
              </div>
              <div>
                <Link to={`/courses/python-programming/unit/${nextChapter.unitId}/chapter/${nextChapter.chapterId}`}>
                  <Button variant="primary" size="md" className="w-full sm:w-auto">
                    <span>{completedChapters.length === 0 ? 'Start First Chapter' : 'Continue Learning'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Daily Spaced-Retrieval Check */}
            <div className="p-5 rounded-[12px] bg-[#fafafa] border border-[#e5e5e5] flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#737373] font-semibold">
                  Mastery Engine • 1 / 3 / 7 / 14-Day Intervals
                </span>
                <div className="text-[16px] font-semibold text-[#000000]">
                  {dueCount > 0
                    ? `${dueCount} concept${dueCount === 1 ? '' : 's'} ready for quick recall`
                    : 'All daily reviews completed'}
                </div>
                <p className="text-[13px] text-[#525252]">
                  {stats.masteredCount} mastered • {stats.learningCount} in active rotation
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {dueCount > 0 ? (
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => {
                      setShowReviewPanel((prev) => !prev);
                      setAnswerRevealed(false);
                    }}
                  >
                    <Sparkles className="w-4 h-4 text-[#ff7759]" />
                    <span>{showReviewPanel ? 'Hide Daily Review' : `Start Daily Review (${dueCount})`}</span>
                  </Button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>You are all caught up for today</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Inline Retrieval Check Panel */}
          {showReviewPanel && activeReviewItem && (
            <div
              role="region"
              aria-label="Daily spaced-retrieval check"
              className="p-5 rounded-[12px] bg-[#17171c] text-white border border-black space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-white/10 text-[11px] font-mono text-[#ff7759]">
                    {activeReviewItem.unitId.toUpperCase()} • {activeReviewItem.intervalDays}d interval
                  </span>
                  <span className="text-[14px] font-semibold text-white">
                    {activeReviewItem.title}
                  </span>
                </div>
                <span className="text-[12px] font-mono text-[#a1a1aa]">
                  {dueCount} remaining
                </span>
              </div>

              <p className="text-[15px] text-white/95 leading-relaxed">
                {activeReviewItem.prompt}
              </p>

              {answerRevealed ? (
                <div className="p-3.5 rounded-[8px] bg-white/10 border border-white/15 text-[13px] text-emerald-200 leading-relaxed">
                  <strong className="text-white block mb-1">Answer:</strong>
                  {activeReviewItem.answer}
                </div>
              ) : null}

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {!answerRevealed ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setAnswerRevealed(true)}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Reveal Answer</span>
                  </Button>
                ) : (
                  <>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleReviewOutcome(true)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white border-transparent"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Got It (Advance)</span>
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleReviewOutcome(false)}
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Review Again (1d)</span>
                    </Button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
