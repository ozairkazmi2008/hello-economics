import React, { useMemo, useState } from 'react';
import { ChapterModule } from '../../types/textbook';
import { PracticeCentre } from '../../components/PracticeCentre';
import {
  CreditCreationFlowDiagram,
  FunctionsOfMoneyDiagram,
  IndianBankingSystemDiagram,
  MonetaryPolicyTransmissionDiagram,
  MoneySupplyM1Diagram,
} from './Ch5Diagrams';
import {
  CH5_BOARD_QUESTIONS,
  CH5_FORMULAS,
  CH5_GLOSSARY,
  CH5_NUMERICALS,
  CH5_REVISION_30MIN,
  CH5_UNDERSTAND_FROM_ZERO,
} from './ch5ConceptsData';
import { CH5_PRACTICE_BANK } from './ch5PracticeData';

interface Chapter5ViewProps {
  modules: ChapterModule[];
  completedSections: Set<string>;
  bookmarkedSections: Set<string>;
  onToggleComplete: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  showToast: (msg: string) => void;
  prevChapterTargetId: string;
}

export const Chapter5View: React.FC<Chapter5ViewProps> = ({
  modules,
  completedSections,
  bookmarkedSections,
  onToggleComplete,
  onToggleBookmark,
  showToast,
  prevChapterTargetId,
}) => {
  // Interactive Credit Creation Simulator
  const [simDeposit, setSimDeposit] = useState<number>(1000);
  const [simCrrPct, setSimCrrPct] = useState<number>(20);

  const simCrrDec = simCrrPct / 100;
  const simMultiplier = 1 / simCrrDec;
  const simTotalDeposits = simDeposit * simMultiplier;
  const simTotalLoans = simTotalDeposits - simDeposit;

  const simRounds = useMemo(() => {
    const rows: { round: string; deposit: number; reserve: number; loan: number }[] = [];
    let current = simDeposit;
    for (let i = 1; i <= 4; i++) {
      const reserve = current * simCrrDec;
      const loan = current - reserve;
      rows.push({
        round: `Round ${i}`,
        deposit: current,
        reserve,
        loan,
      });
      current = loan;
    }
    return rows;
  }, [simDeposit, simCrrDec]);

  // Interactive Numerical Self-Check (M1 & Multiplier)
  const [m1C, setM1C] = useState('');
  const [m1Dd, setM1Dd] = useState('');
  const [m1Od, setM1Od] = useState('');
  const [m1UserAns, setM1UserAns] = useState('');
  const [m1Checked, setM1Checked] = useState(false);

  // Understand from zero open accordion
  const [openUfz, setOpenUfz] = useState<string>('ufz-ch5-1');

  // Glossary filter
  const [glossaryFilter, setGlossaryFilter] = useState('');

  // Board Question reveal
  const [revealedBoardQs, setRevealedBoardQs] = useState<Record<number, boolean>>({});
  const [boardDrafts, setBoardDrafts] = useState<Record<number, string>>({});

  // Numerical step toggle
  const [openSteps, setOpenSteps] = useState<Record<string, boolean>>({ 'ch5-num-1': true });

  const filteredGlossary = useMemo(() => {
    const q = glossaryFilter.trim().toLowerCase();
    const sorted = [...CH5_GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));
    if (!q) return sorted;
    return sorted.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.definition.toLowerCase().includes(q) ||
        g.simpleExplanation.toLowerCase().includes(q)
    );
  }, [glossaryFilter]);

  const copyFormula = (text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast('Formula copied to clipboard!');
  };

  const renderSectionHeader = (modId: string, label: string, title: string) => {
    const isDone = completedSections.has(modId);
    const isBm = bookmarkedSections.has(modId);
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-blue-100 dark:border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
            {label}
          </span>
          <h2 className="editorial-heading text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            {title}
          </h2>
        </div>
        <div className="flex items-center gap-2 no-print">
          <button
            type="button"
            onClick={() => onToggleBookmark(modId)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold transition ${
              isBm
                ? 'bg-amber-100 dark:bg-amber-950/60 border border-amber-400 text-amber-900 dark:text-amber-200'
                : 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-amber-50 dark:hover:bg-amber-950/40'
            }`}
          >
            {isBm ? '★ Bookmarked' : '☆ Bookmark'}
          </button>
          <button
            type="button"
            onClick={() => onToggleComplete(modId)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
              isDone
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-sky-50 dark:hover:bg-slate-800'
            }`}
          >
            {isDone ? '✓ Completed' : 'Mark as Completed'}
          </button>
        </div>
      </div>
    );
  };

  const renderPrevNext = (idx: number) => {
    const prevHref = idx === 0 ? `#${prevChapterTargetId}` : `#${modules[idx - 1].id}`;
    const prevLabel =
      idx === 0 ? '← Back to Chapter 4' : `← Previous: ${modules[idx - 1].title}`;
    const isLast = idx === modules.length - 1;
    const nextHref = isLast ? '#top' : `#${modules[idx + 1].id}`;
    const nextLabel = isLast
      ? 'Back to Syllabus Home ↑'
      : `Next: ${modules[idx + 1].title} →`;

    return (
      <div className="mt-8 pt-5 border-t border-blue-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 no-print">
        <a
          href={prevHref}
          className="px-4 py-2 rounded-xl border border-sky-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-sky-800 dark:text-sky-300 hover:bg-sky-50 dark:hover:bg-slate-800 transition"
        >
          {prevLabel}
        </a>
        <a
          href={nextHref}
          className="px-4 py-2 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-xs sm:text-sm font-semibold transition shadow-xs"
        >
          {nextLabel}
        </a>
      </div>
    );
  };

  const ch5CompletedCount = modules.filter((m) => completedSections.has(m.id)).length;

  return (
    <div className="space-y-16">
      {/* =================================================================== */}
      {/* CHAPTER 5 BANNER                                                    */}
      {/* =================================================================== */}
      <div
        id="chapter-5-home"
        className="scroll-mt-24 rounded-3xl bg-gradient-to-br from-sky-900 via-blue-900 to-slate-900 text-white p-6 sm:p-10 shadow-md border border-sky-700"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold uppercase tracking-wider">
            UNIT 2 • CHAPTER 5 • MONEY AND BANKING
          </span>
          <span className="text-xs font-bold bg-white/15 px-3 py-1 rounded-full">
            {ch5CompletedCount}/{modules.length} Modules Completed
          </span>
        </div>
        <h2 className="editorial-heading text-3xl sm:text-4xl font-bold mt-4">
          Chapter 5: Money and Banking
        </h2>
        <p className="mt-2 text-sm sm:text-base text-sky-100 max-w-3xl leading-relaxed">
          Complete CBSE Class 12 (2026–27) digital textbook covering Barter Limitations, NCERT Functions of Money, Money Supply (M1 = C + DD + OD), Commercial Banks &amp; Credit Creation from Zero, Central Bank (RBI) 5 Core Functions, Quantitative &amp; Qualitative Credit Control, Monetary Policy, solved numericals, 135+ practice items, and a 30-minute revision sheet.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {modules.map((m) => (
            <a
              key={m.id}
              href={`#${m.id}`}
              className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition border border-white/15"
            >
              {m.num} {m.title}
            </a>
          ))}
        </div>
      </div>

      {/* =================================================================== */}
      {/* 5.01: INTRODUCTION TO MONEY, BARTER & FUNCTIONS OF MONEY            */}
      {/* =================================================================== */}
      <article
        id="ch5-sec-1"
        className="scroll-mt-24 bg-white dark:bg-[#141a18] rounded-3xl border border-blue-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-xs"
      >
        {renderSectionHeader(
          'ch5-sec-1',
          'Module 5.01 • Money & Its Functions',
          'Barter System, Evolution & Functions of Money'
        )}

        <div className="space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">
          {/* Barter & Evolution */}
          <div className="grid md:grid-cols-2 gap-5">
            <div className="p-5 rounded-2xl bg-sky-50/70 dark:bg-slate-900 border border-sky-200 dark:border-slate-700 space-y-2">
              <h3 className="font-bold text-lg text-sky-900 dark:text-sky-300">
                1. Barter System (C–C Economy) &amp; Its 4 Drawbacks
              </h3>
              <p className="text-sm">
                <strong>Barter exchange</strong> means direct exchange of goods for goods without using money (Commodity-for-Commodity economy).
              </p>
              <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
                <li><strong>Lack of Double Coincidence of Wants:</strong> Both parties must simultaneously want what the other has.</li>
                <li><strong>Lack of Common Measure of Value:</strong> Hard to fix exchange ratios between wheat, shoes, milk, and cloth.</li>
                <li><strong>Difficulty in Store of Value:</strong> Perishable goods spoil; storing bulky cattle/grain is costly.</li>
                <li><strong>Lack of Standard of Deferred Payments:</strong> Repaying loans in commodities later causes quality disputes.</li>
              </ul>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-3">
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                2. Evolution &amp; Definition of Money
              </h3>
              <p className="text-xs sm:text-sm">
                <strong>Evolution Stages:</strong> Commodity Money (shells/grain) → Metallic Coins (gold/silver) → Paper Currency → Bank Money (cheques/demand deposits) → Digital Money (UPI/NEFT).
              </p>
              <div className="blue-formula-box p-4 rounded-xl text-xs sm:text-sm">
                <strong>Textbook Definition:</strong> “Money is anything which is generally accepted as a medium of exchange, measure of value, store of value, and standard of deferred payments.”
              </div>
              <p className="text-xs">
                <strong>Why Needed:</strong> Money eliminates barter friction, encourages specialization, speeds up trade, and enables modern banking and credit markets.
              </p>
            </div>
          </div>

          {/* Functions of Money Diagram */}
          <FunctionsOfMoneyDiagram />

          {/* 4 NCERT Functions Detail */}
          <div className="grid md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-slate-900 border border-blue-200 dark:border-slate-700 space-y-1.5">
              <span className="text-[11px] font-bold uppercase text-blue-700 dark:text-blue-400">Primary Function 1</span>
              <h4 className="font-bold text-base text-slate-900 dark:text-white">Medium of Exchange</h4>
              <p><strong>Definition:</strong> Money serves as the universally accepted intermediary in buying and selling.</p>
              <p><strong>Example:</strong> A tailor earns ₹5,000 for stitching clothes and buys rice directly from a grocer.</p>
              <p><strong>Exam Wording:</strong> Separates the acts of sale and purchase, eliminating the need for double coincidence of wants.</p>
            </div>
            <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-slate-900 border border-blue-200 dark:border-slate-700 space-y-1.5">
              <span className="text-[11px] font-bold uppercase text-blue-700 dark:text-blue-400">Primary Function 2</span>
              <h4 className="font-bold text-base text-slate-900 dark:text-white">Measure of Value (Unit of Account)</h4>
              <p><strong>Definition:</strong> Money acts as a standard yardstick in which prices of all goods/services are expressed.</p>
              <p><strong>Example:</strong> Pen = ₹20, Notebook = ₹80, Bicycle = ₹8,000 (easy comparison).</p>
              <p><strong>Exam Wording:</strong> Enables National Income accounting and comparison of relative values across goods.</p>
            </div>
            <div className="p-4 rounded-2xl bg-teal-50/60 dark:bg-slate-900 border border-teal-200 dark:border-slate-700 space-y-1.5">
              <span className="text-[11px] font-bold uppercase text-teal-700 dark:text-teal-400">Secondary Function 1</span>
              <h4 className="font-bold text-base text-slate-900 dark:text-white">Store of Value</h4>
              <p><strong>Definition:</strong> Money acts as a convenient asset to hold purchasing power from the present into the future.</p>
              <p><strong>Example:</strong> Saving ₹10,000 monthly in a bank account for future college fees.</p>
              <p><strong>Exam Wording:</strong> Unlike perishable goods, money is compact, liquid, and retains general acceptability over time.</p>
            </div>
            <div className="p-4 rounded-2xl bg-teal-50/60 dark:bg-slate-900 border border-teal-200 dark:border-slate-700 space-y-1.5">
              <span className="text-[11px] font-bold uppercase text-teal-700 dark:text-teal-400">Secondary Function 2</span>
              <h4 className="font-bold text-base text-slate-900 dark:text-white">Standard of Deferred Payments</h4>
              <p><strong>Definition:</strong> Money acts as a standard unit for future contractual payments, salaries, and loans.</p>
              <p><strong>Example:</strong> Taking a ₹5 lakh education loan today and repaying in fixed Rupee EMIs.</p>
              <p><strong>Exam Wording:</strong> Promotes borrowing, lending, and capital formation because monetary values stay broadly uniform.</p>
            </div>
          </div>
        </div>

        {renderPrevNext(0)}
      </article>

      {/* =================================================================== */}
      {/* 5.02: MONEY SUPPLY (M1) & COMMERCIAL BANKS                          */}
      {/* =================================================================== */}
      <article
        id="ch5-sec-2"
        className="scroll-mt-24 bg-white dark:bg-[#141a18] rounded-3xl border border-blue-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-xs"
      >
        {renderSectionHeader(
          'ch5-sec-2',
          'Module 5.02 • Money Supply & Commercial Banks',
          'Money Supply (M1) & Functions of Commercial Banks'
        )}

        <div className="space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">
          {/* Money Supply M1 */}
          <div className="space-y-4">
            <div className="blue-formula-box p-5 rounded-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                Stock Concept • NCERT Prescribed Measure
              </span>
              <h3 className="font-bold text-xl text-slate-900 dark:text-white mt-1">
                Money Supply: M1 = C + DD + OD
              </h3>
              <p className="text-sm mt-1">
                <strong>Money Supply</strong> is the total stock of money held by the <strong>public</strong> (households and firms—excluding the Government and Banking System) at a specific point of time.
              </p>
            </div>
            <MoneySupplyM1Diagram />
            <p className="text-xs text-slate-500 dark:text-slate-400 italic">
              Note: Per the NCERT Class 12 Macroeconomics curriculum, M1 (= C + DD + OD) is the core prescribed measure for board examinations and numerical problems.
            </p>
          </div>

          {/* Commercial Banks */}
          <div className="space-y-4">
            <h3 className="editorial-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Commercial Banks &amp; Their Two Primary Functions
            </h3>
            <p className="text-sm sm:text-base">
              A <strong>Commercial Bank</strong> (such as SBI, HDFC, ICICI, PNB) is a profit-oriented financial intermediary that bridges savers and borrowers, mobilizing household savings into productive business investment.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-2xl bg-sky-50/70 dark:bg-slate-900 border border-sky-200 dark:border-slate-700">
                <strong className="text-sky-900 dark:text-sky-300">1. Accepting Deposits</strong>
                <p className="text-xs sm:text-sm mt-1">
                  Banks accept <strong>Demand Deposits</strong> (Savings &amp; Current accounts) and <strong>Time Deposits</strong> (Fixed &amp; Recurring deposits) from the public.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-sky-50/70 dark:bg-slate-900 border border-sky-200 dark:border-slate-700">
                <strong className="text-sky-900 dark:text-sky-300">2. Advancing Loans</strong>
                <p className="text-xs sm:text-sm mt-1">
                  After keeping statutory reserves, banks lend money via Cash Credit, Demand Loans, Overdrafts, and Term Loans at higher interest rates than deposit rates (interest spread = bank profit).
                </p>
              </div>
            </div>

            {/* Demand vs Time Deposits Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse rounded-2xl overflow-hidden border border-blue-200 dark:border-slate-700">
                <thead>
                  <tr className="bg-sky-800 text-white text-left">
                    <th className="p-3.5 font-semibold">Basis</th>
                    <th className="p-3.5 font-semibold">Demand Deposits</th>
                    <th className="p-3.5 font-semibold">Time Deposits</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blue-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  <tr>
                    <td className="p-3.5 font-semibold">Withdrawal</td>
                    <td className="p-3.5">Payable on demand via cheque, ATM, or UPI anytime.</td>
                    <td className="p-3.5">Payable only after expiry of a fixed maturity tenure.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold">Cheque Facility</td>
                    <td className="p-3.5">Yes (chequable deposits).</td>
                    <td className="p-3.5">No cheque facility allowed.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold">Interest Rate</td>
                    <td className="p-3.5">Low interest (Savings) or zero interest (Current).</td>
                    <td className="p-3.5">Higher interest rate (Fixed Deposits).</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold">Inclusion in M1</td>
                    <td className="p-3.5 font-semibold text-emerald-700 dark:text-emerald-400">Included in M1 (as DD).</td>
                    <td className="p-3.5 font-semibold text-red-700 dark:text-red-400">Excluded from M1.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {renderPrevNext(1)}
      </article>

      {/* =================================================================== */}
      {/* 5.03: CREDIT CREATION BY COMMERCIAL BANKS (FROM ZERO + SIMULATOR)   */}
      {/* =================================================================== */}
      <article
        id="ch5-sec-3"
        className="scroll-mt-24 bg-white dark:bg-[#141a18] rounded-3xl border border-blue-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-xs"
      >
        {renderSectionHeader(
          'ch5-sec-3',
          'Module 5.03 • High-Weightage 6-Mark Topic',
          'Credit Creation by Commercial Banks & Money Multiplier'
        )}

        <div className="space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">
          <div className="p-5 rounded-2xl bg-sky-50/70 dark:bg-slate-900 border border-sky-200 dark:border-slate-700 space-y-2 text-sm">
            <h3 className="font-bold text-lg text-sky-900 dark:text-sky-300">
              How Banks Create Credit (Starting From Zero)
            </h3>
            <p>
              Commercial banks cannot print paper currency, yet they are major creators of money supply (Demand Deposits). Two facts make this possible:
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm">
              <li><strong>Fractional Reserve Banking:</strong> Not all depositors withdraw cash on the same day, so banks need to hold only a legally fixed fraction called <strong>Cash Reserve Ratio (CRR)</strong>.</li>
              <li><strong>Loan-to-Deposit Loop:</strong> When a bank sanctions a loan, it opens a deposit account (Secondary Deposit) for the borrower. When spent, that money goes into another customer’s bank account as a fresh deposit, enabling a new round of lending!</li>
            </ol>
          </div>

          <CreditCreationFlowDiagram />

          {/* Interactive Credit Creation Simulator */}
          <div className="p-5 sm:p-6 rounded-2xl bg-blue-50/70 dark:bg-slate-900 border border-blue-200 dark:border-slate-700 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Interactive Credit Creation &amp; Multiplier Table
                </span>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                  Adjust Initial Deposit &amp; CRR to Watch Credit Multiply Live
                </h3>
              </div>
              <div className="font-mono text-sm font-bold px-3 py-1.5 rounded-xl bg-blue-700 text-white">
                Multiplier (1 / {simCrrDec.toFixed(2)}) = {simMultiplier.toFixed(2)}×
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 no-print">
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-blue-100 dark:border-slate-700">
                <label className="text-xs font-bold block mb-1">
                  Initial Primary Deposit: ₹{simDeposit.toLocaleString('en-IN')}
                </label>
                <input
                  type="range"
                  min={500}
                  max={5000}
                  step={500}
                  value={simDeposit}
                  onChange={(e) => setSimDeposit(Number(e.target.value))}
                  className="w-full accent-blue-700"
                />
              </div>
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-blue-100 dark:border-slate-700">
                <label className="text-xs font-bold block mb-1">
                  Cash Reserve Ratio (CRR): {simCrrPct}% ({simCrrDec.toFixed(2)} decimal)
                </label>
                <input
                  type="range"
                  min={10}
                  max={50}
                  step={5}
                  value={simCrrPct}
                  onChange={(e) => setSimCrrPct(Number(e.target.value))}
                  className="w-full accent-blue-700"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm border-collapse rounded-xl overflow-hidden border border-blue-200 dark:border-slate-700">
                <thead>
                  <tr className="bg-blue-700 text-white text-left">
                    <th className="p-3">Round</th>
                    <th className="p-3">Deposits (₹)</th>
                    <th className="p-3">Required Reserve @ {simCrrPct}% (₹)</th>
                    <th className="p-3">Loan Given / Excess Reserve (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blue-100 dark:divide-slate-800 bg-white dark:bg-slate-900 font-mono">
                  {simRounds.map((r) => (
                    <tr key={r.round}>
                      <td className="p-3 font-sans font-semibold">{r.round}</td>
                      <td className="p-3">₹{r.deposit.toFixed(1)}</td>
                      <td className="p-3 text-amber-700 dark:text-amber-300">₹{r.reserve.toFixed(1)}</td>
                      <td className="p-3 text-emerald-700 dark:text-emerald-400">₹{r.loan.toFixed(1)}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className="p-3 font-sans italic text-slate-500">...further rounds...</td>
                    <td className="p-3 italic text-slate-500">...</td>
                    <td className="p-3 italic text-slate-500">...</td>
                    <td className="p-3 italic text-slate-500">...</td>
                  </tr>
                  <tr className="bg-emerald-50 dark:bg-emerald-950/40 font-bold text-slate-900 dark:text-white">
                    <td className="p-3 font-sans">TOTAL (All Rounds)</td>
                    <td className="p-3 text-blue-800 dark:text-blue-300">₹{simTotalDeposits.toFixed(1)}</td>
                    <td className="p-3">₹{simDeposit.toFixed(1)}</td>
                    <td className="p-3 text-emerald-700 dark:text-emerald-400">₹{simTotalLoans.toFixed(1)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-blue-100 dark:border-slate-700 text-xs sm:text-sm">
              <strong>Key Assumptions of Credit Creation:</strong> (1) All commercial banks act as one integrated banking system; (2) Zero cash leakage—every payment made by borrowers returns to bank accounts; (3) Banks lend out 100% of excess reserves immediately.
            </div>
          </div>
        </div>

        {renderPrevNext(2)}
      </article>

      {/* =================================================================== */}
      {/* 5.04: CENTRAL BANK (RBI) FUNCTIONS & COMPARISON WITH COMMERCIAL     */}
      {/* =================================================================== */}
      <article
        id="ch5-sec-4"
        className="scroll-mt-24 bg-white dark:bg-[#141a18] rounded-3xl border border-blue-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-xs"
      >
        {renderSectionHeader(
          'ch5-sec-4',
          'Module 5.04 • Apex Monetary Authority',
          'Central Bank (RBI) — 5 Core Functions & Comparisons'
        )}

        <div className="space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">
          <IndianBankingSystemDiagram />

          <div className="grid md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-2xl border border-blue-200 dark:border-slate-700 bg-blue-50/40 dark:bg-slate-900 space-y-1">
              <h4 className="font-bold text-base text-blue-900 dark:text-blue-300">
                1. Bank of Issue (Currency Authority)
              </h4>
              <p><strong>How it works:</strong> RBI enjoys the legal monopoly to issue currency notes (₹2 and above; ₹1 notes &amp; coins are issued by Ministry of Finance).</p>
              <p><strong>Exam Value:</strong> Guarantees uniform notes, public confidence, and direct control over currency supply.</p>
            </div>
            <div className="p-4 rounded-2xl border border-blue-200 dark:border-slate-700 bg-blue-50/40 dark:bg-slate-900 space-y-1">
              <h4 className="font-bold text-base text-blue-900 dark:text-blue-300">
                2. Banker to the Government
              </h4>
              <p><strong>How it works:</strong> Acts as <em>Banker</em> (holds govt accounts, collects taxes, makes payments), <em>Agent</em> (manages public debt &amp; bond auctions), and <em>Financial Advisor</em>.</p>
              <p><strong>Example:</strong> RBI auctioning Government of India dated securities.</p>
            </div>
            <div className="p-4 rounded-2xl border border-blue-200 dark:border-slate-700 bg-blue-50/40 dark:bg-slate-900 space-y-1">
              <h4 className="font-bold text-base text-blue-900 dark:text-blue-300">
                3. Banker’s Bank and Supervisor
              </h4>
              <p><strong>How it works:</strong> Holds CRR cash reserves of commercial banks, acts as Clearing House to settle inter-bank claims, and supervises bank licensing &amp; audits.</p>
              <p><strong>Example:</strong> RBI regulating capital norms of scheduled banks.</p>
            </div>
            <div className="p-4 rounded-2xl border border-blue-200 dark:border-slate-700 bg-blue-50/40 dark:bg-slate-900 space-y-1">
              <h4 className="font-bold text-base text-blue-900 dark:text-blue-300">
                4. Lender of Last Resort
              </h4>
              <p><strong>How it works:</strong> Provides emergency liquidity against eligible securities to solvent commercial banks facing sudden deposit withdrawals when no other lender steps up.</p>
              <p><strong>Exam Value:</strong> Prevents bank runs and protects depositor confidence.</p>
            </div>
            <div className="p-4 rounded-2xl border border-sky-300 dark:border-slate-700 bg-sky-50/70 dark:bg-slate-900 space-y-1 md:col-span-2">
              <h4 className="font-bold text-base text-sky-900 dark:text-sky-300">
                5. Controller of Credit and Money Supply
              </h4>
              <p>
                RBI regulates commercial bank credit creation using <strong>Quantitative</strong> (Repo, Bank Rate, Reverse Repo, OMO, CRR, SLR) and <strong>Qualitative</strong> (Margin Requirement, Moral Suasion, Selective Credit Control) instruments to maintain price stability and growth.
              </p>
            </div>
          </div>

          {/* Central Bank vs Commercial Bank Table */}
          <div>
            <h3 className="editorial-heading text-xl font-bold text-slate-900 dark:text-white mb-3">
              Central Bank (RBI) vs. Commercial Banks
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse rounded-2xl overflow-hidden border border-blue-200 dark:border-slate-700">
                <thead>
                  <tr className="bg-blue-800 text-white text-left">
                    <th className="p-3.5 font-semibold">Basis</th>
                    <th className="p-3.5 font-semibold">Central Bank (RBI)</th>
                    <th className="p-3.5 font-semibold">Commercial Banks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blue-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  <tr>
                    <td className="p-3.5 font-semibold">Status</td>
                    <td className="p-3.5">Apex monetary institution regulating the entire system.</td>
                    <td className="p-3.5">Operates under rules set by the Central Bank.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold">Primary Objective</td>
                    <td className="p-3.5">Public interest, price stability, and economic growth.</td>
                    <td className="p-3.5">Profit maximization via interest rate spread.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold">Note Issue</td>
                    <td className="p-3.5">Sole monopoly of issuing currency notes.</td>
                    <td className="p-3.5">Cannot print notes; creates only deposit credit.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold">Customer Base</td>
                    <td className="p-3.5">Deals with Government and Commercial Banks.</td>
                    <td className="p-3.5">Deals directly with households and business firms.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold">Role in Credit</td>
                    <td className="p-3.5">Controls overall volume and direction of credit.</td>
                    <td className="p-3.5">Creates credit through lending operations.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {renderPrevNext(3)}
      </article>

      {/* =================================================================== */}
      {/* 5.05: MONETARY POLICY & CREDIT CONTROL INSTRUMENTS                  */}
      {/* =================================================================== */}
      <article
        id="ch5-sec-5"
        className="scroll-mt-24 bg-white dark:bg-[#141a18] rounded-3xl border border-blue-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-xs"
      >
        {renderSectionHeader(
          'ch5-sec-5',
          'Module 5.05 • Credit Control & Stabilization',
          'Quantitative & Qualitative Credit Control + Monetary Policy'
        )}

        <div className="space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">
          {/* Quantitative Instruments Table */}
          <div>
            <h3 className="editorial-heading text-xl sm:text-2xl font-bold text-blue-900 dark:text-blue-300 mb-3">
              A. Quantitative Instruments (Control Total Volume of Credit)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm border-collapse rounded-2xl overflow-hidden border border-blue-200 dark:border-slate-700">
                <thead>
                  <tr className="bg-blue-700 text-white text-left">
                    <th className="p-3 font-semibold">Instrument</th>
                    <th className="p-3 font-semibold">Meaning</th>
                    <th className="p-3 font-semibold">Inflation (Excess Demand)</th>
                    <th className="p-3 font-semibold">Deflation (Deficient Demand)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blue-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  <tr>
                    <td className="p-3 font-bold">1. Bank Rate</td>
                    <td className="p-3">Long-term lending rate of RBI to commercial banks without collateral.</td>
                    <td className="p-3 text-red-700 dark:text-red-300 font-semibold">RAISED → costlier loans → AD falls</td>
                    <td className="p-3 text-emerald-700 dark:text-emerald-400 font-semibold">LOWERED → cheaper loans → AD rises</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">2. Repo Rate</td>
                    <td className="p-3">Short-term lending rate of RBI to banks against government securities.</td>
                    <td className="p-3 text-red-700 dark:text-red-300 font-semibold">RAISED → higher EMIs → credit contracts</td>
                    <td className="p-3 text-emerald-700 dark:text-emerald-400 font-semibold">LOWERED → lower EMIs → credit expands</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">3. Reverse Repo Rate</td>
                    <td className="p-3">Rate at which RBI borrows surplus short-term cash from commercial banks.</td>
                    <td className="p-3 text-red-700 dark:text-red-300 font-semibold">RAISED → banks park cash w/ RBI → credit falls</td>
                    <td className="p-3 text-emerald-700 dark:text-emerald-400 font-semibold">LOWERED → banks lend to public instead</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">4. Open Market Operations (OMO)</td>
                    <td className="p-3">Buying and selling of government securities by RBI in the open market.</td>
                    <td className="p-3 text-red-700 dark:text-red-300 font-semibold">SELLS securities → pulls cash OUT of banks</td>
                    <td className="p-3 text-emerald-700 dark:text-emerald-400 font-semibold">BUYS securities → pumps cash INTO banks</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">5. Cash Reserve Ratio (CRR)</td>
                    <td className="p-3">% of deposits banks must hold as cash with RBI.</td>
                    <td className="p-3 text-red-700 dark:text-red-300 font-semibold">RAISED → multiplier (1/CRR) &amp; credit fall</td>
                    <td className="p-3 text-emerald-700 dark:text-emerald-400 font-semibold">LOWERED → multiplier &amp; credit rise</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">6. Statutory Liquidity Ratio (SLR)</td>
                    <td className="p-3">% of deposits banks keep internally in liquid assets (cash/gold/bonds).</td>
                    <td className="p-3 text-red-700 dark:text-red-300 font-semibold">RAISED → smaller loanable funds</td>
                    <td className="p-3 text-emerald-700 dark:text-emerald-400 font-semibold">LOWERED → larger loanable funds</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Qualitative Instruments */}
          <div>
            <h3 className="editorial-heading text-xl sm:text-2xl font-bold text-teal-800 dark:text-teal-300 mb-3">
              B. Qualitative Instruments (Control Direction &amp; Quality of Credit)
            </h3>
            <div className="grid md:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-teal-50/60 dark:bg-slate-900 border border-teal-200 dark:border-slate-700">
                <strong className="text-teal-900 dark:text-teal-300 text-base">1. Margin Requirement</strong>
                <p className="mt-1">
                  Difference between collateral value and loan sanctioned. Raised during inflation/speculation (smaller loans per collateral); lowered during deflation (larger loans).
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-teal-50/60 dark:bg-slate-900 border border-teal-200 dark:border-slate-700">
                <strong className="text-teal-900 dark:text-teal-300 text-base">2. Moral Suasion</strong>
                <p className="mt-1">
                  Persuasion, circulars, and policy advice by RBI urging banks to voluntarily curtail speculative lending or expand priority sector credit.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-teal-50/60 dark:bg-slate-900 border border-teal-200 dark:border-slate-700">
                <strong className="text-teal-900 dark:text-teal-300 text-base">3. Selective Credit Control</strong>
                <p className="mt-1">
                  Directing credit positively toward priority sectors (agriculture, MSMEs) and restricting credit negatively against sensitive goods (food hoarding).
                </p>
              </div>
            </div>
          </div>

          {/* Monetary Policy Flowchart */}
          <MonetaryPolicyTransmissionDiagram />
        </div>

        {renderPrevNext(4)}
      </article>

      {/* =================================================================== */}
      {/* 5.06: UNDERSTAND FROM ZERO, FORMULAS & SOLVED NUMERICALS            */}
      {/* =================================================================== */}
      <article
        id="ch5-sec-6"
        className="scroll-mt-24 bg-white dark:bg-[#141a18] rounded-3xl border border-blue-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-xs"
      >
        {renderSectionHeader(
          'ch5-sec-6',
          'Module 5.06 • Concept Clarity, Formulas & Maths',
          'Understand From Zero, Formula Library & Solved Numericals'
        )}

        <div className="space-y-10 text-slate-700 dark:text-slate-300">
          {/* Understand From Zero */}
          <div className="space-y-4">
            <h3 className="editorial-heading text-2xl font-bold text-sky-900 dark:text-sky-300">
              UNDERSTAND FROM ZERO — Chapter 5 Concepts Step by Step
            </h3>
            <div className="space-y-3">
              {CH5_UNDERSTAND_FROM_ZERO.map((topic) => {
                const isOpen = openUfz === topic.id;
                return (
                  <div
                    key={topic.id}
                    className="rounded-2xl border border-blue-200 dark:border-slate-700 overflow-hidden bg-white dark:bg-slate-900"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenUfz(isOpen ? '' : topic.id)}
                      className="w-full text-left px-5 py-4 flex items-center justify-between gap-3 bg-sky-50/70 dark:bg-slate-800/60 hover:bg-sky-50 dark:hover:bg-slate-800 transition"
                    >
                      <span className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                        {topic.title}
                      </span>
                      <span className="text-xs font-bold text-sky-700 dark:text-sky-400 shrink-0">
                        {isOpen ? 'Hide ▲' : 'Read ▼'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="p-5 space-y-4 text-sm border-t border-blue-100 dark:border-slate-800">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                            <strong className="text-sky-800 dark:text-sky-300 block mb-1">
                              1. Simple English
                            </strong>
                            {topic.simpleEnglish}
                          </div>
                          <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30">
                            <strong className="text-amber-900 dark:text-amber-300 block mb-1">
                              2. Daily-Life Example
                            </strong>
                            {topic.dailyLifeExample}
                          </div>
                        </div>
                        <div className="blue-formula-box p-3.5 rounded-xl">
                          <strong className="text-blue-900 dark:text-blue-300 block mb-1">
                            3. NCERT Definition
                          </strong>
                          {topic.ncertDefinition}
                        </div>
                        <div>
                          <strong className="text-slate-900 dark:text-white block mb-1">
                            4. Step-by-Step Process
                          </strong>
                          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
                            {topic.stepByStep.map((st, idx) => (
                              <li key={idx}>{st}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="grid md:grid-cols-2 gap-4 text-xs sm:text-sm">
                          <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                            <strong className="block mb-1">5. How CBSE Asks It</strong>
                            {topic.howCbseAsks}
                          </div>
                          <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                            <strong className="text-emerald-900 dark:text-emerald-300 block mb-1">
                              6. Exam-Ready Answer
                            </strong>
                            {topic.examReadyAnswer}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Formula Library */}
          <div className="space-y-4">
            <h3 className="editorial-heading text-2xl font-bold text-slate-900 dark:text-white">
              Chapter 5 Formula Library (Click to Copy)
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {CH5_FORMULAS.map((f, idx) => (
                <div key={idx} className="blue-formula-box p-4 rounded-2xl flex flex-col justify-between gap-2">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-bold text-sm text-sky-900 dark:text-sky-300">{f.title}</h4>
                      <button
                        type="button"
                        onClick={() => copyFormula(f.formula)}
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-blue-200 dark:border-slate-700 font-semibold hover:bg-blue-50 no-print"
                      >
                        Copy
                      </button>
                    </div>
                    <div className="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-white mt-2">
                      {f.formula}
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{f.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Solved Numericals */}
          <div className="space-y-4">
            <h3 className="editorial-heading text-2xl font-bold text-slate-900 dark:text-white">
              Solved CBSE Numericals (Step-by-Step)
            </h3>
            <div className="space-y-4">
              {CH5_NUMERICALS.map((num, idx) => {
                const isOpen = !!openSteps[num.id];
                return (
                  <div
                    key={num.id}
                    className="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-900"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                        Problem {idx + 1} • {num.category}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenSteps((prev) => ({ ...prev, [num.id]: !prev[num.id] }))
                        }
                        className="text-xs font-semibold px-3 py-1 rounded-lg bg-white dark:bg-slate-800 border border-blue-200 dark:border-slate-700 text-sky-800 dark:text-sky-300 no-print"
                      >
                        {isOpen ? 'Hide Solution' : 'Show Solution'}
                      </button>
                    </div>
                    <p className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white mt-2">
                      {num.question}
                    </p>
                    {isOpen && (
                      <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs sm:text-sm space-y-2">
                        <div>
                          <strong>Given:</strong> {num.given} | <strong>Required:</strong> {num.required}
                        </div>
                        <div className="font-mono text-sky-900 dark:text-sky-300">
                          <strong>Formula:</strong> {num.formula}
                        </div>
                        <ul className="space-y-1 pl-2">
                          {num.steps.map((s, sIdx) => (
                            <li key={sIdx}>{s}</li>
                          ))}
                        </ul>
                        <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 font-bold text-emerald-900 dark:text-emerald-300">
                          Final Answer: {num.answer}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Interactive M1 Self-Check */}
            <div className="p-5 rounded-2xl bg-sky-50/70 dark:bg-slate-900 border border-sky-200 dark:border-slate-700 space-y-3 no-print">
              <h4 className="font-bold text-base text-sky-900 dark:text-sky-300">
                Quick Numerical Self-Check: M1 Money Supply Practice
              </h4>
              <p className="text-xs sm:text-sm">
                Enter values for Currency (C), Demand Deposits (DD), and Other Deposits with RBI (OD) in ₹ crore, calculate M1 yourself, and verify.
              </p>
              <div className="grid sm:grid-cols-4 gap-2.5">
                <input
                  type="number"
                  value={m1C}
                  onChange={(e) => {
                    setM1C(e.target.value);
                    setM1Checked(false);
                  }}
                  placeholder="C (e.g. 1500)"
                  className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                />
                <input
                  type="number"
                  value={m1Dd}
                  onChange={(e) => {
                    setM1Dd(e.target.value);
                    setM1Checked(false);
                  }}
                  placeholder="DD (e.g. 3200)"
                  className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                />
                <input
                  type="number"
                  value={m1Od}
                  onChange={(e) => {
                    setM1Od(e.target.value);
                    setM1Checked(false);
                  }}
                  placeholder="OD (e.g. 300)"
                  className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                />
                <input
                  type="number"
                  value={m1UserAns}
                  onChange={(e) => {
                    setM1UserAns(e.target.value);
                    setM1Checked(false);
                  }}
                  placeholder="Your M1 (₹ cr)"
                  className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                />
              </div>
              <button
                type="button"
                disabled={!m1C || !m1Dd || !m1Od || !m1UserAns}
                onClick={() => setM1Checked(true)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                  m1C && m1Dd && m1Od && m1UserAns
                    ? 'bg-sky-700 hover:bg-sky-800 text-white'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                }`}
              >
                Check My M1 Calculation
              </button>
              {m1Checked && (
                <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-sky-200 dark:border-slate-700 text-sm">
                  {Number(m1UserAns) === Number(m1C) + Number(m1Dd) + Number(m1Od) ? (
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold">
                      ✓ Spot on! M1 = {m1C} + {m1Dd} + {m1Od} = ₹{Number(m1C) + Number(m1Dd) + Number(m1Od)} crore.
                    </span>
                  ) : (
                    <span className="text-amber-700 dark:text-amber-300 font-bold">
                      Recheck: M1 = C + DD + OD = {Number(m1C) + Number(m1Dd) + Number(m1Od)} crore.
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {renderPrevNext(5)}
      </article>

      {/* =================================================================== */}
      {/* 5.07: GLOSSARY, BOARD QUESTIONS, PRACTICE CENTRE & 30-MIN REVISION  */}
      {/* =================================================================== */}
      <article
        id="ch5-sec-7"
        className="scroll-mt-24 bg-white dark:bg-[#141a18] rounded-3xl border border-blue-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-xs"
      >
        {renderSectionHeader(
          'ch5-sec-7',
          'Module 5.07 • Glossary, Board Bank, Practice & Revision',
          'Glossary, CBSE Board Questions, Practice Centre & 30-Minute Revision'
        )}

        <div className="space-y-12 text-slate-700 dark:text-slate-300">
          {/* Alphabetical Glossary */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="editorial-heading text-2xl font-bold text-slate-900 dark:text-white">
                Complete Alphabetical Glossary ({CH5_GLOSSARY.length} Key Terms)
              </h3>
              <input
                type="text"
                value={glossaryFilter}
                onChange={(e) => setGlossaryFilter(e.target.value)}
                placeholder="Filter glossary terms..."
                className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs sm:text-sm w-64"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-3.5">
              {filteredGlossary.map((g) => (
                <div
                  key={g.term}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 space-y-1.5 text-xs sm:text-sm"
                >
                  <div className="font-bold text-base text-sky-900 dark:text-sky-300">
                    {g.term}
                  </div>
                  <p>
                    <strong>Definition:</strong> {g.definition}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">
                    <strong>Simple Explanation:</strong> {g.simpleExplanation}
                  </p>
                  {g.example && (
                    <p className="text-slate-600 dark:text-slate-400">
                      <strong>Example:</strong> {g.example}
                    </p>
                  )}
                  <p className="p-2 rounded-lg bg-sky-50 dark:bg-slate-800 text-sky-950 dark:text-sky-200">
                    <strong>Exam Wording:</strong> {g.examWording}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CBSE Board Question Bank */}
          <div className="space-y-4">
            <h3 className="editorial-heading text-2xl font-bold text-slate-900 dark:text-white">
              CBSE Board Question Bank (1M, 2M, 3M, 4M &amp; 6M)
            </h3>
            <div className="space-y-3">
              {CH5_BOARD_QUESTIONS.map((bq) => {
                const draft = boardDrafts[bq.id] || '';
                const isRevealed = !!revealedBoardQs[bq.id];
                const canReveal = draft.trim().length >= 5;
                return (
                  <div
                    key={bq.id}
                    className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2.5"
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                      Board Q{bq.id} · {bq.marks}
                    </span>
                    <p className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white">
                      {bq.q}
                    </p>
                    <textarea
                      rows={2}
                      value={draft}
                      onChange={(e) =>
                        setBoardDrafts((prev) => ({ ...prev, [bq.id]: e.target.value }))
                      }
                      placeholder="Jot down your answer points first to unlock the CBSE marking scheme answer..."
                      className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm no-print"
                    />
                    <button
                      type="button"
                      disabled={!canReveal && !isRevealed}
                      onClick={() =>
                        setRevealedBoardQs((prev) => ({ ...prev, [bq.id]: !prev[bq.id] }))
                      }
                      className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition no-print ${
                        canReveal || isRevealed
                          ? 'bg-sky-700 hover:bg-sky-800 text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      {isRevealed ? 'Hide Marking Scheme Answer' : 'View Marking Scheme Answer'}
                    </button>
                    {isRevealed && (
                      <div className="p-3.5 rounded-xl bg-sky-50/70 dark:bg-slate-800 border border-sky-200 dark:border-slate-700 text-xs sm:text-sm whitespace-pre-line">
                        {bq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Complete Practice Centre */}
          <PracticeCentre
            chapterNumber={5}
            chapterTitle="Money and Banking"
            bank={CH5_PRACTICE_BANK}
            accentColor="teal"
          />

          {/* 30-Minute Last-Minute Revision Centre */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 border-2 border-sky-200 dark:border-slate-700 space-y-6">
            <div>
              <span className="px-3 py-1 rounded-full bg-sky-700 text-white text-xs font-bold uppercase tracking-wider">
                30-MINUTE LAST-MINUTE REVISION CENTRE
              </span>
              <h3 className="editorial-heading text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-3">
                Chapter 5 Rapid Revision Sheet
              </h3>
            </div>

            <div className="grid md:grid-cols-2 gap-5 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-sky-200 dark:border-slate-700 space-y-2">
                <h4 className="font-bold text-sky-900 dark:text-sky-300">Key Definitions</h4>
                <ul className="space-y-1.5">
                  {CH5_REVISION_30MIN.keyDefinitions.map((d) => (
                    <li key={d.term}>
                      <strong>{d.term}:</strong> {d.text}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-sky-200 dark:border-slate-700 space-y-2">
                <h4 className="font-bold text-sky-900 dark:text-sky-300">Must-Memorize Formulas</h4>
                <ul className="space-y-1.5 font-mono text-xs">
                  {CH5_REVISION_30MIN.mustMemorizeFormulas.map((f, i) => (
                    <li key={i}>• {f}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-sky-200 dark:border-slate-700 space-y-2">
                <h4 className="font-bold text-sky-900 dark:text-sky-300">High-Yield Comparisons</h4>
                <ul className="list-disc pl-4 space-y-1">
                  {CH5_REVISION_30MIN.highYieldComparisons.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-2xl bg-red-50/70 dark:bg-red-950/30 border border-red-200 dark:border-red-800 space-y-2">
                <h4 className="font-bold text-red-900 dark:text-red-300">Common Exam Mistakes to Avoid</h4>
                <ul className="list-disc pl-4 space-y-1">
                  {CH5_REVISION_30MIN.commonMistakes.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-sky-200 dark:border-slate-700 text-xs sm:text-sm space-y-2">
              <h4 className="font-bold text-sky-900 dark:text-sky-300">
                One-Page Chapter 5 Summary (Read 10 Mins Before Exam)
              </h4>
              <ul className="space-y-1">
                {CH5_REVISION_30MIN.onePageSummary.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {renderPrevNext(6)}
      </article>
    </div>
  );
};
