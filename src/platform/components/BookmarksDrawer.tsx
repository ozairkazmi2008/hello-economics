import React, { useState } from 'react';
import { Bookmark, ExternalLink, Trash2, X } from 'lucide-react';
import { BookId, BookmarkEntry } from '../types';

interface BookmarksDrawerProps {
  open: boolean;
  onClose: () => void;
  globalBookmarks: BookmarkEntry[];
  onRemoveGlobalBookmark: (entry: BookmarkEntry) => void;
  legacyMacroBookmarks: { id: string; num: string; title: string; ch: number }[];
  onRemoveLegacyMacroBookmark: (sectionId: string) => void;
  onJumpToBookmark: (book: BookId, kind: BookmarkEntry['kind'] | 'legacy-topic', targetId?: string, chapterNum?: number) => void;
}

export const BookmarksDrawer: React.FC<BookmarksDrawerProps> = ({
  open,
  onClose,
  globalBookmarks,
  onRemoveGlobalBookmark,
  legacyMacroBookmarks,
  onRemoveLegacyMacroBookmark,
  onJumpToBookmark,
}) => {
  const [filterBook, setFilterBook] = useState<'all' | BookId>('all');

  if (!open) return null;

  const filteredGlobal = globalBookmarks.filter((b) =>
    filterBook === 'all' ? true : b.book === filterBook
  );
  const showLegacy = filterBook === 'all' || filterBook === 'macro';
  const totalCount =
    filteredGlobal.length + (showLegacy ? legacyMacroBookmarks.length : 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-xs"
      />
      <aside className="relative w-full max-w-md h-full bg-white dark:bg-[#141a18] border-l border-stone-200 dark:border-stone-800 shadow-2xl flex flex-col z-10">
        <div className="p-5 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-amber-500 fill-current" />
            <div>
              <h2 className="font-bold text-base text-stone-900 dark:text-white leading-tight">
                Saved Bookmarks
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Topics, Definitions, Formulas, Diagrams &amp; 6M Answers
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Bookmarks"
            className="p-2 rounded-xl text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-3 border-b border-stone-200 dark:border-stone-800 flex items-center gap-2">
          {(['all', 'macro', 'ied'] as const).map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setFilterBook(b)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                filterBook === b
                  ? 'bg-forest-700 text-white'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300'
              }`}
            >
              {b === 'all' ? 'All Books' : b === 'macro' ? 'Macroeconomics' : 'Indian Eco. Dev.'}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {totalCount === 0 ? (
            <div className="p-6 rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 text-center space-y-1.5">
              <div className="text-sm font-semibold text-stone-700 dark:text-stone-300">
                No bookmarks saved yet
              </div>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Click the star or bookmark icon on any topic, 6-mark answer, formula, diagram, or question to save it for last-minute revision.
              </p>
            </div>
          ) : (
            <>
              {showLegacy &&
                legacyMacroBookmarks.map((m) => (
                  <div
                    key={`legacy-${m.id}`}
                    className="p-3.5 rounded-2xl bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-forest-700 dark:text-forest-400">
                        <span>Macroeconomics</span>
                        <span>•</span>
                        <span>Ch {m.ch} Topic ({m.num})</span>
                      </div>
                      <div className="text-sm font-semibold text-stone-900 dark:text-white mt-0.5">
                        {m.title}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          onJumpToBookmark('macro', 'legacy-topic', m.id, m.ch);
                          onClose();
                        }}
                        title="Open Topic"
                        className="p-1.5 rounded-lg bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-forest-700 dark:text-forest-300 hover:border-forest-600"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveLegacyMacroBookmark(m.id)}
                        title="Remove Bookmark"
                        className="p-1.5 rounded-lg bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-400 hover:text-red-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}

              {filteredGlobal.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider">
                      <span
                        className={
                          item.book === 'macro'
                            ? 'text-forest-700 dark:text-forest-400'
                            : 'text-teal-700 dark:text-teal-400'
                        }
                      >
                        {item.book === 'macro' ? 'Macroeconomics' : 'Indian Eco. Dev.'}
                      </span>
                      <span className="text-stone-400">•</span>
                      <span className="text-stone-500 dark:text-stone-400">{item.kind}</span>
                    </div>
                    <div className="text-sm font-semibold text-stone-900 dark:text-white mt-0.5 line-clamp-2">
                      {item.title}
                    </div>
                    <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                      {item.subtitle}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        onJumpToBookmark(item.book, item.kind, item.id, item.chapterNum);
                        onClose();
                      }}
                      title="Open Section"
                      className="p-1.5 rounded-lg bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-forest-700 dark:text-forest-300 hover:border-forest-600"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveGlobalBookmark(item)}
                      title="Remove Bookmark"
                      className="p-1.5 rounded-lg bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-400 hover:text-red-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </aside>
    </div>
  );
};
