import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Bookmark,
  BookOpen,
  Calculator,
  ClipboardCheck,
  FileText,
  FlipHorizontal,
  Moon,
  PlayCircle,
  Search,
  Sparkles,
  Sun,
} from 'lucide-react';
import { ALL_IED_LESSONS } from './data/iedLessonsIndex';
import { IED_COMPARISONS, IED_DEFINITIONS } from './data/iedLibraries';
import { IedDiagramsHub } from './components/IedDiagrams';
import { IedLessonView } from './components/IedLessonView';
import { IedTestEngine, IedTestMode } from './components/IedTestEngine';
import { IedToolsHub, IedToolTab } from './components/IedToolsHub';
import { IedUnitId } from './types';
import { IED_EIGHT_CHAPTERS } from '../platform/data/iedMasterData';
import {
  UnifiedPracticalSection,
  UnifiedQuestionBankSection,
  UnifiedQuickRevisionSection,
} from '../platform/components/PlatformSharedViews';
import { UnifiedMockTestEngine } from '../platform/components/UnifiedMockTestEngine';
import {
  BookId,
  BookmarkEntry,
  ChapterPerformance,
  PrimarySectionId,
} from '../platform/types';

const IED_COMPLETED_KEY = 'macromaster_ied_completed_v1';
const IED_BOOKMARK_KEY = 'macromaster_ied_bookmarks_v1';
const IED_SCORES_KEY = 'macromaster_ied_scores_v1';
const IED_LAST_LESSON_KEY = 'macromaster_ied_last_lesson_v1';

type IedViewState =
  | { kind: 'hub'; section: PrimarySectionId }
  | { kind: 'lesson'; lessonId: number }
  | { kind: 'diagrams' }
  | { kind: 'tools'; tab: IedToolTab }
  | { kind: 'test'; mode: IedTestMode; lessonId?: number; unit?: IedUnitId };

interface IedSearchHit {
  key: string;
  label: string;
  sublabel: string;
  action: () => void;
}

interface IedAppProps {
  isDark: boolean;
  onToggleDark: () => void;
  onBackToMainHome: () => void;
  onSwitchToMacro: () => void;
  onOpenBookmarks?: () => void;
  globalBookmarks: BookmarkEntry[];
  globalBookmarkedIds: Set<string>;
  onToggleGlobalBookmark: (entry: BookmarkEntry) => void;
  performances: Record<string, ChapterPerformance>;
  onRecordPerformance: (entry: {
    key: string;
    book: BookId;
    chapterNum: number;
    chapterTitle: string;
    pct: number;
  }) => void;
  initialSection?: PrimarySectionId;
  initialChapter?: number | null;
}

