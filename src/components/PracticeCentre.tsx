import React, { useState } from 'react';
import { ChapterPracticeBank } from '../types/textbook';

interface PracticeCentreProps {
  chapterNumber: 4 | 5;
  chapterTitle: string;
  bank: ChapterPracticeBank;
  accentColor?: 'blue' | 'teal';
}

type PracticeTab =
  | 'mcq'
  | 'tf'
  | 'fill'
  | 'ar'
  | 'short'
  | 'long'
  | 'case';

const AR_OPTIONS = [
  'Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).',
  'Both Assertion (A) and Reason (R) are true, but Reason (R) is NOT the correct explanation of Assertion (A).',
  'Assertion (A) is true, but Reason (R) is false.',
  'Assertion (A) is false, but Reason (R) is true.',
];

export const PracticeCentre: React.FC<PracticeCentreProps> = ({
  chapterNumber,
  chapterTitle,
  bank,
  accentColor = 'blue',
}) => {
  const [activeTab, setActiveTab] = useState<PracticeTab>('mcq');
  const [mcqPage, setMcqPage] = useState(0);

  // Objective attempt states
  const [mcqAnswers, setMcqAnswers] = useState<Record<number, number>>({});
  const [tfAnswers, setTfAnswers] = useState<Record<number, boolean>>({});
  const [fillInputs, setFillInputs] = useState<Record<number, string>>({});
  const [fillChecked, setFillChecked] = useState<Record<number, boolean>>({});
  const [arAnswers, setArAnswers] = useState<Record<number, number>>({});

  // Subjective & Case-Based attempt states (must attempt before reveal)
  const [shortDrafts, setShortDrafts] = useState<Record<number, string>>({});
  const [shortRevealed, setShortRevealed] = useState<Record<number, boolean>>({});
  const [longDrafts, setLongDrafts] = useState<Record<number, string>>({});
  const [longRevealed, setLongRevealed] = useState<Record<number, boolean>>({});
  const [caseDrafts, setCaseDrafts] = useState<Record<string, string>>({});
  const [caseRevealed, setCaseRevealed] = useState<Record<string, boolean>>({});

  const normalizeText = (s: string) =>
    s
      .toLowerCase()
      .trim()
      .replace(/[₹$.,'’"-]/g, ' ')
      .replace(/\s+/g, ' ');

  const isFillCorrect = (qId: number, accepted: string[]) => {
    const user = normalizeText(fillInputs[qId] || '');
    if (!user) return false;
    return accepted.some((ans) => normalizeText(ans) === user);
  };

  // Score calculations
  const mcqScore = bank.mcqs.reduce(
    (acc, q) => (mcqAnswers[q.id] === q.correct ? acc + 1 : acc),
    0
  );
  const tfScore = bank.trueFalse.reduce(
    (acc, q) => (tfAnswers[q.id] === q.correct ? acc + 1 : acc),
    0
  );
  const fillScore = bank.fillBlanks.reduce(
    (acc, q) => (fillChecked[q.id] && isFillCorrect(q.id, q.answers) ? acc + 1 : acc),
    0
  );
  const arScore = bank.assertionReason.reduce(
    (acc, q) => (arAnswers[q.id] === q.correct ? acc + 1 : acc),
    0
  );

  const resetActiveTab = () => {
    if (activeTab === 'mcq') {
      setMcqAnswers({});
      setMcqPage(0);
    } else if (activeTab === 'tf') {
      setTfAnswers({});
    } else if (activeTab === 'fill') {
      setFillInputs({});
      setFillChecked({});
    } else if (activeTab === 'ar') {
      setArAnswers({});
    } else if (activeTab === 'short') {
      setShortDrafts({});
      setShortRevealed({});
    } else if (activeTab === 'long') {
      setLongDrafts({});
      setLongRevealed({});
    } else if (activeTab === 'case') {
      setCaseDrafts({});
      setCaseRevealed({});
    }
  };

  const primaryBtn =
    accentColor === 'blue'
      ? 'bg-blue-700 hover:bg-blue-800 text-white'
      : 'bg-sky-700 hover:bg-sky-800 text-white';

  const tabActive =
    accentColor === 'blue'
      ? 'bg-blue-700 text-white shadow-xs'
      : 'bg-sky-700 text-white shadow-xs';

  const tabs: { key: PracticeTab; label: string; count: number }[] = [
    { key: 'mcq', label: 'MCQs', count: bank.mcqs.length },
    { key: 'tf', label: 'True / False', count: bank.trueFalse.length },
    { key: 'fill', label: 'Fill in Blanks', count: bank.fillBlanks.length },
    { key: 'ar', label: 'Assertion-Reason', count: bank.assertionReason.length },
    { key: 'short', label: 'Short Answer', count: bank.shortAnswers.length },
    { key: 'long', label: 'Long Answer', count: bank.longAnswers.length },
    { key: 'case', label: 'Case-Based', count: bank.caseStudies.length },
  ];

  const pageSize = 10;
  const totalMcqPages = Math.ceil(bank.mcqs.length / pageSize);
  const visibleMcqs = bank.mcqs.slice(mcqPage * pageSize, (mcqPage + 1) * pageSize);

  return (
    <div className="space-y-6">
      {/* Header & Scoreboard */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-blue-50/70 dark:bg-slate-900 border border-blue-200 dark:border-slate-700">
        <div>
          <h3 className="editorial-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Chapter {chapterNumber} Practice Centre — {chapterTitle}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
            Answers stay hidden until you submit an attempt. Attempt questions first for authentic board exam practice.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold tabular-nums">
          <span className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-blue-200 dark:border-slate-700 text-blue-900 dark:text-blue-200">
            MCQ: {mcqScore}/{bank.mcqs.length}
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-blue-200 dark:border-slate-700 text-blue-900 dark:text-blue-200">
            T/F: {tfScore}/{bank.trueFalse.length}
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-blue-200 dark:border-slate-700 text-blue-900 dark:text-blue-200">
            Blanks: {fillScore}/{bank.fillBlanks.length}
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-blue-200 dark:border-slate-700 text-blue-900 dark:text-blue-200">
            A/R: {arScore}/{bank.assertionReason.length}
          </span>
          <button
            type="button"
            onClick={resetActiveTab}
            className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
          >
            Retry Current Section
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setActiveTab(t.key)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
              activeTab === t.key
                ? tabActive
                : 'text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800'
            }`}
          >
            {t.label} ({t.count})
          </button>
        ))}
      </div>

      {/* 1. MCQs (40) */}
      {activeTab === 'mcq' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-600 dark:text-slate-400 font-medium">
              Showing Questions {mcqPage * pageSize + 1}–{Math.min((mcqPage + 1) * pageSize, bank.mcqs.length)} of {bank.mcqs.length} (Attempted: {Object.keys(mcqAnswers).length}/{bank.mcqs.length})
            </span>
            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalMcqPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setMcqPage(idx)}
                  className={`px-3 py-1 rounded-lg font-semibold border transition ${
                    mcqPage === idx
                      ? 'bg-blue-700 text-white border-blue-700'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-800'
                  }`}
                >
                  Set {idx + 1}
                </button>
              ))}
            </div>
          </div>

          {visibleMcqs.map((item) => {
            const chosen = mcqAnswers[item.id];
            const isAttempted = chosen !== undefined;
            return (
              <div
                key={item.id}
                className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                <p className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white">
                  <span className="font-mono text-blue-700 dark:text-blue-400 mr-2">Q{item.id}.</span>
                  {item.q}
                </p>
                <div className="grid sm:grid-cols-2 gap-2.5 mt-3">
                  {item.options.map((opt, oIdx) => {
                    let style =
                      'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 hover:bg-blue-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200';
                    if (isAttempted) {
                      if (oIdx === item.correct) {
                        style =
                          'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold';
                      } else if (oIdx === chosen && chosen !== item.correct) {
                        style =
                          'border-red-500 bg-red-50 dark:bg-red-950/50 text-red-900 dark:text-red-200';
                      }
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() =>
                          setMcqAnswers((prev) => ({ ...prev, [item.id]: oIdx }))
                        }
                        className={`text-left p-3 rounded-xl border text-xs sm:text-sm transition ${style}`}
                      >
                        <span className="font-bold mr-1.5">
                          {String.fromCharCode(65 + oIdx)}.
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {isAttempted && (
                  <div
                    className={`mt-3 p-3 rounded-xl text-xs sm:text-sm ${
                      chosen === item.correct
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
                        : 'bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-200 border border-amber-200 dark:border-amber-800'
                    }`}
                  >
                    <strong>
                      {chosen === item.correct ? 'Correct Answer.' : 'Incorrect Attempt.'}
                    </strong>{' '}
                    {item.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 2. True / False (20) */}
      {activeTab === 'tf' && (
        <div className="space-y-3">
          {bank.trueFalse.map((item) => {
            const chosen = tfAnswers[item.id];
            const isAttempted = chosen !== undefined;
            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white">
                    <span className="font-mono text-blue-700 dark:text-blue-400 mr-2 font-bold">
                      {item.id}.
                    </span>
                    {item.statement}
                  </p>
                  <div className="flex items-center gap-2 shrink-0">
                    {[true, false].map((val) => {
                      let btnClass =
                        'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-blue-50';
                      if (isAttempted) {
                        if (val === item.correct) {
                          btnClass = 'border-emerald-600 bg-emerald-600 text-white';
                        } else if (val === chosen && chosen !== item.correct) {
                          btnClass = 'border-red-600 bg-red-600 text-white';
                        }
                      }
                      return (
                        <button
                          key={String(val)}
                          type="button"
                          onClick={() =>
                            setTfAnswers((prev) => ({ ...prev, [item.id]: val }))
                          }
                          className={`px-4 py-1.5 rounded-lg border text-xs font-bold transition ${btnClass}`}
                        >
                          {val ? 'True' : 'False'}
                        </button>
                      );
                    })}
                  </div>
                </div>
                {isAttempted && (
                  <div
                    className={`mt-3 p-2.5 rounded-xl text-xs ${
                      chosen === item.correct
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                        : 'bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-200'
                    }`}
                  >
                    <strong>
                      {chosen === item.correct ? 'Correct!' : `Incorrect (Answer: ${item.correct ? 'True' : 'False'}).`}
                    </strong>{' '}
                    {item.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 3. Fill in the Blanks (20) */}
      {activeTab === 'fill' && (
        <div className="space-y-3">
          {bank.fillBlanks.map((item) => {
            const checked = fillChecked[item.id];
            const val = fillInputs[item.id] || '';
            const correct = checked && isFillCorrect(item.id, item.answers);
            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white">
                  <span className="font-mono text-blue-700 dark:text-blue-400 mr-2 font-bold">
                    {item.id}.
                  </span>
                  {item.prompt}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={val}
                    onChange={(e) =>
                      setFillInputs((prev) => ({ ...prev, [item.id]: e.target.value }))
                    }
                    placeholder="Type your answer first..."
                    className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white w-64 max-w-full focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  <button
                    type="button"
                    disabled={!val.trim()}
                    onClick={() =>
                      setFillChecked((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                      val.trim()
                        ? primaryBtn
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    Check Answer
                  </button>
                </div>
                {checked && (
                  <div
                    className={`mt-3 p-3 rounded-xl text-xs sm:text-sm ${
                      correct
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
                        : 'bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-200 border border-amber-200 dark:border-amber-800'
                    }`}
                  >
                    <strong>
                      {correct
                        ? 'Correct!'
                        : `Expected Answer: ${item.displayAnswer}.`}
                    </strong>{' '}
                    {item.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 4. Assertion-Reason (15) */}
      {activeTab === 'ar' && (
        <div className="space-y-4">
          {bank.assertionReason.map((item) => {
            const chosen = arAnswers[item.id];
            const isAttempted = chosen !== undefined;
            return (
              <div
                key={item.id}
                className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                <div className="space-y-1.5 text-sm text-slate-900 dark:text-white">
                  <p>
                    <span className="font-mono text-blue-700 dark:text-blue-400 font-bold mr-2">
                      Q{item.id}.
                    </span>
                    <strong>Assertion (A):</strong> {item.assertion}
                  </p>
                  <p>
                    <strong>Reason (R):</strong> {item.reason}
                  </p>
                </div>
                <div className="grid gap-2 mt-3">
                  {AR_OPTIONS.map((opt, oIdx) => {
                    let style =
                      'border-slate-200 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300';
                    if (isAttempted) {
                      if (oIdx === item.correct) {
                        style =
                          'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold';
                      } else if (oIdx === chosen && chosen !== item.correct) {
                        style =
                          'border-red-500 bg-red-50 dark:bg-red-950/50 text-red-900 dark:text-red-200';
                      }
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() =>
                          setArAnswers((prev) => ({ ...prev, [item.id]: oIdx }))
                        }
                        className={`text-left p-2.5 rounded-xl border text-xs sm:text-sm transition ${style}`}
                      >
                        <span className="font-bold mr-1.5">
                          ({String.fromCharCode(65 + oIdx)})
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {isAttempted && (
                  <div
                    className={`mt-3 p-3 rounded-xl text-xs sm:text-sm ${
                      chosen === item.correct
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                        : 'bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-200'
                    }`}
                  >
                    <strong>
                      {chosen === item.correct ? 'Correct!' : 'Incorrect.'}
                    </strong>{' '}
                    {item.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 5. Short-Answer Questions (15) */}
      {activeTab === 'short' && (
        <div className="space-y-4">
          {bank.shortAnswers.map((item) => {
            const draft = shortDrafts[item.id] || '';
            const revealed = !!shortRevealed[item.id];
            const canReveal = draft.trim().length >= 5;
            return (
              <div
                key={item.id}
                className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                    Short Question {item.id} · {item.marks}
                  </span>
                </div>
                <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                  {item.q}
                </p>
                <textarea
                  rows={2}
                  value={draft}
                  onChange={(e) =>
                    setShortDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                  }
                  placeholder="Write your attempt or key points here before checking the CBSE model answer..."
                  className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <button
                    type="button"
                    disabled={!canReveal && !revealed}
                    onClick={() =>
                      setShortRevealed((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                      canReveal || revealed
                        ? primaryBtn
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    {revealed ? 'Hide Model Answer' : 'Check Model Answer'}
                  </button>
                  {!canReveal && !revealed && (
                    <span className="text-[11px] text-slate-500">
                      Write at least a brief attempt (5+ characters) to unlock the answer.
                    </span>
                  )}
                </div>
                {revealed && (
                  <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-slate-800 border border-blue-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-200 whitespace-pre-line">
                    <strong className="text-blue-900 dark:text-blue-300 block mb-1">
                      CBSE Model Answer:
                    </strong>
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 6. Long-Answer Questions (15) */}
      {activeTab === 'long' && (
        <div className="space-y-4">
          {bank.longAnswers.map((item) => {
            const draft = longDrafts[item.id] || '';
            const revealed = !!longRevealed[item.id];
            const canReveal = draft.trim().length >= 8;
            return (
              <div
                key={item.id}
                className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Long Question {item.id} · {item.marks}
                </span>
                <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                  {item.q}
                </p>
                <textarea
                  rows={3}
                  value={draft}
                  onChange={(e) =>
                    setLongDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                  }
                  placeholder="Outline your headings, definitions, and points before revealing the structured answer..."
                  className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <button
                    type="button"
                    disabled={!canReveal && !revealed}
                    onClick={() =>
                      setLongRevealed((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                      canReveal || revealed
                        ? primaryBtn
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    {revealed ? 'Hide Model Answer' : 'Check Model Answer'}
                  </button>
                  {!canReveal && !revealed && (
                    <span className="text-[11px] text-slate-500">
                      Type your outline (8+ characters) to unlock the structured board answer.
                    </span>
                  )}
                </div>
                {revealed && (
                  <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-slate-800 border border-blue-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                    <strong className="text-blue-900 dark:text-blue-300 block mb-1">
                      Structured CBSE Answer:
                    </strong>
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 7. Case-Based Question Sets (10) */}
      {activeTab === 'case' && (
        <div className="space-y-6">
          {bank.caseStudies.map((cs) => (
            <div
              key={cs.id}
              className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Case Study {cs.id}
                </span>
                <h4 className="editorial-heading text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                  {cs.title}
                </h4>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
                “{cs.passage}”
              </div>
              <div className="space-y-3">
                {cs.questions.map((sub, sIdx) => {
                  const key = `${cs.id}-${sIdx}`;
                  const draft = caseDrafts[key] || '';
                  const revealed = !!caseRevealed[key];
                  const canReveal = draft.trim().length >= 3;
                  return (
                    <div
                      key={key}
                      className="p-3.5 rounded-xl bg-slate-50/50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-2"
                    >
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {sub.label} {sub.q}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <input
                          type="text"
                          value={draft}
                          onChange={(e) =>
                            setCaseDrafts((prev) => ({ ...prev, [key]: e.target.value }))
                          }
                          placeholder="Enter your answer before revealing..."
                          className="flex-1 min-w-[200px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                        <button
                          type="button"
                          disabled={!canReveal && !revealed}
                          onClick={() =>
                            setCaseRevealed((prev) => ({ ...prev, [key]: !prev[key] }))
                          }
                          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                            canReveal || revealed
                              ? primaryBtn
                              : 'bg-slate-200 dark:bg-slate-800 text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          {revealed ? 'Hide Answer' : 'Check Answer'}
                        </button>
                      </div>
                      {revealed && (
                        <div className="p-3 rounded-lg bg-blue-50 dark:bg-slate-900 border border-blue-200 dark:border-slate-700 text-xs sm:text-sm space-y-1">
                          <div>
                            <strong className="text-emerald-700 dark:text-emerald-400">
                              Answer:
                            </strong>{' '}
                            {sub.answer}
                          </div>
                          <div className="text-slate-600 dark:text-slate-300">
                            <strong>Explanation:</strong> {sub.explanation}
                          </div>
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
