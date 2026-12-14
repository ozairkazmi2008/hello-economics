import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  Info,
  Play,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { IED_MOCK_TEST_QUESTIONS } from '../../ied/data/iedLibraries';
import { IED_MCQS } from '../../ied/data/iedPracticeData';
import { MACRO_MOCK_QUESTIONS } from '../data/macroMasterData';
import { IED_EIGHT_CHAPTERS } from '../data/iedMasterData';
import { BookId, ChapterPerformance, MockExamQuestion } from '../types';

export type UnifiedExamMode =
  | 'book-mock'
  | 'full-80'
  | 'chapter-test'
  | 'numerical-test'
  | 'case-test';

interface UnifiedMockTestEngineProps {
  book: BookId;
  performances: Record<string, ChapterPerformance>;
  onRecordPerformance: (entry: {
    key: string;
    book: BookId;
    chapterNum: number;
    chapterTitle: string;
    pct: number;
  }) => void;
  onJumpToWeakChapter?: (book: BookId, chapterNum: number) => void;
}

const MACRO_CHAPTER_TITLES: Record<number, string> = {
  1: 'National Income and Related Aggregates',
  2: 'Money and Banking',
  3: 'Determination of Income and Employment',
  4: 'Government Budget and the Economy',
  5: 'Balance of Payments',
};

const IED_CONVERTED_MOCK: MockExamQuestion[] = IED_MOCK_TEST_QUESTIONS.map((q) => {
  // Map Unit 6/7/8 IDs into 8-chapter numbering cleanly
  let chapterNum = 1;
  if (q.id === 'mock-a1') chapterNum = 1;
  else if (q.id === 'mock-a2' || q.id === 'mock-a4' || q.id === 'mock-b1') chapterNum = 2;
  else if (q.id === 'mock-a3' || q.id === 'mock-c3') chapterNum = 3;
  else if (q.id === 'mock-c1') chapterNum = 4;
  else if (q.id === 'mock-a5' || q.id === 'mock-a6' || q.id === 'mock-d2') chapterNum = 5;
  else if (q.id === 'mock-a7' || q.id === 'mock-a8' || q.id === 'mock-c2') chapterNum = 6;
  else if (q.id === 'mock-a9' || q.id === 'mock-d1') chapterNum = 7;
  else chapterNum = 8;

  return {
    id: q.id,
    book: 'ied',
    chapterNum,
    section: q.section,
    marks: q.marks,
    kind: q.type === 'AR' ? 'AR' : q.type === 'MCQ' ? 'MCQ' : 'Subjective',
    question: q.q,
    options: q.options,
    correct: q.correct,
    explanation: q.explanation,
    markingPoints: q.markingPoints,
  };
});

// Convert IED MCQs to 8-chapter numbering
function mapIedLessonToChapter(lessonId: number): number {
  if (lessonId === 1) return 1;
  if (lessonId >= 2 && lessonId <= 5) return 2;
  if (lessonId >= 6 && lessonId <= 8) return 3;
  if (lessonId === 9) return 4;
  if (lessonId === 10) return 5;
  if (lessonId === 11) return 6;
  if (lessonId === 12) return 7;
  return 8;
}

