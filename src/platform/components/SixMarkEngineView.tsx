import React, { useMemo, useState } from 'react';
import { Award, Bookmark, CheckCircle2, Eye, EyeOff, Search } from 'lucide-react';
import { BookId, BookmarkEntry, SixMarkAnswer } from '../types';

interface SixMarkEngineViewProps {
  book: BookId;
  answers: SixMarkAnswer[];
  bookmarkedIds?: Set<string>;
  onToggleBookmark?: (entry: BookmarkEntry) => void;
}

export const SixMarkEngineView: React.FC<SixMarkEngineViewProps> = ({
  book,
  answers,
  bookmarkedIds,
  onToggleBookmark,
}) => {
  const [chapterFilter, setChapterFilter] = useState<'all' | number>('all');
  const [search, setSearch] = useState('');
  const [practiceHidden, setPracticeHidden] = useState<Set<string>>(new Set());

  const chapters = useMemo(() => {
    const map = new Map<number, string>();
    answers.forEach((a) => map.set(a.chapterNum, a.chapterTitle));
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [answers]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return answers.filter((a) => {
      if (chapterFilter !== 'all' && a.chapterNum !== chapterFilter) return false;
      if (!q) return true;
      return (
        a.question.toLowerCase().includes(q) ||
        a.topic.toLowerCase().includes(q) ||
        a.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [answers, chapterFilter, search]);

  const toggleHide = (id: string) => {
    setPracticeHidden((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
              <Award className="w-4 h-4" />
              <span>CBSE Six-Mark Master Answer Engine</span>
            </div>
            <h2 className="editorial-heading text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white mt-0.5">
              {book === 'macro'
                ? 'Macroeconomics 6-Mark Master Answers'
                : 'Indian Economic Development 6-Mark Master Answers'}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1">
              Structured 10-step CBSE examination format: Direct Intro → Definition → Numbered Points → Reasoning → Formula/Table → Example → Conclusion. (Practice library for board mastery; no guarantee of exact exam questions.)
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setPracticeHidden(new Set(filtered.map((f) => f.id)))}
              className="px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800 text-xs font-semibold text-stone-700 dark:text-stone-300"
            >
              Self-Test Mode (Hide All)
            </button>
            <button
              type="button"
              onClick={() => setPracticeHidden(new Set())}
              className="px-3 py-1.5 rounded-xl bg-indigo-700 text-white text-xs font-semibold"
            >
              Reveal All Models
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search 6-mark questions or keywords..."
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
            <option value="all">All Chapters ({answers.length} Model Answers)</option>
            {chapters.map(([num, title]) => (
              <option key={num} value={num}>
                Chapter {num}: {title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Answer Writing Blueprint Card */}
      <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 text-xs sm:text-sm text-indigo-950 dark:text-indigo-200">
        <strong>CBSE 6-Mark Writing Format:</strong> Write a 2-line Direct Intro &amp; Definition (1M) → 4–5 Numbered Sub-headings with underlined Keywords &amp; Economic Reasoning (3.5M) → Formula/Schedule/Diagram or Table where applicable (1M) → 1-line Conclusion (0.5M).
      </div>

      <div className="space-y-6">
        {filtered.length === 0 ? (
          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 p-8 text-center space-y-3">
            <div className="text-sm font-semibold text-stone-700 dark:text-stone-300">
              No 6-mark model answers match your search or chapter filter.
            </div>
            <button
              type="button"
              onClick={() => {
                setChapterFilter('all');
                setSearch('');
              }}
              className="px-4 py-2 rounded-xl bg-indigo-700 text-white text-xs font-bold hover:bg-indigo-800 transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filtered.map((item) => {
          const isHidden = practiceHidden.has(item.id);
          const isBm = bookmarkedIds?.has(item.id) ?? false;

          return (
            <article
              key={item.id}
              className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
                    <span className="px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300">
                      6 MARKS • CH {item.chapterNum}
                    </span>
                    <span className="text-stone-500 dark:text-stone-400">
                      {item.chapterTitle} — {item.topic}
                    </span>
                  </div>
                  <h3 className="editorial-heading text-lg sm:text-xl font-bold text-stone-900 dark:text-white mt-2">
                    {item.question}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {onToggleBookmark && (
                    <button
                      type="button"
                      onClick={() =>
                        onToggleBookmark({
                          id: item.id,
                          book: item.book,
                          kind: 'six-mark',
                          title: item.question,
                          subtitle: `6M Master • Ch ${item.chapterNum}`,
                          chapterNum: item.chapterNum,
                        })
                      }
                      className={`p-2 rounded-xl border transition ${
                        isBm
                          ? 'bg-amber-50 border-amber-300 text-amber-600'
                          : 'border-stone-200 dark:border-stone-700 text-stone-400 hover:text-amber-500'
                      }`}
                      aria-label="Bookmark 6-mark answer"
                    >
                      <Bookmark className={`w-4 h-4 ${isBm ? 'fill-amber-500' : ''}`} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleHide(item.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 text-xs font-semibold text-indigo-700 dark:text-indigo-300"
                  >
                    {isHidden ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span>{isHidden ? 'Show Full Model Answer' : 'Hide Answer'}</span>
                  </button>
                </div>
              </div>

              {!isHidden && (
                <div className="space-y-4 pt-3 border-t border-stone-100 dark:border-stone-800">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-3.5 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">
                        Direct Introduction
                      </div>
                      <p className="text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
                        {item.directIntro}
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
                        Prescribed Definition
                      </div>
                      <p className="text-sm text-stone-800 dark:text-stone-200 leading-relaxed font-medium">
                        {item.definition}
                      </p>
                    </div>
                  </div>

                  {/* Numbered Main Points */}
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                      Numbered Main Points &amp; Explanations
                    </div>
                    {item.numberedPoints.map((pt, pIdx) => (
                      <div
                        key={pIdx}
                        className="p-3.5 rounded-xl bg-stone-50/80 dark:bg-stone-950/70 border border-stone-200 dark:border-stone-800"
                      >
                        <div className="text-sm font-bold text-stone-900 dark:text-white">
                          {pt.heading}
                        </div>
                        <p className="text-sm text-stone-700 dark:text-stone-300 mt-1 leading-relaxed">
                          {pt.explanation}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Formula & Economic Reasoning */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-3.5 rounded-xl bg-sky-50/60 dark:bg-sky-950/20 border border-sky-200 dark:border-sky-900">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300 mb-1">
                        Economic Reasoning
                      </div>
                      <p className="text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
                        {item.economicReasoning}
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
                        Real-World / Numerical Example
                      </div>
                      <p className="text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
                        {item.example}
                      </p>
                    </div>
                  </div>

                  {item.formula && (
                    <div className="p-3.5 rounded-xl bg-stone-900 text-emerald-300 font-mono text-xs sm:text-sm">
                      Formula: {item.formula}
                    </div>
                  )}

                  {item.diagramOrTable && (
                    <div className="rounded-xl border border-stone-200 dark:border-stone-800 overflow-hidden">
                      <div className="px-4 py-2 bg-stone-100 dark:bg-stone-800 text-xs font-bold uppercase tracking-wider text-stone-800 dark:text-stone-200">
                        {item.diagramOrTableTitle || 'Supporting Table'}
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm tabular-nums">
                          <thead className="bg-stone-50 dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800">
                            <tr>
                              {item.diagramOrTable.headers.map((h, i) => (
                                <th key={i} className="px-4 py-2 font-bold">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                            {item.diagramOrTable.rows.map((r, rIdx) => (
                              <tr key={rIdx}>
                                {r.map((cell, cIdx) => (
                                  <td key={cIdx} className="px-4 py-2">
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

                  <div className="p-3.5 rounded-xl bg-indigo-900 text-indigo-50 text-sm">
                    <strong className="text-indigo-200">Conclusion: </strong>
                    {item.conclusion}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="inline-flex items-center gap-1 font-bold text-stone-600 dark:text-stone-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      Must-Include Keywords:
                    </span>
                    {item.keywords.map((kw, kIdx) => (
                      <span
                        key={kIdx}
                        className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </article>
          );
        })
        )}
      </div>
    </div>
  );
};
