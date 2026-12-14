import { Component, ErrorInfo, ReactNode, Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  Bookmark,
  BookOpen,
  Calculator,
  FileText,
  Moon,
  PlayCircle,
  Search,
  Sparkles,
  Sun,
  Target,
} from 'lucide-react';
import { ChapterModule } from './types/textbook';
import { LegacyChapters123 } from './components/LegacyChapters123';
import { Chapter4View } from './chapters/chapter4/Chapter4View';
import { Chapter5View } from './chapters/chapter5/Chapter5View';
import { ALL_IED_LESSONS } from './ied/data/iedLessonsIndex';

const IedApp = lazy(() =>
  import('./ied/IedApp').then((m) => ({ default: m.IedApp }))
);

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Handled gracefully via fallback UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#f8f9f7] dark:bg-[#101513] p-6">
          <div className="max-w-md w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 text-center space-y-4 shadow-sm">
            <h1 className="text-xl font-bold text-stone-900 dark:text-white">
              Something went wrong
            </h1>
            <p className="text-sm text-stone-600 dark:text-stone-400">
              Please reload the page to restore your Economics study workspace.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-xl bg-forest-700 hover:bg-forest-800 text-white text-sm font-semibold"
            >
              Reload Platform
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
import { IED_COMPARISONS, IED_DEFINITIONS } from './ied/data/iedLibraries';
import { IED_EIGHT_CHAPTERS, IED_SIX_MARK_ANSWERS } from './platform/data/iedMasterData';
import {
  MACRO_DEFINITIONS,
  MACRO_FORMULAS,
  MACRO_NUMERICALS,
  MACRO_SIX_MARK_ANSWERS,
} from './platform/data/macroMasterData';
import {
  UnifiedPracticalSection,
  UnifiedQuestionBankSection,
  UnifiedQuickRevisionSection,
} from './platform/components/PlatformSharedViews';
import { UnifiedMockTestEngine } from './platform/components/UnifiedMockTestEngine';
import { BookmarksDrawer } from './platform/components/BookmarksDrawer';
import {
  BookId,
  BookmarkEntry,
  ChapterPerformance,
  PrimarySectionId,
} from './platform/types';

const STORAGE_KEY = 'macromaster_ch1_completed_v1';
const BOOKMARK_KEY = 'macromaster_bookmarks_v1';
const THEME_KEY = 'macromaster_theme_v1';
const IED_COMPLETED_KEY = 'macromaster_ied_completed_v1';
const GLOBAL_BOOKMARK_KEY = 'econ_global_bookmarks_v1';
const PERF_STORAGE_KEY = 'econ_chapter_perf_v1';
const CONTINUE_STORAGE_KEY = 'econ_continue_state_v1';

const CH1_3_MODULES: ChapterModule[] = [
  { id: 'section-1', ch: 1, num: '1.01', title: 'Introduction to Macroeconomics', time: '4m' },
  { id: 'section-2', ch: 1, num: '1.02', title: 'Circular Flow of Income', time: '5m' },
  { id: 'section-3', ch: 1, num: '1.03', title: 'Basic Concepts (20 Terms)', time: '8m' },
  { id: 'section-4', ch: 1, num: '1.04', title: 'Final vs Intermediate Goods', time: '4m' },
  { id: 'section-5', ch: 1, num: '1.05', title: 'Eight National Aggregates', time: '6m' },
  { id: 'section-6', ch: 1, num: '1.06', title: 'Three Core Adjustments', time: '4m' },
  { id: 'section-7', ch: 1, num: '1.07', title: 'Ch 1 Formula Library', time: '5m' },
  { id: 'section-8', ch: 1, num: '1.08', title: 'Three Methods of Measurement', time: '10m' },
  { id: 'section-9', ch: 1, num: '1.09', title: 'Real vs Nominal GDP & Deflator', time: '5m' },
  { id: 'section-10', ch: 1, num: '1.10', title: 'GDP and Economic Welfare', time: '4m' },
  { id: 'section-11', ch: 1, num: '1.11', title: '15 Solved Ch 1 Numericals', time: '5m' },
  { id: 'section-12', ch: 1, num: '1.12', title: 'Ch 1 CBSE Exam Corner', time: '5m' },
  { id: 'ch2-sec-1', ch: 2, num: '2.01', title: 'Income Det. & Aggregate Demand', time: '6m' },
  { id: 'ch2-sec-2', ch: 2, num: '2.02', title: 'Consumption, APC, MPC & Break-Even', time: '5m' },
  { id: 'ch2-sec-3', ch: 2, num: '2.03', title: 'Saving Function, APS, MPS & Proofs', time: '5m' },
  { id: 'ch2-sec-4', ch: 2, num: '2.04', title: 'Investment & Multiplier Mechanism', time: '6m' },
  { id: 'ch2-sec-5', ch: 2, num: '2.05', title: 'Equilibrium: AD–AS & S–I Approaches', time: '7m' },
  { id: 'ch2-sec-6', ch: 2, num: '2.06', title: 'Inflationary/Deflationary Gaps & Policy', time: '8m' },
  { id: 'unified-formula-hub', ch: 2, num: 'D', title: 'Unified Formula Library (Ch 1 & 2)', time: '4m' },
  { id: 'important-diagrams-gallery', ch: 2, num: 'E', title: 'Important Diagrams Index (15 Visuals)', time: '4m' },
  { id: 'ch2-numericals-section', ch: 2, num: 'F', title: 'Ch 2 Solved Numericals (8 Problems)', time: '6m' },
  { id: 'ch2-exam-prep', ch: 2, num: 'H', title: 'Ch 2 CBSE Exam Corner & Quiz', time: '6m' },
  { id: 'ch3-sec-1', ch: 3, num: '3.01', title: 'Govt Budget: Meaning & Objectives', time: '6m' },
  { id: 'ch3-sec-2', ch: 3, num: '3.02', title: 'Revenue & Capital Receipts, Taxes', time: '8m' },
  { id: 'ch3-sec-3', ch: 3, num: '3.03', title: 'Revenue vs. Capital Expenditure', time: '5m' },
  { id: 'ch3-sec-4', ch: 3, num: '3.04', title: 'Budget Types & Three Deficits', time: '7m' },
  { id: 'ch3-sec-5', ch: 3, num: '3.05', title: 'Budget Deficits Numerical Masterclass', time: '6m' },
  { id: 'ch3-sec-6', ch: 3, num: '3.06', title: 'Ch 3 Quick Revision & Differences', time: '4m' },
  { id: 'ch3-sec-7', ch: 3, num: '3.07', title: 'Ch 3 CBSE Exam Corner & Quiz', time: '6m' },
];

const CH4_MODULES: ChapterModule[] = [
  { id: 'ch4-sec-1', ch: 4, num: '4.01', title: 'Open Economy & BOP Foundations', time: '6m' },
  { id: 'ch4-sec-2', ch: 4, num: '4.02', title: 'Current & Capital Account, BOT vs BOP', time: '8m' },
  { id: 'ch4-sec-3', ch: 4, num: '4.03', title: 'BOP Surplus, Deficit & Autonomous Items', time: '5m' },
  { id: 'ch4-sec-4', ch: 4, num: '4.04', title: 'Forex Market: Demand, Supply & Equilibrium', time: '8m' },
  { id: 'ch4-sec-5', ch: 4, num: '4.05', title: 'Appreciation, Depreciation & Rate Regimes', time: '7m' },
  { id: 'ch4-sec-6', ch: 4, num: '4.06', title: 'Ch 4 Zero-to-Hero, Formulas & Numericals', time: '8m' },
  { id: 'ch4-sec-7', ch: 4, num: '4.07', title: 'Ch 4 Glossary, Practice (135+) & Revision', time: '12m' },
];

const CH5_MODULES: ChapterModule[] = [
  { id: 'ch5-sec-1', ch: 5, num: '5.01', title: 'Barter System & Functions of Money', time: '6m' },
  { id: 'ch5-sec-2', ch: 5, num: '5.02', title: 'Money Supply (M1) & Commercial Banks', time: '6m' },
  { id: 'ch5-sec-3', ch: 5, num: '5.03', title: 'Credit Creation & Money Multiplier', time: '8m' },
  { id: 'ch5-sec-4', ch: 5, num: '5.04', title: 'Central Bank (RBI) 5 Core Functions', time: '7m' },
  { id: 'ch5-sec-5', ch: 5, num: '5.05', title: 'Quantitative, Qualitative & Monetary Policy', time: '8m' },
  { id: 'ch5-sec-6', ch: 5, num: '5.06', title: 'Ch 5 Zero-to-Hero, Formulas & Numericals', time: '8m' },
  { id: 'ch5-sec-7', ch: 5, num: '5.07', title: 'Ch 5 Glossary, Practice (135+) & Revision', time: '12m' },
];

