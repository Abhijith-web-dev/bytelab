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
      className="w-full bg-[#eeefe9] py-16 sm:py-20 px-4 md:px-8 border-b border-[#bfc1b7]"
    >
      <div className="max-w-[1100px] mx-auto">
        <div className="rounded-[6px] bg-white border border-[#bfc1b7] p-6 sm:p-8 space-y-6">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="co">Saveetha 19AI301 / CS3301</Badge>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] text-[11px] font-mono font-medium bg-[#e5e7e0] border border-[#bfc1b7] text-[#4d4f46]">
                  <Brain className="w-3.5 h-3.5 text-[#1078a3]" />
                  <span>{dueCount} due for Daily Review</span>
                </span>
              </div>
              <h2 className="text-[22px] sm:text-[26px] font-bold tracking-tight text-[#23251d]">
                Continue Where You Left Off &amp; Daily Review
              </h2>
              <p className="text-[14px] text-[#4d4f46]">
                Pick up your next Python Programming module or lock in retention with spaced-retrieval practice.
              </p>
            </div>

            {/* Quick Progress Metrics */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-[6px] bg-[#fcfcfa] border border-[#bfc1b7]">
                <BookOpen className="w-4 h-4 text-[#23251d]" />
                <div className="text-[12px]">
                  <span className="font-bold text-[#23251d]">{completedCoreCount}</span>
                  <span className="text-[#6c6e63]">/{totalCoreDays} days</span>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-[6px] bg-[#fcfcfa] border border-[#bfc1b7]">
                <Trophy className="w-4 h-4 text-[#f7a501]" />
                <div className="text-[12px]">
                  <span className="font-bold text-[#23251d]">{totalPoints}</span>
                  <span className="text-[#6c6e63]"> XP</span>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-[6px] bg-[#fcfcfa] border border-[#bfc1b7]">
                <Flame className="w-4 h-4 text-[#cd4239]" />
                <div className="text-[12px]">
                  <span className="font-bold text-[#23251d]">{streakDays}</span>
                  <span className="text-[#6c6e63]">d streak</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Columns: Next Chapter + Daily Review Trigger */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[#dcdfd2]">
            {/* Next Recommended Chapter */}
            <div className="p-5 rounded-[6px] bg-[#fcfcfa] border border-[#bfc1b7] flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#6c6e63] font-semibold">
                  {nextChapter.isCompletedAll ? 'Track Complete • Suggested Review' : 'Next Recommended Chapter'}
                </span>
                <div className="text-[16px] font-bold text-[#23251d]">
                  {nextChapter.unitLabel}: {formatChapterLabel(nextChapter.chapterId)}
                </div>
                <p className="text-[13px] text-[#4d4f46] line-clamp-2">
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
            <div className="p-5 rounded-[6px] bg-[#fcfcfa] border border-[#bfc1b7] flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#6c6e63] font-semibold">
                  Mastery Engine • 1 / 3 / 7 / 14-Day Intervals
                </span>
                <div className="text-[16px] font-bold text-[#23251d]">
                  {dueCount > 0
                    ? `${dueCount} concept${dueCount === 1 ? '' : 's'} ready for quick recall`
                    : 'All daily reviews completed'}
                </div>
                <p className="text-[13px] text-[#4d4f46]">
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
                    <Sparkles className="w-4 h-4 text-[#f7a501]" />
                    <span>{showReviewPanel ? 'Hide Daily Review' : `Start Daily Review (${dueCount})`}</span>
                  </Button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#2c8c66]">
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
              className="p-5 rounded-[6px] bg-[#23251d] text-white border border-[#23251d] space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-[6px] bg-white/10 text-[11px] font-mono text-[#f7a501]">
                    {activeReviewItem.unitId.toUpperCase()} • {activeReviewItem.intervalDays}d interval
                  </span>
                  <span className="text-[14px] font-bold text-white">
                    {activeReviewItem.title}
                  </span>
                </div>
                <span className="text-[12px] font-mono text-[#b6b7af]">
                  {dueCount} remaining
                </span>
              </div>

              <p className="text-[15px] text-white/95 leading-relaxed">
                {activeReviewItem.prompt}
              </p>

              {answerRevealed ? (
                <div className="p-3.5 rounded-[6px] bg-white/10 border border-white/15 text-[13px] text-[#d9eddf] leading-relaxed">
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
