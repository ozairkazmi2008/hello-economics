import React, { useMemo, useState } from 'react';
import {
  Award,
  Bookmark,
  BookOpen,
  Calculator,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  GitCompare,
  Layers,
  Search,
  Sparkles,
} from 'lucide-react';
import { ALL_IED_LESSONS } from '../../ied/data/iedLessonsIndex';
import { IED_COMPARISONS, IED_DEFINITIONS } from '../../ied/data/iedLibraries';
import { IED_CASE_STUDIES } from '../../ied/data/iedPracticeData';
import { IedDiagramsHub } from '../../ied/components/IedDiagrams';
import {
  IED_CHAPTER_QUICK_REVISION,
  IED_EXTRA_CASE_STUDIES,
  IED_EXTRA_QUESTION_BANK,
  IED_SIX_MARK_ANSWERS,
} from '../data/iedMasterData';
import {
  MACRO_CHAPTER_QUICK_REVISION,
  MACRO_CASE_STUDIES,
  MACRO_COMPARISONS,
  MACRO_DEFINITIONS,
  MACRO_FORMULAS,
  MACRO_NUMERICALS,
  MACRO_QUESTION_BANK,
  MACRO_SIX_MARK_ANSWERS,
} from '../data/macroMasterData';
import { BookId, BookmarkEntry } from '../types';
import { MacroDiagramsGallery } from './MacroDiagramsGallery';
import { SixMarkEngineView } from './SixMarkEngineView';

interface SharedProps {
  book: BookId;
  bookmarkedIds: Set<string>;
  onToggleBookmark: (entry: BookmarkEntry) => void;
  onOpenIedLesson?: (lessonId: number) => void;
}

