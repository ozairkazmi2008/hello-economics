import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  HelpCircle,
  Play,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { ALL_IED_LESSONS } from '../data/iedLessonsIndex';
import { IED_MOCK_TEST_QUESTIONS } from '../data/iedLibraries';
import {
  IED_ASSERTION_REASON,
  IED_FILL_BLANKS,
  IED_MATCH_SETS,
  IED_MCQS,
  IED_TRUE_FALSE,
} from '../data/iedPracticeData';
import { IedUnitId } from '../types';

export type IedTestMode = 'mcq' | 'chapter' | 'unit' | 'mock40';

interface IedTestEngineProps {
  initialMode: IedTestMode;
  initialLessonId?: number;
  initialUnit?: IedUnitId;
  onSaveScore: (key: string, pct: number) => void;
}

const AR_OPTIONS = [
  'Both (A) and (R) are true, and (R) is the correct explanation of (A).',
  'Both (A) and (R) are true, but (R) is not the correct explanation of (A).',
  '(A) is true, but (R) is false.',
  '(A) is false, but (R) is true.',
];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const IedTestEngine: React.FC<IedTestEngineProps> = ({
  initialMode,
  initialLessonId = 1,
  initialUnit = 6,
  onSaveScore,
}) => {
  const [mode, setMode] = useState<IedTestMode>(initialMode);
  const [selectedLesson, setSelectedLesson] = useState<number>(initialLessonId);
  const [selectedUnit, setSelectedUnit] = useState<IedUnitId>(initialUnit);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (initialLessonId) setSelectedLesson(initialLessonId);
  }, [initialLessonId]);

  useEffect(() => {
    if (initialUnit) setSelectedUnit(initialUnit);
  }, [initialUnit]);

  // ------------------------------------------------------------------
  // 1. RANDOM / CHAPTER-WISE MCQ PRACTICE STATE
  // ------------------------------------------------------------------
  const [mcqScope, setMcqScope] = useState<'all' | number>('all');
  const [mcqDeck, setMcqDeck] = useState(() => shuffleArray(IED_MCQS));
  const [mcqIdx, setMcqIdx] = useState(0);
  const [mcqPicked, setMcqPicked] = useState<number | null>(null);
  const [mcqStats, setMcqStats] = useState({ attempted: 0, correct: 0 });

  const rebuildMcqDeck = (scope: 'all' | number) => {
    setMcqScope(scope);
    const pool = scope === 'all' ? IED_MCQS : IED_MCQS.filter((q) => q.lessonId === scope);
    setMcqDeck(shuffleArray(pool));
    setMcqIdx(0);
    setMcqPicked(null);
    setMcqStats({ attempted: 0, correct: 0 });
  };

  const currentMcq = mcqDeck[mcqIdx];

  const handlePickMcq = (optIdx: number) => {
    if (mcqPicked !== null || !currentMcq) return;
    setMcqPicked(optIdx);
    setMcqStats((prev) => ({
      attempted: prev.attempted + 1,
      correct: prev.correct + (optIdx === currentMcq.correct ? 1 : 0),
    }));
  };

  // ------------------------------------------------------------------
  // 2. CHAPTER TEST STATE (Mixed types for selected lesson)
  // ------------------------------------------------------------------
  const [chMcqAnswers, setChMcqAnswers] = useState<Record<string, number>>({});
  const [chTfAnswers, setChTfAnswers] = useState<Record<string, boolean>>({});
  const [chArAnswers, setChArAnswers] = useState<Record<string, number>>({});
  const [chFbAnswers, setChFbAnswers] = useState<Record<string, string>>({});
  const [chSubmitted, setChSubmitted] = useState(false);

  const chapterPool = useMemo(() => {
    return {
      mcqs: IED_MCQS.filter((q) => q.lessonId === selectedLesson),
      tfs: IED_TRUE_FALSE.filter((q) => q.lessonId === selectedLesson),
      ars: IED_ASSERTION_REASON.filter((q) => q.lessonId === selectedLesson),
      fbs: IED_FILL_BLANKS.filter((q) => q.lessonId === selectedLesson),
      lesson: ALL_IED_LESSONS.find((l) => l.id === selectedLesson),
    };
  }, [selectedLesson]);

  useEffect(() => {
    setChMcqAnswers({});
    setChTfAnswers({});
    setChArAnswers({});
    setChFbAnswers({});
    setChSubmitted(false);
  }, [selectedLesson]);

  const chapterScore = useMemo(() => {
    let score = 0;
    let total = 0;
    chapterPool.mcqs.forEach((q) => {
      total++;
      if (chMcqAnswers[q.id] === q.correct) score++;
    });
    chapterPool.tfs.forEach((q) => {
      total++;
      if (chTfAnswers[q.id] === q.correct) score++;
    });
    chapterPool.ars.forEach((q) => {
      total++;
      if (chArAnswers[q.id] === q.correct) score++;
    });
    chapterPool.fbs.forEach((q) => {
      total++;
      const ans = (chFbAnswers[q.id] || '').trim().toLowerCase();
      if (q.answers.some((valid) => ans === valid.toLowerCase())) score++;
    });
    return { score, total, pct: total > 0 ? Math.round((score / total) * 100) : 0 };
  }, [chapterPool, chMcqAnswers, chTfAnswers, chArAnswers, chFbAnswers]);

  const submitChapterTest = () => {
    setChSubmitted(true);
    onSaveScore(`lesson_${selectedLesson}`, chapterScore.pct);
  };

  // ------------------------------------------------------------------
  // 3. UNIT-WISE TEST STATE (Unit 6 / 7 / 8)
  // ------------------------------------------------------------------
  const [unitMcqAns, setUnitMcqAns] = useState<Record<string, number>>({});
  const [unitArAns, setUnitArAns] = useState<Record<string, number>>({});
  const [unitTfAns, setUnitTfAns] = useState<Record<string, boolean>>({});
  const [unitMatchAns, setUnitMatchAns] = useState<Record<string, string>>({});
  const [unitSubmitted, setUnitSubmitted] = useState(false);

  const unitPool = useMemo(() => {
    return {
      mcqs: IED_MCQS.filter((q) => q.unit === selectedUnit).slice(0, 8),
      ars: IED_ASSERTION_REASON.filter((q) => q.unit === selectedUnit).slice(0, 3),
      tfs: IED_TRUE_FALSE.filter((q) => q.unit === selectedUnit).slice(0, 4),
      match: IED_MATCH_SETS.find((m) => m.unit === selectedUnit),
    };
  }, [selectedUnit]);

  const shuffledMatchRights = useMemo(() => {
    if (!unitPool.match) return [];
    return [...unitPool.match.pairs.map((p) => p.right)].sort();
  }, [unitPool.match]);

  useEffect(() => {
    setUnitMcqAns({});
    setUnitArAns({});
    setUnitTfAns({});
    setUnitMatchAns({});
    setUnitSubmitted(false);
  }, [selectedUnit]);

  const unitScore = useMemo(() => {
    let score = 0;
    let total = 0;
    unitPool.mcqs.forEach((q) => {
      total++;
      if (unitMcqAns[q.id] === q.correct) score++;
    });
    unitPool.ars.forEach((q) => {
      total++;
      if (unitArAns[q.id] === q.correct) score++;
    });
    unitPool.tfs.forEach((q) => {
      total++;
      if (unitTfAns[q.id] === q.correct) score++;
    });
    if (unitPool.match) {
      unitPool.match.pairs.forEach((p) => {
        total++;
        if (unitMatchAns[p.left] === p.right) score++;
      });
    }
    return { score, total, pct: total > 0 ? Math.round((score / total) * 100) : 0 };
  }, [unitPool, unitMcqAns, unitArAns, unitTfAns, unitMatchAns]);

  const submitUnitTest = () => {
    setUnitSubmitted(true);
    onSaveScore(`unit_${selectedUnit}`, unitScore.pct);
  };

  // ------------------------------------------------------------------
  // 4. FULL 40-MARK CBSE MOCK TEST STATE
  // ------------------------------------------------------------------
  const [mockObjAns, setMockObjAns] = useState<Record<string, number>>({});
  const [mockSubjText, setMockSubjText] = useState<Record<string, string>>({});
  const [mockSelfMarks, setMockSelfMarks] = useState<Record<string, number>>({});
  const [mockSubmitted, setMockSubmitted] = useState(false);
  const [mockTimerSecs, setMockTimerSecs] = useState(90 * 60); // 90 mins for 40-mark section
  const [mockTimerActive, setMockTimerActive] = useState(false);

  useEffect(() => {
    if (!mockTimerActive || mockSubmitted) return;
    const t = setInterval(() => {
      setMockTimerSecs((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [mockTimerActive, mockSubmitted]);

  const mockSecA = IED_MOCK_TEST_QUESTIONS.filter((q) => q.section === 'A');
  const mockSubjective = IED_MOCK_TEST_QUESTIONS.filter((q) => q.section !== 'A');

  const mockObjScore = useMemo(() => {
    return mockSecA.reduce((acc, q) => acc + (mockObjAns[q.id] === q.correct ? 1 : 0), 0);
  }, [mockSecA, mockObjAns]);

  const mockSubjScore = useMemo(() => {
    return mockSubjective.reduce((acc, q) => acc + (mockSelfMarks[q.id] || 0), 0);
  }, [mockSubjective, mockSelfMarks]);

  const mockTotalScore = mockObjScore + mockSubjScore;

  const submitMockTest = () => {
    setMockSubmitted(true);
    setMockTimerActive(false);
    const pct = Math.round((mockTotalScore / 40) * 100);
    onSaveScore('mock_40', pct);
  };

  const resetMockTest = () => {
    setMockObjAns({});
    setMockSubjText({});
    setMockSelfMarks({});
    setMockSubmitted(false);
    setMockTimerSecs(90 * 60);
    setMockTimerActive(false);
  };

  const formatClock = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
        {[
          { id: 'mcq' as const, label: 'MCQ Practice (52+)' },
          { id: 'chapter' as const, label: 'Chapter Tests (L1–13)' },
          { id: 'unit' as const, label: 'Unit-Wise Tests (U6/7/8)' },
          { id: 'mock40' as const, label: 'Full 40-Mark Mock Test' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
              mode === tab.id
                ? 'bg-indigo-700 text-white shadow-xs'
                : 'text-stone-700 dark:text-stone-300 hover:bg-white dark:hover:bg-stone-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* MODE 1: RANDOM / CHAPTER-WISE MCQ PRACTICE */}
      {mode === 'mcq' && (
        <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="editorial-heading text-2xl font-bold text-stone-900 dark:text-white">
                Interactive MCQ Practice Deck
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
                Practice randomised NCERT MCQs by chapter or across all 13 lessons with instant explanations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={mcqScope}
                onChange={(e) =>
                  rebuildMcqDeck(e.target.value === 'all' ? 'all' : Number(e.target.value))
                }
                className="px-3 py-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-xs sm:text-sm font-medium"
              >
                <option value="all">All 13 Lessons ({IED_MCQS.length} MCQs)</option>
                {ALL_IED_LESSONS.map((l) => (
                  <option key={l.id} value={l.id}>
                    Lesson {l.id}: {l.title}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => rebuildMcqDeck(mcqScope)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 text-xs font-semibold hover:bg-stone-200 dark:hover:bg-stone-700"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Shuffle</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-semibold text-stone-500 dark:text-stone-400 bg-stone-50 dark:bg-stone-950 px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 tabular-nums">
            <span>
              Question {mcqIdx + 1} of {mcqDeck.length} • Unit {currentMcq?.unit} · Lesson {currentMcq?.lessonId}
            </span>
            <span>
              Live Score: {mcqStats.correct} / {mcqStats.attempted}
            </span>
          </div>

          {currentMcq && (
            <div className="space-y-4">
              <p className="text-base sm:text-lg font-semibold text-stone-900 dark:text-white leading-relaxed">
                {currentMcq.q}
              </p>

              <div className="grid gap-2.5">
                {currentMcq.options.map((opt, oIdx) => {
                  const isPicked = mcqPicked === oIdx;
                  const isCorrect = oIdx === currentMcq.correct;
                  let cls =
                    'border-stone-200 dark:border-stone-700 bg-stone-50/70 dark:bg-stone-950 hover:border-indigo-500 text-stone-800 dark:text-stone-200';
                  if (mcqPicked !== null) {
                    if (isCorrect) {
                      cls =
                        'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-semibold';
                    } else if (isPicked) {
                      cls =
                        'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                    } else {
                      cls =
                        'border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-950/40 opacity-60';
                    }
                  }
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => handlePickMcq(oIdx)}
                      disabled={mcqPicked !== null}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition flex items-center justify-between gap-3 ${cls}`}
                    >
                      <span>
                        <strong className="font-mono mr-2">
                          {String.fromCharCode(65 + oIdx)}.
                        </strong>
                        {opt}
                      </span>
                      {mcqPicked !== null && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {mcqPicked !== null && isPicked && !isCorrect && (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {mcqPicked !== null && (
                <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 text-sm text-stone-800 dark:text-stone-200">
                  <strong>Explanation: </strong>
                  {currentMcq.explanation}
                </div>
              )}

              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  disabled={mcqIdx === 0}
                  onClick={() => {
                    setMcqIdx((i) => Math.max(0, i - 1));
                    setMcqPicked(null);
                  }}
                  className="px-4 py-2 rounded-xl border border-stone-200 dark:border-stone-700 text-sm font-semibold disabled:opacity-40"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  disabled={mcqIdx >= mcqDeck.length - 1}
                  onClick={() => {
                    setMcqIdx((i) => Math.min(mcqDeck.length - 1, i + 1));
                    setMcqPicked(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-indigo-700 text-white text-sm font-semibold disabled:opacity-40"
                >
                  Next Question →
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 2: CHAPTER-WISE MIXED TEST */}
      {mode === 'chapter' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="editorial-heading text-2xl font-bold text-stone-900 dark:text-white">
                Chapter Test — Lesson {selectedLesson}
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
                {chapterPool.lesson?.title} (MCQs, True/False, Assertion-Reason &amp; Fill in the Blanks)
              </p>
            </div>
            <select
              value={selectedLesson}
              onChange={(e) => setSelectedLesson(Number(e.target.value))}
              className="px-3.5 py-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-sm font-semibold"
            >
              {ALL_IED_LESSONS.map((l) => (
                <option key={l.id} value={l.id}>
                  Lesson {l.id}: {l.title}
                </option>
              ))}
            </select>
          </div>

          {chSubmitted && (
            <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  Lesson {selectedLesson} Test Score Saved
                </div>
                <div className="text-2xl font-bold text-stone-900 dark:text-white tabular-nums">
                  {chapterScore.score} / {chapterScore.total} ({chapterScore.pct}%)
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setChMcqAnswers({});
                  setChTfAnswers({});
                  setChArAnswers({});
                  setChFbAnswers({});
                  setChSubmitted(false);
                }}
                className="px-4 py-2 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm font-semibold"
              >
                Retake Lesson Test
              </button>
            </div>
          )}

          {/* MCQs */}
          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 space-y-5">
            <h3 className="font-bold text-base text-stone-900 dark:text-white">
              Part A: Multiple Choice Questions ({chapterPool.mcqs.length})
            </h3>
            {chapterPool.mcqs.map((q, idx) => (
              <div key={q.id} className="space-y-2 pb-4 border-b border-stone-100 dark:border-stone-800 last:border-b-0 last:pb-0">
                <p className="text-sm font-semibold text-stone-900 dark:text-white">
                  {idx + 1}. {q.q}
                </p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => {
                    const selected = chMcqAnswers[q.id] === oIdx;
                    const isRight = oIdx === q.correct;
                    let style = selected
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40'
                      : 'border-stone-200 dark:border-stone-700';
                    if (chSubmitted) {
                      if (isRight) style = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 font-semibold';
                      else if (selected) style = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40';
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={chSubmitted}
                        onClick={() => setChMcqAnswers((p) => ({ ...p, [q.id]: oIdx }))}
                        className={`text-left px-3 py-2 rounded-xl border text-xs sm:text-sm ${style}`}
                      >
                        <strong className="font-mono mr-1.5">{String.fromCharCode(65 + oIdx)}.</strong>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {chSubmitted && (
                  <p className="text-xs text-stone-600 dark:text-stone-400">
                    <strong>Note:</strong> {q.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* True/False & Fill in Blanks */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 space-y-4">
              <h3 className="font-bold text-base text-stone-900 dark:text-white">
                Part B: True or False ({chapterPool.tfs.length})
              </h3>
              {chapterPool.tfs.map((tf) => (
                <div key={tf.id} className="space-y-2">
                  <p className="text-sm text-stone-800 dark:text-stone-200">{tf.statement}</p>
                  <div className="flex gap-2">
                    {[true, false].map((val) => {
                      const picked = chTfAnswers[tf.id] === val;
                      let cls = picked
                        ? 'bg-indigo-700 text-white border-indigo-700'
                        : 'bg-stone-50 dark:bg-stone-800 border-stone-200 dark:border-stone-700';
                      if (chSubmitted && tf.correct === val) {
                        cls = 'bg-emerald-600 text-white border-emerald-600';
                      } else if (chSubmitted && picked && tf.correct !== val) {
                        cls = 'bg-rose-600 text-white border-rose-600';
                      }
                      return (
                        <button
                          key={String(val)}
                          type="button"
                          disabled={chSubmitted}
                          onClick={() => setChTfAnswers((p) => ({ ...p, [tf.id]: val }))}
                          className={`px-3.5 py-1.5 rounded-lg border text-xs font-semibold ${cls}`}
                        >
                          {val ? 'True' : 'False'}
                        </button>
                      );
                    })}
                  </div>
                  {chSubmitted && (
                    <p className="text-xs text-stone-500 dark:text-stone-400">{tf.explanation}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 space-y-4">
              <h3 className="font-bold text-base text-stone-900 dark:text-white">
                Part C: Fill in the Blanks ({chapterPool.fbs.length})
              </h3>
              {chapterPool.fbs.map((fb) => {
                const userVal = chFbAnswers[fb.id] || '';
                const isRight = fb.answers.some(
                  (a) => userVal.trim().toLowerCase() === a.toLowerCase()
                );
                return (
                  <div key={fb.id} className="space-y-2">
                    <p className="text-sm text-stone-800 dark:text-stone-200">{fb.prompt}</p>
                    <input
                      type="text"
                      disabled={chSubmitted}
                      value={userVal}
                      onChange={(e) => setChFbAnswers((p) => ({ ...p, [fb.id]: e.target.value }))}
                      placeholder="Type exact keyword..."
                      className={`w-full px-3 py-2 rounded-xl border text-sm ${
                        chSubmitted
                          ? isRight
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30'
                            : 'border-rose-500 bg-rose-50 dark:bg-rose-950/30'
                          : 'border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950'
                      }`}
                    />
                    {chSubmitted && (
                      <p className="text-xs text-stone-600 dark:text-stone-400">
                        Correct: <strong>{fb.displayAnswer}</strong> — {fb.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {chapterPool.ars.length > 0 && (
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 space-y-4">
              <h3 className="font-bold text-base text-stone-900 dark:text-white">
                Part D: Assertion &amp; Reason ({chapterPool.ars.length})
              </h3>
              {chapterPool.ars.map((ar) => (
                <div key={ar.id} className="space-y-2">
                  <p className="text-sm text-stone-900 dark:text-white">
                    <strong>Assertion (A):</strong> {ar.assertion}
                  </p>
                  <p className="text-sm text-stone-700 dark:text-stone-300">
                    <strong>Reason (R):</strong> {ar.reason}
                  </p>
                  <div className="grid gap-1.5">
                    {AR_OPTIONS.map((opt, idx) => {
                      const picked = chArAnswers[ar.id] === idx;
                      let cls = picked
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40'
                        : 'border-stone-200 dark:border-stone-700';
                      if (chSubmitted && ar.correct === idx) {
                        cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 font-semibold';
                      } else if (chSubmitted && picked && ar.correct !== idx) {
                        cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40';
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={chSubmitted}
                          onClick={() => setChArAnswers((p) => ({ ...p, [ar.id]: idx }))}
                          className={`text-left px-3 py-2 rounded-xl border text-xs sm:text-sm ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {chSubmitted && (
                    <p className="text-xs text-stone-500 dark:text-stone-400">{ar.explanation}</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {!chSubmitted && (
            <button
              type="button"
              onClick={submitChapterTest}
              className="px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm shadow-sm"
            >
              Submit Lesson {selectedLesson} Test &amp; Check Score
            </button>
          )}
        </div>
      )}

      {/* MODE 3: UNIT-WISE TESTS */}
      {mode === 'unit' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="editorial-heading text-2xl font-bold text-stone-900 dark:text-white">
                Unit-Wise Assessment — Unit {selectedUnit}
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
                {selectedUnit === 6
                  ? 'Unit 6: Development Experience (1947–90) & Economic Reforms since 1991 (Official 12M Unit)'
                  : selectedUnit === 7
                  ? 'Unit 7: Current Challenges Facing Indian Economy (Official 20M Unit)'
                  : 'Unit 8: Development Experience of India — Comparison with Neighbours (Official 8M Unit)'}
              </p>
            </div>
            <div className="flex gap-2">
              {([6, 7, 8] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setSelectedUnit(u)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                    selectedUnit === u
                      ? 'bg-teal-700 text-white'
                      : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300'
                  }`}
                >
                  Unit {u}
                </button>
              ))}
            </div>
          </div>

          {unitSubmitted && (
            <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  Unit {selectedUnit} Score Recorded
                </div>
                <div className="text-2xl font-bold text-stone-900 dark:text-white tabular-nums">
                  {unitScore.score} / {unitScore.total} ({unitScore.pct}%)
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setUnitMcqAns({});
                  setUnitArAns({});
                  setUnitTfAns({});
                  setUnitMatchAns({});
                  setUnitSubmitted(false);
                }}
                className="px-4 py-2 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm font-semibold"
              >
                Retry Unit {selectedUnit} Test
              </button>
            </div>
          )}

          {/* Unit MCQs */}
          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 space-y-4">
            <h3 className="font-bold text-base text-stone-900 dark:text-white">
              Section 1: Unit {selectedUnit} MCQs ({unitPool.mcqs.length})
            </h3>
            {unitPool.mcqs.map((q, idx) => (
              <div key={q.id} className="space-y-2 pb-4 border-b border-stone-100 dark:border-stone-800 last:border-b-0 last:pb-0">
                <p className="text-sm font-semibold text-stone-900 dark:text-white">
                  {idx + 1}. {q.q}
                </p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => {
                    const picked = unitMcqAns[q.id] === oIdx;
                    let cls = picked
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40'
                      : 'border-stone-200 dark:border-stone-700';
                    if (unitSubmitted && oIdx === q.correct) {
                      cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 font-semibold';
                    } else if (unitSubmitted && picked && oIdx !== q.correct) {
                      cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40';
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={unitSubmitted}
                        onClick={() => setUnitMcqAns((p) => ({ ...p, [q.id]: oIdx }))}
                        className={`text-left px-3 py-2 rounded-xl border text-xs sm:text-sm ${cls}`}
                      >
                        <strong className="font-mono mr-1.5">{String.fromCharCode(65 + oIdx)}.</strong>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {unitSubmitted && (
                  <p className="text-xs text-stone-500 dark:text-stone-400">{q.explanation}</p>
                )}
              </div>
            ))}
          </div>

          {/* Match the Following */}
          {unitPool.match && (
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 space-y-4">
              <h3 className="font-bold text-base text-stone-900 dark:text-white">
                Section 2: {unitPool.match.title}
              </h3>
              <div className="space-y-3">
                {unitPool.match.pairs.map((pair) => {
                  const chosen = unitMatchAns[pair.left] || '';
                  const isOk = chosen === pair.right;
                  return (
                    <div
                      key={pair.left}
                      className="grid sm:grid-cols-2 gap-3 items-center p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800"
                    >
                      <div className="text-sm font-semibold text-stone-900 dark:text-white">
                        {pair.left}
                      </div>
                      <div className="space-y-1">
                        <select
                          disabled={unitSubmitted}
                          value={chosen}
                          onChange={(e) =>
                            setUnitMatchAns((p) => ({ ...p, [pair.left]: e.target.value }))
                          }
                          className={`w-full px-3 py-2 rounded-lg border text-xs sm:text-sm ${
                            unitSubmitted
                              ? isOk
                                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                                : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40'
                              : 'border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900'
                          }`}
                        >
                          <option value="">-- Select matching description --</option>
                          {shuffledMatchRights.map((r, i) => (
                            <option key={i} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                        {unitSubmitted && !isOk && (
                          <div className="text-xs text-emerald-700 dark:text-emerald-300">
                            Correct: {pair.right}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Unit Assertion-Reason & T/F */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 space-y-4">
              <h3 className="font-bold text-base text-stone-900 dark:text-white">
                Section 3: Assertion &amp; Reason ({unitPool.ars.length})
              </h3>
              {unitPool.ars.map((ar) => (
                <div key={ar.id} className="space-y-2 pb-3 border-b border-stone-100 dark:border-stone-800 last:border-b-0">
                  <p className="text-xs sm:text-sm text-stone-900 dark:text-white">
                    <strong>A:</strong> {ar.assertion}
                  </p>
                  <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300">
                    <strong>R:</strong> {ar.reason}
                  </p>
                  <div className="grid gap-1">
                    {AR_OPTIONS.map((opt, idx) => {
                      const picked = unitArAns[ar.id] === idx;
                      let cls = picked
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40'
                        : 'border-stone-200 dark:border-stone-700';
                      if (unitSubmitted && ar.correct === idx) {
                        cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 font-semibold';
                      } else if (unitSubmitted && picked && ar.correct !== idx) {
                        cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40';
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={unitSubmitted}
                          onClick={() => setUnitArAns((p) => ({ ...p, [ar.id]: idx }))}
                          className={`text-left px-3 py-1.5 rounded-lg border text-xs ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {unitSubmitted && (
                    <p className="text-xs text-stone-500 dark:text-stone-400">{ar.explanation}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 space-y-4">
              <h3 className="font-bold text-base text-stone-900 dark:text-white">
                Section 4: True / False ({unitPool.tfs.length})
              </h3>
              {unitPool.tfs.map((tf) => (
                <div key={tf.id} className="space-y-1.5 pb-3 border-b border-stone-100 dark:border-stone-800 last:border-b-0">
                  <p className="text-xs sm:text-sm text-stone-800 dark:text-stone-200">{tf.statement}</p>
                  <div className="flex gap-2">
                    {[true, false].map((val) => {
                      const picked = unitTfAns[tf.id] === val;
                      let cls = picked
                        ? 'bg-indigo-700 text-white border-indigo-700'
                        : 'bg-stone-50 dark:bg-stone-800 border-stone-200 dark:border-stone-700';
                      if (unitSubmitted && tf.correct === val) {
                        cls = 'bg-emerald-600 text-white border-emerald-600';
                      } else if (unitSubmitted && picked && tf.correct !== val) {
                        cls = 'bg-rose-600 text-white border-rose-600';
                      }
                      return (
                        <button
                          key={String(val)}
                          type="button"
                          disabled={unitSubmitted}
                          onClick={() => setUnitTfAns((p) => ({ ...p, [tf.id]: val }))}
                          className={`px-3 py-1 rounded-lg border text-xs font-semibold ${cls}`}
                        >
                          {val ? 'True' : 'False'}
                        </button>
                      );
                    })}
                  </div>
                  {unitSubmitted && (
                    <p className="text-xs text-stone-500 dark:text-stone-400">{tf.explanation}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {!unitSubmitted && (
            <button
              type="button"
              onClick={submitUnitTest}
              className="px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm shadow-sm"
            >
              Submit Unit {selectedUnit} Test
            </button>
          )}
        </div>
      )}

      {/* MODE 4: FULL 40-MARK CBSE MOCK TEST */}
      {mode === 'mock40' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                <Award className="w-4 h-4" />
                <span>CBSE Part B Pattern • Maximum Marks: 40</span>
              </div>
              <h2 className="editorial-heading text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white mt-0.5">
                Full 40-Mark Indian Economic Development Mock Paper
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1">
                Section A: 10 × 1M (Auto-graded) • Section B: 2 × 3M • Section C: 3 × 4M • Section D: 2 × 6M (Self-graded against CBSE marking scheme).
              </p>
            </div>

            <div className="flex items-center gap-2 bg-stone-100 dark:bg-stone-800 px-4 py-2.5 rounded-xl shrink-0">
              <Clock className="w-4 h-4 text-indigo-700 dark:text-indigo-400" />
              <span className="font-mono text-base font-bold tabular-nums text-stone-900 dark:text-white">
                {formatClock(mockTimerSecs)}
              </span>
              {!mockSubmitted && (
                <button
                  type="button"
                  onClick={() => setMockTimerActive((a) => !a)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-700 text-white text-xs font-semibold"
                >
                  <Play className="w-3 h-3" />
                  <span>{mockTimerActive ? 'Pause' : 'Start 90m'}</span>
                </button>
              )}
            </div>
          </div>

          {mockSubmitted && (
            <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  40-Mark Mock Test Result
                </div>
                <div className="text-3xl font-bold text-stone-900 dark:text-white tabular-nums mt-0.5">
                  {mockTotalScore} / 40 Marks ({Math.round((mockTotalScore / 40) * 100)}%)
                </div>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 mt-1">
                  Objective (Section A): {mockObjScore}/10 • Subjective Self-Assessed (Sections B–D): {mockSubjScore}/30. Adjust subjective sliders below if reviewing.
                </p>
              </div>
              <button
                type="button"
                onClick={resetMockTest}
                className="px-4 py-2 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm font-semibold"
              >
                Reset Mock Paper
              </button>
            </div>
          )}

          {/* Section A: 10 x 1 Mark */}
          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 space-y-5">
            <h3 className="editorial-heading text-xl font-bold text-stone-900 dark:text-white">
              Section A — Objective Questions (10 × 1 = 10 Marks)
            </h3>
            {mockSecA.map((q, idx) => (
              <div
                key={q.id}
                className="space-y-2 pb-4 border-b border-stone-100 dark:border-stone-800 last:border-b-0 last:pb-0"
              >
                <p className="text-sm font-semibold text-stone-900 dark:text-white whitespace-pre-line">
                  Q{idx + 1}. ({q.marks}M · Unit {q.unit}) {q.q}
                </p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {q.options?.map((opt, oIdx) => {
                    const picked = mockObjAns[q.id] === oIdx;
                    let cls = picked
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40'
                      : 'border-stone-200 dark:border-stone-700';
                    if (mockSubmitted && oIdx === q.correct) {
                      cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 font-semibold';
                    } else if (mockSubmitted && picked && oIdx !== q.correct) {
                      cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40';
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={mockSubmitted}
                        onClick={() => setMockObjAns((p) => ({ ...p, [q.id]: oIdx }))}
                        className={`text-left px-3 py-2 rounded-xl border text-xs sm:text-sm ${cls}`}
                      >
                        <strong className="font-mono mr-1.5">{String.fromCharCode(65 + oIdx)}.</strong>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {mockSubmitted && q.explanation && (
                  <p className="text-xs text-stone-600 dark:text-stone-400">
                    <strong>Marking Note:</strong> {q.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Sections B, C, D: Subjective */}
          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 space-y-6">
            <div>
              <h3 className="editorial-heading text-xl font-bold text-stone-900 dark:text-white">
                Sections B, C &amp; D — Subjective Answers (30 Marks)
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
                Draft your key bullet points below before submitting to reveal the CBSE marking scheme and self-evaluate.
              </p>
            </div>

            {mockSubjective.map((q, idx) => (
              <div
                key={q.id}
                className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 space-y-3"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 font-bold">
                    Section {q.section}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 font-mono font-bold">
                    {q.marks} Marks
                  </span>
                  <span className="text-stone-500">Unit {q.unit}</span>
                </div>

                <p className="text-sm sm:text-base font-semibold text-stone-900 dark:text-white whitespace-pre-line">
                  Q{11 + idx}. {q.q}
                </p>

                <textarea
                  rows={3}
                  disabled={mockSubmitted}
                  value={mockSubjText[q.id] || ''}
                  onChange={(e) => setMockSubjText((p) => ({ ...p, [q.id]: e.target.value }))}
                  placeholder="Write your bullet points here before checking the official marking scheme..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-sm"
                />

                {mockSubmitted && q.markingPoints && (
                  <div className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-teal-200 dark:border-teal-900 space-y-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                      <ShieldCheck className="w-4 h-4" />
                      <span>CBSE Marking Scheme Points</span>
                    </div>
                    <ul className="space-y-1 text-xs sm:text-sm text-stone-700 dark:text-stone-300 list-disc pl-5">
                      {q.markingPoints.map((mp, mIdx) => (
                        <li key={mIdx}>{mp}</li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-100 dark:border-stone-800">
                      <span className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                        Self-Evaluate Marks (0 to {q.marks}):
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {Array.from({ length: q.marks + 1 }, (_, m) => m).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => {
                              setMockSelfMarks((p) => ({ ...p, [q.id]: m }));
                            }}
                            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition ${
                              (mockSelfMarks[q.id] ?? 0) === m
                                ? 'bg-teal-700 text-white'
                                : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300'
                            }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {!mockSubmitted ? (
            <button
              type="button"
              onClick={submitMockTest}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-semibold text-sm shadow-sm"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Submit 40-Mark Mock Test &amp; Open Marking Scheme</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={submitMockTest}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm"
            >
              Save Updated Self-Evaluation ({mockTotalScore}/40)
            </button>
          )}
        </div>
      )}
    </div>
  );
};