const ALL_MODULES: ChapterModule[] = [...CH1_3_MODULES, ...CH4_MODULES, ...CH5_MODULES];

interface SearchHit {
  id: string;
  title: string;
  snippet: string;
}

interface GlobalSearchHit {
  key: string;
  book: BookId;
  badge: string;
  title: string;
  subtitle: string;
  action: () => void;
}

interface ToastItem {
  id: number;
  message: string;
}

interface ContinueState {
  book: BookId;
  section: PrimarySectionId;
  label: string;
  chapterNum?: number;
}

export default function App() {
  return (
    <AppErrorBoundary>
      <AppShell />
    </AppErrorBoundary>
  );
}

function AppShell() {
  // Completed & Bookmarked state (preserved keys)
  const [completedSections, setCompletedSections] = useState<Set<string>>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(saved) ? new Set(saved) : new Set();
    } catch {
      return new Set();
    }
  });

  const [bookmarkedSections, setBookmarkedSections] = useState<Set<string>>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(BOOKMARK_KEY) || '[]');
      return Array.isArray(saved) ? new Set(saved) : new Set();
    } catch {
      return new Set();
    }
  });

  // Unified Global Bookmarks across both books
  const [globalBookmarks, setGlobalBookmarks] = useState<BookmarkEntry[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(GLOBAL_BOOKMARK_KEY) || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  // Chapter Test Performance / Weak Topic Tracker
  const [performances, setPerformances] = useState<Record<string, ChapterPerformance>>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(PERF_STORAGE_KEY) || '{}');
      return saved && typeof saved === 'object' ? saved : {};
    } catch {
      return {};
    }
  });

  // Continue Learning Banner state
  const [continueState, setContinueState] = useState<ContinueState>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(CONTINUE_STORAGE_KEY) || 'null');
      if (saved && (saved.book === 'macro' || saved.book === 'ied')) return saved;
    } catch {
      // ignore
    }
    return {
      book: 'macro',
      section: 'learn',
      label: 'Introductory Macroeconomics • Chapter 1: National Income',
    };
  });

  // Theme state
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {
      // ignore
    }
    return (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches
    );
  });

  // Top-level Navigation: Unified Main Dashboard ('home') | 'macro' | 'ied'
  const [activeBook, setActiveBook] = useState<'home' | BookId>('home');
  const [macroSection, setMacroSection] = useState<PrimarySectionId>('learn');
  const [iedNav, setIedNav] = useState<{ section: PrimarySectionId; chapter: number | null }>({
    section: 'learn',
    chapter: null,
  });

  // Bookmarks Drawer state
  const [bookmarksOpen, setBookmarksOpen] = useState(false);

  // Mobile drawer state
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  // Study timer state (60 mins)
  const [timerSeconds, setTimerSeconds] = useState(3600);
  const [timerRunning, setTimerRunning] = useState(false);

  // Reading scroll progress (0 - 100%)
  const [scrollPct, setScrollPct] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Live search state (inside Macro)
  const [searchQuery, setSearchQuery] = useState('');
  const [searchHits, setSearchHits] = useState<SearchHit[]>([]);
  const [searchDropdownOpen, setSearchDropdownOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  // Global Simultaneous Search state (on Unified Dashboard)
  const [globalQuery, setGlobalQuery] = useState('');
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false);
  const globalSearchRef = useRef<HTMLDivElement>(null);

  // Two-click reset confirmation state
  const [confirmReset, setConfirmReset] = useState(false);

  // Toast notifications
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastIdRef = useRef(1);

  const showToast = useCallback((message: string) => {
    const id = toastIdRef.current++;
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2400);
  }, []);

  // Read IED lesson completion count from localStorage for Main Dashboard progress summary
  const [iedCompletedCount, setIedCompletedCount] = useState<number>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(IED_COMPLETED_KEY) || '[]');
      return Array.isArray(saved) ? saved.length : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    if (activeBook === 'home') {
      try {
        const saved = JSON.parse(localStorage.getItem(IED_COMPLETED_KEY) || '[]');
        if (Array.isArray(saved)) setIedCompletedCount(saved.length);
      } catch {
        // ignore
      }
    }
  }, [activeBook]);

  // Apply dark mode class on <html>
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem(THEME_KEY, 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem(THEME_KEY, 'light');
    }
  }, [isDark]);

  // Persist progress & bookmarks
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...completedSections]));
      localStorage.setItem(BOOKMARK_KEY, JSON.stringify([...bookmarkedSections]));
      localStorage.setItem(GLOBAL_BOOKMARK_KEY, JSON.stringify(globalBookmarks));
      localStorage.setItem(PERF_STORAGE_KEY, JSON.stringify(performances));
      localStorage.setItem(CONTINUE_STORAGE_KEY, JSON.stringify(continueState));
    } catch {
      // ignore storage errors
    }
  }, [completedSections, bookmarkedSections, globalBookmarks, performances, continueState]);

  // Study timer interval
  useEffect(() => {
    if (!timerRunning) return;
    const interval = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          showToast('60-Minute Study Session Complete! Outstanding focus.');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning, showToast]);

  // Scroll listener for reading progress indicator & back-to-top
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollPct(Math.round(pct));
      setShowBackToTop(scrollTop > 500);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close search dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchDropdownOpen(false);
      }
      if (globalSearchRef.current && !globalSearchRef.current.contains(e.target as Node)) {
        setGlobalSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const globalBookmarkedIds = useMemo(
    () => new Set(globalBookmarks.map((b) => b.id)),
    [globalBookmarks]
  );

  const toggleGlobalBookmark = useCallback(
    (entry: BookmarkEntry) => {
      setGlobalBookmarks((prev) => {
        const exists = prev.some((b) => b.id === entry.id);
        if (exists) {
          showToast('Bookmark removed');
          return prev.filter((b) => b.id !== entry.id);
        }
        showToast('Saved to Bookmarks for quick revision!');
        return [entry, ...prev];
      });
    },
    [showToast]
  );

  const recordPerformance = useCallback(
    (entry: {
      key: string;
      book: BookId;
      chapterNum: number;
      chapterTitle: string;
      pct: number;
    }) => {
      setPerformances((prev) => {
        const existing = prev[entry.key];
        const next: ChapterPerformance = {
          key: entry.key,
          book: entry.book,
          chapterNum: entry.chapterNum,
          chapterTitle: entry.chapterTitle,
          attempts: (existing?.attempts || 0) + 1,
          lastPct: entry.pct,
          bestPct: Math.max(existing?.bestPct || 0, entry.pct),
        };
        return { ...prev, [entry.key]: next };
      });
    },
    []
  );

  const openMacroSection = useCallback(
    (sec: PrimarySectionId, anchorId?: string) => {
      setActiveBook('macro');
      setMacroSection(sec);
      const secTitles: Record<PrimarySectionId, string> = {
        learn: '01. Learn Textbook (Chapters 1–5)',
        'question-bank': '02. Board Question Bank & 6-Mark Engine',
        practical: '03. Numericals, Diagrams & Case Studies',
        revision: '04. Quick Revision',
        'mock-tests': '05. Mock Tests',
      };
      setContinueState({
        book: 'macro',
        section: sec,
        label: `Introductory Macroeconomics • ${secTitles[sec]}`,
      });
      if (anchorId) {
        setTimeout(() => {
          const el = document.getElementById(anchorId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const openIedSection = useCallback(
    (sec: PrimarySectionId, chapterNum: number | null = null) => {
      setActiveBook('ied');
      setIedNav({ section: sec, chapter: chapterNum });
      const secTitles: Record<PrimarySectionId, string> = {
        learn: chapterNum ? `Chapter ${chapterNum}` : '01. Learn (8 Chapters)',
        'question-bank': '02. Board Question Bank & 6-Mark Engine',
        practical: '03. Practical, Charts & Case Studies',
        revision: '04. Quick Revision',
        'mock-tests': '05. Mock Tests',
      };
      setContinueState({
        book: 'ied',
        section: sec,
        chapterNum: chapterNum || undefined,
        label: `Indian Economic Development • ${secTitles[sec]}`,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const jumpToWeakChapter = useCallback(
    (book: BookId, chNum: number) => {
      if (book === 'ied') {
        openIedSection('learn', chNum);
        return;
      }
      const macroAnchorMap: Record<number, string> = {
        1: 'section-1',
        2: 'chapter-5-home', // Money & Banking
        3: 'ch2-sec-1', // Determination of Income & Employment
        4: 'chapter-3-home', // Government Budget
        5: 'chapter-4-home', // Open Economy / BOP
      };
      openMacroSection('learn', macroAnchorMap[chNum] || 'section-1');
    },
    [openIedSection, openMacroSection]
  );

  const toggleComplete = useCallback(
    (sectionId: string) => {
      setCompletedSections((prev) => {
        const next = new Set(prev);
        if (next.has(sectionId)) {
          next.delete(sectionId);
          showToast('Marked as incomplete');
        } else {
          next.add(sectionId);
          showToast('Topic marked as completed! Great progress.');
        }
        return next;
      });
    },
    [showToast]
  );

  const toggleBookmark = useCallback(
    (sectionId: string) => {
      setBookmarkedSections((prev) => {
        const next = new Set(prev);
        if (next.has(sectionId)) {
          next.delete(sectionId);
          showToast('Bookmark removed');
        } else {
          next.add(sectionId);
          showToast('Topic bookmarked for quick revision!');
        }
        return next;
      });
    },
    [showToast]
  );

  const startStudySession = () => {
    if (!timerRunning) {
      setTimerRunning(true);
      showToast('60-Minute Study Session started!');
    }
  };

  // Search across all 5 Macroeconomics chapters inside #textbook-content
  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    const trimmed = q.trim().toLowerCase();
    if (trimmed.length < 2) {
      setSearchHits([]);
      setSearchDropdownOpen(false);
      return;
    }

    const hits: SearchHit[] = [];
    const articles = document.querySelectorAll<HTMLElement>('#textbook-content article');
    articles.forEach((art) => {
      const text = art.textContent || '';
      const lower = text.toLowerCase();
      const idx = lower.indexOf(trimmed);
      if (idx !== -1) {
        const title =
          art.getAttribute('data-title') ||
          art.querySelector('h2')?.textContent?.trim() ||
          art.id;
        const start = Math.max(0, idx - 35);
        const end = Math.min(text.length, idx + 85);
        const snippet =
          (start > 0 ? '...' : '') +
          text.slice(start, end).replace(/\s+/g, ' ').trim() +
          '...';
        hits.push({ id: art.id, title, snippet });
      }
    });

    setSearchHits(hits);
    setSearchDropdownOpen(true);
  };

  const jumpToSearchHit = (id: string) => {
    setSearchDropdownOpen(false);
    openMacroSection('learn', id);
  };

  // Global Simultaneous Search across BOTH books
  const globalSearchHits = useMemo<GlobalSearchHit[]>(() => {
    const q = globalQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    const hits: GlobalSearchHit[] = [];

    // Macro modules
    ALL_MODULES.forEach((m) => {
      if (m.title.toLowerCase().includes(q)) {
        hits.push({
          key: `gm-mod-${m.id}`,
          book: 'macro',
          badge: `Macro • Ch ${m.ch}`,
          title: `${m.num} ${m.title}`,
          subtitle: 'Introductory Macroeconomics Textbook Topic',
          action: () => {
            setGlobalSearchOpen(false);
            openMacroSection('learn', m.id);
          },
        });
      }
    });

    // Macro formulas & definitions & 6-mark & numericals
    MACRO_FORMULAS.forEach((f) => {
      if (f.name.toLowerCase().includes(q) || f.formula.toLowerCase().includes(q)) {
        hits.push({
          key: `gm-form-${f.id}`,
          book: 'macro',
          badge: 'Macro • Formula',
          title: f.name,
          subtitle: f.formula,
          action: () => {
            setGlobalSearchOpen(false);
            openMacroSection('revision');
          },
        });
      }
    });

    MACRO_DEFINITIONS.forEach((d) => {
      if (d.term.toLowerCase().includes(q) || d.definition.toLowerCase().includes(q)) {
        hits.push({
          key: `gm-def-${d.id}`,
          book: 'macro',
          badge: 'Macro • Definition',
          title: d.term,
          subtitle: d.easyMeaning,
          action: () => {
            setGlobalSearchOpen(false);
            openMacroSection('revision');
          },
        });
      }
    });

    MACRO_NUMERICALS.forEach((n) => {
      if (n.title.toLowerCase().includes(q) || n.topic.toLowerCase().includes(q)) {
        hits.push({
          key: `gm-num-${n.id}`,
          book: 'macro',
          badge: `Macro • Numerical (${n.difficulty})`,
          title: n.title,
          subtitle: n.topic,
          action: () => {
            setGlobalSearchOpen(false);
            openMacroSection('practical');
          },
        });
      }
    });

    MACRO_SIX_MARK_ANSWERS.forEach((s) => {
      if (s.question.toLowerCase().includes(q) || s.topic.toLowerCase().includes(q)) {
        hits.push({
          key: `gm-6m-${s.id}`,
          book: 'macro',
          badge: 'Macro • 6-Mark Answer',
          title: s.topic,
          subtitle: s.question,
          action: () => {
            setGlobalSearchOpen(false);
            openMacroSection('question-bank');
          },
        });
      }
    });

    // IED 8 chapters & 13 lessons
    IED_EIGHT_CHAPTERS.forEach((c) => {
      if (
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.coverageSummary.toLowerCase().includes(q)
      ) {
        hits.push({
          key: `gi-ch-${c.chapterNum}`,
          book: 'ied',
          badge: `IED • Chapter ${c.chapterNum}`,
          title: c.title,
          subtitle: c.subtitle,
          action: () => {
            setGlobalSearchOpen(false);
            openIedSection('learn', c.chapterNum);
          },
        });
      }
    });

    ALL_IED_LESSONS.forEach((l) => {
      l.topics.forEach((t) => {
        if (t.topicName.toLowerCase().includes(q) || t.simpleMeaning.toLowerCase().includes(q)) {
          const chNum =
            l.id === 1
              ? 1
              : l.id <= 5
              ? 2
              : l.id <= 8
              ? 3
              : l.id === 9
              ? 4
              : l.id === 10
              ? 5
              : l.id === 11
              ? 6
              : l.id === 12
              ? 7
              : 8;
          hits.push({
            key: `gi-top-${l.id}-${t.id}`,
            book: 'ied',
            badge: `IED • Ch ${chNum}`,
            title: t.topicName,
            subtitle: `Inside ${l.title}`,
            action: () => {
              setGlobalSearchOpen(false);
              openIedSection('learn', chNum);
            },
          });
        }
      });
    });

    IED_DEFINITIONS.forEach((d) => {
      if (d.term.toLowerCase().includes(q)) {
        hits.push({
          key: `gi-def-${d.id}`,
          book: 'ied',
          badge: 'IED • Definition',
          title: d.term,
          subtitle: d.easyMeaning,
          action: () => {
            setGlobalSearchOpen(false);
            openIedSection('revision');
          },
        });
      }
    });

    IED_COMPARISONS.forEach((c) => {
      if (c.title.toLowerCase().includes(q)) {
        hits.push({
          key: `gi-cmp-${c.id}`,
          book: 'ied',
          badge: 'IED • Comparison',
          title: c.title,
          subtitle: `Unit ${c.unit} Quick Revision Table`,
          action: () => {
            setGlobalSearchOpen(false);
            openIedSection('revision');
          },
        });
      }
    });

    IED_SIX_MARK_ANSWERS.forEach((s) => {
      if (s.question.toLowerCase().includes(q) || s.topic.toLowerCase().includes(q)) {
        hits.push({
          key: `gi-6m-${s.id}`,
          book: 'ied',
          badge: 'IED • 6-Mark Answer',
          title: s.topic,
          subtitle: s.question,
          action: () => {
            setGlobalSearchOpen(false);
            openIedSection('question-bank');
          },
        });
      }
    });

    return hits.slice(0, 16);
  }, [globalQuery, openIedSection, openMacroSection]);

  const handleResetProgress = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 3500);
      return;
    }
    setCompletedSections(new Set());
    setBookmarkedSections(new Set());
    setConfirmReset(false);
    showToast('All Macroeconomics topic progress and bookmarks cleared.');
  };

  // Progress counts
  const totalModules = ALL_MODULES.length;
  const doneCount = ALL_MODULES.filter((m) => completedSections.has(m.id)).length;
  const overallPct = Math.round((doneCount / totalModules) * 100);

  const chapterCounts = useMemo(() => {
    const countFor = (ch: 1 | 2 | 3 | 4 | 5) => ({
      done: ALL_MODULES.filter((m) => m.ch === ch && completedSections.has(m.id)).length,
      total: ALL_MODULES.filter((m) => m.ch === ch).length,
    });
    return {
      1: countFor(1),
      2: countFor(2),
      3: countFor(3),
      4: countFor(4),
      5: countFor(5),
    };
  }, [completedSections]);

  const legacyMacroBookmarkList = useMemo(
    () => ALL_MODULES.filter((m) => bookmarkedSections.has(m.id)),
    [bookmarkedSections]
  );

  const totalBookmarkCount = globalBookmarks.length + legacyMacroBookmarkList.length;

  const weakChapters = useMemo(
    () =>
      Object.values(performances)
        .filter((p) => p.lastPct < 70)
        .sort((a, b) => a.lastPct - b.lastPct),
    [performances]
  );

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const renderTocGroups = (onItemClick?: () => void) => {
    const groups: { ch: 1 | 2 | 3 | 4 | 5; label: string; color: string; hover: string }[] = [
      {
        ch: 1,
        label: 'Chapter 1: National Income',
        color: 'text-forest-700 dark:text-forest-400',
        hover:
          'hover:bg-forest-50 dark:hover:bg-forest-950/60 hover:text-forest-800 dark:hover:text-forest-200',
      },
      {
        ch: 2,
        label: 'Chapter 2 & Revision Hubs',
        color: 'text-sky-700 dark:text-sky-400',
        hover:
          'hover:bg-sky-50 dark:hover:bg-sky-950/60 hover:text-sky-800 dark:hover:text-sky-200',
      },
      {
        ch: 3,
        label: 'Chapter 3: Government Budget',
        color: 'text-indigo-700 dark:text-indigo-400',
        hover:
          'hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-800 dark:hover:text-indigo-200',
      },
      {
        ch: 4,
        label: 'Chapter 4: Open Economy',
        color: 'text-blue-700 dark:text-blue-400',
        hover:
          'hover:bg-blue-50 dark:hover:bg-blue-950/60 hover:text-blue-800 dark:hover:text-blue-200',
      },
      {
        ch: 5,
        label: 'Chapter 5: Money & Banking',
        color: 'text-cyan-700 dark:text-cyan-400',
        hover:
          'hover:bg-cyan-50 dark:hover:bg-cyan-950/60 hover:text-cyan-800 dark:hover:text-cyan-200',
      },
    ];

    return groups.map((g, gIdx) => (
      <div key={g.ch}>
        <div
          className={`px-3 ${
            gIdx === 0 ? 'py-1' : 'pt-3 pb-1 mt-2 border-t border-stone-200 dark:border-stone-800'
          } text-[10px] font-bold uppercase tracking-wider ${g.color}`}
        >
          {g.label}
        </div>
        {ALL_MODULES.filter((m) => m.ch === g.ch).map((mod) => {
          const isDone = completedSections.has(mod.id);
          const isBm = bookmarkedSections.has(mod.id);
          return (
            <a
              key={mod.id}
              href={`#${mod.id}`}
              onClick={() => {
                setMacroSection('learn');
                onItemClick?.();
              }}
              className={`flex items-center justify-between px-3 py-1.5 rounded-xl text-stone-700 dark:text-stone-300 transition ${g.hover}`}
            >
              <span className="truncate pr-2">
                <strong className={`font-mono text-xs mr-1.5 ${g.color}`}>{mod.num}</strong>
                {mod.title}
              </span>
              <span className="flex items-center gap-1 shrink-0">
                {isBm && <span className="text-amber-500 text-[10px]">★</span>}
                {isDone ? (
                  <span className="text-emerald-600 font-bold text-xs">✓</span>
                ) : (
                  <span className="text-[10px] text-stone-400">{mod.time}</span>
                )}
              </span>
            </a>
          );
        })}
      </div>
    ));
  };

  const macroPrimarySections: {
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
    <>
      {/* Toast Notification Container */}
      <div
        id="toast-container"
        className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className="px-4 py-2.5 rounded-xl bg-forest-800 text-white text-xs sm:text-sm font-medium shadow-lg border border-forest-600 transition-all duration-300"
          >
            {t.message}
          </div>
        ))}
      </div>

      {/* Unified Saved Bookmarks Drawer */}
      <BookmarksDrawer
        open={bookmarksOpen}
        onClose={() => setBookmarksOpen(false)}
        globalBookmarks={globalBookmarks}
        onRemoveGlobalBookmark={toggleGlobalBookmark}
        legacyMacroBookmarks={legacyMacroBookmarkList}
        onRemoveLegacyMacroBookmark={toggleBookmark}
        onJumpToBookmark={(book, kind, targetId, chapterNum) => {
          if (book === 'macro') {
            if (kind === 'legacy-topic' && targetId) {
              openMacroSection('learn', targetId);
            } else if (kind === 'six-mark' || kind === 'question') {
              openMacroSection('question-bank');
            } else if (kind === 'diagram') {
              openMacroSection('practical');
            } else {
              openMacroSection('revision');
            }
          } else {
            if (kind === 'topic') {
              openIedSection('learn', chapterNum || null);
            } else if (kind === 'six-mark' || kind === 'question') {
              openIedSection('question-bank');
            } else if (kind === 'diagram') {
              openIedSection('practical');
            } else {
              openIedSection('revision');
            }
          }
        }}
      />

      {/* ============================================================
          VIEW 1: UNIFIED MAIN DASHBOARD (CBSE CLASS 12 ECONOMICS)
      ============================================================ */}
      {activeBook === 'home' && (
        <div className="min-h-screen bg-[#f8f9f7] dark:bg-[#101513] text-stone-900 dark:text-stone-100 transition-colors">
          <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#141a18]/95 backdrop-blur border-b border-stone-200 dark:border-stone-800 shadow-xs">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 shrink-0">
                <div className="w-9 h-9 rounded-xl bg-forest-700 text-white flex items-center justify-center font-serif font-bold text-lg shadow-xs">
                  E
                </div>
                <div className="hidden sm:block">
                  <span className="font-bold text-sm sm:text-base tracking-tight text-stone-900 dark:text-white block leading-none">
                    CBSE CLASS 12 ECONOMICS
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-forest-700 dark:text-forest-400">
                    Code 030 • Macro + Indian Eco. Dev.
                  </span>
                </div>
              </div>

              {/* Global Simultaneous Search across BOTH books */}
              <div ref={globalSearchRef} className="flex-1 max-w-xl relative">
                <div className="relative">
                  <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={globalQuery}
                    onChange={(e) => {
                      setGlobalQuery(e.target.value);
                      setGlobalSearchOpen(e.target.value.trim().length >= 2);
                    }}
                    onFocus={() => globalQuery.trim().length >= 2 && setGlobalSearchOpen(true)}
                    placeholder="Search BOTH books: GDP, Multiplier, RBI, BOP, 1991 LPG, NABARD, WPR..."
                    className="w-full pl-9 pr-8 py-1.5 text-sm rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-stone-800 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-forest-600"
                  />
                  {globalQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setGlobalQuery('');
                        setGlobalSearchOpen(false);
                      }}
                      className="absolute right-2.5 top-1.5 text-xs text-stone-400 hover:text-stone-700 font-bold"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {globalSearchOpen && (
                  <div className="absolute mt-1 w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-xl shadow-xl max-h-80 overflow-y-auto z-50 divide-y divide-stone-100 dark:divide-stone-800">
                    {globalSearchHits.length === 0 ? (
                      <div className="p-3 text-xs text-stone-500">
                        No matching concepts found across Macroeconomics or IED for “{globalQuery}”.
                      </div>
                    ) : (
                      globalSearchHits.map((hit) => (
                        <button
                          key={hit.key}
                          type="button"
                          onClick={hit.action}
                          className="w-full text-left p-3 hover:bg-forest-50 dark:hover:bg-forest-950/40 transition flex items-start justify-between gap-2"
                        >
                          <div>
                            <span
                              className={`inline-block text-[10px] font-bold uppercase px-1.5 py-0.5 rounded mb-1 ${
                                hit.book === 'macro'
                                  ? 'bg-forest-100 text-forest-800 dark:bg-forest-950 dark:text-forest-300'
                                  : 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300'
                              }`}
                            >
                              {hit.badge}
                            </span>
                            <div className="text-xs font-bold text-stone-900 dark:text-white">
                              {hit.title}
                            </div>
                            <div className="text-[11px] text-stone-500 dark:text-stone-400 line-clamp-1">
                              {hit.subtitle}
                            </div>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setBookmarksOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:border-amber-500 transition"
                >
                  <Bookmark className="w-3.5 h-3.5 text-amber-500 fill-current" />
                  <span className="hidden sm:inline">Bookmarks</span>
                  <span className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-mono text-[11px] font-bold">
                    {totalBookmarkCount}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsDark((d) => !d)}
                  aria-label="Toggle Dark Mode"
                  className="p-2 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700 transition"
                >
                  {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </header>

          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
            {/* Hero Title & Subtitle */}
            <section className="bg-white dark:bg-[#141a18] rounded-3xl border border-stone-200 dark:border-stone-800 p-6 sm:p-10 shadow-xs space-y-6">
              <div className="max-w-4xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-forest-50 dark:bg-forest-950 border border-forest-200 dark:border-forest-800 text-forest-800 dark:text-forest-200 text-xs font-bold uppercase tracking-wider mb-3">
                  Academic Session 2026–27 • NCERT &amp; CBSE Subject Code 030
                </div>
                <h1 className="editorial-heading text-3xl sm:text-5xl lg:text-6xl font-bold text-stone-900 dark:text-white tracking-tight">
                  CBSE CLASS 12 ECONOMICS
                </h1>
                <p className="text-lg sm:text-xl font-medium text-forest-700 dark:text-forest-400 mt-2">
                  Your Complete Economics Learning and Board Preparation Platform.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300">
                  {[
                    'UNDERSTAND',
                    'LEARN',
                    'PRACTISE',
                    'MASTER ANSWERS',
                    'REVISE',
                    'MOCK TEST',
                    'IMPROVE',
                  ].map((step, idx, arr) => (
                    <span key={step} className="inline-flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200">
                        {step}
                      </span>
                      {idx < arr.length - 1 && <span className="text-stone-400">→</span>}
                    </span>
                  ))}
                </div>
              </div>

              {/* Continue Learning Strip */}
              <div className="p-4 sm:p-5 rounded-2xl bg-forest-50/70 dark:bg-forest-950/30 border border-forest-200 dark:border-forest-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-forest-800 dark:text-forest-300">
                    Continue Learning
                  </div>
                  <div className="font-bold text-sm sm:text-base text-stone-900 dark:text-white mt-0.5">
                    {continueState.label}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (continueState.book === 'ied') {
                        openIedSection(
                          continueState.section,
                          continueState.chapterNum || null
                        );
                      } else {
                        openMacroSection(continueState.section);
                      }
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-forest-700 hover:bg-forest-800 text-white text-xs sm:text-sm font-bold shadow-xs transition"
                  >
                    <PlayCircle className="w-4 h-4" />
                    <span>Resume Session</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openMacroSection('mock-tests')}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-100 text-xs sm:text-sm font-bold hover:border-forest-600 transition"
                  >
                    <Award className="w-4 h-4 text-amber-600" />
                    <span>80-Mark Full Mock Paper</span>
                  </button>
                </div>
              </div>

              {/* TWO MAJOR ACADEMIC CARDS */}
              <div className="grid lg:grid-cols-2 gap-6 pt-2">
                {/* CARD 1: INTRODUCTORY MACROECONOMICS */}
                <div className="rounded-3xl bg-paper dark:bg-stone-900 border-2 border-forest-700/70 p-6 sm:p-7 shadow-sm flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-lg bg-forest-700 text-white text-xs font-bold uppercase tracking-wider">
                        CARD 1 • PART A (40 MARKS)
                      </span>
                      <span className="text-xs font-bold tabular-nums text-forest-800 dark:text-forest-300">
                        {doneCount}/{totalModules} Modules ({overallPct}%)
                      </span>
                    </div>

                    <h2 className="editorial-heading text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white">
                      INTRODUCTORY MACROECONOMICS
                    </h2>
                    <p className="text-sm font-semibold text-forest-700 dark:text-forest-400">
                      Complete Macro Economics Learning System.
                    </p>
                    <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                      Chapters 1–5 complete textbook &amp; exam system: National Income &amp; Aggregates, Determination of Income &amp; Employment, Government Budget, Open Economy (BOP &amp; Forex), and Money &amp; Banking. Includes step-by-step solved numericals, 10+ interactive SVG diagrams, 6-mark master answers, quick revision, and CBSE mock exams.
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {macroPrimarySections.map((sec) => (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => openMacroSection(sec.id)}
                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 hover:border-forest-600 text-[11px] font-bold text-stone-700 dark:text-stone-200 transition"
                        >
                          {sec.num}. {sec.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openMacroSection('learn')}
                    className="w-full py-3 rounded-2xl bg-forest-700 hover:bg-forest-800 text-white font-bold text-sm shadow-sm transition"
                  >
                    Open Introductory Macroeconomics →
                  </button>
                </div>

                {/* CARD 2: INDIAN ECONOMIC DEVELOPMENT */}
                <div className="rounded-3xl bg-paper dark:bg-stone-900 border-2 border-teal-700/70 p-6 sm:p-7 shadow-sm flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-lg bg-teal-700 text-white text-xs font-bold uppercase tracking-wider">
                        CARD 2 • PART B (40 MARKS)
                      </span>
                      <span className="text-xs font-bold tabular-nums text-teal-800 dark:text-teal-300">
                        {iedCompletedCount}/13 Lessons Completed
                      </span>
                    </div>

                    <h2 className="editorial-heading text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white">
                      INDIAN ECONOMIC DEVELOPMENT
                    </h2>
                    <p className="text-sm font-semibold text-teal-700 dark:text-teal-400">
                      Complete Indian Economy Learning System.
                    </p>
                    <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                      All 8 NCERT Chapters across Units 6, 7 &amp; 8 (13 deep lessons): 1947 Colonial Legacy, 1950–90 Planning, 1991 LPG Reforms, Demonetisation &amp; GST, Human Capital Formation, Rural Development, Employment &amp; WPR Numericals, Environment &amp; Sustainable Dev., and India–China–Pakistan Comparative Analysis.
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {macroPrimarySections.map((sec) => (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => openIedSection(sec.id)}
                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 hover:border-teal-600 text-[11px] font-bold text-stone-700 dark:text-stone-200 transition"
                        >
                          {sec.num}. {sec.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openIedSection('learn')}
                    className="w-full py-3 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow-sm transition"
                  >
                    Open Indian Economic Development →
                  </button>
                </div>
              </div>
            </section>

            {/* Weak Topic Diagnostics & Exam Readiness Overview */}
            <section className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white dark:bg-[#141a18] rounded-3xl border border-stone-200 dark:border-stone-800 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-forest-700 dark:text-forest-400" />
                    <h3 className="editorial-heading text-xl font-bold text-stone-900 dark:text-white">
                      Weak-Topic Tracker &amp; Improvement Loop
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-stone-500">
                    Flags chapters scoring below 70%
                  </span>
                </div>

                {weakChapters.length === 0 ? (
                  <div className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-xs sm:text-sm text-stone-600 dark:text-stone-300">
                    No weak chapters flagged right now. Attempt a Chapter Test or Mock Paper inside either book’s <strong>05. Mock Tests</strong> tab to automatically track chapter-wise accuracy and generate targeted revision shortcuts.
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-3">
                    {weakChapters.map((w) => (
                      <div
                        key={w.key}
                        className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-300 dark:border-amber-800 flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-amber-800 dark:text-amber-300">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            <span>
                              {w.book === 'macro' ? 'Macro' : 'IED'} • Ch {w.chapterNum} ({w.lastPct}%)
                            </span>
                          </div>
                          <div className="text-xs font-bold text-stone-900 dark:text-white mt-0.5">
                            {w.chapterTitle}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => jumpToWeakChapter(w.book, w.chapterNum)}
                          className="px-3 py-1.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold shrink-0"
                        >
                          Revise →
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white dark:bg-[#141a18] rounded-3xl border border-stone-200 dark:border-stone-800 p-6 shadow-xs flex flex-col justify-between gap-4">
                <div>
                  <h3 className="editorial-heading text-xl font-bold text-stone-900 dark:text-white">
                    Exam Blueprint (80 Marks)
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
                    CBSE Class 12 Economics combines 40 Marks Macroeconomics + 40 Marks Indian Economic Development (with 20 Marks Internal Assessment).
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
                    <li>• 20 × 1-Mark MCQs &amp; Assertion-Reason</li>
                    <li>• 4 × 3-Mark Short Analytical Questions</li>
                    <li>• 6 × 4-Mark Case &amp; Diagram Questions</li>
                    <li>• 4 × 6-Mark Long Answer Questions</li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => openMacroSection('mock-tests')}
                  className="w-full py-2.5 rounded-xl bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 font-bold text-xs hover:opacity-90 transition"
                >
                  Open Mock Test Centre →
                </button>
              </div>
            </section>
          </main>
        </div>
      )}

      {/* ============================================================
          VIEW 2: INDIAN ECONOMIC DEVELOPMENT SYSTEM
      ============================================================ */}
      {activeBook === 'ied' && (
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center bg-[#f8f9f7] dark:bg-[#101513] text-sm font-semibold text-teal-800 dark:text-teal-300">
              Loading Indian Economic Development...
            </div>
          }
        >
          <IedApp
            isDark={isDark}
            onToggleDark={() => setIsDark((d) => !d)}
            onBackToMainHome={() => {
              setActiveBook('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSwitchToMacro={() => openMacroSection('learn')}
            onOpenBookmarks={() => setBookmarksOpen(true)}
            globalBookmarks={globalBookmarks}
            globalBookmarkedIds={globalBookmarkedIds}
            onToggleGlobalBookmark={toggleGlobalBookmark}
            performances={performances}
            onRecordPerformance={recordPerformance}
            initialSection={iedNav.section}
            initialChapter={iedNav.chapter}
          />
        </Suspense>
      )}

      {/* ============================================================
          VIEW 3: INTRODUCTORY MACROECONOMICS SYSTEM
          (Existing Ch 1–5 textbook stays mounted in DOM at all times)
      ============================================================ */}
      <div
        className={`antialiased selection:bg-forest-200 selection:text-forest-900 dark:selection:bg-forest-800 dark:selection:text-white transition-colors duration-200 ${
          activeBook === 'macro' ? 'block' : 'hidden'
        }`}
      >
        {/* Sticky Top Navigation Bar */}
        <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#141a18]/95 backdrop-blur border-b border-stone-200 dark:border-stone-800 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 gap-2 sm:gap-3">
              {/* Brand, Main Home & Mobile Menu Toggle */}
              <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setMobileTocOpen(true)}
                  aria-label="Open Chapter Menu"
                  className="lg:hidden p-2 rounded-lg text-stone-600 dark:text-stone-300 hover:bg-forest-50 dark:hover:bg-forest-900/40 focus:outline-none"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveBook('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700 transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">Main Home</span>
                </button>

                <a
                  href="#top"
                  onClick={() => setMacroSection('learn')}
                  className="flex items-center gap-2 group"
                >
                  <div className="w-8 h-8 rounded-xl bg-forest-700 text-white flex items-center justify-center font-serif font-bold text-lg shadow-sm group-hover:bg-forest-600 transition">
                    M
                  </div>
                  <div className="hidden xl:block">
                    <span className="font-bold tracking-tight text-forest-900 dark:text-forest-100 text-sm block leading-none">
                      MACRO MASTER
                    </span>
                    <span className="text-[10px] font-medium text-forest-600 dark:text-forest-400 tracking-wider uppercase block">
                      Chapters 1–5 • Part A
                    </span>
                  </div>
                </a>
              </div>

              {/* Search Input across all 5 chapters */}
              <div ref={searchBoxRef} className="flex-1 max-w-md mx-1 relative">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    onFocus={() => searchHits.length > 0 && setSearchDropdownOpen(true)}
                    placeholder="Search Ch 1–5: GDP, BOP, Forex, Money, RBI..."
                    className="w-full pl-9 pr-8 py-1.5 text-sm rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-stone-800 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-forest-600 transition"
                  />
                  <svg className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setSearchHits([]);
                        setSearchDropdownOpen(false);
                      }}
                      className="absolute right-2.5 top-1.5 text-xs text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 font-bold"
                    >
                      ✕
                    </button>
                  )}
                </div>
                {searchDropdownOpen && (
                  <div className="absolute mt-1 w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-xl shadow-xl max-h-72 overflow-y-auto z-50 divide-y divide-stone-100 dark:divide-stone-800">
                    {searchHits.length === 0 ? (
                      <div className="p-3 text-xs text-stone-500">
                        No matching sections found for “{searchQuery}”.
                      </div>
                    ) : (
                      searchHits.map((hit) => (
                        <button
                          key={hit.id}
                          type="button"
                          onClick={() => jumpToSearchHit(hit.id)}
                          className="w-full text-left block p-3 hover:bg-forest-50 dark:hover:bg-forest-950/50 transition"
                        >
                          <div className="text-xs font-bold text-forest-700 dark:text-forest-400">
                            {hit.title}
                          </div>
                          <div className="text-xs text-stone-600 dark:text-stone-400 mt-0.5 line-clamp-2">
                            {hit.snippet}
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* Timer, Bookmarks, IED Switcher, Print/PDF, Progress & Theme Controls */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openIedSection('learn')}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-xs transition shrink-0"
                >
                  <span className="hidden sm:inline">Switch to IED</span>
                  <span className="sm:hidden">IED</span>
                </button>

                <button
                  type="button"
                  onClick={() => setBookmarksOpen(true)}
                  title="Saved Bookmarks"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:border-amber-500 transition"
                >
                  <Bookmark className="w-3.5 h-3.5 text-amber-500 fill-current" />
                  <span className="font-mono text-[11px] font-bold">{totalBookmarkCount}</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  title="Print or Save Chapter Notes as PDF"
                  className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-forest-50 dark:hover:bg-forest-950 transition"
                >
                  <span>PDF</span>
                </button>

                <div className="hidden md:flex items-center gap-1.5 bg-forest-50 dark:bg-forest-950/80 border border-forest-200 dark:border-forest-800 px-2.5 py-1 rounded-xl">
                  <span className="font-mono text-xs font-bold text-forest-700 dark:text-forest-300">
                    {formatTimer(timerSeconds)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTimerRunning((r) => !r)}
                    title="Start/Pause 60-Minute Study Timer"
                    className="p-1 rounded-lg bg-forest-700 text-white hover:bg-forest-600 text-[11px] font-medium px-2 transition"
                  >
                    {timerRunning ? 'Pause' : 'Start'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setTimerSeconds(3600);
                    }}
                    title="Reset Timer"
                    className="p-0.5 text-stone-500 hover:text-forest-700 dark:text-stone-400 text-xs"
                  >
                    ↺
                  </button>
                </div>

                <div className="hidden xl:flex items-center gap-2 bg-stone-100 dark:bg-stone-800 px-2.5 py-1.5 rounded-xl">
                  <div className="w-12 h-2 bg-stone-300 dark:bg-stone-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-forest-600 transition-all duration-300"
                      style={{ width: `${overallPct}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-forest-800 dark:text-forest-300">
                    {overallPct}%
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsDark((d) => !d)}
                  aria-label="Toggle Dark Mode"
                  className="p-2 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700 transition"
                >
                  <svg className="w-4 h-4 hidden dark:block text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" />
                  </svg>
                  <svg className="w-4 h-4 block dark:hidden text-stone-700" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* 5 PRIMARY SECTIONS BAR INSIDE MACROECONOMICS */}
          <div className="border-t border-stone-200/80 dark:border-stone-800 bg-stone-50/80 dark:bg-stone-950/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center gap-2 overflow-x-auto">
              {macroPrimarySections.map((sec) => {
                const active = macroSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => openMacroSection(sec.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                      active
                        ? 'bg-forest-700 text-white shadow-xs'
                        : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-forest-600'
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

          {/* Reading Progress Bar */}
          <div className="h-0.5 w-full bg-stone-200 dark:bg-stone-800">
            <div
              className="h-full bg-blue-600 transition-all duration-150"
              style={{ width: `${scrollPct}%` }}
            />
          </div>
        </header>

        {/* Mobile Slide-Over Table of Contents */}
        {mobileTocOpen && (
          <div className="fixed inset-0 z-50">
            <div
              onClick={() => setMobileTocOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            />
            <aside className="relative w-80 max-w-[85vw] h-full bg-white dark:bg-[#141a18] p-5 overflow-y-auto shadow-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-stone-800">
                  <span className="font-bold text-forest-800 dark:text-forest-200">
                    Chapter Contents (Ch 1–5)
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileTocOpen(false)}
                    className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800"
                  >
                    ✕
                  </button>
                </div>
                <nav className="mt-4 space-y-1 text-sm">
                  {renderTocGroups(() => setMobileTocOpen(false))}
                </nav>
              </div>
              <div className="pt-4 border-t border-stone-200 dark:border-stone-800 text-xs text-stone-500">
                Progress saved automatically on this device.
              </div>
            </aside>
          </div>
        )}

        {/* MACRO SECTIONS 02–05 */}
        {macroSection !== 'learn' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
            {macroSection === 'question-bank' && (
              <UnifiedQuestionBankSection
                book="macro"
                bookmarkedIds={globalBookmarkedIds}
                onToggleBookmark={toggleGlobalBookmark}
              />
            )}

            {macroSection === 'practical' && (
              <UnifiedPracticalSection
                book="macro"
                bookmarkedIds={globalBookmarkedIds}
                onToggleBookmark={toggleGlobalBookmark}
              />
            )}

            {macroSection === 'revision' && (
              <UnifiedQuickRevisionSection
                book="macro"
                bookmarkedIds={globalBookmarkedIds}
                onToggleBookmark={toggleGlobalBookmark}
              />
            )}

            {macroSection === 'mock-tests' && (
              <UnifiedMockTestEngine
                book="macro"
                performances={performances}
                onRecordPerformance={recordPerformance}
                onJumpToWeakChapter={jumpToWeakChapter}
              />
            )}
          </div>
        )}

        {/* MACRO SECTION 01: LEARN (COMPLETE EXISTING TEXTBOOK KEPT MOUNTED IN DOM) */}
        <div className={macroSection === 'learn' ? 'block' : 'hidden'}>
          {/* HERO / HOMEPAGE SECTION */}
          <section id="top" className="border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-[#141a18]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
              <div className="max-w-5xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-50 dark:bg-forest-950 border border-forest-200 dark:border-forest-800 text-forest-800 dark:text-forest-200 text-xs font-semibold tracking-wide uppercase mb-5">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                  CBSE Class 12 Economics • Introductory Macroeconomics (2026–27)
                </div>
                <h1 className="editorial-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal dark:text-white tracking-tight leading-[1.12]">
                  Class 12 Macroeconomics
                </h1>
                <p className="mt-3 text-lg sm:text-xl font-medium text-forest-700 dark:text-forest-400">
                  Complete CBSE Board Examination Notes — Understand Economics. Master Your Exams.
                </p>
                <p className="mt-4 text-base sm:text-lg text-stone-600 dark:text-stone-300 leading-relaxed max-w-4xl">
                  A complete, self-contained CBSE Class 12 Introductory Macroeconomics digital textbook covering <strong>Chapter 1: National Income</strong>, <strong>Chapter 2: Determination of Income &amp; Employment</strong>, <strong>Chapter 3: Government Budget</strong>, <strong>Chapter 4: Open Economy Macroeconomics</strong>, and <strong>Chapter 5: Money and Banking</strong>.
                </p>

                {/* Chapter Selection & Progress Cards (Ch 1–5 preserved) */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
                  <a
                    href="#section-1"
                    className="group p-5 rounded-2xl bg-paper dark:bg-stone-900 border-2 border-forest-600/40 hover:border-forest-600 transition shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-lg bg-forest-100 dark:bg-forest-950 text-forest-800 dark:text-forest-300 text-xs font-bold">
                        UNIT 1 • CHAPTER 1
                      </span>
                      <span className="text-xs font-bold text-forest-700 dark:text-forest-400">
                        {chapterCounts[1].done}/{chapterCounts[1].total} Completed
                      </span>
                    </div>
                    <h2 className="editorial-heading text-xl font-bold text-charcoal dark:text-white mt-2 group-hover:text-forest-700 dark:group-hover:text-forest-300">
                      National Income and Related Aggregates
                    </h2>
                    <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
                      Circular Flow, 20 Basic Concepts, 8 Aggregates, 3 Methods, Real vs. Nominal GDP, 15 Solved Numericals &amp; Exam Corner.
                    </p>
                  </a>

                  <a
                    href="#ch2-sec-1"
                    className="group p-5 rounded-2xl bg-paper dark:bg-stone-900 border-2 border-sky-600/40 hover:border-sky-600 transition shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-lg bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 text-xs font-bold">
                        UNIT 3 • CHAPTER 2 (NOTES INTEGRATED)
                      </span>
                      <span className="text-xs font-bold text-sky-700 dark:text-sky-400">
                        {chapterCounts[2].done}/{chapterCounts[2].total} Completed
                      </span>
                    </div>
                    <h2 className="editorial-heading text-xl font-bold text-charcoal dark:text-white mt-2 group-hover:text-sky-700 dark:group-hover:text-sky-300">
                      Determination of Income and Employment
                    </h2>
                    <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
                      AD &amp; Components, Consumption/Saving Functions, MPC/APC/MPS/APS, Multiplier Mechanism, AD–AS &amp; S–I Equilibrium, Inflationary &amp; Deflationary Gaps.
                    </p>
                  </a>

                  <a
                    href="#chapter-3-home"
                    className="group p-5 rounded-2xl bg-paper dark:bg-stone-900 border-2 border-indigo-600/40 hover:border-indigo-600 transition shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 text-xs font-bold">
                        UNIT 4 • CHAPTER 3
                      </span>
                      <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                        {chapterCounts[3].done}/{chapterCounts[3].total} Completed
                      </span>
                    </div>
                    <h2 className="editorial-heading text-xl font-bold text-charcoal dark:text-white mt-2 group-hover:text-indigo-700 dark:group-hover:text-indigo-300">
                      Government Budget and the Economy
                    </h2>
                    <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
                      Budget Objectives, Revenue vs. Capital Receipts &amp; Expenditure, Direct/Indirect Taxes, Deficits (Revenue, Fiscal, Primary) &amp; Numerical Masterclass.
                    </p>
                  </a>

                  <a
                    href="#chapter-4-home"
                    className="group p-5 rounded-2xl bg-white dark:bg-stone-900 border-2 border-blue-600/50 hover:border-blue-600 transition shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 text-xs font-bold">
                        UNIT 5 • CHAPTER 4
                      </span>
                      <span className="text-xs font-bold text-blue-700 dark:text-blue-400">
                        {chapterCounts[4].done}/{chapterCounts[4].total} Completed
                      </span>
                    </div>
                    <h2 className="editorial-heading text-xl font-bold text-charcoal dark:text-white mt-2 group-hover:text-blue-700 dark:group-hover:text-blue-300">
                      Open Economy Macroeconomics
                    </h2>
                    <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
                      BOP (Current vs Capital Account), BOT vs BOP, Autonomous/Accommodating Items, Forex Demand/Supply, Equilibrium, Appreciation/Depreciation, Exchange Regimes &amp; 135+ Practice Items.
                    </p>
                  </a>

                  <a
                    href="#chapter-5-home"
                    className="group p-5 rounded-2xl bg-white dark:bg-stone-900 border-2 border-cyan-600/50 hover:border-cyan-600 transition shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-lg bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 text-xs font-bold">
                        UNIT 2 • CHAPTER 5
                      </span>
                      <span className="text-xs font-bold text-cyan-700 dark:text-cyan-400">
                        {chapterCounts[5].done}/{chapterCounts[5].total} Completed
                      </span>
                    </div>
                    <h2 className="editorial-heading text-xl font-bold text-charcoal dark:text-white mt-2 group-hover:text-cyan-700 dark:group-hover:text-cyan-300">
                      Money and Banking
                    </h2>
                    <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
                      Barter &amp; Functions of Money, M1 Money Supply, Commercial Banks &amp; Credit Creation (1/CRR Simulator), RBI 5 Functions, Quantitative/Qualitative Controls &amp; 135+ Practice Items.
                    </p>
                  </a>
                </div>

                {/* Key Chapter Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mt-6">
                  <div className="p-3.5 rounded-2xl bg-paper dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
                    <div className="text-xs font-semibold text-stone-500 uppercase">Chapters</div>
                    <div className="text-lg font-bold text-forest-800 dark:text-forest-300 mt-0.5">
                      Ch 1 – Ch 5
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-paper dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
                    <div className="text-xs font-semibold text-stone-500 uppercase">Core Modules</div>
                    <div className="text-lg font-bold text-forest-800 dark:text-forest-300 mt-0.5">
                      {totalModules} Sections
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-paper dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
                    <div className="text-xs font-semibold text-stone-500 uppercase">Formula Bank</div>
                    <div className="text-lg font-bold text-forest-800 dark:text-forest-300 mt-0.5">
                      48+ Formulas
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-paper dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
                    <div className="text-xs font-semibold text-stone-500 uppercase">Diagrams</div>
                    <div className="text-lg font-bold text-forest-800 dark:text-forest-300 mt-0.5">
                      29 Visuals
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-paper dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
                    <div className="text-xs font-semibold text-stone-500 uppercase">Numericals</div>
                    <div className="text-lg font-bold text-forest-800 dark:text-forest-300 mt-0.5">
                      44+ Solved
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-paper dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
                    <div className="text-xs font-semibold text-stone-500 uppercase">Practice Bank</div>
                    <div className="text-lg font-bold text-forest-800 dark:text-forest-300 mt-0.5">
                      270+ Ch 4 &amp; 5 Qs
                    </div>
                  </div>
                </div>

                {/* Primary Action Buttons */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#section-1"
                    onClick={startStudySession}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-forest-700 hover:bg-forest-800 text-white font-semibold text-sm shadow-md hover:shadow-lg transition"
                  >
                    <span>Ch 1: National Income</span>
                  </a>
                  <a
                    href="#ch2-sec-1"
                    onClick={startStudySession}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-sky-700 hover:bg-sky-800 text-white font-semibold text-sm shadow-md hover:shadow-lg transition"
                  >
                    <span>Ch 2: Income &amp; Employment</span>
                  </a>
                  <a
                    href="#chapter-3-home"
                    onClick={startStudySession}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-indigo-700 hover:bg-indigo-800 text-white font-semibold text-sm shadow-md hover:shadow-lg transition"
                  >
                    <span>Ch 3: Government Budget</span>
                  </a>
                  <a
                    href="#chapter-4-home"
                    onClick={startStudySession}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm shadow-md hover:shadow-lg transition"
                  >
                    <span>Ch 4: Open Economy</span>
                  </a>
                  <a
                    href="#chapter-5-home"
                    onClick={startStudySession}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-cyan-700 hover:bg-cyan-800 text-white font-semibold text-sm shadow-md hover:shadow-lg transition"
                  >
                    <span>Ch 5: Money &amp; Banking</span>
                  </a>
                  <a
                    href="#unified-formula-hub"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-forest-50 dark:bg-forest-950 hover:bg-forest-100 dark:hover:bg-forest-900 text-forest-800 dark:text-forest-200 border border-forest-200 dark:border-forest-800 font-semibold text-sm transition"
                  >
                    Formula Library
                  </a>
                  <a
                    href="#important-diagrams-gallery"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 font-semibold text-sm transition"
                  >
                    Diagrams Gallery
                  </a>
                  <a
                    href="#quick-revision-hub"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-800 font-semibold text-sm transition"
                  >
                    Quick Revision
                  </a>
                </div>
              </div>

              {/* Complete Syllabus Roadmap & Progress Tracker */}
              <div className="mt-12 pt-10 border-t border-stone-200 dark:border-stone-800">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                  <div>
                    <h2 className="editorial-heading text-2xl font-bold text-charcoal dark:text-white">
                      Complete 5-Chapter Syllabus Roadmap &amp; Progress Tracker
                    </h2>
                    <p className="text-sm text-stone-600 dark:text-stone-400">
                      Click any module to jump directly. Mark topics complete or bookmark key sections for last-minute revision.
                    </p>
                  </div>
                  <div className="text-sm font-semibold text-forest-700 dark:text-forest-400">
                    Overall Progress: <span>{doneCount}</span> / {totalModules} Modules (
                    <span>{overallPct}%</span>)
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                  {ALL_MODULES.map((mod) => {
                    const isDone = completedSections.has(mod.id);
                    const isBm = bookmarkedSections.has(mod.id);
                    const badgeColor =
                      mod.ch === 1
                        ? 'text-forest-700 dark:text-forest-400'
                        : mod.ch === 2
                        ? 'text-sky-700 dark:text-sky-400'
                        : mod.ch === 3
                        ? 'text-indigo-700 dark:text-indigo-400'
                        : mod.ch === 4
                        ? 'text-blue-700 dark:text-blue-400'
                        : 'text-cyan-700 dark:text-cyan-400';

                    return (
                      <a
                        key={mod.id}
                        href={`#${mod.id}`}
                        className={`group p-4 rounded-2xl border ${
                          isDone
                            ? 'border-emerald-400 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/20'
                            : 'border-stone-200 dark:border-stone-800 bg-paper dark:bg-stone-900'
                        } hover:border-forest-600 transition flex items-start justify-between gap-2`}
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-mono font-bold ${badgeColor}`}>
                              {mod.num}
                            </span>
                            <span className="text-[11px] px-2 py-0.5 rounded-full bg-stone-200/70 dark:bg-stone-800 text-stone-600 dark:text-stone-400">
                              {mod.time}
                            </span>
                            {isBm && (
                              <span className="text-amber-500 text-xs" title="Bookmarked">
                                ★
                              </span>
                            )}
                          </div>
                          <div className="font-semibold text-sm text-charcoal dark:text-white group-hover:text-forest-700 dark:group-hover:text-forest-300 mt-1">
                            {mod.title}
                          </div>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5 ${
                            isDone
                              ? 'bg-emerald-600 text-white'
                              : 'border border-stone-300 dark:border-stone-600 text-transparent'
                          }`}
                        >
                          ✓
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* MAIN CONTENT SHELL WITH STICKY DESKTOP SIDEBAR */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col lg:flex-row gap-10 items-start">
              {/* Desktop Sticky Table of Contents Sidebar */}
              <aside className="hidden lg:block w-72 shrink-0 sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2">
                <div className="bg-white dark:bg-[#141a18] rounded-2xl border border-stone-200 dark:border-stone-800 p-4 shadow-xs">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-stone-200 dark:border-stone-800">
                    <span className="text-xs font-bold uppercase tracking-wider text-forest-800 dark:text-forest-300">
                      Table of Contents
                    </span>
                    <button
                      type="button"
                      onClick={handleResetProgress}
                      className={`text-[11px] font-semibold transition ${
                        confirmReset ? 'text-red-600' : 'text-stone-400 hover:text-red-600'
                      }`}
                    >
                      {confirmReset ? 'Confirm?' : 'Reset'}
                    </button>
                  </div>
                  <nav className="space-y-1 text-sm">{renderTocGroups()}</nav>
                </div>
              </aside>

              {/* Main Textbook Content Column */}
              <main id="textbook-content" className="flex-1 min-w-0 space-y-16">
                {/* EXISTING CHAPTERS 1, 2, AND 3 — COMPLETELY UNCHANGED */}
                <LegacyChapters123
                  completedSections={completedSections}
                  bookmarkedSections={bookmarkedSections}
                  onToggleComplete={toggleComplete}
                  onToggleBookmark={toggleBookmark}
                  showToast={showToast}
                />

                {/* NEW CHAPTER 4: OPEN ECONOMY MACROECONOMICS */}
                <Chapter4View
                  modules={CH4_MODULES}
                  completedSections={completedSections}
                  bookmarkedSections={bookmarkedSections}
                  onToggleComplete={toggleComplete}
                  onToggleBookmark={toggleBookmark}
                  showToast={showToast}
                  prevChapterTargetId="ch3-sec-7"
                  nextChapterTargetId="chapter-5-home"
                />

                {/* NEW CHAPTER 5: MONEY AND BANKING */}
                <Chapter5View
                  modules={CH5_MODULES}
                  completedSections={completedSections}
                  bookmarkedSections={bookmarkedSections}
                  onToggleComplete={toggleComplete}
                  onToggleBookmark={toggleBookmark}
                  showToast={showToast}
                  prevChapterTargetId="ch4-sec-7"
                />
              </main>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-white dark:bg-[#141a18] border-t border-stone-200 dark:border-stone-800 py-10 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-stone-500 dark:text-stone-400">
            <div>
              <span className="font-bold text-forest-900 dark:text-forest-200">
                MACRO MASTER
              </span>{' '}
              — CBSE Class 12 Introductory Macroeconomics (Chapters 1–5 · 2026–27 Session).
            </div>
            <div className="text-xs">
              Aligned with NCERT Introductory Macroeconomics • Built for structured board preparation.
            </div>
          </div>
        </footer>

      </div>

      {/* Global Back to Top Button */}
      {showBackToTop && (
        <button
          id="back-to-top"
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to Top"
          className="fixed bottom-5 left-5 z-40 p-3 rounded-2xl bg-forest-700 hover:bg-forest-800 text-white shadow-lg transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}
    </>
  );
}