// =====================================================================
// SECTION 02: BOARD QUESTION BANK + SIX-MARK MASTER ENGINE
// =====================================================================
export const UnifiedQuestionBankSection: React.FC<SharedProps> = ({
  book,
  bookmarkedIds,
  onToggleBookmark,
}) => {
  const [subTab, setSubTab] = useState<'all-qb' | 'six-mark'>('all-qb');
  const [chapterFilter, setChapterFilter] = useState<'all' | number>('all');
  const [marksFilter, setMarksFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [revealed, setRevealed] = useState<Set<string>>(new Set());

  const combinedQuestions = useMemo(() => {
    if (book === 'macro') return MACRO_QUESTION_BANK;

    const lessonQuestions = ALL_IED_LESSONS.flatMap((l) =>
      l.subjectiveBank.map((sq) => {
        const chNum =
          l.id === 1 ? 1 : l.id <= 5 ? 2 : l.id <= 8 ? 3 : l.id === 9 ? 4 : l.id === 10 ? 5 : l.id === 11 ? 6 : l.id === 12 ? 7 : 8;
        return {
          id: sq.id,
          book: 'ied' as const,
          chapterNum: chNum,
          chapterTitle: l.title,
          topic: sq.category,
          marks: sq.marks,
          difficulty: 'Medium' as const,
          questionType:
            sq.category === 'Difference Between'
              ? ('Short Answer' as const)
              : sq.category === 'Competency / Analyse'
              ? ('Application' as const)
              : sq.category === 'Source / Case-Based'
              ? ('Case-Based' as const)
              : sq.marks === '6 Marks'
              ? ('Long Answer' as const)
              : ('Short Answer' as const),
          commandWord: 'Explain' as const,
          question: sq.q,
          answerPoints: sq.answerPoints,
          keywords: sq.keywords,
        };
      })
    );
    return [...IED_EXTRA_QUESTION_BANK, ...lessonQuestions];
  }, [book]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return combinedQuestions.filter((item) => {
      if (chapterFilter !== 'all' && item.chapterNum !== chapterFilter) return false;
      if (marksFilter !== 'all' && item.marks !== marksFilter) return false;
      if (typeFilter !== 'all' && item.questionType !== typeFilter) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [combinedQuestions, chapterFilter, marksFilter, typeFilter, search]);

  const toggleReveal = (id: string) => {
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
        <button
          type="button"
          onClick={() => setSubTab('all-qb')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
            subTab === 'all-qb'
              ? 'bg-indigo-700 text-white shadow-xs'
              : 'text-stone-700 dark:text-stone-300'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Full Board Question Bank ({combinedQuestions.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('six-mark')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
            subTab === 'six-mark'
              ? 'bg-indigo-700 text-white shadow-xs'
              : 'text-stone-700 dark:text-stone-300'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>CBSE Six-Mark Master Answers (8)</span>
        </button>
      </div>

      {subTab === 'six-mark' ? (
        <SixMarkEngineView
          book={book}
          answers={book === 'macro' ? MACRO_SIX_MARK_ANSWERS : IED_SIX_MARK_ANSWERS}
          bookmarkedIds={bookmarkedIds}
          onToggleBookmark={onToggleBookmark}
        />
      ) : (
        <div className="space-y-5">
          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 shadow-xs space-y-4">
            <div>
              <h2 className="editorial-heading text-2xl font-bold text-stone-900 dark:text-white">
                {book === 'macro'
                  ? 'Macroeconomics Board Question Bank'
                  : 'Indian Economic Development Board Question Bank'}
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
                Answers follow CBSE command words (Define, Distinguish, Explain, Analyse, Discuss). Click “Show Answer” only after attempting.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search questions..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                />
              </div>
              <select
                value={chapterFilter}
                onChange={(e) =>
                  setChapterFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
                }
                className="px-3 py-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
              >
                <option value="all">All Chapters</option>
                {Array.from({ length: book === 'macro' ? 5 : 8 }, (_, i) => i + 1).map((c) => (
                  <option key={c} value={c}>
                    Chapter {c}
                  </option>
                ))}
              </select>
              <select
                value={marksFilter}
                onChange={(e) => setMarksFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
              >
                <option value="all">All Marks</option>
                <option value="1 Mark">1 Mark</option>
                <option value="2 Marks">2 Marks</option>
                <option value="3 Marks">3 Marks</option>
                <option value="4 Marks">4 Marks</option>
                <option value="6 Marks">6 Marks</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
              >
                <option value="all">All Question Types</option>
                <option value="Very Short">Very Short</option>
                <option value="Short Answer">Short Answer</option>
                <option value="Long Answer">Long Answer</option>
                <option value="Application">Application</option>
                <option value="CBSE PYQ-Aligned">CBSE PYQ-Aligned</option>
                <option value="Case-Based">Case-Based</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            {filtered.length === 0 ? (
              <div className="bg-white dark:bg-stone-900 rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 p-8 text-center space-y-3">
                <div className="text-sm font-semibold text-stone-700 dark:text-stone-300">
                  No questions match your selected filters.
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setChapterFilter('all');
                    setMarksFilter('all');
                    setTypeFilter('all');
                    setSearch('');
                  }}
                  className="px-4 py-2 rounded-xl bg-indigo-700 text-white text-xs font-bold hover:bg-indigo-800 transition"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filtered.map((q) => {
              const shown = revealed.has(q.id);
              const isBm = bookmarkedIds.has(q.id);
              return (
                <div
                  key={q.id}
                  className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 font-bold font-mono">
                        {q.marks}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 font-semibold">
                        Ch {q.chapterNum} · {q.commandWord}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-teal-50 dark:bg-teal-950 text-teal-800 dark:text-teal-300 font-medium">
                        {q.questionType}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onToggleBookmark({
                            id: q.id,
                            book: q.book,
                            kind: 'question',
                            title: q.question,
                            subtitle: `${q.marks} • Ch ${q.chapterNum}`,
                            chapterNum: q.chapterNum,
                          })
                        }
                        className={`p-1.5 rounded-lg border transition ${
                          isBm
                            ? 'bg-amber-50 border-amber-300 text-amber-600'
                            : 'border-stone-200 dark:border-stone-700 text-stone-400'
                        }`}
                        aria-label="Bookmark question"
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isBm ? 'fill-amber-500' : ''}`} />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleReveal(q.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-xs font-semibold text-indigo-700 dark:text-indigo-300"
                      >
                        {shown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        <span>{shown ? 'Hide Answer' : 'Show Answer'}</span>
                      </button>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-stone-900 dark:text-white">
                    {q.question}
                  </p>
                  {shown && (
                    <div className="mt-3 pt-3 border-t border-stone-200 dark:border-stone-800 space-y-2.5">
                      <ul className="space-y-1 text-sm text-stone-700 dark:text-stone-300 list-disc pl-5">
                        {q.answerPoints.map((pt, idx) => (
                          <li key={idx}>{pt}</li>
                        ))}
                      </ul>
                      {'comparisonTable' in q && q.comparisonTable && (
                        <div className="overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
                          <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-stone-100 dark:bg-stone-800">
                              <tr>
                                {q.comparisonTable.headers.map((h, i) => (
                                  <th key={i} className="px-3 py-2 font-bold">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                              {q.comparisonTable.rows.map((r, rIdx) => (
                                <tr key={rIdx}>
                                  {r.map((cell, cIdx) => (
                                    <td key={cIdx} className="px-3 py-2">
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                      <div className="text-xs text-emerald-700 dark:text-emerald-300">
                        <strong>Keywords:</strong> {q.keywords.join(' · ')}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// =====================================================================
// SECTION 03: NUMERICALS, DIAGRAMS & CASE STUDIES
// =====================================================================
export const UnifiedPracticalSection: React.FC<SharedProps> = ({
  book,
  bookmarkedIds,
  onToggleBookmark,
  onOpenIedLesson,
}) => {
  const [tab, setTab] = useState<'numericals' | 'diagrams' | 'cases'>(
    book === 'macro' ? 'numericals' : 'diagrams'
  );
  const [diffFilter, setDiffFilter] = useState<'all' | 'Beginner' | 'Intermediate' | 'Board-Level'>('all');
  const [revealedNum, setRevealedNum] = useState<Set<string>>(new Set(['mnum-1']));
  const [revealedCases, setRevealedCases] = useState<Set<string>>(new Set());

  // IED WPR interactive solver
  const [wprWorkers, setWprWorkers] = useState('420');
  const [wprPop, setWprPop] = useState('1000');

  const filteredNumericals = useMemo(() => {
    if (diffFilter === 'all') return MACRO_NUMERICALS;
    return MACRO_NUMERICALS.filter((n) => n.difficulty === diffFilter);
  }, [diffFilter]);

  const casesList = useMemo(() => {
    if (book === 'macro') return MACRO_CASE_STUDIES;
    const baseIed = IED_CASE_STUDIES.map((cs) => ({
      id: cs.id,
      book: 'ied' as const,
      chapterNum: cs.lessonId === 6 ? 3 : cs.lessonId === 10 ? 5 : cs.lessonId === 11 ? 6 : 8,
      chapterTitle: cs.title,
      topicTag: 'CBSE-Style Case Study',
      title: cs.title,
      authenticityNote: 'Original CBSE-style practice case study.',
      passage: cs.passage,
      subQuestions: cs.subQuestions.map((sq) => ({
        label: sq.label,
        marks: 1,
        q: sq.q,
        answer: sq.answer,
        explanation: sq.explanation,
      })),
    }));
    return [...IED_EXTRA_CASE_STUDIES, ...baseIed];
  }, [book]);

  const toggleNum = (id: string) => {
    setRevealedNum((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleCaseQ = (id: string) => {
    setRevealedCases((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const wVal = parseFloat(wprWorkers);
  const pVal = parseFloat(wprPop);
  const wprResult = !Number.isNaN(wVal) && !Number.isNaN(pVal) && pVal > 0 ? ((wVal / pVal) * 100).toFixed(2) : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
        <button
          type="button"
          onClick={() => setTab('numericals')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
            tab === 'numericals' ? 'bg-teal-700 text-white' : 'text-stone-700 dark:text-stone-300'
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>{book === 'macro' ? 'Numerical Learning Centre (8 Solved)' : 'WPR & Data Numericals'}</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('diagrams')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
            tab === 'diagrams' ? 'bg-teal-700 text-white' : 'text-stone-700 dark:text-stone-300'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>{book === 'macro' ? 'Macro Diagrams Centre (10)' : 'IED Visuals & Timelines (11)'}</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('cases')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
            tab === 'cases' ? 'bg-teal-700 text-white' : 'text-stone-700 dark:text-stone-300'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Case Studies ({casesList.length})</span>
        </button>
      </div>

      {/* NUMERICAL LEARNING CENTRE */}
      {tab === 'numericals' && (
        <div className="space-y-5">
          {book === 'macro' ? (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="editorial-heading text-2xl font-bold text-stone-900 dark:text-white">
                    Macroeconomics Step-by-Step Numericals
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
                    Structured format: GIVEN → FORMULA → SUBSTITUTION → CALCULATION → FINAL ANSWER → EXPLANATION.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(['all', 'Beginner', 'Intermediate', 'Board-Level'] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDiffFilter(d)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                        diffFilter === d
                          ? 'bg-teal-700 text-white'
                          : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300'
                      }`}
                    >
                      {d === 'all' ? 'All Levels' : d}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {filteredNumericals.map((num) => {
                  const open = revealedNum.has(num.id);
                  return (
                    <div
                      key={num.id}
                      className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 shadow-xs space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="px-2 py-0.5 rounded bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 font-bold">
                            Ch {num.chapterNum} · {num.difficulty}
                          </span>
                          <span className="font-bold text-stone-800 dark:text-stone-200">
                            {num.title}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleNum(num.id)}
                          className="px-3 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-xs font-semibold text-teal-700 dark:text-teal-300"
                        >
                          {open ? 'Hide Solution' : 'Show Full Step-by-Step Solution'}
                        </button>
                      </div>

                      <p className="text-sm sm:text-base font-semibold text-stone-900 dark:text-white">
                        {num.question}
                      </p>

                      {open && (
                        <div className="pt-3 border-t border-stone-100 dark:border-stone-800 space-y-3 text-sm">
                          <div className="grid sm:grid-cols-2 gap-3">
                            <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
                              <div className="text-[11px] font-bold uppercase text-stone-500 mb-1">1. GIVEN</div>
                              <ul className="list-disc pl-4 space-y-0.5 text-xs sm:text-sm tabular-nums">
                                {num.given.map((g, i) => (
                                  <li key={i}>{g}</li>
                                ))}
                              </ul>
                            </div>
                            <div className="p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900">
                              <div className="text-[11px] font-bold uppercase text-indigo-700 dark:text-indigo-300 mb-1">2. FORMULA</div>
                              <div className="font-mono text-xs sm:text-sm text-stone-900 dark:text-white">
                                {num.formula}
                              </div>
                            </div>
                          </div>

                          <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
                            <div className="text-[11px] font-bold uppercase text-stone-500 mb-1">3. SUBSTITUTION &amp; 4. CALCULATION</div>
                            <div className="font-mono text-xs text-stone-600 dark:text-stone-400 mb-1.5">
                              {num.substitution}
                            </div>
                            <div className="space-y-1 font-mono text-xs sm:text-sm tabular-nums text-stone-900 dark:text-white">
                              {num.calculation.map((c, i) => (
                                <div key={i}>{c}</div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span className="text-xs font-bold uppercase text-emerald-800 dark:text-emerald-300 mr-2">
                                5. FINAL ANSWER:
                              </span>
                              <span className="font-mono font-bold text-base text-emerald-950 dark:text-white tabular-nums">
                                {num.finalAnswer}
                              </span>
                            </div>
                          </div>

                          <div className="grid sm:grid-cols-2 gap-3 text-xs">
                            <div className="p-3 rounded-xl bg-sky-50/60 dark:bg-sky-950/20 border border-sky-200 dark:border-sky-900">
                              <strong>6. Explanation:</strong> {num.explanation}
                            </div>
                            <div className="p-3 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900">
                              <strong>Common Mistake to Avoid:</strong> {num.commonMistake}
                              {num.validShortcut && (
                                <div className="mt-1 text-teal-800 dark:text-teal-300">
                                  <strong>Exam Shortcut:</strong> {num.validShortcut}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 space-y-5 shadow-xs">
              <h2 className="editorial-heading text-2xl font-bold text-stone-900 dark:text-white">
                IED Employment WPR Interactive Solver &amp; Data Practice
              </h2>
              <p className="text-sm text-stone-600 dark:text-stone-400">
                In Indian Economic Development, numerical calculation questions focus primarily on Worker-Population Ratio (WPR) and Comparative Data Interpretation.
              </p>
              <div className="grid sm:grid-cols-3 gap-4 p-4 rounded-xl bg-teal-50/60 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900">
                <div>
                  <label className="block text-xs font-semibold mb-1">Total Workers (lakhs)</label>
                  <input
                    type="number"
                    value={wprWorkers}
                    onChange={(e) => setWprWorkers(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Total Population (lakhs)</label>
                  <input
                    type="number"
                    value={wprPop}
                    onChange={(e) => setWprPop(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 font-mono text-sm"
                  />
                </div>
                <div className="p-3 rounded-lg bg-white dark:bg-stone-900 border border-teal-200 dark:border-teal-800">
                  <div className="text-xs text-stone-500">Calculated WPR</div>
                  <div className="text-xl font-mono font-bold text-teal-700 dark:text-teal-300 tabular-nums">
                    {wprResult !== null ? `${wprResult}%` : 'Invalid Input'}
                  </div>
                </div>
              </div>
              {ALL_IED_LESSONS.find((l) => l.id === 11)?.numericalExercises?.map((ex) => (
                <div key={ex.id} className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 space-y-2">
                  <div className="font-bold text-sm">{ex.title}</div>
                  <p className="text-sm text-stone-700 dark:text-stone-300">{ex.question}</p>
                  <div className="font-mono text-xs text-stone-600 dark:text-stone-400 space-y-1">
                    {ex.steps.map((s, i) => (
                      <div key={i}>{s}</div>
                    ))}
                  </div>
                  <div className="text-sm font-bold text-teal-700 dark:text-teal-300">
                    Answer: {ex.answer}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* DIAGRAMS CENTRE */}
      {tab === 'diagrams' &&
        (book === 'macro' ? (
          <MacroDiagramsGallery
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={onToggleBookmark}
          />
        ) : (
          <IedDiagramsHub onOpenLesson={onOpenIedLesson} />
        ))}

      {/* CASE STUDIES CENTRE */}
      {tab === 'cases' && (
        <div className="space-y-5">
          <div>
            <h2 className="editorial-heading text-2xl font-bold text-stone-900 dark:text-white">
              {book === 'macro'
                ? 'Macroeconomics Original CBSE-Style Case Studies'
                : 'Indian Economic Development Original CBSE-Style Case Studies'}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
              Practice reading realistic Indian economic passages and answering multi-mark application questions. Note: These are original practice cases, not past official board papers.
            </p>
          </div>
          {casesList.map((cs) => (
            <div
              key={cs.id}
              className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 space-y-4 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                    Ch {cs.chapterNum} · {cs.topicTag}
                  </span>
                  <h3 className="editorial-heading text-lg font-bold text-stone-900 dark:text-white">
                    {cs.title}
                  </h3>
                </div>
                <span className="text-[11px] px-2.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-500">
                  {cs.authenticityNote}
                </span>
              </div>
              <p className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
                {cs.passage}
              </p>
              <div className="space-y-2">
                {cs.subQuestions.map((sq, idx) => {
                  const key = `${cs.id}-${idx}`;
                  const open = revealedCases.has(key);
                  return (
                    <div
                      key={key}
                      className="p-3.5 rounded-xl border border-stone-200 dark:border-stone-800"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-semibold text-stone-900 dark:text-white">
                          <span className="font-mono text-indigo-700 dark:text-indigo-400 mr-1.5">
                            {sq.label} ({sq.marks}M):
                          </span>
                          {sq.q}
                        </p>
                        <button
                          type="button"
                          onClick={() => toggleCaseQ(key)}
                          className="px-3 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-xs font-semibold text-indigo-700 dark:text-indigo-300 shrink-0"
                        >
                          {open ? 'Hide' : 'Show Answer'}
                        </button>
                      </div>
                      {open && (
                        <div className="mt-2 pt-2 border-t border-stone-100 dark:border-stone-800 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
                          <strong>Answer:</strong> {sq.answer}{' '}
                          <span className="text-stone-500">({sq.explanation})</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// =====================================================================
// SECTION 04: QUICK REVISION (Summaries, Definitions, Formulas, Comparisons)
// =====================================================================
export const UnifiedQuickRevisionSection: React.FC<SharedProps> = ({
  book,
  bookmarkedIds,
  onToggleBookmark,
}) => {
  const [tab, setTab] = useState<'summaries' | 'definitions' | 'formulas' | 'comparisons'>('summaries');
  const [search, setSearch] = useState('');
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const packs = book === 'macro' ? MACRO_CHAPTER_QUICK_REVISION : IED_CHAPTER_QUICK_REVISION;

  const toggleCheck = (key: string) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const filteredDefs = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (book === 'macro') {
      return MACRO_DEFINITIONS.filter(
        (d) =>
          !q ||
          d.term.toLowerCase().includes(q) ||
          d.definition.toLowerCase().includes(q)
      );
    }
    return IED_DEFINITIONS.filter(
      (d) =>
        !q ||
        d.term.toLowerCase().includes(q) ||
        d.ncertDefinition.toLowerCase().includes(q)
    );
  }, [book, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
        <button
          type="button"
          onClick={() => setTab('summaries')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold ${
            tab === 'summaries' ? 'bg-teal-700 text-white' : 'text-stone-700 dark:text-stone-300'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>One-Page Chapter Packs ({packs.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('definitions')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold ${
            tab === 'definitions' ? 'bg-teal-700 text-white' : 'text-stone-700 dark:text-stone-300'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Definitions Library</span>
        </button>
        {book === 'macro' && (
          <button
            type="button"
            onClick={() => setTab('formulas')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold ${
              tab === 'formulas' ? 'bg-teal-700 text-white' : 'text-stone-700 dark:text-stone-300'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>Formula Library</span>
          </button>
        )}
        <button
          type="button"
          onClick={() => setTab('comparisons')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold ${
            tab === 'comparisons' ? 'bg-teal-700 text-white' : 'text-stone-700 dark:text-stone-300'
          }`}
        >
          <GitCompare className="w-4 h-4" />
          <span>Comparison Tables</span>
        </button>
      </div>

      {/* ONE-PAGE CHAPTER REVISION PACKS */}
      {tab === 'summaries' && (
        <div className="space-y-6">
          {packs.map((pack) => (
            <div
              key={pack.chapterNum}
              className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 shadow-xs space-y-4"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                  {book === 'macro' ? 'Macroeconomics' : 'Indian Economic Development'} • Chapter {pack.chapterNum}
                </span>
                <h3 className="editorial-heading text-xl sm:text-2xl font-bold text-stone-900 dark:text-white mt-0.5">
                  {pack.chapterTitle}
                </h3>
              </div>

              <div className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
                <div className="text-xs font-bold uppercase text-stone-500 mb-2">
                  One-Page Summary
                </div>
                <ul className="space-y-1.5 text-sm text-stone-800 dark:text-stone-200 list-disc pl-5">
                  {pack.onePageSummary.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-teal-50/50 dark:bg-teal-950/20 border border-teal-200 dark:border-teal-900 space-y-2">
                  <div className="text-xs font-bold uppercase text-teal-800 dark:text-teal-300">
                    Key Definitions &amp; Facts
                  </div>
                  {pack.definitions.map((d, i) => (
                    <div key={i} className="text-xs sm:text-sm">
                      <strong>{d.term}:</strong> {d.meaning}
                    </div>
                  ))}
                  {pack.importantFacts.map((f, i) => (
                    <div key={i} className="text-xs text-stone-600 dark:text-stone-400 pt-1">
                      <strong>Important Fact:</strong> {f}
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900 space-y-2">
                  <div className="text-xs font-bold uppercase text-indigo-800 dark:text-indigo-300">
                    6-Mark Outlines &amp; Frequently Tested
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm">
                    {pack.sixMarkOutlines.map((o, i) => (
                      <li key={i}>
                        <strong>6M Outline:</strong> {o}
                      </li>
                    ))}
                    {pack.frequentlyTested.map((ft, i) => (
                      <li key={i}>{ft}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {pack.formulas && pack.formulas.length > 0 && (
                <div className="p-3.5 rounded-xl bg-stone-900 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                  {pack.formulas.map((fm, i) => (
                    <div key={i}>
                      <strong>{fm.name}:</strong> {fm.formula}
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-1.5">
                {pack.keywords.map((kw, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-xs font-medium text-stone-700 dark:text-stone-300"
                  >
                    {kw}
                  </span>
                ))}
              </div>

              {/* Last-Minute Interactive Checklist */}
              <div className="pt-3 border-t border-stone-100 dark:border-stone-800">
                <div className="text-xs font-bold uppercase text-stone-500 mb-2">
                  Last-Minute Study Checklist
                </div>
                <div className="flex flex-wrap gap-2">
                  {pack.checklist.map((item, idx) => {
                    const key = `${book}-ch${pack.chapterNum}-chk-${idx}`;
                    const done = checkedItems.has(key);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleCheck(key)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
                          done
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'bg-stone-50 dark:bg-stone-950 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{item}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* DEFINITIONS LIBRARY */}
      {tab === 'definitions' && (
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search definitions..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-sm"
            />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {filteredDefs.map((d) => {
              const defText = 'definition' in d ? d.definition : d.ncertDefinition;
              const isBm = bookmarkedIds.has(d.id);
              return (
                <div
                  key={d.id}
                  className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-2 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-bold text-base text-stone-900 dark:text-white">{d.term}</h4>
                    <button
                      type="button"
                      onClick={() =>
                        onToggleBookmark({
                          id: d.id,
                          book,
                          kind: 'definition',
                          title: d.term,
                          subtitle: defText,
                        })
                      }
                      className={`p-1.5 rounded-lg border ${
                        isBm ? 'bg-amber-50 border-amber-300 text-amber-600' : 'border-stone-200 dark:border-stone-700 text-stone-400'
                      }`}
                      aria-label="Bookmark definition"
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isBm ? 'fill-amber-500' : ''}`} />
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-800 dark:text-stone-200">{defText}</p>
                  <p className="text-xs text-stone-500">
                    <strong>Simple:</strong> {d.easyMeaning}
                  </p>
                  <p className="text-xs text-teal-700 dark:text-teal-400">
                    <strong>Example:</strong> {d.example}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* FORMULA LIBRARY (Macro) */}
      {tab === 'formulas' && book === 'macro' && (
        <div className="grid md:grid-cols-2 gap-4">
          {MACRO_FORMULAS.map((fm) => {
            const isBm = bookmarkedIds.has(fm.id);
            return (
              <div
                key={fm.id}
                className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-2.5 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase text-forest-700 dark:text-forest-400">
                      Chapter {fm.chapterNum}
                    </span>
                    <h4 className="font-bold text-base text-stone-900 dark:text-white">{fm.name}</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onToggleBookmark({
                        id: fm.id,
                        book: 'macro',
                        kind: 'formula',
                        title: fm.name,
                        subtitle: fm.formula,
                        chapterNum: fm.chapterNum,
                      })
                    }
                    className={`p-1.5 rounded-lg border ${
                      isBm ? 'bg-amber-50 border-amber-300 text-amber-600' : 'border-stone-200 dark:border-stone-700 text-stone-400'
                    }`}
                    aria-label="Bookmark formula"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isBm ? 'fill-amber-500' : ''}`} />
                  </button>
                </div>
                <div className="p-3 rounded-xl bg-stone-900 text-emerald-300 font-mono text-xs sm:text-sm">
                  {fm.formula}
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-300">
                  <strong>Symbols:</strong> {fm.symbols}
                </p>
                <p className="text-xs text-stone-500">
                  <strong>Assumptions:</strong> {fm.assumptions} | <strong>Example:</strong> {fm.example}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* COMPARISON TABLES */}
      {tab === 'comparisons' && (
        <div className="space-y-5">
          {(book === 'macro' ? MACRO_COMPARISONS : IED_COMPARISONS).map((cmp) => (
            <div
              key={cmp.id}
              className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 overflow-hidden shadow-xs"
            >
              <div className="px-5 py-3 bg-stone-50 dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800 font-bold text-base text-stone-900 dark:text-white">
                {cmp.title}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm tabular-nums">
                  <thead className="bg-stone-100/70 dark:bg-stone-800/70 border-b border-stone-200 dark:border-stone-800">
                    <tr>
                      {cmp.headers.map((h, i) => (
                        <th key={i} className="px-4 py-2.5 font-bold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                    {cmp.rows.map((r, rIdx) => (
                      <tr key={rIdx}>
                        {r.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-2.5 align-top ${
                              cIdx === 0 ? 'font-semibold text-stone-900 dark:text-white' : 'text-stone-700 dark:text-stone-300'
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
          ))}
        </div>
      )}
    </div>
  );
};
