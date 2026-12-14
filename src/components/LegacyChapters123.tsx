import React, { memo, useEffect, useRef } from 'react';
import { LEGACY_CHAPTERS_123_HTML } from '../legacy/chapters123Html';
import { initLegacyChapters123 } from '../legacy/legacyRuntime';

interface LegacyChapters123Props {
  completedSections: Set<string>;
  bookmarkedSections: Set<string>;
  onToggleComplete: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  showToast: (msg: string) => void;
}

const StaticLegacyHtmlContainer = memo(() => {
  return (
    <div
      id="legacy-chapters-123-container"
      className="space-y-16"
      dangerouslySetInnerHTML={{ __html: LEGACY_CHAPTERS_123_HTML }}
    />
  );
});

StaticLegacyHtmlContainer.displayName = 'StaticLegacyHtmlContainer';

export const LegacyChapters123: React.FC<LegacyChapters123Props> = ({
  completedSections,
  bookmarkedSections,
  onToggleComplete,
  onToggleBookmark,
  showToast,
}) => {
  const initializedRef = useRef(false);
  const callbacksRef = useRef({ onToggleComplete, onToggleBookmark, showToast });
  callbacksRef.current = { onToggleComplete, onToggleBookmark, showToast };

  useEffect(() => {
    if (!initializedRef.current) {
      initializedRef.current = true;
      initLegacyChapters123({
        onToggleComplete: (id) => callbacksRef.current.onToggleComplete(id),
        onToggleBookmark: (id) => callbacksRef.current.onToggleBookmark(id),
        showToast: (msg) => callbacksRef.current.showToast(msg),
      });
    }
  }, []);

  // Sync completion and bookmark button states inside Chapters 1-3 DOM
  useEffect(() => {
    const completeBtns = document.querySelectorAll<HTMLButtonElement>(
      '#legacy-chapters-123-container [data-complete-btn]'
    );
    completeBtns.forEach((btn) => {
      const id = btn.getAttribute('data-complete-btn');
      if (!id) return;
      const isDone = completedSections.has(id);
      if (isDone) {
        btn.textContent = '✓ Completed';
        btn.className =
          'px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold shadow-xs transition';
      } else {
        btn.textContent = 'Mark as Completed';
        btn.className =
          'px-4 py-2 rounded-xl border border-stone-300 dark:border-stone-700 text-xs font-semibold hover:bg-forest-50 dark:hover:bg-forest-950 transition';
      }
    });

    const bookmarkBtns = document.querySelectorAll<HTMLButtonElement>(
      '#legacy-chapters-123-container [data-bookmark-btn]'
    );
    bookmarkBtns.forEach((btn) => {
      const id = btn.getAttribute('data-bookmark-btn');
      if (!id) return;
      const isBm = bookmarkedSections.has(id);
      btn.textContent = isBm ? '★ Bookmarked' : '☆ Bookmark';
      btn.className = isBm
        ? 'px-3 py-2 rounded-xl bg-amber-100 dark:bg-amber-950/60 border border-amber-400 text-amber-900 dark:text-amber-200 text-xs font-semibold transition'
        : 'px-3 py-2 rounded-xl border border-stone-300 dark:border-stone-700 text-xs font-semibold hover:bg-amber-50 dark:hover:bg-amber-950/40 transition';
    });
  }, [completedSections, bookmarkedSections]);

  return <StaticLegacyHtmlContainer />;
};