export const UnifiedMockTestEngine: React.FC<UnifiedMockTestEngineProps> = ({
  book,
  performances,
  onRecordPerformance,
  onJumpToWeakChapter,
}) => {
  const [examMode, setExamMode] = useState<UnifiedExamMode>('book-mock');
  const [selectedChapter, setSelectedChapter] = useState<number>(1);
  const [activeIdx, setActiveIdx] = useState(0);
  const [objAnswers, setObjAnswers] = useState<Record<string, number>>({});
  const [subjDrafts, setSubjDrafts] = useState<Record<string, string>>({});
  const [selfMarks, setSelfMarks] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const defaultTime = examMode === 'full-80' ? 180 * 60 : examMode === 'book-mock' ? 90 * 60 : 30 * 60;
  const [timerSecs, setTimerSecs] = useState(defaultTime);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setSelectedChapter(1);
    setObjAnswers({});
    setSubjDrafts({});
    setSelfMarks({});
    setSubmitted(false);
    setActiveIdx(0);
  }, [book]);

  useEffect(() => {
    setObjAnswers({});
    setSubjDrafts({});
    setSelfMarks({});
    setSubmitted(false);
    setActiveIdx(0);
    setTimerRunning(false);
    setTimerSecs(
      examMode === 'full-80' ? 180 * 60 : examMode === 'book-mock' ? 90 * 60 : 30 * 60
    );
  }, [examMode, selectedChapter]);

  useEffect(() => {
    if (!timerRunning || submitted) return;
    const t = setInterval(() => {
      setTimerSecs((s) => {
        if (s <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [timerRunning, submitted]);

  const activeQuestions: MockExamQuestion[] = useMemo(() => {
    if (examMode === 'full-80') {
      return [...MACRO_MOCK_QUESTIONS, ...IED_CONVERTED_MOCK];
    }
    if (examMode === 'book-mock') {
      return book === 'macro' ? MACRO_MOCK_QUESTIONS : IED_CONVERTED_MOCK;
    }
    if (examMode === 'numerical-test') {
      const macroNums = MACRO_MOCK_QUESTIONS.filter((q) => q.kind === 'Numerical');
      const iedWpr: MockExamQuestion = {
        id: 'ied-num-wpr',
        book: 'ied',
        chapterNum: 6,
        section: 'A',
        marks: 1,
        kind: 'Numerical',
        question: 'If total population of a district is 80 lakh and employed workers are 32 lakh, what is the Worker-Population Ratio (WPR)?',
        options: ['25%', '40%', '45%', '60%'],
        correct: 1,
        explanation: 'WPR = (32 / 80) × 100 = 40%.',
      };
      return book === 'macro' ? macroNums : [iedWpr, ...IED_CONVERTED_MOCK.filter((q) => q.chapterNum === 6 || q.chapterNum === 8)];
    }
    if (examMode === 'case-test') {
      const pool = book === 'macro' ? MACRO_MOCK_QUESTIONS : IED_CONVERTED_MOCK;
      return pool.filter((q) => q.section === 'C' || q.section === 'B');
    }
    // Chapter test
    if (book === 'macro') {
      return MACRO_MOCK_QUESTIONS.filter((q) => q.chapterNum === selectedChapter);
    }
    // IED chapter test pulls from MCQs + Mock questions mapped to selectedChapter
    const mcqItems: MockExamQuestion[] = IED_MCQS.filter(
      (m) => mapIedLessonToChapter(m.lessonId) === selectedChapter
    ).map((m) => ({
      id: `ct-${m.id}`,
      book: 'ied',
      chapterNum: selectedChapter,
      section: 'A',
      marks: 1,
      kind: 'MCQ',
      question: m.q,
      options: m.options,
      correct: m.correct,
      explanation: m.explanation,
    }));
    const subjItems = IED_CONVERTED_MOCK.filter((q) => q.chapterNum === selectedChapter && !q.options);
    return [...mcqItems, ...subjItems];
  }, [examMode, book, selectedChapter]);

  const maxMarks = useMemo(
    () => activeQuestions.reduce((acc, q) => acc + q.marks, 0),
    [activeQuestions]
  );

  const earnedMarks = useMemo(() => {
    return activeQuestions.reduce((acc, q) => {
      if (q.options && q.correct !== undefined) {
        return acc + (objAnswers[q.id] === q.correct ? q.marks : 0);
      }
      return acc + (selfMarks[q.id] ?? 0);
    }, 0);
  }, [activeQuestions, objAnswers, selfMarks]);

  const chapterBreakdown = useMemo(() => {
    const map = new Map<string, { book: BookId; ch: number; title: string; earned: number; total: number }>();
    activeQuestions.forEach((q) => {
      const key = `${q.book}_ch${q.chapterNum}`;
      const title =
        q.book === 'macro'
          ? MACRO_CHAPTER_TITLES[q.chapterNum] || `Chapter ${q.chapterNum}`
          : IED_EIGHT_CHAPTERS.find((c) => c.chapterNum === q.chapterNum)?.title || `Chapter ${q.chapterNum}`;
      const curr = map.get(key) || { book: q.book, ch: q.chapterNum, title, earned: 0, total: 0 };
      const qEarned =
        q.options && q.correct !== undefined
          ? objAnswers[q.id] === q.correct
            ? q.marks
            : 0
          : selfMarks[q.id] ?? 0;
      curr.earned += qEarned;
      curr.total += q.marks;
      map.set(key, curr);
    });
    return Array.from(map.entries()).map(([key, val]) => ({
      key,
      ...val,
      pct: val.total > 0 ? Math.round((val.earned / val.total) * 100) : 0,
    }));
  }, [activeQuestions, objAnswers, selfMarks]);

  const submitExam = () => {
    setSubmitted(true);
    setTimerRunning(false);
    chapterBreakdown.forEach((cb) => {
      onRecordPerformance({
        key: cb.key,
        book: cb.book,
        chapterNum: cb.ch,
        chapterTitle: cb.title,
        pct: cb.pct,
      });
    });
  };

  const weakTopics = useMemo(() => {
    return Object.values(performances).filter((p) => p.lastPct < 70);
  }, [performances]);

  const formatClock = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const chaptersList =
    book === 'macro'
      ? Object.entries(MACRO_CHAPTER_TITLES).map(([n, t]) => ({ num: Number(n), title: t }))
      : IED_EIGHT_CHAPTERS.map((c) => ({ num: c.chapterNum, title: c.title }));

  return (
    <div className="space-y-6">
      {/* Header & Mode Selector */}
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
              <Award className="w-4 h-4" />
              <span>CBSE 2027 Examination Engine</span>
            </div>
            <h2 className="editorial-heading text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white mt-0.5">
              Mock Tests &amp; Weak-Topic Diagnostics
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1">
              Objective questions are auto-graded instantly; descriptive answers include structured CBSE marking-scheme checklists for manual self-evaluation.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-stone-100 dark:bg-stone-800 px-3.5 py-2 rounded-xl shrink-0">
            <Clock className="w-4 h-4 text-indigo-700 dark:text-indigo-400" />
            <span className="font-mono text-base font-bold tabular-nums text-stone-900 dark:text-white">
              {formatClock(timerSecs)}
            </span>
            {!submitted && (
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-700 text-white text-xs font-semibold"
              >
                <Play className="w-3 h-3" />
                <span>{timerRunning ? 'Pause' : 'Start Timer'}</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'book-mock' as const, label: book === 'macro' ? 'Macro 40-Mark Exam' : 'IED 40-Mark Exam' },
            { id: 'full-80' as const, label: 'Full 80-Mark CBSE Paper (Macro + IED)' },
            { id: 'chapter-test' as const, label: 'Individual Chapter Test' },
            { id: 'numerical-test' as const, label: 'Numerical Focus Test' },
            { id: 'case-test' as const, label: 'Application & Case Test' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setExamMode(m.id)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                examMode === m.id
                  ? 'bg-indigo-700 text-white shadow-xs'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {examMode === 'chapter-test' && (
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <label className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Select Chapter:
            </label>
            <select
              value={selectedChapter}
              onChange={(e) => setSelectedChapter(Number(e.target.value))}
              className="px-3.5 py-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm font-semibold"
            >
              {chaptersList.map((c) => (
                <option key={c.num} value={c.num}>
                  Chapter {c.num}: {c.title}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Weak Topic Tracker Banner */}
      {weakTopics.length > 0 && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
            <AlertTriangle className="w-4 h-4" />
            <span>Weak Topic Tracker — Areas Recommended for Revision (&lt; 70%)</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {weakTopics.map((wt) => (
              <button
                key={wt.key}
                type="button"
                onClick={() => onJumpToWeakChapter?.(wt.book, wt.chapterNum)}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-stone-900 border border-amber-300 dark:border-amber-700 text-xs font-semibold text-stone-800 dark:text-stone-200 hover:border-teal-600 transition"
              >
                {wt.book.toUpperCase()} Ch {wt.chapterNum}: {wt.chapterTitle} ({wt.lastPct}%) → Revise
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results Summary when Submitted */}
      {submitted && (
        <div className="bg-white dark:bg-stone-900 rounded-2xl border-2 border-emerald-500 p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                Examination Result Summary
              </div>
              <div className="text-3xl font-bold text-stone-900 dark:text-white tabular-nums mt-1">
                {earnedMarks} / {maxMarks} Marks (
                {maxMarks > 0 ? Math.round((earnedMarks / maxMarks) * 100) : 0}%)
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
                Remember to self-grade descriptive questions below using the CBSE Marking Scheme and click “Save Updated Evaluation”.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setObjAnswers({});
                setSubjDrafts({});
                setSelfMarks({});
                setSubmitted(false);
                setActiveIdx(0);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 text-sm font-semibold"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake Exam</span>
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {chapterBreakdown.map((cb) => (
              <div
                key={cb.key}
                className={`p-3 rounded-xl border text-xs tabular-nums flex items-center justify-between gap-2 ${
                  cb.pct < 70
                    ? 'border-amber-300 bg-amber-50/70 dark:bg-amber-950/20'
                    : 'border-emerald-200 bg-emerald-50/50 dark:bg-emerald-950/20'
                }`}
              >
                <span className="font-semibold text-stone-800 dark:text-stone-200 truncate">
                  {cb.book.toUpperCase()} Ch {cb.ch}: {cb.title}
                </span>
                <span className="font-bold shrink-0">
                  {cb.earned}/{cb.total} ({cb.pct}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Question Navigator Palette + Exam Paper */}
      <div className="grid lg:grid-cols-4 gap-6 items-start">
        {/* Question Palette */}
        <aside className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-4 shadow-xs lg:sticky lg:top-20 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400">
            <span>Question Palette</span>
            <span className="tabular-nums">Total: {maxMarks}M</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {activeQuestions.map((q, idx) => {
              const answered = q.options
                ? objAnswers[q.id] !== undefined
                : Boolean((subjDrafts[q.id] || '').trim());
              const isCurrent = activeIdx === idx;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    document.getElementById(`exam-q-${q.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className={`py-1.5 rounded-lg text-xs font-mono font-bold border transition ${
                    isCurrent
                      ? 'border-indigo-700 ring-2 ring-indigo-500/30 bg-indigo-700 text-white'
                      : answered
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                      : 'border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-600 dark:text-stone-400'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div className="p-2.5 rounded-xl bg-stone-50 dark:bg-stone-950 text-[11px] text-stone-500 dark:text-stone-400 flex items-start gap-1.5">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <span>Green = Attempted. Click any number to jump straight to that question.</span>
          </div>
        </aside>

        {/* Questions Column */}
        <div className="lg:col-span-3 space-y-4">
          {activeQuestions.map((q, idx) => {
            const isObj = Boolean(q.options && q.correct !== undefined);
            return (
              <div
                id={`exam-q-${q.id}`}
                key={q.id}
                onMouseEnter={() => setActiveIdx(idx)}
                className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 shadow-xs space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 font-bold font-mono">
                      Q{idx + 1} · {q.marks}M
                    </span>
                    <span className="px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 font-semibold">
                      {q.book === 'macro' ? 'Macroeconomics' : 'Indian Economy'} · Ch {q.chapterNum}
                    </span>
                    <span className="text-stone-500">{q.kind}</span>
                  </div>
                </div>

                <p className="text-sm sm:text-base font-semibold text-stone-900 dark:text-white whitespace-pre-line">
                  {q.question}
                </p>

                {isObj ? (
                  <div className="grid sm:grid-cols-2 gap-2">
                    {q.options!.map((opt, oIdx) => {
                      const picked = objAnswers[q.id] === oIdx;
                      const isRight = oIdx === q.correct;
                      let cls = picked
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40'
                        : 'border-stone-200 dark:border-stone-700 hover:border-indigo-400';
                      if (submitted) {
                        if (isRight) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 font-semibold';
                        else if (picked) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40';
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={submitted}
                          onClick={() => setObjAnswers((p) => ({ ...p, [q.id]: oIdx }))}
                          className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-2 transition ${cls}`}
                        >
                          <span>
                            <strong className="font-mono mr-1.5">{String.fromCharCode(65 + oIdx)}.</strong>
                            {opt}
                          </span>
                          {submitted && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                          {submitted && picked && !isRight && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <textarea
                    rows={3}
                    disabled={submitted}
                    value={subjDrafts[q.id] || ''}
                    onChange={(e) => setSubjDrafts((p) => ({ ...p, [q.id]: e.target.value }))}
                    placeholder="Draft your structured points, formulas, or table outline before viewing the marking scheme..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                  />
                )}

                {submitted && isObj && q.explanation && (
                  <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-xs text-stone-700 dark:text-stone-300">
                    <strong>Explanation: </strong>
                    {q.explanation}
                  </div>
                )}

                {submitted && !isObj && q.markingPoints && (
                  <div className="p-4 rounded-xl bg-teal-50/60 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                      <ShieldCheck className="w-4 h-4" />
                      <span>CBSE Marking Scheme Guide (Manual Self-Evaluation)</span>
                    </div>
                    <ul className="space-y-1 text-xs sm:text-sm text-stone-700 dark:text-stone-300 list-disc pl-5">
                      {q.markingPoints.map((mp, mIdx) => (
                        <li key={mIdx}>{mp}</li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-teal-200/70 dark:border-teal-800">
                      <span className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                        Award Self-Evaluation Marks (0–{q.marks}):
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {Array.from({ length: q.marks + 1 }, (_, n) => n).map((n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setSelfMarks((p) => ({ ...p, [q.id]: n }))}
                            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition ${
                              (selfMarks[q.id] ?? 0) === n
                                ? 'bg-teal-700 text-white'
                                : 'bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300'
                            }`}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <div className="pt-2">
            <button
              type="button"
              onClick={submitExam}
              className="px-6 py-3 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-semibold text-sm shadow-sm transition"
            >
              {submitted ? 'Save Updated Self-Evaluation & Refresh Diagnostics' : `Submit Paper (${maxMarks} Marks)`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
