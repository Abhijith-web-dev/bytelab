import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { BookOpen, Layers, Clock, Award, CheckCircle2, ChevronRight, BookMarked, ArrowRight } from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { ProgressBar } from '../../components/ui/ProgressBar.jsx';
import { SubNavFrosted } from '../../components/layout/SubNavFrosted.jsx';
import { getCourse, getSyllabus, getNavigationHierarchy, getChapter, cleanChapterTitle } from '../../content/loader/index.js';
import { useProgressStore } from '../../stores/progressStore.js';
import { useSEO } from '../../hooks/useSEO.js';

export function CourseOverviewPage() {
  const params = useParams();
  const courseId = params.courseId || 'python-programming';
  const course = getCourse(courseId);
  
  useSEO({
    title: course?.title || 'Course Overview',
    description: course?.description || 'Explore the syllabus and units for this course.'
  });

  const syllabus = getSyllabus(courseId);
  const { completedChapters, getCourseCompletionPercentage } = useProgressStore();

  const completionPercent = getCourseCompletionPercentage();
  const hierarchy = getNavigationHierarchy(courseId);
  const coreDays = hierarchy.filter(h => !h.isSupplementary && /^day-\d+/.test(h.chapterId));
  const totalCoreDays = coreDays.length || 46;
  const completedCoreCount = coreDays.filter(h => completedChapters.includes(h.chapterId)).length;

  // Find first uncompleted core day
  const nextItem = coreDays.find(h => !completedChapters.includes(h.chapterId)) || coreDays[0] || hierarchy[0];
  const nextDayNumber = nextItem?.courseDayNumber || nextItem?.dayNumber || (completedCoreCount + 1);

  return (
    <div className="flex flex-col min-h-screen bg-[#eeefe9] text-[#4d4f46]">
      <SubNavFrosted
        title={course.title}
        breadcrumbs={[
          { label: 'Courses', path: '/courses' }
        ]}
        rightElement={
          <div className="flex items-center gap-2.5 text-[12px] font-mono">
            <span className="text-[#6c6e63] whitespace-nowrap">
              Day {completedCoreCount} / {totalCoreDays}
            </span>
            <div className="w-14 sm:w-24 h-1.5 bg-[#e5e7e0] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#23251d] rounded-full transition-all duration-300"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
            <span className="font-semibold text-[#23251d]">{completionPercent}%</span>
          </div>
        }
      />

      <main className="max-w-[1280px] mx-auto w-full px-4 md:px-8 pt-10 sm:pt-14 pb-24 lg:pb-14 space-y-12">
        {/* Course Header Banner */}
        <div className="p-8 sm:p-10 rounded-[6px] bg-white border border-[#bfc1b7] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-mono font-bold text-[#23251d] bg-[#e5e7e0] border border-[#bfc1b7] px-2.5 py-0.5 rounded-[6px]">
                {course.code}
              </span>
              <span className="text-[13px] text-[#6c6e63]">
                • {course.programme}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="coral">L-T-P-C: {course.ltpc}</Badge>
              <Badge variant="stone">60 Periods</Badge>
            </div>
          </div>

          <div className="space-y-3 max-w-3xl">
            <h1 className="text-[32px] sm:text-[44px] font-bold text-[#23251d] tracking-tight leading-tight">
              {course.title}
            </h1>
            <p className="text-[16px] text-[#4d4f46] leading-relaxed">
              {syllabus.preamble}
            </p>
          </div>

          {/* Academic Metadata Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#dcdfd2] text-[13px]">
            <div>
              <span className="text-[#6c6e63] text-[11px] block uppercase font-semibold">Prerequisite</span>
              <span className="font-semibold text-[#23251d]">{syllabus.prerequisite} (None)</span>
            </div>
            <div>
              <span className="text-[#6c6e63] text-[11px] block uppercase font-semibold">Curriculum</span>
              <span className="font-semibold text-[#23251d]">5 Units • 60 Periods Total</span>
            </div>
            <div>
              <span className="text-[#6c6e63] text-[11px] block uppercase font-semibold">Evaluation Mode</span>
              <span className="font-semibold text-[#23251d]">Theory + Hands-on Lab</span>
            </div>
            <div>
              <span className="text-[#6c6e63] text-[11px] block uppercase font-semibold">Runtime</span>
              <span className="font-semibold text-[#23251d]">Python 3.11 (Pyodide)</span>
            </div>
          </div>

          {/* Progress Tracker */}
          <div className="pt-4 border-t border-[#dcdfd2] space-y-2">
            <ProgressBar
              value={completionPercent}
              showLabel={true}
              label={`Course Progress: ${completedCoreCount} of ${totalCoreDays} Days Completed`}
              barColor="bg-[#23251d]"
            />
          </div>
        </div>

        {/* Course Outcomes (CO1 - CO5) Section */}
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-[24px] font-bold text-[#23251d] tracking-tight flex items-center gap-2">
              <Award className="w-5 h-5 text-[#f7a501]" />
              <span>Course Outcomes (CO1 – CO5)</span>
            </h2>
            <p className="text-[14px] text-[#4d4f46]">
              University syllabus outcome matrix mapped to Bloom's taxonomy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {course.outcomes.map((co) => (
              <div
                key={co.code}
                className="p-5 rounded-[6px] bg-white border border-[#bfc1b7] space-y-2 hover:border-[#23251d] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-bold text-[#23251d] font-mono">{co.code}</span>
                  <span className="text-[11px] font-medium bg-[#23251d] text-white px-2.5 py-0.5 rounded-[6px]">
                    {co.bloomLevel}
                  </span>
                </div>
                <p className="text-[13px] text-[#4d4f46] leading-snug">
                  {co.statement}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5 Units Directory */}
        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-[24px] font-bold text-[#23251d] tracking-tight flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#23251d]" />
              <span>Course Sections &amp; Lectures</span>
            </h2>
            <p className="text-[14px] text-[#4d4f46]">
              Select any unit to inspect chapters, lecture notes, visual simulations, and practice challenges.
            </p>
          </div>

          <div className="space-y-4">
            {course.units.map((unit) => {
              const unitChapters = unit.chapters || [];
              const completedCount = unitChapters.filter(ch => completedChapters.includes(ch)).length;

              return (
                <div
                  key={unit.id}
                  className="rounded-[6px] bg-white border border-[#bfc1b7] overflow-hidden"
                >
                  <div className="p-6 bg-[#fcfcfa] border-b border-[#bfc1b7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[12px] font-bold text-[#23251d] font-mono">
                          {unit.romanNumber}
                        </span>
                        <span className="text-[12px] text-[#6c6e63]">
                          • {unit.periods} Periods
                        </span>
                        <Badge variant="coral">{unit.outcomes[0]}</Badge>
                      </div>
                      <h3 className="text-[19px] font-bold text-[#23251d]">
                        {unit.title}
                      </h3>
                      <p className="text-[13px] text-[#4d4f46] max-w-2xl leading-relaxed">
                        {unit.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-[12px] text-[#6c6e63] font-mono">
                        {completedCount}/{unitChapters.length} Done
                      </span>
                      <Link to={`/courses/${courseId}/unit/${unit.id}`} aria-label={`Explore Unit ${unit.romanNumber}: ${unit.title}`}>
                        <Button variant="secondary" size="sm">
                          <span>Explore Unit</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Button>
                      </Link>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-white">
                    {unitChapters.map((chFolder, idx) => {
                      const ch = getChapter(courseId, unit.id, chFolder);
                      const isComplete = completedChapters.includes(chFolder);
                      const navItem = hierarchy.find(h => h.unitId === unit.id && h.chapterId === chFolder);
                      const unitDayNumber = navItem?.unitDayIndex || (idx + 1);
                      const courseDayNumber = navItem?.courseDayNumber || navItem?.dayNumber || (idx + 1);
                      const displayTitle = ch?.shortTitle || cleanChapterTitle(ch?.title) || chFolder.replace(/^\d+-/, '').replace(/-/g, ' ');
                      const estMin = ch?.estimatedMinutes || ch?.timeEstimate || 90;
                      const simType = ch?.simulationType ? ch.simulationType.split(':')[0] : null;

                      return (
                        <Link
                          key={chFolder}
                          to={`/courses/${courseId}/chapter/${chFolder}`}
                          aria-label={`${isComplete ? 'Review' : 'Start'} Day ${unitDayNumber}: ${displayTitle}`}
                          className={`p-4 rounded-[6px] border transition-colors flex flex-col justify-between group relative select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2c84e0] ${
                            isComplete
                              ? 'bg-[#d9eddf]/40 border-[#2c8c66] hover:border-[#23251d]'
                              : 'bg-[#fcfcfa] border-[#bfc1b7] hover:border-[#23251d]'
                          }`}
                        >
                          <div className="space-y-2">
                            {/* Header row: Day numbering badge & metadata */}
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5">
                                <span className={`inline-flex items-center justify-center font-mono font-bold text-[11px] px-2.5 py-0.5 rounded-[6px] ${
                                  isComplete ? 'bg-[#2c8c66] text-white' : 'bg-[#23251d] text-white'
                                }`}>
                                  {isComplete && <CheckCircle2 className="w-3 h-3 mr-1" />}
                                  Day {unitDayNumber}
                                </span>
                                <span className="text-[11px] font-mono text-[#6c6e63]">
                                  (Day {courseDayNumber})
                                </span>
                              </div>

                              <div className="flex items-center gap-1 text-[11px] text-[#6c6e63] font-mono">
                                <Clock className="w-3 h-3 text-[#23251d]" />
                                <span>{estMin}m</span>
                              </div>
                            </div>

                            {/* Topic Title */}
                            <h4 className="text-[13.5px] font-bold text-[#23251d] group-hover:underline leading-snug line-clamp-2">
                              {displayTitle}
                            </h4>

                            {/* Description preview */}
                            {ch?.description && (
                              <p className="text-[12px] text-[#4d4f46] line-clamp-2 leading-relaxed">
                                {ch.description}
                              </p>
                            )}
                          </div>

                          {/* Bottom Row: Feature Badges & Action */}
                          <div className="pt-2.5 mt-2.5 border-t border-[#dcdfd2] flex items-center justify-between text-[11px]">
                            <div className="flex items-center gap-1.5 overflow-hidden">
                              {simType && (
                                <span className="truncate px-2 py-0.5 bg-[#e5e7e0] text-[#23251d] font-mono text-[10px] rounded-[6px] border border-[#bfc1b7]">
                                  {simType}
                                </span>
                              )}
                              <span className="text-[#4d4f46] font-mono text-[10px] uppercase bg-[#e5e7e0] px-1.5 py-0.5 rounded-[6px] border border-[#bfc1b7]">
                                {ch?.outcomes?.[0] || unit.outcomes?.[0] || 'CO1'}
                              </span>
                            </div>

                            <div className="flex items-center text-[#1078a3] font-semibold text-[11px] group-hover:translate-x-0.5 transition-transform shrink-0">
                              <span>{isComplete ? 'Review Day' : 'Start Day'}</span>
                              <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Textbooks & References */}
        <section className="space-y-4 pt-6 border-t border-[#bfc1b7]">
          <h2 className="text-[20px] font-bold text-[#23251d] tracking-tight flex items-center gap-2">
            <BookMarked className="w-5 h-5 text-[#23251d]" />
            <span>Prescribed Textbooks &amp; Academic References</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-6 rounded-[6px] bg-white border border-[#bfc1b7] space-y-2.5">
              <h3 className="text-[15px] font-bold text-[#23251d]">Prescribed Textbooks</h3>
              <ul className="text-[13px] text-[#4d4f46] space-y-2">
                {syllabus.textbooks.map(tb => (
                  <li key={tb.id} className="leading-snug">
                    <b className="text-[#23251d]">{tb.author}</b>, <i>"{tb.title}"</i>, {tb.edition}, {tb.publisher}, {tb.year}.
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-[6px] bg-white border border-[#bfc1b7] space-y-2.5">
              <h3 className="text-[15px] font-bold text-[#23251d]">Reference Books</h3>
              <ul className="text-[13px] text-[#4d4f46] space-y-2">
                {syllabus.references.map(ref => (
                  <li key={ref.id} className="leading-snug">
                    <b className="text-[#23251d]">{ref.author}</b>, <i>"{ref.title}"</i>, {ref.publisher}, {ref.year}.
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Fixed Bottom CTA Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#eeefe9]/95 backdrop-blur-md border-t border-[#bfc1b7] p-3">
        <Link
          to={`/courses/${courseId}/chapter/${nextItem?.chapterId || 'day-01'}`}
          className="block w-full"
        >
          <Button variant="primary" size="md" className="w-full justify-center">
            <span>
              {completedCoreCount === 0
                ? 'Start Day 1 →'
                : `Continue Day ${nextDayNumber} →`}
            </span>
          </Button>
        </Link>
      </div>
    </div>
  );
}
