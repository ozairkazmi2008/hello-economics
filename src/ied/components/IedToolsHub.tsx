import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Clock,
  Eye,
  EyeOff,
  FileText,
  FlipHorizontal,
  GitCompare,
  Play,
  Pause,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import { ALL_IED_LESSONS } from '../data/iedLessonsIndex';
import {
  IED_COMPARISONS,
  IED_DEFINITIONS,
  IED_FLASHCARDS,
  IED_UNIT_REVISION,
  LESSON_QUICK_SHEETS,
  THIRTY_MIN_REVISION_PLAN,
} from '../data/iedLibraries';
import { IED_CASE_STUDIES } from '../data/iedPracticeData';
import { IedUnitId } from '../types';

export type IedToolTab =
  | 'definitions'
  | 'differences'
  | 'question-bank'
  | 'flashcards'
  | 'revision';

interface IedToolsHubProps {
  initialTab: IedToolTab;
  onOpenLesson: (lessonId: number) => void;
}

export const IedToolsHub: React.FC<IedToolsHubProps> = ({
  initialTab,
  onOpenLesson,
}) => {
  const [activeTab, setActiveTab] = useState<IedToolTab>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Definitions filter
  const [defSearch, setDefSearch] = useState('');
  const [defUnit, setDefUnit] = useState<'all' | IedUnitId>('all');

  // Comparisons filter
  const [cmpUnit, setCmpUnit] = useState<'all' | IedUnitId>('all');

  // Question Bank filters
  const [qbUnit, setQbUnit] = useState<'all' | IedUnitId>('all');
  const [qbMarks, setQbMarks] = useState<string>('all');
  const [qbSearch, setQbSearch] = useState('');
  const [revealedQb, setRevealedQb] = useState<Set<string>>(new Set());

  // Flashcards state
  const [fcUnit, setFcUnit] = useState<'all' | IedUnitId>('all');
  const [fcIdx, setFcIdx] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);
  const [fcMastered, setFcMastered] = useState<Set<string>>(new Set());

  // Revision 30-Min Timer & step
  const [revSecs, setRevSecs] = useState(1800);
  const [revRunning, setRevRunning] = useState(false);
  const [activeRevStep, setActiveRevStep] = useState(1);

  useEffect(() => {
    if (!revRunning) return;
    const t = setInterval(() => {
      setRevSecs((s) => {
        if (s <= 1) {
          setRevRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [revRunning]);

  const filteredDefs = useMemo(() => {
    const q = defSearch.trim().toLowerCase();
    return IED_DEFINITIONS.filter((d) => {
      if (defUnit !== 'all' && d.unit !== defUnit) return false;
      if (!q) return true;
      return (
        d.term.toLowerCase().includes(q) ||
        d.ncertDefinition.toLowerCase().includes(q) ||
        d.easyMeaning.toLowerCase().includes(q) ||
        d.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [defSearch, defUnit]);

  const filteredComparisons = useMemo(() => {
    if (cmpUnit === 'all') return IED_COMPARISONS;
    return IED_COMPARISONS.filter((c) => c.unit === cmpUnit);
  }, [cmpUnit]);

  const allSubjectiveQuestions = useMemo(() => {
    return ALL_IED_LESSONS.flatMap((l) => l.subjectiveBank);
  }, []);

  const filteredQuestions = useMemo(() => {
    const q = qbSearch.trim().toLowerCase();
    return allSubjectiveQuestions.filter((item) => {
      if (qbUnit !== 'all' && item.unit !== qbUnit) return false;
      if (qbMarks !== 'all' && item.marks !== qbMarks) return false;
      if (!q) return true;
      return (
        item.q.toLowerCase().includes(q) ||
        item.answerPoints.some((a) => a.toLowerCase().includes(q)) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [allSubjectiveQuestions, qbUnit, qbMarks, qbSearch]);

  const filteredFlashcards = useMemo(() => {
    if (fcUnit === 'all') return IED_FLASHCARDS;
    return IED_FLASHCARDS.filter((f) => f.unit === fcUnit);
  }, [fcUnit]);

  useEffect(() => {
    setFcIdx(0);
    setFcFlipped(false);
  }, [fcUnit]);

  const currentCard = filteredFlashcards[fcIdx] ?? filteredFlashcards[0];

  const toggleRevealQb = (id: string) => {
    setRevealedQb((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const formatMmSs = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const tabs: { id: IedToolTab; label: string; icon: React.ReactNode }[] = [
    { id: 'definitions', label: 'Important Definitions', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'differences', label: 'All Important Differences', icon: <GitCompare className="w-4 h-4" /> },
    { id: 'question-bank', label: 'Question Bank & Cases', icon: <FileText className="w-4 h-4" /> },
    { id: 'flashcards', label: 'Flashcards', icon: <FlipHorizontal className="w-4 h-4" /> },
    { id: 'revision', label: 'Complete Revision Centre', icon: <Sparkles className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-6">
      {/* Sub-navigation bar */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
              activeTab === t.id
                ? 'bg-teal-700 text-white shadow-xs'
                : 'text-stone-700 dark:text-stone-300 hover:bg-white dark:hover:bg-stone-800'
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* 1. IMPORTANT DEFINITIONS LIBRARY */}
      {activeTab === 'definitions' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="editorial-heading text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white">
                Important Definitions Library ({filteredDefs.length})
              </h2>
              <p className="text-sm text-stone-600 dark:text-stone-400">
                Searchable NCERT textbook definitions paired with plain-English meanings and Indian examples.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {(['all', 6, 7, 8] as const).map((u) => (
                <button
                  key={String(u)}
                  type="button"
                  onClick={() => setDefUnit(u)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                    defUnit === u
                      ? 'bg-teal-700 text-white'
                      : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300'
                  }`}
                >
                  {u === 'all' ? 'All Units' : `Unit ${u}`}
                </button>
              ))}
            </div>
          </div>

          <div className="relative max-w-lg">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={defSearch}
              onChange={(e) => setDefSearch(e.target.value)}
              placeholder="Search definitions: NABARD, Carrying Capacity, GLF, WPR..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-sm text-stone-800 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {filteredDefs.map((def) => (
              <div
                key={def.id}
                className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 shadow-xs flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300">
                      Unit {def.unit} • Lesson {def.lessonId}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenLesson(def.lessonId)}
                      className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                    >
                      Read Lesson →
                    </button>
                  </div>
                  <h3 className="editorial-heading text-lg font-bold text-stone-900 dark:text-white">
                    {def.term}
                  </h3>
                  <div className="p-3 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900 text-xs sm:text-sm text-stone-800 dark:text-stone-200">
                    <strong className="text-amber-900 dark:text-amber-300">NCERT: </strong>
                    {def.ncertDefinition}
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300">
                    <strong>Simple Meaning: </strong>
                    {def.easyMeaning}
                  </p>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    <strong>Example: </strong>
                    {def.example}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-stone-100 dark:border-stone-800">
                  {def.keywords.map((kw, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 text-[11px] font-medium"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. ALL IMPORTANT DIFFERENCES */}
      {activeTab === 'differences' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="editorial-heading text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white">
                All Important Differences ({filteredComparisons.length} Tables)
              </h2>
              <p className="text-sm text-stone-600 dark:text-stone-400">
                Basis-by-basis CBSE comparison tables including all 4 Unit 8 neighbour tables (India, China &amp; Pakistan).
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['all', 6, 7, 8] as const).map((u) => (
                <button
                  key={String(u)}
                  type="button"
                  onClick={() => setCmpUnit(u)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                    cmpUnit === u
                      ? 'bg-teal-700 text-white'
                      : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300'
                  }`}
                >
                  {u === 'all' ? 'All Tables (15)' : `Unit ${u}`}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {filteredComparisons.map((cmp) => (
              <div
                key={cmp.id}
                className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 overflow-hidden shadow-xs"
              >
                <div className="px-5 py-4 bg-stone-50 dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                      Unit {cmp.unit} • Lesson {cmp.lessonIds.join(' & ')}
                    </span>
                    <h3 className="editorial-heading text-lg sm:text-xl font-bold text-stone-900 dark:text-white">
                      {cmp.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenLesson(cmp.lessonIds[0])}
                    className="px-3 py-1 rounded-lg bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs font-semibold text-teal-700 dark:text-teal-300"
                  >
                    Open Lesson {cmp.lessonIds[0]}
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm tabular-nums">
                    <thead className="bg-stone-100/70 dark:bg-stone-800/70 border-b border-stone-200 dark:border-stone-800">
                      <tr>
                        {cmp.headers.map((h, i) => (
                          <th key={i} className="px-4 py-3 font-bold text-stone-900 dark:text-white">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                      {cmp.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 align-top ${
                                cIdx === 0
                                  ? 'font-semibold text-stone-900 dark:text-white bg-stone-50/40 dark:bg-stone-950/30'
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

                <div className="px-5 py-3 bg-teal-50/60 dark:bg-teal-950/30 border-t border-teal-200/60 dark:border-teal-900 text-xs text-teal-900 dark:text-teal-200">
                  <strong>Board Exam Tip:</strong> {cmp.examTip}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. QUESTION BANK & CASE STUDIES */}
      {activeTab === 'question-bank' && (
        <div className="space-y-6">
          <div>
            <h2 className="editorial-heading text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white">
              CBSE Board Question Bank &amp; Case Studies
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400">
              Filter 1M–6M subjective questions and source-based case studies across Units 6, 7, and 8.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
              <input
                type="text"
                value={qbSearch}
                onChange={(e) => setQbSearch(e.target.value)}
                placeholder="Search questions or keywords..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-sm"
              />
            </div>
            <select
              value={qbUnit}
              onChange={(e) =>
                setQbUnit(e.target.value === 'all' ? 'all' : (Number(e.target.value) as IedUnitId))
              }
              className="px-3 py-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-sm"
            >
              <option value="all">All Units (6, 7 &amp; 8)</option>
              <option value="6">Unit 6: 1947–90 &amp; 1991 Reforms</option>
              <option value="7">Unit 7: Current Challenges</option>
              <option value="8">Unit 8: India, Pakistan &amp; China</option>
            </select>
            <select
              value={qbMarks}
              onChange={(e) => setQbMarks(e.target.value)}
              className="px-3 py-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 text-sm"
            >
              <option value="all">All Mark Weights</option>
              <option value="1 Mark">1 Mark</option>
              <option value="2 Marks">2 Marks</option>
              <option value="3 Marks">3 Marks</option>
              <option value="4 Marks">4 Marks</option>
              <option value="6 Marks">6 Marks</option>
            </select>
          </div>

          <div className="space-y-3">
            {filteredQuestions.map((sq) => {
              const shown = revealedQb.has(sq.id);
              return (
                <div
                  key={sq.id}
                  className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2 py-0.5 rounded bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 font-bold font-mono">
                        {sq.marks}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 font-semibold">
                        Unit {sq.unit} • Lesson {sq.lessonId}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-semibold">
                        {sq.category}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleRevealQb(sq.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-xs font-semibold text-teal-700 dark:text-teal-300"
                    >
                      {shown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{shown ? 'Hide Answer' : 'Show Answer'}</span>
                    </button>
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-stone-900 dark:text-white">
                    {sq.q}
                  </p>
                  {shown && (
                    <div className="mt-3 pt-3 border-t border-stone-200 dark:border-stone-800 space-y-2">
                      <ul className="space-y-1 text-sm text-stone-700 dark:text-stone-300 list-disc pl-5">
                        {sq.answerPoints.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                      <div className="text-xs text-stone-500 dark:text-stone-400">
                        <strong>Keywords:</strong> {sq.keywords.join(' · ')}
                      </div>
                      <div className="text-xs text-indigo-800 dark:text-indigo-300 bg-indigo-50/70 dark:bg-indigo-950/30 p-2.5 rounded-lg">
                        <strong>Checklist:</strong> {sq.checklist}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Standalone Case-Based Sets */}
          <div className="pt-4 space-y-4">
            <h3 className="editorial-heading text-xl font-bold text-stone-900 dark:text-white">
              Source &amp; Case-Based Question Sets
            </h3>
            {IED_CASE_STUDIES.map((cs) => (
              <div
                key={cs.id}
                className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-3 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-bold text-base text-stone-900 dark:text-white">
                    {cs.title}
                  </h4>
                  <button
                    type="button"
                    onClick={() => onOpenLesson(cs.lessonId)}
                    className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                  >
                    Lesson {cs.lessonId} →
                  </button>
                </div>
                <p className="text-sm text-stone-700 dark:text-stone-300 p-3.5 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 leading-relaxed">
                  {cs.passage}
                </p>
                <div className="space-y-2">
                  {cs.subQuestions.map((sq, i) => {
                    const key = `${cs.id}-sq-${i}`;
                    const shown = revealedQb.has(key);
                    return (
                      <div key={key} className="p-3 rounded-xl border border-stone-200 dark:border-stone-800">
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-sm font-medium text-stone-900 dark:text-white">
                            <span className="font-mono font-bold text-teal-700 dark:text-teal-400 mr-1.5">
                              {sq.label}:
                            </span>
                            {sq.q}
                          </p>
                          <button
                            type="button"
                            onClick={() => toggleRevealQb(key)}
                            className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-xs font-semibold text-teal-700 dark:text-teal-300 shrink-0"
                          >
                            {shown ? 'Hide' : 'Answer'}
                          </button>
                        </div>
                        {shown && (
                          <div className="mt-2 pt-2 border-t border-stone-100 dark:border-stone-800 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
                            <strong>Answer:</strong> {sq.answer}{' '}
                            <span className="text-stone-500 dark:text-stone-400">({sq.explanation})</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. FLASHCARDS DECK */}
      {activeTab === 'flashcards' && currentCard && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="editorial-heading text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white">
                Active Recall Flashcards ({filteredFlashcards.length} Cards)
              </h2>
              <p className="text-sm text-stone-600 dark:text-stone-400">
                Click the card to flip between prompt and NCERT answer. Track mastered cards as you revise.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {(['all', 6, 7, 8] as const).map((u) => (
                <button
                  key={String(u)}
                  type="button"
                  onClick={() => setFcUnit(u)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                    fcUnit === u
                      ? 'bg-teal-700 text-white'
                      : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300'
                  }`}
                >
                  {u === 'all' ? 'All Units' : `Unit ${u}`}
                </button>
              ))}
            </div>
          </div>

          <div className="max-w-2xl mx-auto space-y-4">
            <div className="flex items-center justify-between text-xs font-semibold text-stone-500 dark:text-stone-400">
              <span>
                Card {fcIdx + 1} of {filteredFlashcards.length} • Unit {currentCard.unit} ({currentCard.category})
              </span>
              <span>Mastered: {fcMastered.size} / {IED_FLASHCARDS.length}</span>
            </div>

            <button
              type="button"
              onClick={() => setFcFlipped((f) => !f)}
              className={`w-full min-h-[240px] rounded-2xl border-2 p-6 sm:p-8 text-left transition flex flex-col justify-between shadow-sm ${
                fcFlipped
                  ? 'bg-teal-900 text-white border-teal-700'
                  : 'bg-white dark:bg-stone-900 text-stone-900 dark:text-white border-stone-200 dark:border-stone-700 hover:border-teal-600'
              }`}
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-wider font-bold">
                <span className={fcFlipped ? 'text-teal-300' : 'text-teal-700 dark:text-teal-400'}>
                  {fcFlipped ? 'Answer' : 'Question Prompt'}
                </span>
                <span className="opacity-70">Click to Flip</span>
              </div>

              <div className="py-4 text-lg sm:text-xl font-semibold leading-relaxed">
                {fcFlipped ? currentCard.back : currentCard.front}
              </div>

              <div className={`text-xs ${fcFlipped ? 'text-teal-200' : 'text-stone-500 dark:text-stone-400'}`}>
                Hint: {currentCard.hint}
              </div>
            </button>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={fcIdx === 0}
                onClick={() => {
                  setFcIdx((i) => Math.max(0, i - 1));
                  setFcFlipped(false);
                }}
                className="px-4 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-sm font-semibold disabled:opacity-40"
              >
                ← Previous
              </button>

              <button
                type="button"
                onClick={() =>
                  setFcMastered((prev) => {
                    const next = new Set(prev);
                    if (next.has(currentCard.id)) next.delete(currentCard.id);
                    else next.add(currentCard.id);
                    return next;
                  })
                }
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                  fcMastered.has(currentCard.id)
                    ? 'bg-emerald-600 text-white'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200'
                }`}
              >
                {fcMastered.has(currentCard.id) ? 'Mastered ✓' : 'Mark as Mastered'}
              </button>

              <button
                type="button"
                disabled={fcIdx >= filteredFlashcards.length - 1}
                onClick={() => {
                  setFcIdx((i) => Math.min(filteredFlashcards.length - 1, i + 1));
                  setFcFlipped(false);
                }}
                className="px-4 py-2 rounded-xl bg-teal-700 text-white text-sm font-semibold disabled:opacity-40"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. COMPLETE REVISION CENTRE */}
      {activeTab === 'revision' && (
        <div className="space-y-8">
          {/* 30-Minute Guided Quick Revision Mode */}
          <section className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 shadow-xs space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  30-Minute Guided Quick Revision Mode
                </span>
                <h2 className="editorial-heading text-2xl font-bold text-stone-900 dark:text-white mt-0.5">
                  Rapid Last-Minute IED Revision Sprint
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1">
                  Structured 5-step rapid walkthrough across Units 6, 7 &amp; 8. This quick sprint complements—and does not replace—detailed chapter study.
                </p>
              </div>

              <div className="flex items-center gap-2 bg-stone-100 dark:bg-stone-800 px-3.5 py-2 rounded-xl shrink-0">
                <Clock className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                <span className="font-mono text-base font-bold tabular-nums text-stone-900 dark:text-white">
                  {formatMmSs(revSecs)}
                </span>
                <button
                  type="button"
                  onClick={() => setRevRunning((r) => !r)}
                  className="p-1.5 rounded-lg bg-teal-700 text-white hover:bg-teal-800 transition"
                  aria-label="Start or Pause Revision Timer"
                >
                  {revRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRevRunning(false);
                    setRevSecs(1800);
                  }}
                  className="p-1.5 rounded-lg bg-white dark:bg-stone-700 text-stone-600 dark:text-stone-200"
                  aria-label="Reset Revision Timer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {THIRTY_MIN_REVISION_PLAN.map((s) => (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setActiveRevStep(s.step)}
                  className={`p-3 rounded-xl border text-left transition ${
                    activeRevStep === s.step
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-stone-50 dark:bg-stone-950 border-stone-200 dark:border-stone-800 text-stone-800 dark:text-stone-200 hover:border-teal-600'
                  }`}
                >
                  <div className="text-[11px] font-mono font-bold opacity-80">{s.minutes}</div>
                  <div className="text-xs font-bold mt-0.5 line-clamp-2">{s.title}</div>
                </button>
              ))}
            </div>

            {THIRTY_MIN_REVISION_PLAN.filter((s) => s.step === activeRevStep).map((step) => (
              <div
                key={step.step}
                className="p-5 rounded-xl bg-teal-50/60 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900 space-y-2.5"
              >
                <div className="text-xs font-mono font-bold text-teal-800 dark:text-teal-300">
                  {step.minutes} • {step.focus}
                </div>
                <h3 className="text-lg font-bold text-stone-900 dark:text-white">{step.title}</h3>
                <ul className="space-y-1.5 text-sm text-stone-800 dark:text-stone-200 list-disc pl-5">
                  {step.rapidPoints.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Unit-Wise Revision & Confused Pairs */}
          <section className="space-y-4">
            <h2 className="editorial-heading text-2xl font-bold text-stone-900 dark:text-white">
              Unit-Wise Master Notes, Confused Pairs &amp; NCERT Highlights
            </h2>
            {IED_UNIT_REVISION.map((pack) => (
              <div
                key={pack.unit}
                className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 space-y-4 shadow-xs"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                    {pack.marksNote}
                  </span>
                  <h3 className="editorial-heading text-xl font-bold text-stone-900 dark:text-white mt-0.5">
                    {pack.title}
                  </h3>
                </div>

                <ul className="space-y-2 text-sm text-stone-700 dark:text-stone-300 list-disc pl-5">
                  {pack.bulletSummary.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>

                <div className="grid md:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                      Frequently Confused Concepts
                    </div>
                    {pack.confusedPairs.map((cp, i) => (
                      <div key={i} className="text-xs sm:text-sm text-stone-700 dark:text-stone-300">
                        <strong className="text-stone-900 dark:text-white">{cp.pair}: </strong>
                        {cp.distinction}
                      </div>
                    ))}
                  </div>
                  <div className="p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900 space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
                      NCERT Facts &amp; Year Anchors
                    </div>
                    <ul className="space-y-1 text-xs sm:text-sm text-stone-700 dark:text-stone-300 list-disc pl-4">
                      {pack.ncertHighlights.map((nh, i) => (
                        <li key={i}>{nh}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* 13 One-Page Lesson Summary Sheets */}
          <section className="space-y-4">
            <h2 className="editorial-heading text-2xl font-bold text-stone-900 dark:text-white">
              One-Page Quick Revision Sheets (All 13 Lessons)
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {LESSON_QUICK_SHEETS.map((sheet) => (
                <div
                  key={sheet.lessonId}
                  className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-3 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                      Unit {sheet.unit}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenLesson(sheet.lessonId)}
                      className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                    >
                      Open Full Lesson →
                    </button>
                  </div>
                  <h3 className="font-bold text-base text-stone-900 dark:text-white">
                    {sheet.title}
                  </h3>
                  <ul className="space-y-1 text-xs sm:text-sm text-stone-700 dark:text-stone-300 list-disc pl-4">
                    {sheet.keyTakeaways.map((kt, i) => (
                      <li key={i}>{kt}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-stone-100 dark:border-stone-800">
                    {sheet.mustKnowTerms.map((term, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-[11px] font-medium text-stone-700 dark:text-stone-300"
                      >
                        {term}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
