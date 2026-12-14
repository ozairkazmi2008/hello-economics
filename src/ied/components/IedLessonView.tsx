import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Calculator,
  Eye,
  EyeOff,
  HelpCircle,
  Info,
  Layers,
  Sparkles,
} from 'lucide-react';
import { IedLesson, IedTopicBlock } from '../types';
import { IED_DIAGRAMS } from './IedDiagrams';

interface IedLessonViewProps {
  lesson: IedLesson;
  totalLessons: number;
  isCompleted: boolean;
  isBookmarked: boolean;
  onToggleComplete: (lessonId: number) => void;
  onToggleBookmark: (lessonId: number) => void;
  onSelectLesson: (lessonId: number) => void;
  onBackToHub: () => void;
  onStartLessonTest: (lessonId: number) => void;
}

export const IedLessonView: React.FC<IedLessonViewProps> = ({
  lesson,
  totalLessons,
  isCompleted,
  isBookmarked,
  onToggleComplete,
  onToggleBookmark,
  onSelectLesson,
  onBackToHub,
  onStartLessonTest,
}) => {
  // Open first topic by default when switching lessons
  const [openTopicIds, setOpenTopicIds] = useState<Set<string>>(() =>
    lesson.topics[0] ? new Set([lesson.topics[0].id]) : new Set()
  );
  const [revealedKeys, setRevealedKeys] = useState<Set<string>>(new Set());

  // Interactive WPR Calculator state (for Lesson 11)
  const [calcWorkers, setCalcWorkers] = useState<string>('480');
  const [calcPopulation, setCalcPopulation] = useState<string>('1200');
  const [calcLabourForce, setCalcLabourForce] = useState<string>('520');

  useEffect(() => {
    setOpenTopicIds(lesson.topics[0] ? new Set([lesson.topics[0].id]) : new Set());
    setRevealedKeys(new Set());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lesson]);

  const toggleTopic = (id: string) => {
    setOpenTopicIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => {
    setOpenTopicIds(new Set(lesson.topics.map((t) => t.id)));
  };

  const collapseAll = () => {
    setOpenTopicIds(new Set());
  };

  const toggleReveal = (key: string) => {
    setRevealedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const matchingDiagrams = IED_DIAGRAMS.filter((d) =>
    d.lessonIds.includes(lesson.id)
  );

  // WPR calculation helper
  const numWorkers = parseFloat(calcWorkers);
  const numPop = parseFloat(calcPopulation);
  const numLF = parseFloat(calcLabourForce);
  const validWpr =
    !Number.isNaN(numWorkers) && !Number.isNaN(numPop) && numPop > 0 && numWorkers >= 0;
  const computedWpr = validWpr ? ((numWorkers / numPop) * 100).toFixed(2) : null;
  const validUnemp =
    !Number.isNaN(numLF) && !Number.isNaN(numWorkers) && numLF >= numWorkers && numLF > 0;
  const computedUnemployed = validUnemp ? (numLF - numWorkers).toFixed(1) : null;
  const computedUnempRate = validUnemp
    ? (((numLF - numWorkers) / numLF) * 100).toFixed(2)
    : null;

  const renderTopic = (topic: IedTopicBlock, idx: number) => {
    const isOpen = openTopicIds.has(topic.id);

    return (
      <section
        key={topic.id}
        className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-xs overflow-hidden"
      >
        <button
          type="button"
          onClick={() => toggleTopic(topic.id)}
          className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-stone-50 dark:hover:bg-stone-800/50 transition"
        >
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
              Topic {lesson.id}.{idx + 1}
            </span>
            <h3 className="editorial-heading text-lg sm:text-xl font-bold text-stone-900 dark:text-white mt-0.5">
              {topic.topicName}
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-0.5 line-clamp-2">
              {topic.simpleMeaning}
            </p>
          </div>
          <span className="p-2 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 shrink-0">
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </button>

        {isOpen && (
          <div className="px-5 pb-6 pt-2 border-t border-stone-100 dark:border-stone-800 space-y-5">
            {/* 1 & 2: Simple Meaning & NCERT Definition */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900">
                <div className="text-[11px] font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1">
                  1. Simple Meaning (Zero-to-Hero)
                </div>
                <p className="text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
                  {topic.simpleMeaning}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900">
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
                  2. Textbook / NCERT Definition
                </div>
                <p className="text-sm text-stone-800 dark:text-stone-200 leading-relaxed font-medium">
                  {topic.ncertDefinition}
                </p>
              </div>
            </div>

            {/* 3: Easy Everyday English */}
            <div className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
              <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                3. Easy Everyday Explanation
              </div>
              <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                {topic.easyEnglish}
              </p>
            </div>

            {/* 4: Detailed Step-by-Step Explanation */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300 mb-2">
                4. Detailed Step-by-Step Explanation
              </div>
              <div className="space-y-2">
                {topic.detailedExplanation.map((step, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3 rounded-xl bg-stone-50/80 dark:bg-stone-950/70 border border-stone-200/80 dark:border-stone-800"
                  >
                    <span className="w-6 h-6 rounded-lg bg-teal-700 text-white text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 5 & 6: Why Important & Indian Example */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-sky-50/60 dark:bg-sky-950/20 border border-sky-200 dark:border-sky-900">
                <div className="text-[11px] font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300 mb-1">
                  5. Why This Concept Matters
                </div>
                <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  {topic.whyImportant}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900">
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
                  6. Real Indian Example
                </div>
                <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  {topic.indianExample}
                </p>
              </div>
            </div>

            {/* 7: Key Features */}
            <div className="p-4 rounded-xl bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
              <div className="text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300 mb-2">
                7. Key Features / Core Points to Memorise
              </div>
              <ul className="grid sm:grid-cols-2 gap-2 text-sm text-stone-700 dark:text-stone-300 list-disc pl-5">
                {topic.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>

            {/* 8: Pros & Cons (when applicable) */}
            {topic.prosAndCons && (
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-2">
                    8A. Merits / Positive Impact
                  </div>
                  <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4">
                    {topic.prosAndCons.advantages.map((a, i) => (
                      <li key={i}>{a}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900">
                  <div className="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-2">
                    8B. Limitations / Criticism
                  </div>
                  <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4">
                    {topic.prosAndCons.disadvantages.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* 9: Embedded Comparison Table (when applicable) */}
            {topic.comparisonTable && (
              <div className="rounded-xl border border-stone-200 dark:border-stone-800 overflow-hidden">
                <div className="px-4 py-2.5 bg-stone-100 dark:bg-stone-800 text-xs font-bold uppercase tracking-wider text-stone-800 dark:text-stone-200">
                  9. Comparison: {topic.comparisonTable.title}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm tabular-nums">
                    <thead className="bg-stone-50 dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800">
                      <tr>
                        {topic.comparisonTable.headers.map((h, i) => (
                          <th
                            key={i}
                            className="px-4 py-2.5 font-bold text-stone-800 dark:text-stone-200"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                      {topic.comparisonTable.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="bg-white dark:bg-stone-900">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-2.5 align-top ${
                                cIdx === 0
                                  ? 'font-semibold text-stone-900 dark:text-white'
                                  : 'text-stone-700 dark:text-stone-300'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 10 & 11: Exam Points & Common Mistakes */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900">
                <div className="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 mb-2">
                  10. High-Yield CBSE Exam Points
                </div>
                <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4">
                  {topic.examPoints.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-2">
                  11. Common Mistakes Students Make
                </div>
                <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4">
                  {topic.commonMistakes.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 12: Quick Summary */}
            <div className="p-4 rounded-xl bg-teal-900 text-teal-50 dark:bg-teal-950 border border-teal-800">
              <div className="text-[11px] font-bold uppercase tracking-wider text-teal-300 mb-1">
                12. Quick 20-Second Summary
              </div>
              <p className="text-sm leading-relaxed">{topic.quickSummary}</p>
            </div>

            {/* 13: Topic Practice Questions (Click to reveal answer) */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-stone-300">
                13. Check Your Understanding (Attempt Before Revealing)
              </div>
              {topic.practiceQuestions.map((pq, pIdx) => {
                const key = `${topic.id}-pq-${pIdx}`;
                const shown = revealedKeys.has(key);
                return (
                  <div
                    key={key}
                    className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold text-stone-900 dark:text-white">
                        <span className="inline-block px-2 py-0.5 rounded bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 text-[11px] font-mono mr-2">
                          {pq.marks}
                        </span>
                        {pq.q}
                      </p>
                      <button
                        type="button"
                        onClick={() => toggleReveal(key)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs font-semibold text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950 transition shrink-0"
                      >
                        {shown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        <span>{shown ? 'Hide Answer' : 'Show Answer'}</span>
                      </button>
                    </div>
                    {shown && (
                      <div className="mt-3 pt-3 border-t border-stone-200 dark:border-stone-800 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                        {pq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* 14: Extra Knowledge (Clearly Separated) */}
            {topic.extraKnowledge && (
              <div className="p-4 rounded-xl bg-stone-100 dark:bg-stone-800/70 border border-dashed border-stone-300 dark:border-stone-700">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300 mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  <span>14. Extra Knowledge (Context Only — Not Mandatory for Board Memorisation)</span>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  {topic.extraKnowledge}
                </p>
              </div>
            )}
          </div>
        )}
      </section>
    );
  };

  return (
    <div className="space-y-8">
      {/* Top Lesson Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToHub}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-xs sm:text-sm font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800 transition"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to IED Hub</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleBookmark(lesson.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition ${
              isBookmarked
                ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300'
                : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleComplete(lesson.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition ${
              isCompleted
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'bg-teal-700 hover:bg-teal-800 border-teal-700 text-white'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? 'Completed ✓' : 'Mark Lesson Complete'}</span>
          </button>

          <button
            type="button"
            onClick={() => onStartLessonTest(lesson.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs sm:text-sm font-semibold transition"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Take Lesson {lesson.id} Test</span>
          </button>
        </div>
      </div>

      {/* Lesson Banner Header */}
      <header className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <span className="px-2.5 py-1 rounded-lg bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300">
            UNIT {lesson.unit} • LESSON {lesson.id} OF {totalLessons}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 font-mono">
            {lesson.readTime}
          </span>
          <span className="text-stone-500 dark:text-stone-400">{lesson.unitTitle}</span>
        </div>

        <h1 className="editorial-heading text-2xl sm:text-4xl font-bold text-stone-900 dark:text-white mt-3">
          {lesson.title}
        </h1>
        <p className="text-base sm:text-lg font-medium text-teal-700 dark:text-teal-400 mt-1">
          {lesson.subtitle}
        </p>
        <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed mt-3 max-w-4xl">
          {lesson.overview}
        </p>

        {lesson.syllabusNote && (
          <div className="mt-4 p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 flex items-start gap-2.5 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{lesson.syllabusNote}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-stone-100 dark:border-stone-800">
          <span className="text-xs font-semibold text-stone-500 dark:text-stone-400">
            {lesson.topics.length} Structured Topics (14-Point Teach-From-Zero Method)
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={expandAll}
              className="px-3 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-800 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-700 transition"
            >
              Expand All Topics
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="px-3 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-800 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-700 transition"
            >
              Collapse All
            </button>
          </div>
        </div>
      </header>

      {/* Expandable Topic Accordions */}
      <div className="space-y-4">
        {lesson.topics.map((topic, idx) => renderTopic(topic, idx))}
      </div>

      {/* Solved Numericals + Interactive WPR Practice (Lesson 11) */}
      {(lesson.numericalExercises && lesson.numericalExercises.length > 0) || lesson.id === 11 ? (
        <section className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 shadow-xs space-y-5">
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-teal-700 dark:text-teal-400" />
            <h2 className="editorial-heading text-xl sm:text-2xl font-bold text-stone-900 dark:text-white">
              Solved Numericals &amp; Interactive WPR Calculator
            </h2>
          </div>

          {lesson.id === 11 && (
            <div className="p-4 rounded-xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900 space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                Interactive Worker-Population Ratio (WPR) &amp; Unemployment Calculator
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Total Population (in lakhs / units)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={calcPopulation}
                    onChange={(e) => setCalcPopulation(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Total Employed Workers
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={calcWorkers}
                    onChange={(e) => setCalcWorkers(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Labour Force (Employed + Seeking Work)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={calcLabourForce}
                    onChange={(e) => setCalcLabourForce(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-sm font-mono tabular-nums"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-3 gap-3 text-sm tabular-nums">
                <div className="p-3 rounded-lg bg-white dark:bg-stone-900 border border-teal-200 dark:border-teal-800">
                  <div className="text-xs text-stone-500">Worker-Population Ratio</div>
                  <div className="text-lg font-mono font-bold text-teal-700 dark:text-teal-300">
                    {computedWpr !== null ? `${computedWpr}%` : 'Enter valid numbers'}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-white dark:bg-stone-900 border border-teal-200 dark:border-teal-800">
                  <div className="text-xs text-stone-500">Unemployed Persons (LF − W)</div>
                  <div className="text-lg font-mono font-bold text-stone-900 dark:text-white">
                    {computedUnemployed !== null ? computedUnemployed : 'LF must be ≥ Workers'}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-white dark:bg-stone-900 border border-teal-200 dark:border-teal-800">
                  <div className="text-xs text-stone-500">Unemployment Rate (% of LF)</div>
                  <div className="text-lg font-mono font-bold text-amber-700 dark:text-amber-300">
                    {computedUnempRate !== null ? `${computedUnempRate}%` : 'Check inputs'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {lesson.numericalExercises?.map((ex) => (
            <div
              key={ex.id}
              className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 space-y-2"
            >
              <div className="text-sm font-bold text-stone-900 dark:text-white">
                {ex.title}
              </div>
              <p className="text-sm text-stone-700 dark:text-stone-300">{ex.question}</p>
              <div className="space-y-1 pt-2 text-xs sm:text-sm font-mono tabular-nums text-stone-600 dark:text-stone-400">
                {ex.steps.map((s, idx) => (
                  <div key={idx}>{s}</div>
                ))}
              </div>
              <div className="text-sm font-bold text-teal-700 dark:text-teal-300 pt-1">
                Final Answer: {ex.answer}
              </div>
            </div>
          ))}
        </section>
      ) : null}

      {/* Related Visual Diagrams for this Lesson */}
      {matchingDiagrams.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-teal-700 dark:text-teal-400" />
            <h2 className="editorial-heading text-xl sm:text-2xl font-bold text-stone-900 dark:text-white">
              Visual Diagram for Lesson {lesson.id}
            </h2>
          </div>
          {matchingDiagrams.map((diag) => (
            <div
              key={diag.id}
              className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 shadow-xs space-y-3"
            >
              <div>
                <h3 className="font-bold text-base sm:text-lg text-stone-900 dark:text-white">
                  {diag.title}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  {diag.subtitle}
                </p>
              </div>
              <div className="rounded-xl border border-stone-200 dark:border-stone-800 overflow-hidden bg-stone-50 dark:bg-stone-950 p-2">
                {diag.renderSvg()}
              </div>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300">
                {diag.explanation}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Case Study Section (clearly separating memorize-able facts vs story context) */}
      <section className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
              {lesson.caseStudy.contextTag}
            </span>
            <h2 className="editorial-heading text-xl sm:text-2xl font-bold text-stone-900 dark:text-white mt-0.5">
              {lesson.caseStudy.title}
            </h2>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
          {lesson.caseStudy.story}
        </div>

        <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-xs text-amber-900 dark:text-amber-200">
          <strong>Memorise vs Story Context:</strong> {lesson.caseStudy.memorizeVsContextNote}
        </div>

        <div className="space-y-2.5">
          {lesson.caseStudy.questions.map((cq, idx) => {
            const key = `lesson-${lesson.id}-cs-${idx}`;
            const shown = revealedKeys.has(key);
            return (
              <div
                key={key}
                className="p-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-950"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold text-stone-900 dark:text-white">
                    Q{idx + 1}. {cq.q}
                  </p>
                  <button
                    type="button"
                    onClick={() => toggleReveal(key)}
                    className="px-3 py-1 rounded-lg bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs font-semibold text-indigo-700 dark:text-indigo-300 shrink-0"
                  >
                    {shown ? 'Hide' : 'Show Answer'}
                  </button>
                </div>
                {shown && (
                  <p className="mt-2.5 pt-2.5 border-t border-stone-200 dark:border-stone-800 text-sm text-stone-700 dark:text-stone-300">
                    {cq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* CBSE Exam Subjective Bank for this Lesson */}
      <section className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 shadow-xs space-y-4">
        <div>
          <h2 className="editorial-heading text-xl sm:text-2xl font-bold text-stone-900 dark:text-white">
            Lesson {lesson.id} CBSE Board Question Bank
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
            Includes 1M–6M CBSE questions with key marking points, mandatory keywords, and self-check tips.
          </p>
        </div>

        <div className="space-y-3">
          {lesson.subjectiveBank.map((sq) => {
            const shown = revealedKeys.has(sq.id);
            return (
              <div
                key={sq.id}
                className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 text-xs font-bold font-mono">
                      {sq.marks}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs font-semibold">
                      {sq.category}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleReveal(sq.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs font-semibold text-teal-700 dark:text-teal-300"
                  >
                    {shown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{shown ? 'Hide Marking Scheme' : 'View Marking Scheme'}</span>
                  </button>
                </div>

                <p className="text-sm font-semibold text-stone-900 dark:text-white">
                  {sq.q}
                </p>

                {shown && (
                  <div className="mt-3 pt-3 border-t border-stone-200 dark:border-stone-800 space-y-2.5">
                    <ul className="space-y-1 text-sm text-stone-700 dark:text-stone-300 list-disc pl-5">
                      {sq.answerPoints.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="font-bold text-stone-600 dark:text-stone-400">
                        Keywords:
                      </span>
                      {sq.keywords.map((kw, kIdx) => (
                        <span
                          key={kIdx}
                          className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-medium"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                    <div className="text-xs text-indigo-800 dark:text-indigo-300 bg-indigo-50/70 dark:bg-indigo-950/30 p-2.5 rounded-lg border border-indigo-200 dark:border-indigo-900">
                      <strong>Board Checklist:</strong> {sq.checklist}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Prev / Next Lesson Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          disabled={lesson.id <= 1}
          onClick={() => onSelectLesson(lesson.id - 1)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-sm font-semibold text-stone-700 dark:text-stone-200 disabled:opacity-40 hover:bg-stone-50 dark:hover:bg-stone-800 transition"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Lesson</span>
        </button>

        <button
          type="button"
          disabled={lesson.id >= totalLessons}
          onClick={() => onSelectLesson(lesson.id + 1)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold disabled:opacity-40 transition"
        >
          <span>Next Lesson</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