export const IedApp: React.FC<IedAppProps> = ({
  isDark,
  onToggleDark,
  onBackToMainHome,
  onSwitchToMacro,
  onOpenBookmarks,
  globalBookmarks,
  globalBookmarkedIds,
  onToggleGlobalBookmark,
  performances,
  onRecordPerformance,
  initialSection = 'learn',
  initialChapter = null,
}) => {
  const [view, setView] = useState<IedViewState>(() => {
    if (initialChapter) {
      const ch = IED_EIGHT_CHAPTERS.find((c) => c.chapterNum === initialChapter);
      if (ch && ch.lessonIds[0]) {
        return { kind: 'lesson', lessonId: ch.lessonIds[0] };
      }
    }
    return { kind: 'hub', section: initialSection };
  });

  useEffect(() => {
    if (initialChapter) {
      const ch = IED_EIGHT_CHAPTERS.find((c) => c.chapterNum === initialChapter);
      if (ch && ch.lessonIds[0]) {
        setView({ kind: 'lesson', lessonId: ch.lessonIds[0] });
        return;
      }
    }
    setView({ kind: 'hub', section: initialSection });
  }, [initialChapter, initialSection]);

  const [completedLessons, setCompletedLessons] = useState<Set<number>>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(IED_COMPLETED_KEY) || '[]');
      return Array.isArray(saved) ? new Set(saved) : new Set();
    } catch {
      return new Set();
    }
  });

  const [bookmarkedLessons, setBookmarkedLessons] = useState<Set<number>>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(IED_BOOKMARK_KEY) || '[]');
      return Array.isArray(saved) ? new Set(saved) : new Set();
    } catch {
      return new Set();
    }
  });

  const [scores, setScores] = useState<Record<string, number>>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(IED_SCORES_KEY) || '{}');
      return saved && typeof saved === 'object' ? saved : {};
    } catch {
      return {};
    }
  });

  const [lastLessonId, setLastLessonId] = useState<number | null>(() => {
    try {
      const saved = localStorage.getItem(IED_LAST_LESSON_KEY);
      return saved ? Number(saved) : null;
    } catch {
      return null;
    }
  });

  const [confirmReset, setConfirmReset] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(IED_COMPLETED_KEY, JSON.stringify([...completedLessons]));
      localStorage.setItem(IED_BOOKMARK_KEY, JSON.stringify([...bookmarkedLessons]));
      localStorage.setItem(IED_SCORES_KEY, JSON.stringify(scores));
      if (lastLessonId) {
        localStorage.setItem(IED_LAST_LESSON_KEY, String(lastLessonId));
      }
    } catch {
      // ignore storage errors
    }
  }, [completedLessons, bookmarkedLessons, scores, lastLessonId]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const openLesson = (lessonId: number) => {
    setLastLessonId(lessonId);
    setView({ kind: 'lesson', lessonId });
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleComplete = (lessonId: number) => {
    setCompletedLessons((prev) => {
      const next = new Set(prev);
      if (next.has(lessonId)) next.delete(lessonId);
      else next.add(lessonId);
      return next;
    });
  };

  const toggleBookmark = (lessonId: number) => {
    const lesson = ALL_IED_LESSONS.find((l) => l.id === lessonId);
    const ch = IED_EIGHT_CHAPTERS.find((c) => c.lessonIds.includes(lessonId));
    if (lesson) {
      onToggleGlobalBookmark({
        id: `ied-lesson-${lessonId}`,
        book: 'ied',
        kind: 'topic',
        title: `IED Lesson ${lesson.id}: ${lesson.title}`,
        subtitle: lesson.subtitle,
        chapterNum: ch?.chapterNum,
      });
    }
    setBookmarkedLessons((prev) => {
      const next = new Set(prev);
      if (next.has(lessonId)) next.delete(lessonId);
      else next.add(lessonId);
      return next;
    });
  };

  const handleSaveScore = (key: string, pct: number) => {
    setScores((prev) => ({
      ...prev,
      [key]: Math.max(prev[key] ?? 0, pct),
    }));
  };

  const handleResetIedProgress = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 3500);
      return;
    }
    setCompletedLessons(new Set());
    setBookmarkedLessons(new Set());
    setScores({});
    setLastLessonId(null);
    localStorage.removeItem(IED_LAST_LESSON_KEY);
    setConfirmReset(false);
  };

  const searchHits: IedSearchHit[] = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    const hits: IedSearchHit[] = [];

    ALL_IED_LESSONS.forEach((l) => {
      if (
        l.title.toLowerCase().includes(q) ||
        l.subtitle.toLowerCase().includes(q) ||
        l.overview.toLowerCase().includes(q)
      ) {
        hits.push({
          key: `l-${l.id}`,
          label: `Lesson ${l.id}: ${l.title}`,
          sublabel: `Unit ${l.unit} • ${l.topics.length} Topics`,
          action: () => openLesson(l.id),
        });
      }
      l.topics.forEach((t) => {
        if (
          t.topicName.toLowerCase().includes(q) ||
          t.simpleMeaning.toLowerCase().includes(q) ||
          t.ncertDefinition.toLowerCase().includes(q)
        ) {
          hits.push({
            key: `t-${l.id}-${t.id}`,
            label: t.topicName,
            sublabel: `Inside Lesson ${l.id}: ${l.title}`,
            action: () => openLesson(l.id),
          });
        }
      });
    });

    IED_DEFINITIONS.forEach((d) => {
      if (d.term.toLowerCase().includes(q) || d.ncertDefinition.toLowerCase().includes(q)) {
        hits.push({
          key: `d-${d.id}`,
          label: `Definition: ${d.term}`,
          sublabel: `Definitions Library • Lesson ${d.lessonId}`,
          action: () => {
            setView({ kind: 'tools', tab: 'definitions' });
            setSearchOpen(false);
          },
        });
      }
    });

    IED_COMPARISONS.forEach((c) => {
      if (c.title.toLowerCase().includes(q)) {
        hits.push({
          key: `c-${c.id}`,
          label: c.title,
          sublabel: `Comparison Tables • Unit ${c.unit}`,
          action: () => {
            setView({ kind: 'tools', tab: 'differences' });
            setSearchOpen(false);
          },
        });
      }
    });

    return hits.slice(0, 14);
  }, [searchQuery]);

  const progressPct = Math.round((completedLessons.size / ALL_IED_LESSONS.length) * 100);
  const currentLesson =
    view.kind === 'lesson'
      ? ALL_IED_LESSONS.find((l) => l.id === view.lessonId) || ALL_IED_LESSONS[0]
      : null;

  // Parent NCERT 8-Chapter metadata for the open lesson (for seamless multi-lesson chapter tabs)
  const parentChapter = currentLesson
    ? IED_EIGHT_CHAPTERS.find((c) => c.lessonIds.includes(currentLesson.id))
    : null;

  const activePrimarySection: PrimarySectionId | null =
    view.kind === 'hub' ? view.section : null;

  const primarySections: {
    id: PrimarySectionId;
    num: string;
    label: string;
    icon: React.ReactNode;
  }[] = [
    { id: 'learn', num: '01', label: 'LEARN', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'question-bank', num: '02', label: 'BOARD QUESTION BANK', icon: <FileText className="w-4 h-4" /> },
    { id: 'practical', num: '03', label: 'NUMERICALS, DIAGRAMS & CASES', icon: <Calculator className="w-4 h-4" /> },
    { id: 'revision', num: '04', label: 'QUICK REVISION', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'mock-tests', num: '05', label: 'MOCK TESTS', icon: <Award className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9f7] dark:bg-[#101513] text-stone-900 dark:text-stone-100 transition-colors">
      {/* Sticky IED Header */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#141a18]/95 backdrop-blur border-b border-stone-200 dark:border-stone-800 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onBackToMainHome}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Main Home</span>
            </button>

            <button
              type="button"
              onClick={() => setView({ kind: 'hub', section: 'learn' })}
              className="flex items-center gap-2 text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-teal-700 text-white flex items-center justify-center font-serif font-bold text-base">
                I
              </div>
              <div className="hidden md:block">
                <span className="font-bold text-sm tracking-tight text-teal-900 dark:text-teal-200 block leading-none">
                  INDIAN ECONOMIC DEV.
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                  8 Chapters • Units 6–8
                </span>
              </div>
            </button>
          </div>

          {/* Search within IED */}
          <div ref={searchRef} className="flex-1 max-w-md relative">
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(e.target.value.trim().length >= 2);
                }}
                onFocus={() => searchHits.length > 0 && setSearchOpen(true)}
                placeholder="Search IED: 1991, NABARD, WPR, China..."
                className="w-full pl-9 pr-8 py-1.5 text-sm rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-stone-800 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchOpen(false);
                  }}
                  className="absolute right-2.5 top-1.5 text-xs text-stone-400 hover:text-stone-700 font-bold"
                >
                  ✕
                </button>
              )}
            </div>
            {searchOpen && (
              <div className="absolute mt-1 w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-xl shadow-xl max-h-72 overflow-y-auto z-50 divide-y divide-stone-100 dark:divide-stone-800">
                {searchHits.length === 0 ? (
                  <div className="p-3 text-xs text-stone-500">
                    No matching IED lessons or concepts found for “{searchQuery}”.
                  </div>
                ) : (
                  searchHits.map((h) => (
                    <button
                      key={h.key}
                      type="button"
                      onClick={h.action}
                      className="w-full text-left p-3 hover:bg-teal-50 dark:hover:bg-teal-950/50 transition"
                    >
                      <div className="text-xs font-bold text-teal-800 dark:text-teal-300">
                        {h.label}
                      </div>
                      <div className="text-[11px] text-stone-500 dark:text-stone-400">
                        {h.sublabel}
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onSwitchToMacro}
              className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-xl bg-forest-700 hover:bg-forest-800 text-white text-xs font-bold transition"
            >
              Switch to Macro
            </button>

            {onOpenBookmarks && (
              <button
                type="button"
                onClick={onOpenBookmarks}
                title="Saved Bookmarks"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:border-amber-500 transition"
              >
                <Bookmark className="w-3.5 h-3.5 text-amber-500 fill-current" />
                <span className="font-mono text-[11px] font-bold">{globalBookmarks.length}</span>
              </button>
            )}

            <div className="hidden lg:flex items-center gap-2 bg-stone-100 dark:bg-stone-800 px-3 py-1.5 rounded-xl">
              <div className="w-14 h-2 bg-stone-300 dark:bg-stone-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-teal-600 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="text-xs font-bold tabular-nums text-teal-800 dark:text-teal-300">
                {completedLessons.size}/13
              </span>
            </div>

            <button
              type="button"
              onClick={onToggleDark}
              aria-label="Toggle Dark Mode"
              className="p-2 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700 transition"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* 5 PRIMARY SECTIONS BAR */}
        <div className="border-t border-stone-200/80 dark:border-stone-800 bg-stone-50/80 dark:bg-stone-950/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center gap-2 overflow-x-auto">
            {primarySections.map((sec) => {
              const active = activePrimarySection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    setView({ kind: 'hub', section: sec.id });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                    active
                      ? 'bg-teal-700 text-white shadow-xs'
                      : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-teal-600'
                  }`}
                >
                  <span className="font-mono opacity-75">{sec.num}.</span>
                  {sec.icon}
                  <span>{sec.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
        {/* SECTION 01: LEARN */}
        {view.kind === 'hub' && view.section === 'learn' && (
          <>
            <section className="bg-white dark:bg-[#141a18] rounded-3xl border border-stone-200 dark:border-stone-800 p-6 sm:p-8 shadow-xs">
              <div className="max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-teal-50 dark:bg-teal-950 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-200 text-xs font-bold uppercase tracking-wider mb-3">
                  CBSE Class 12 Economics • Book 2 (Part B: 40 Marks)
                </div>
                <h1 className="editorial-heading text-3xl sm:text-5xl font-bold text-stone-900 dark:text-white tracking-tight">
                  INDIAN ECONOMIC DEVELOPMENT
                </h1>
                <p className="text-lg font-medium text-teal-700 dark:text-teal-400 mt-1.5">
                  Complete CBSE Class 12 Economics Learning Hub — 8 Chapters · 13 Deep Lessons
                </p>
                <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed mt-2">
                  Organised cleanly across the 8 NCERT chapters mapped directly to official CBSE Units 6 (12 Marks), 7 (20 Marks), and 8 (8 Marks). Unit weightages do not guarantee individual chapter mark splits.
                </p>
              </div>

              {/* Continue Learning & Progress Row */}
              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div className="p-4 rounded-2xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                      {lastLessonId ? 'Continue Learning' : 'Start Chapter 1'}
                    </div>
                    <div className="font-bold text-sm sm:text-base text-stone-900 dark:text-white mt-0.5">
                      {lastLessonId
                        ? `Lesson ${lastLessonId}: ${ALL_IED_LESSONS.find((l) => l.id === lastLessonId)?.title}`
                        : 'Lesson 1: Indian Economy on the Eve of Independence'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openLesson(lastLessonId || 1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-semibold shrink-0"
                  >
                    <PlayCircle className="w-4 h-4" />
                    <span>{lastLessonId ? 'Resume' : 'Begin'}</span>
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      IED Progress &amp; Bookmarks
                    </div>
                    <div className="text-sm sm:text-base font-bold text-stone-900 dark:text-white mt-0.5 tabular-nums">
                      {completedLessons.size}/13 Lessons ({progressPct}%) • {bookmarkedLessons.size} Bookmarked
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetIedProgress}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition shrink-0 ${
                      confirmReset
                        ? 'border-rose-500 bg-rose-50 text-rose-700'
                        : 'border-stone-200 dark:border-stone-700 text-stone-500 hover:text-rose-600'
                    }`}
                  >
                    {confirmReset ? 'Confirm?' : 'Reset'}
                  </button>
                </div>
              </div>

              {/* Extra Interactive Study Modes Strip */}
              <div className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-stone-200 dark:border-stone-800">
                <button
                  type="button"
                  onClick={() => setView({ kind: 'tools', tab: 'flashcards' })}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-xs font-bold"
                >
                  <FlipHorizontal className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                  <span>Flashcards Deck</span>
                </button>
                <button
                  type="button"
                  onClick={() => setView({ kind: 'tools', tab: 'revision' })}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-xs font-bold"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>30-Minute Quick Revision Sprint</span>
                </button>
                <button
                  type="button"
                  onClick={() => setView({ kind: 'test', mode: 'mcq' })}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-xs font-bold"
                >
                  <ClipboardCheck className="w-3.5 h-3.5 text-indigo-700 dark:text-indigo-400" />
                  <span>Random MCQ Practice (52+)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setView({ kind: 'test', mode: 'unit', unit: 6 })}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-xs font-bold"
                >
                  <ClipboardCheck className="w-3.5 h-3.5 text-indigo-700 dark:text-indigo-400" />
                  <span>Unit-Wise Tests (U6/U7/U8)</span>
                </button>
              </div>
            </section>

            {/* 8 NCERT CHAPTERS GRID */}
            <section className="space-y-4">
              <div>
                <h2 className="editorial-heading text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white">
                  Complete 8-Chapter Curriculum (Units 6–8)
                </h2>
                <p className="text-sm text-stone-600 dark:text-stone-400">
                  Click any chapter to open its full zero-to-hero lessons, tables, case studies, and practice questions.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {IED_EIGHT_CHAPTERS.map((ch) => {
                  const lessonsDone = ch.lessonIds.filter((id) => completedLessons.has(id)).length;
                  const allDone = lessonsDone === ch.lessonIds.length;
                  const perf = performances[`ied_ch${ch.chapterNum}`];

                  return (
                    <div
                      key={ch.chapterNum}
                      className={`p-5 rounded-2xl bg-white dark:bg-stone-900 border-2 ${
                        allDone
                          ? 'border-emerald-500/70'
                          : 'border-stone-200 dark:border-stone-800 hover:border-teal-600'
                      } transition shadow-xs flex flex-col justify-between gap-4`}
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded-lg bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 text-xs font-bold">
                            CHAPTER {ch.chapterNum} • UNIT {ch.unit}
                          </span>
                          <div className="flex items-center gap-2 text-xs font-bold tabular-nums">
                            {perf && (
                              <span className={perf.lastPct < 70 ? 'text-amber-600' : 'text-emerald-600'}>
                                Score: {perf.lastPct}%
                              </span>
                            )}
                            <span className={allDone ? 'text-emerald-600' : 'text-stone-500'}>
                              {lessonsDone}/{ch.lessonIds.length} Lessons ✓
                            </span>
                          </div>
                        </div>

                        <h3 className="editorial-heading text-xl font-bold text-stone-900 dark:text-white">
                          {ch.title}
                        </h3>
                        <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                          {ch.subtitle}
                        </p>
                        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                          {ch.coverageSummary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-stone-100 dark:border-stone-800 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {ch.lessonIds.map((lid) => {
                            const done = completedLessons.has(lid);
                            const lObj = ALL_IED_LESSONS.find((l) => l.id === lid);
                            return (
                              <button
                                key={lid}
                                type="button"
                                onClick={() => openLesson(lid)}
                                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                                  done
                                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-800 dark:text-emerald-300'
                                    : 'bg-stone-50 dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:border-teal-600'
                                }`}
                              >
                                {ch.lessonIds.length === 1
                                  ? 'Open Full Chapter →'
                                  : `L${lid}: ${lObj?.title.split(':')[0].slice(0, 18)}`}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {/* SECTION 02: BOARD QUESTION BANK + SIX-MARK ENGINE */}
        {view.kind === 'hub' && view.section === 'question-bank' && (
          <UnifiedQuestionBankSection
            book="ied"
            bookmarkedIds={globalBookmarkedIds}
            onToggleBookmark={onToggleGlobalBookmark}
          />
        )}

        {/* SECTION 03: NUMERICALS, DIAGRAMS & CASE STUDIES */}
        {view.kind === 'hub' && view.section === 'practical' && (
          <UnifiedPracticalSection
            book="ied"
            bookmarkedIds={globalBookmarkedIds}
            onToggleBookmark={onToggleGlobalBookmark}
            onOpenIedLesson={openLesson}
          />
        )}

        {/* SECTION 04: QUICK REVISION */}
        {view.kind === 'hub' && view.section === 'revision' && (
          <div className="space-y-8">
            <UnifiedQuickRevisionSection
              book="ied"
              bookmarkedIds={globalBookmarkedIds}
              onToggleBookmark={onToggleGlobalBookmark}
            />
            <div className="pt-4 border-t border-stone-200 dark:border-stone-800">
              <h3 className="editorial-heading text-xl font-bold text-stone-900 dark:text-white mb-4">
                Flashcards &amp; 30-Minute Guided Quick Revision Mode
              </h3>
              <IedToolsHub initialTab="revision" onOpenLesson={openLesson} />
            </div>
          </div>
        )}

        {/* SECTION 05: MOCK TESTS */}
        {view.kind === 'hub' && view.section === 'mock-tests' && (
          <UnifiedMockTestEngine
            book="ied"
            performances={performances}
            onRecordPerformance={onRecordPerformance}
            onJumpToWeakChapter={(_, chNum) => {
              const target = IED_EIGHT_CHAPTERS.find((c) => c.chapterNum === chNum);
              if (target?.lessonIds[0]) openLesson(target.lessonIds[0]);
            }}
          />
        )}

        {/* Dedicated Lesson View (with Chapter Sub-Lesson Switcher for Multi-Lesson Chapters) */}
        {view.kind === 'lesson' && currentLesson && (
          <div className="space-y-5">
            {parentChapter && parentChapter.lessonIds.length > 1 && (
              <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                  Chapter {parentChapter.chapterNum}: {parentChapter.title} — Sub-Modules:
                </div>
                <div className="flex flex-wrap gap-2">
                  {parentChapter.lessonIds.map((lid) => {
                    const lObj = ALL_IED_LESSONS.find((l) => l.id === lid);
                    const active = lid === currentLesson.id;
                    return (
                      <button
                        key={lid}
                        type="button"
                        onClick={() => openLesson(lid)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                          active
                            ? 'bg-teal-700 text-white'
                            : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200'
                        }`}
                      >
                        L{lid}: {lObj?.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <IedLessonView
              lesson={currentLesson}
              totalLessons={ALL_IED_LESSONS.length}
              isCompleted={completedLessons.has(currentLesson.id)}
              isBookmarked={bookmarkedLessons.has(currentLesson.id)}
              onToggleComplete={toggleComplete}
              onToggleBookmark={toggleBookmark}
              onSelectLesson={openLesson}
              onBackToHub={() => setView({ kind: 'hub', section: 'learn' })}
              onStartLessonTest={(lid) =>
                setView({ kind: 'test', mode: 'chapter', lessonId: lid })
              }
            />
          </div>
        )}

        {/* Legacy Shortcuts Views (Diagrams, Tools, Unit/MCQ Tests) */}
        {view.kind === 'diagrams' && (
          <div className="space-y-6">
            <button
              type="button"
              onClick={() => setView({ kind: 'hub', section: 'learn' })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-xs sm:text-sm font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to IED Hub</span>
            </button>
            <IedDiagramsHub onOpenLesson={openLesson} />
          </div>
        )}

        {view.kind === 'tools' && (
          <div className="space-y-6">
            <button
              type="button"
              onClick={() => setView({ kind: 'hub', section: 'learn' })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-xs sm:text-sm font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to IED Hub</span>
            </button>
            <IedToolsHub initialTab={view.tab} onOpenLesson={openLesson} />
          </div>
        )}

        {view.kind === 'test' && (
          <div className="space-y-6">
            <button
              type="button"
              onClick={() => setView({ kind: 'hub', section: 'learn' })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-xs sm:text-sm font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to IED Hub</span>
            </button>
            <IedTestEngine
              initialMode={view.mode}
              initialLessonId={view.lessonId}
              initialUnit={view.unit}
              onSaveScore={handleSaveScore}
            />
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white dark:bg-[#141a18] border-t border-stone-200 dark:border-stone-800 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-stone-500 dark:text-stone-400">
          <div>
            <span className="font-bold text-teal-800 dark:text-teal-300">
              INDIAN ECONOMIC DEVELOPMENT
            </span>{' '}
            — CBSE Class 12 Economics (Code 030 · Chapters 1–8 / Units 6–8 · 2026–27).
          </div>
          <div>Aligned with NCERT Indian Economic Development.</div>
        </div>
      </footer>
    </div>
  );
};
