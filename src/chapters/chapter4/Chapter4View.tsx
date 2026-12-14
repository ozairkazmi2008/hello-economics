import React, { useMemo, useState } from 'react';
import { ChapterModule } from '../../types/textbook';
import { PracticeCentre } from '../../components/PracticeCentre';
import {
  BopClassificationDiagram,
  CurrencyShiftDiagram,
  ExchangeRegimesDiagram,
  ForexDemandDiagram,
  ForexEquilibriumDiagram,
  ForexSupplyDiagram,
} from './Ch4Diagrams';
import {
  CH4_BOARD_QUESTIONS,
  CH4_FORMULAS,
  CH4_GLOSSARY,
  CH4_NUMERICALS,
  CH4_REVISION_30MIN,
  CH4_UNDERSTAND_FROM_ZERO,
} from './ch4ConceptsData';
import { CH4_PRACTICE_BANK } from './ch4PracticeData';

interface Chapter4ViewProps {
  modules: ChapterModule[];
  completedSections: Set<string>;
  bookmarkedSections: Set<string>;
  onToggleComplete: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  showToast: (msg: string) => void;
  prevChapterTargetId: string;
  nextChapterTargetId: string;
}

export const Chapter4View: React.FC<Chapter4ViewProps> = ({
  modules,
  completedSections,
  bookmarkedSections,
  onToggleComplete,
  onToggleBookmark,
  showToast,
  prevChapterTargetId,
  nextChapterTargetId,
}) => {
  // Interactive Forex Rate Explorer state
  const [simRate, setSimRate] = useState<number>(84);
  const baseRate = 84;
  const exportUsd = 1000;
  const importUsd = 1000;

  // Interactive Numerical Self-Check state (hide answer until attempted)
  const [numBotX, setNumBotX] = useState('');
  const [numBotM, setNumBotM] = useState('');
  const [numSelfAnswer, setNumSelfAnswer] = useState('');
  const [numSelfChecked, setNumSelfChecked] = useState(false);

  // Understand from zero open accordion
  const [openUfz, setOpenUfz] = useState<string>('ufz-ch4-1');

  // Glossary filter
  const [glossaryFilter, setGlossaryFilter] = useState('');

  // Board Question reveal (attempt or click)
  const [revealedBoardQs, setRevealedBoardQs] = useState<Record<number, boolean>>({});
  const [boardDrafts, setBoardDrafts] = useState<Record<number, string>>({});

  // Numerical step-by-step toggle
  const [openSteps, setOpenSteps] = useState<Record<string, boolean>>({ 'ch4-num-1': true });

  const filteredGlossary = useMemo(() => {
    const q = glossaryFilter.trim().toLowerCase();
    const sorted = [...CH4_GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));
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
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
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
                : 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800'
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
      idx === 0 ? '← Back to Chapter 3' : `← Previous: ${modules[idx - 1].title}`;
    const nextHref =
      idx === modules.length - 1 ? `#${nextChapterTargetId}` : `#${modules[idx + 1].id}`;
    const nextLabel =
      idx === modules.length - 1
        ? 'Next: Chapter 5 (Money & Banking) →'
        : `Next: ${modules[idx + 1].title} →`;

    return (
      <div className="mt-8 pt-5 border-t border-blue-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 no-print">
        <a
          href={prevHref}
          className="px-4 py-2 rounded-xl border border-blue-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-blue-800 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-slate-800 transition"
        >
          {prevLabel}
        </a>
        <a
          href={nextHref}
          className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold transition shadow-xs"
        >
          {nextLabel}
        </a>
      </div>
    );
  };

  const ch4CompletedCount = modules.filter((m) => completedSections.has(m.id)).length;

  return (
    <div className="space-y-16">
      {/* =================================================================== */}
      {/* CHAPTER 4 BANNER                                                    */}
      {/* =================================================================== */}
      <div
        id="chapter-4-home"
        className="scroll-mt-24 rounded-3xl bg-gradient-to-br from-blue-900 via-blue-800 to-sky-900 text-white p-6 sm:p-10 shadow-md border border-blue-700"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold uppercase tracking-wider">
            UNIT 5 • CHAPTER 4 • OPEN ECONOMY MACROECONOMICS
          </span>
          <span className="text-xs font-bold bg-white/15 px-3 py-1 rounded-full">
            {ch4CompletedCount}/{modules.length} Modules Completed
          </span>
        </div>
        <h2 className="editorial-heading text-3xl sm:text-4xl font-bold mt-4">
          Chapter 4: Open Economy Macroeconomics
        </h2>
        <p className="mt-2 text-sm sm:text-base text-blue-100 max-w-3xl leading-relaxed">
          Complete CBSE Class 12 (2026–27) digital textbook covering Balance of Payments (BOP), Current &amp; Capital Accounts, BOT vs BOP, Autonomous &amp; Accommodating items, Foreign Exchange Market, Currency Appreciation &amp; Depreciation, Fixed/Flexible/Managed Floating Exchange Rates, plus solved numericals, 135+ practice items, and a 30-minute revision sheet.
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
      {/* 4.01: OPEN ECONOMY & BALANCE OF PAYMENTS                            */}
      {/* =================================================================== */}
      <article
        id="ch4-sec-1"
        className="scroll-mt-24 bg-white dark:bg-[#141a18] rounded-3xl border border-blue-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-xs"
      >
        {renderSectionHeader(
          'ch4-sec-1',
          'Module 4.01 • Introduction & BOP Foundations',
          'Open Economy & Balance of Payments (BOP)'
        )}

        <div className="space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">
          {/* Open vs Closed Economy */}
          <div className="grid md:grid-cols-2 gap-5">
            <div className="p-5 rounded-2xl bg-blue-50/70 dark:bg-slate-900 border border-blue-200 dark:border-slate-700">
              <h3 className="font-bold text-lg text-blue-900 dark:text-blue-300">
                1. What is an Open Economy?
              </h3>
              <p className="text-sm mt-2">
                An <strong>open economy</strong> is one that interacts freely with the rest of the world through trade in goods and services, cross-border financial investments, and factor movements.
              </p>
              <p className="text-xs mt-3 p-3 rounded-xl bg-white dark:bg-slate-800 border border-blue-100 dark:border-slate-700">
                <strong>India Example:</strong> India exports IT software to the USA, pharmaceutical medicines to Africa, and textiles to Europe, while importing crude oil from Saudi Arabia and electronic components from East Asia.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                2. What is a Closed Economy?
              </h3>
              <p className="text-sm mt-2">
                A <strong>closed economy</strong> has <strong>no economic transactions</strong> with the rest of the world—zero exports, zero imports, and zero foreign capital or income flows.
              </p>
              <p className="text-xs mt-3 p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <strong>Key Identity:</strong> In a closed economy, Net Factor Income from Abroad (NFIA) = 0, so <strong>GDP = GNP</strong> and Aggregate Demand = C + I + G (no Net Exports).
              </p>
            </div>
          </div>

          {/* Open vs Closed Comparison Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse rounded-2xl overflow-hidden border border-blue-200 dark:border-slate-700">
              <thead>
                <tr className="bg-blue-700 text-white text-left">
                  <th className="p-3.5 font-semibold">Basis</th>
                  <th className="p-3.5 font-semibold">Open Economy</th>
                  <th className="p-3.5 font-semibold">Closed Economy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
                <tr>
                  <td className="p-3.5 font-semibold">International Trade</td>
                  <td className="p-3.5">Exports and imports of goods &amp; services take place.</td>
                  <td className="p-3.5">No exports or imports take place.</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">GDP vs GNP</td>
                  <td className="p-3.5">GDP and GNP can differ because NFIA ≠ 0.</td>
                  <td className="p-3.5">GDP is always equal to GNP (NFIA = 0).</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">Capital &amp; Finance</td>
                  <td className="p-3.5">Foreign Direct Investment, FPI, and loans cross borders.</td>
                  <td className="p-3.5">No cross-border borrowing, lending, or investment.</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">Real-World Presence</td>
                  <td className="p-3.5">Virtually all modern nations (India, USA, Japan, UK).</td>
                  <td className="p-3.5">Mainly a theoretical benchmark for economic models.</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Why Countries Trade & International Flows */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">
              Why Do Countries Trade &amp; What Flows Across Borders?
            </h3>
            <p className="text-sm">
              No country produces every resource efficiently. <strong>India</strong> has abundant skilled software talent and agricultural variety, while <strong>Middle Eastern nations</strong> have crude oil and <strong>Germany/Japan</strong> specialize in precision industrial machinery. Countries trade to acquire scarce goods, lower production costs, earn foreign currency, and expand consumer choice.
            </p>
            <div className="grid sm:grid-cols-3 gap-3 text-xs pt-1">
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-blue-200 dark:border-slate-700">
                <strong className="text-blue-800 dark:text-blue-300 block mb-1">1. Goods &amp; Services Flows</strong>
                Exports bring foreign money into India; Imports pay foreign money to other nations.
              </div>
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-blue-200 dark:border-slate-700">
                <strong className="text-blue-800 dark:text-blue-300 block mb-1">2. Factor Income &amp; Transfers</strong>
                Wages, interest, dividends, and family remittances moving across nations.
              </div>
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-blue-200 dark:border-slate-700">
                <strong className="text-blue-800 dark:text-blue-300 block mb-1">3. Capital Flows</strong>
                Buying shares, building foreign factories (FDI), or raising international loans.
              </div>
            </div>
          </div>

          {/* Meaning & Features of BOP */}
          <div className="space-y-4">
            <div className="blue-formula-box p-5 rounded-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                NCERT Textbook Definition
              </span>
              <p className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white mt-1">
                “Balance of Payments (BOP) is a systematic statement of all economic transactions between the residents of a country and the rest of the world during a given period of time (usually one financial year).”
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                <h4 className="font-bold text-slate-900 dark:text-white mb-2">Key Features of BOP</h4>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                  <li><strong>Systematic Double-Entry Record:</strong> Every transaction has a credit and an equal debit entry.</li>
                  <li><strong>Flow Concept:</strong> Measured over a financial year (1st April to 31st March in India).</li>
                  <li><strong>Residents vs. Non-Residents:</strong> Includes individuals, firms, and government agencies residing normally in the country.</li>
                  <li><strong>Comprehensive Coverage:</strong> Covers visible goods, invisible services, factor incomes, transfers, and capital flows.</li>
                </ul>
              </div>
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                <h4 className="font-bold text-slate-900 dark:text-white mb-2">Why Does a Country Prepare a BOP Account?</h4>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                  <li>To track India’s external financial strength and international solvency.</li>
                  <li>To measure export competitiveness and import dependence.</li>
                  <li>To help the RBI and Government design trade, tariff, and exchange rate policies.</li>
                  <li>To monitor foreign investment inflows and external debt obligations.</li>
                </ul>
              </div>
            </div>

            {/* Credit vs Debit Entries */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                <h4 className="font-bold text-emerald-900 dark:text-emerald-300 text-base">
                  Credit Entries (+) — Foreign Exchange INFLOW
                </h4>
                <p className="text-xs sm:text-sm mt-1">
                  Any transaction that brings foreign currency <strong>into</strong> the domestic country is a Credit.
                </p>
                <ul className="list-disc pl-5 mt-2 text-xs space-y-1">
                  <li>Export of Indian spices, cars, or software services.</li>
                  <li>Foreign tourists spending money in Jaipur or Goa.</li>
                  <li>Foreign company investing in an Indian factory (FDI).</li>
                  <li>NRI sending money home to parents in India.</li>
                </ul>
              </div>
              <div className="p-4 rounded-2xl bg-red-50/70 dark:bg-red-950/30 border border-red-200 dark:border-red-800">
                <h4 className="font-bold text-red-900 dark:text-red-300 text-base">
                  Debit Entries (−) — Foreign Exchange OUTFLOW
                </h4>
                <p className="text-xs sm:text-sm mt-1">
                  Any transaction that sends foreign currency <strong>out</strong> of the domestic country is a Debit.
                </p>
                <ul className="list-disc pl-5 mt-2 text-xs space-y-1">
                  <li>Import of crude oil, gold, or machinery into India.</li>
                  <li>Indian students paying tuition to UK/US universities.</li>
                  <li>Indian company buying a plant or shares abroad.</li>
                  <li>Repayment of a foreign loan by an Indian firm.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Classification Diagram */}
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2">
              Classification Diagram: Structure of Balance of Payments
            </h3>
            <BopClassificationDiagram />
          </div>
        </div>

        {renderPrevNext(0)}
      </article>

      {/* =================================================================== */}
      {/* 4.02: COMPONENTS OF BOP — CURRENT VS CAPITAL ACCOUNT & BOT VS BOP   */}
      {/* =================================================================== */}
      <article
        id="ch4-sec-2"
        className="scroll-mt-24 bg-white dark:bg-[#141a18] rounded-3xl border border-blue-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-xs"
      >
        {renderSectionHeader(
          'ch4-sec-2',
          'Module 4.02 • BOP Accounts & Comparisons',
          'Current Account, Capital Account & BOT vs. BOP'
        )}

        <div className="space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">
          {/* A. Current Account */}
          <div className="space-y-4">
            <h3 className="editorial-heading text-xl sm:text-2xl font-bold text-blue-900 dark:text-blue-300">
              A. Current Account of BOP
            </h3>
            <p className="text-sm sm:text-base">
              The <strong>Current Account</strong> records all international transactions relating to trade in goods, services, factor income, and unilateral transfers. These transactions reflect current production and consumption and <strong>do not alter future international assets or liabilities</strong>.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-slate-900 border border-blue-200 dark:border-slate-700">
                <strong className="text-blue-900 dark:text-blue-300">1. Visible Items (Merchandise Goods)</strong>
                <p className="text-xs sm:text-sm mt-1">
                  Physical tangible goods recorded at ports/customs (cars, rice, textiles, crude oil). Export = Credit (+); Import = Debit (−). Difference = <strong>Balance of Trade (BOT)</strong>.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-slate-900 border border-blue-200 dark:border-slate-700">
                <strong className="text-blue-900 dark:text-blue-300">2. Invisible Items — Services</strong>
                <p className="text-xs sm:text-sm mt-1">
                  Non-tangible services like software/IT, shipping, insurance, banking, and tourism. IT exports = Credit (+); foreign shipping hired by India = Debit (−).
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-slate-900 border border-blue-200 dark:border-slate-700">
                <strong className="text-blue-900 dark:text-blue-300">3. Income Receipts &amp; Payments</strong>
                <p className="text-xs sm:text-sm mt-1">
                  Compensation of employees and investment income (interest, profits, dividends). Dividend earned from abroad = Credit (+); interest paid on foreign loans = Debit (−).
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-slate-900 border border-blue-200 dark:border-slate-700">
                <strong className="text-blue-900 dark:text-blue-300">4. Unilateral Transfers</strong>
                <p className="text-xs sm:text-sm mt-1">
                  One-way gifts, grants, donations, and family remittances without anything given in return. NRI remittance received = Credit (+); relief grant sent abroad = Debit (−).
                </p>
              </div>
            </div>
            <div className="blue-formula-box p-4 rounded-xl text-sm font-mono font-semibold text-blue-950 dark:text-blue-200">
              Balance on Current Account = (Exports of Goods − Imports of Goods) + Net Services + Net Income + Net Unilateral Transfers
            </div>
          </div>

          {/* B. Capital Account */}
          <div className="space-y-4">
            <h3 className="editorial-heading text-xl sm:text-2xl font-bold text-teal-800 dark:text-teal-300">
              B. Capital Account of BOP (NCERT Context)
            </h3>
            <p className="text-sm sm:text-base">
              The <strong>Capital Account</strong> records all international transactions of assets and liabilities between residents and non-residents. Every Capital Account entry changes a nation’s external asset-liability position.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div className="p-4 rounded-2xl bg-teal-50/60 dark:bg-slate-900 border border-teal-200 dark:border-slate-700">
                <strong className="text-teal-900 dark:text-teal-300">1. Foreign Direct Investment (FDI)</strong>
                <p className="text-xs mt-1.5">
                  Long-term investment giving ownership and control (e.g., Apple supplier building a factory in Tamil Nadu = Credit +; Tata acquiring a plant in UK = Debit −).
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-teal-50/60 dark:bg-slate-900 border border-teal-200 dark:border-slate-700">
                <strong className="text-teal-900 dark:text-teal-300">2. Portfolio Investment (FPI)</strong>
                <p className="text-xs mt-1.5">
                  Investment in financial assets like shares and bonds without management control (Foreign fund buying NSE shares = Credit +; selling &amp; taking money out = Debit −).
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-teal-50/60 dark:bg-slate-900 border border-teal-200 dark:border-slate-700">
                <strong className="text-teal-900 dark:text-teal-300">3. Borrowings &amp; Loans</strong>
                <p className="text-xs mt-1.5">
                  External Commercial Borrowings and sovereign loans. Raising a foreign loan brings capital inflow (Credit +); repaying principal causes capital outflow (Debit −).
                </p>
              </div>
            </div>
          </div>

          {/* C. Current Account vs Capital Account Comparison Table */}
          <div>
            <h3 className="editorial-heading text-xl font-bold text-slate-900 dark:text-white mb-3">
              C. Current Account vs. Capital Account (6 Key Differences)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse rounded-2xl overflow-hidden border border-blue-200 dark:border-slate-700">
                <thead>
                  <tr className="bg-blue-700 text-white text-left">
                    <th className="p-3.5 font-semibold">Basis of Difference</th>
                    <th className="p-3.5 font-semibold">Current Account</th>
                    <th className="p-3.5 font-semibold">Capital Account</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blue-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  <tr>
                    <td className="p-3.5 font-semibold">1. Meaning</td>
                    <td className="p-3.5">Records exports/imports of goods, services, factor income, and unilateral transfers.</td>
                    <td className="p-3.5">Records international transactions in financial &amp; physical assets and liabilities.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold">2. Impact on Assets/Liabilities</td>
                    <td className="p-3.5">Does NOT change the country’s future external assets or liabilities.</td>
                    <td className="p-3.5">Directly alters the country’s future external assets or liabilities.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold">3. Economic Nature</td>
                    <td className="p-3.5">Reflects current flow of income, output, and consumption.</td>
                    <td className="p-3.5">Reflects net change in stock of foreign capital claims and debt.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold">4. Key Components</td>
                    <td className="p-3.5">Visible trade (BOT), invisible services, factor income, unilateral transfers.</td>
                    <td className="p-3.5">FDI, Portfolio Investment (FPI), external borrowings/loans, banking capital.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold">5. Inter-relation</td>
                    <td className="p-3.5">Current Account Deficit indicates net spending exceeds current earnings.</td>
                    <td className="p-3.5">Capital Account Surplus provides financing to cover a Current Account Deficit.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold">6. Concrete Examples</td>
                    <td className="p-3.5">Export of software services, import of crude oil, NRI remittances.</td>
                    <td className="p-3.5">FDI factory setup in India, foreign purchase of shares, World Bank loan.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* D. Balance of Trade vs Balance of Payments */}
          <div>
            <h3 className="editorial-heading text-xl font-bold text-slate-900 dark:text-white mb-2">
              D. Balance of Trade (BOT) vs. Balance of Payments (BOP)
            </h3>
            <p className="text-sm mb-3">
              <strong>Why BOT is narrower than BOP:</strong> BOT only tracks physical goods crossing customs ports (Merchandise Exports − Merchandise Imports). BOP includes BOT <em>plus</em> services, factor income, unilateral transfers, and all capital transactions. Thus, BOT is merely one sub-part of the Current Account inside BOP.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
                <thead>
                  <tr className="bg-slate-800 text-white text-left">
                    <th className="p-3.5 font-semibold">Basis</th>
                    <th className="p-3.5 font-semibold">Balance of Trade (BOT)</th>
                    <th className="p-3.5 font-semibold">Balance of Payments (BOP)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  <tr>
                    <td className="p-3.5 font-semibold">Coverage</td>
                    <td className="p-3.5">Only visible (tangible) goods.</td>
                    <td className="p-3.5">Visible goods, invisible services, transfers, and capital flows.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold">Scope</td>
                    <td className="p-3.5">Narrower concept (subset of Current Account).</td>
                    <td className="p-3.5">Broader, complete international statement.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold">Capital Items</td>
                    <td className="p-3.5">Excluded completely.</td>
                    <td className="p-3.5">Included via the Capital Account.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold">Accounting Balance</td>
                    <td className="p-3.5">Can show a surplus, deficit, or balance.</td>
                    <td className="p-3.5">Always balances in double-entry accounting (Total Credit = Total Debit).</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {renderPrevNext(1)}
      </article>

      {/* =================================================================== */}
      {/* 4.03: BOP SURPLUS, DEFICIT & ACCOUNTING BALANCE                     */}
      {/* =================================================================== */}
      <article
        id="ch4-sec-3"
        className="scroll-mt-24 bg-white dark:bg-[#141a18] rounded-3xl border border-blue-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-xs"
      >
        {renderSectionHeader(
          'ch4-sec-3',
          'Module 4.03 • BOP Disequilibrium & Accounting Rule',
          'BOP Surplus, Deficit, Autonomous & Accommodating Items'
        )}

        <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
          <div className="grid md:grid-cols-2 gap-5">
            <div className="p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
              <h3 className="font-bold text-lg text-emerald-900 dark:text-emerald-300">
                BOP Surplus
              </h3>
              <p className="text-sm mt-1">
                Occurs when <strong>Autonomous Receipts (Credits) &gt; Autonomous Payments (Debits)</strong>.
              </p>
              <p className="text-xs mt-2">
                <strong>Causes:</strong> Booming exports, competitive domestic industries, high FDI/FPI inflows, strong NRI remittances.
              </p>
              <p className="text-xs mt-1">
                <strong>Economic Effects:</strong> Official forex reserves increase, domestic currency faces appreciation pressure, and global creditworthiness improves.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-red-50/70 dark:bg-red-950/30 border border-red-200 dark:border-red-800">
              <h3 className="font-bold text-lg text-red-900 dark:text-red-300">
                BOP Deficit
              </h3>
              <p className="text-sm mt-1">
                Occurs when <strong>Autonomous Receipts (Credits) &lt; Autonomous Payments (Debits)</strong>.
              </p>
              <p className="text-xs mt-2">
                <strong>Causes:</strong> Surge in essential imports (crude oil), domestic inflation making exports expensive, capital flight, slow global demand.
              </p>
              <p className="text-xs mt-1">
                <strong>Economic Effects:</strong> Depletion of official forex reserves, depreciation pressure on domestic currency, higher external borrowing need.
              </p>
            </div>
          </div>

          {/* Current Account Deficit Note */}
          <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-sm">
            <strong className="text-amber-900 dark:text-amber-200">
              Current Account Deficit (CAD) vs. Overall BOP Deficit:
            </strong>{' '}
            Even if India has a Current Account Deficit (imports of goods/services exceed exports/transfers), the overall BOP can still be in surplus if foreign investors bring in a larger Capital Account Surplus (FDI + FPI &gt; CAD).
          </div>

          {/* Autonomous vs Accommodating + Double-Entry Proof */}
          <div className="space-y-4">
            <h3 className="editorial-heading text-xl font-bold text-slate-900 dark:text-white">
              Autonomous vs. Accommodating Items &amp; Why BOP Always Balances in Accounting
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse rounded-2xl overflow-hidden border border-blue-200 dark:border-slate-700">
                <thead>
                  <tr className="bg-blue-700 text-white text-left">
                    <th className="p-3.5 font-semibold">Feature</th>
                    <th className="p-3.5 font-semibold">Autonomous Items ("Above the Line")</th>
                    <th className="p-3.5 font-semibold">Accommodating Items ("Below the Line")</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blue-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  <tr>
                    <td className="p-3.5 font-semibold">Motive</td>
                    <td className="p-3.5">Undertaken for profit or normal economic reasons, independent of BOP state.</td>
                    <td className="p-3.5">Undertaken by central bank specifically to bridge autonomous BOP surplus or deficit.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold">Accounts Involved</td>
                    <td className="p-3.5">Both Current Account and Capital Account.</td>
                    <td className="p-3.5">Capital Account / Official Reserve Settlement only.</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold">Role in BOP Balance</td>
                    <td className="p-3.5">Cause economic BOP surplus or deficit.</td>
                    <td className="p-3.5">Restore accounting equality (Total Credits = Total Debits).</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="blue-formula-box p-5 rounded-2xl text-sm">
              <strong className="text-blue-900 dark:text-blue-300 block mb-1">
                CBSE Board Golden Rule: Accounting Balance vs. Economic Imbalance
              </strong>
              BOP is built on <strong>double-entry bookkeeping</strong>, where every credit has a matching debit. Individual sub-accounts (like BOT or Current Account) can show deficits or surpluses, and autonomous items can leave an overall economic deficit. When RBI sells official foreign exchange reserves to cover that shortfall, that accommodating credit makes <strong>Total Credits = Total Debits = 0 net discrepancy</strong> in the complete BOP statement.
            </div>
          </div>
        </div>

        {renderPrevNext(2)}
      </article>

      {/* =================================================================== */}
      {/* 4.04: FOREIGN EXCHANGE MARKET, DEMAND, SUPPLY & EQUILIBRIUM         */}
      {/* =================================================================== */}
      <article
        id="ch4-sec-4"
        className="scroll-mt-24 bg-white dark:bg-[#141a18] rounded-3xl border border-blue-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-xs"
      >
        {renderSectionHeader(
          'ch4-sec-4',
          'Module 4.04 • Foreign Exchange Market',
          'Demand, Supply & Determination of Equilibrium Exchange Rate'
        )}

        <div className="space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">
          {/* Core Forex Terms */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs sm:text-sm">
            <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-slate-900 border border-blue-200 dark:border-slate-700">
              <strong className="text-blue-900 dark:text-blue-300 block">Foreign Exchange</strong>
              All currencies other than the domestic currency (e.g., USD, Euro, Yen for India).
            </div>
            <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-slate-900 border border-blue-200 dark:border-slate-700">
              <strong className="text-blue-900 dark:text-blue-300 block">Foreign Currency</strong>
              Legal tender of another nation held in cash, bank balances, or bills.
            </div>
            <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-slate-900 border border-blue-200 dark:border-slate-700">
              <strong className="text-blue-900 dark:text-blue-300 block">Forex Market</strong>
              Global network of banks, dealers &amp; central banks where national currencies are traded.
            </div>
            <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-slate-900 border border-blue-200 dark:border-slate-700">
              <strong className="text-blue-900 dark:text-blue-300 block">Exchange Rate</strong>
              Price of 1 unit of foreign currency in domestic money (e.g., <strong>$1 = ₹84</strong>).
            </div>
          </div>

          {/* Demand & Supply Side-by-Side with Curves */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-red-50/50 dark:bg-slate-900 border border-red-200 dark:border-slate-700">
                <h3 className="font-bold text-lg text-red-900 dark:text-red-300">
                  Demand for Foreign Exchange (Why Indians Buy $)
                </h3>
                <ul className="list-disc pl-5 mt-2 text-xs sm:text-sm space-y-1">
                  <li><strong>Imports of goods &amp; services:</strong> Paying for crude oil, laptops, shipping.</li>
                  <li><strong>Foreign travel &amp; tourism:</strong> Indian tourists visiting Dubai or Europe.</li>
                  <li><strong>Education &amp; medical treatment abroad:</strong> Tuition fees in USA/UK.</li>
                  <li><strong>Investment abroad:</strong> Indians buying overseas shares or plants.</li>
                  <li><strong>Transfers &amp; gifts abroad:</strong> Unilateral grants sent overseas.</li>
                  <li><strong>Repayment of foreign loans:</strong> Returning Dollar/Euro debt.</li>
                </ul>
                <p className="text-xs mt-3 font-semibold text-red-800 dark:text-red-300">
                  Inverse Relationship: When ₹/$ rises, imports &amp; foreign travel become costlier, so Quantity Demanded of $ falls → Downward-sloping Demand Curve.
                </p>
              </div>
              <ForexDemandDiagram />
            </div>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-emerald-50/50 dark:bg-slate-900 border border-emerald-200 dark:border-slate-700">
                <h3 className="font-bold text-lg text-emerald-900 dark:text-emerald-300">
                  Supply of Foreign Exchange (Why $ Enters India)
                </h3>
                <ul className="list-disc pl-5 mt-2 text-xs sm:text-sm space-y-1">
                  <li><strong>Exports of goods:</strong> Selling Indian pharma, rice, garments abroad.</li>
                  <li><strong>Exports of services:</strong> Indian IT/BPO firms earning USD.</li>
                  <li><strong>Foreign tourists visiting India:</strong> Exchanging $ for ₹ in India.</li>
                  <li><strong>Foreign investment in India:</strong> FDI factories and FPI stock inflows.</li>
                  <li><strong>Remittances from abroad:</strong> NRIs sending money to Indian families.</li>
                  <li><strong>External borrowings:</strong> Loans raised from foreign banks/agencies.</li>
                </ul>
                <p className="text-xs mt-3 font-semibold text-emerald-800 dark:text-emerald-300">
                  Direct Relationship: When ₹/$ rises, Indian goods become cheaper for foreigners, boosting exports &amp; forex supply → Upward-sloping Supply Curve.
                </p>
              </div>
              <ForexSupplyDiagram />
            </div>
          </div>

          {/* Determination of Equilibrium Rate */}
          <div className="space-y-4">
            <h3 className="editorial-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Market Determination of Equilibrium Exchange Rate
            </h3>
            <ForexEquilibriumDiagram />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <strong>Axes &amp; Curves:</strong>
                <ul className="list-disc pl-4 mt-1 space-y-1">
                  <li><strong>X-axis:</strong> Quantity of Foreign Exchange ($).</li>
                  <li><strong>Y-axis:</strong> Foreign Exchange Rate (₹ per $).</li>
                  <li><strong>DD Curve:</strong> Downward sloping (inverse link).</li>
                  <li><strong>SS Curve:</strong> Upward sloping (direct link).</li>
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                <strong>Excess Supply (Rate R₁ &gt; R*):</strong>
                <p className="mt-1">
                  At a high rate R₁, Supply exceeds Demand (S &gt; D). Dollar sellers compete by offering lower ₹ prices. The rate falls until <strong>D = S</strong> at equilibrium <strong>E</strong>.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-violet-50/70 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-800">
                <strong>Excess Demand (Rate R₂ &lt; R*):</strong>
                <p className="mt-1">
                  At a low rate R₂, Demand exceeds Supply (D &gt; S). Dollar buyers bid the price higher. As rate rises toward R*, demand contracts and supply expands back to <strong>E</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>

        {renderPrevNext(3)}
      </article>

      {/* =================================================================== */}
      {/* 4.05: APPRECIATION, DEPRECIATION & EXCHANGE RATE SYSTEMS            */}
      {/* =================================================================== */}
      <article
        id="ch4-sec-5"
        className="scroll-mt-24 bg-white dark:bg-[#141a18] rounded-3xl border border-blue-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-xs"
      >
        {renderSectionHeader(
          'ch4-sec-5',
          'Module 4.05 • Currency Movements & Regimes',
          'Appreciation, Depreciation & Exchange Rate Systems'
        )}

        <div className="space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">
          {/* Interactive Rupee Explorer */}
          <div className="p-5 sm:p-6 rounded-2xl bg-blue-50/70 dark:bg-slate-900 border border-blue-200 dark:border-slate-700 space-y-4 no-print">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Interactive Rupee–Dollar Impact Explorer (Base Rate: $1 = ₹84)
                </span>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                  Slide the Exchange Rate to See Real-Life Effects on Exports &amp; Imports
                </h3>
              </div>
              <span className="px-3.5 py-1.5 rounded-xl bg-blue-700 text-white font-mono text-sm font-bold">
                $1 = ₹{simRate}
              </span>
            </div>
            <input
              type="range"
              min={74}
              max={94}
              step={1}
              value={simRate}
              onChange={(e) => setSimRate(Number(e.target.value))}
              className="w-full accent-blue-700"
            />
            <div className="grid sm:grid-cols-3 gap-3 text-xs sm:text-sm">
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-blue-100 dark:border-slate-700">
                <div className="text-slate-500">Currency Status vs ₹84/$</div>
                <div className="font-bold text-base mt-0.5 text-slate-900 dark:text-white">
                  {simRate > baseRate
                    ? `Rupee Depreciated (+₹${simRate - baseRate}/$)`
                    : simRate < baseRate
                    ? `Rupee Appreciated (−₹${baseRate - simRate}/$)`
                    : 'At Equilibrium Base (₹84/$)'}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-blue-100 dark:border-slate-700">
                <div className="text-slate-500">Exporter Earnings ($1,000 sale)</div>
                <div className="font-bold text-base mt-0.5 text-emerald-700 dark:text-emerald-400">
                  ₹{(exportUsd * simRate).toLocaleString('en-IN')}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-blue-100 dark:border-slate-700">
                <div className="text-slate-500">Importer / Tuition Cost ($1,000)</div>
                <div className="font-bold text-base mt-0.5 text-red-700 dark:text-red-400">
                  ₹{(importUsd * simRate).toLocaleString('en-IN')}
                </div>
              </div>
            </div>
          </div>

          {/* Appreciation vs Depreciation */}
          <CurrencyShiftDiagram />

          <div className="grid md:grid-cols-2 gap-5 text-sm">
            <div className="p-5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
              <h3 className="font-bold text-lg text-emerald-900 dark:text-emerald-300">
                Appreciation of Domestic Currency (₹85/$ → ₹80/$)
              </h3>
              <p className="mt-1">
                Market-driven <strong>rise</strong> in value of domestic currency (fewer ₹ needed for $1).
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-xs sm:text-sm">
                <li><strong>Imports:</strong> Cheaper in Rupees → Imports rise.</li>
                <li><strong>Exports:</strong> Costlier for foreigners → Exports fall.</li>
                <li><strong>Foreign Travel &amp; Education:</strong> Cheaper for Indians going abroad.</li>
                <li><strong>Remittances in ₹:</strong> Each Dollar sent home yields fewer Rupees.</li>
              </ul>
            </div>
            <div className="p-5 rounded-2xl bg-red-50/60 dark:bg-red-950/30 border border-red-200 dark:border-red-800">
              <h3 className="font-bold text-lg text-red-900 dark:text-red-300">
                Depreciation of Domestic Currency (₹80/$ → ₹86/$)
              </h3>
              <p className="mt-1">
                Market-driven <strong>fall</strong> in value of domestic currency (more ₹ needed for $1).
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-xs sm:text-sm">
                <li><strong>Exports:</strong> Cheaper for foreigners → Exports rise.</li>
                <li><strong>Imports:</strong> Costlier in Rupees → Imports fall.</li>
                <li><strong>Inbound Tourism:</strong> India becomes cheaper for foreign tourists → rises.</li>
                <li><strong>Overseas Education:</strong> Becomes costlier for Indian students abroad.</li>
              </ul>
            </div>
          </div>

          {/* Exchange Rate Regimes */}
          <ExchangeRegimesDiagram />

          {/* Fixed vs Flexible Comparison Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse rounded-2xl overflow-hidden border border-blue-200 dark:border-slate-700">
              <thead>
                <tr className="bg-blue-700 text-white text-left">
                  <th className="p-3.5 font-semibold">Feature</th>
                  <th className="p-3.5 font-semibold">Fixed Exchange Rate System</th>
                  <th className="p-3.5 font-semibold">Flexible Exchange Rate System</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
                <tr>
                  <td className="p-3.5 font-semibold">Determination</td>
                  <td className="p-3.5">Officially fixed &amp; defended by Government / Central Bank.</td>
                  <td className="p-3.5">Determined purely by market Demand &amp; Supply of forex.</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">Terms for Rate Changes</td>
                  <td className="p-3.5"><strong>Devaluation</strong> (downward) &amp; <strong>Revaluation</strong> (upward).</td>
                  <td className="p-3.5"><strong>Depreciation</strong> (downward) &amp; <strong>Appreciation</strong> (upward).</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">Forex Reserve Requirement</td>
                  <td className="p-3.5">Very high reserves needed to defend the fixed peg.</td>
                  <td className="p-3.5">Minimal reserves required since rate adjusts automatically.</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">Merits</td>
                  <td className="p-3.5">Stability in foreign trade, prevents speculative panic, aids long-term contracts.</td>
                  <td className="p-3.5">Automatic BOP adjustment, monetary policy independence, no reserve drain.</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">Demerits</td>
                  <td className="p-3.5">Rigid against shocks, speculative attacks, loss of monetary autonomy.</td>
                  <td className="p-3.5">Daily volatility, exchange risk for traders, possible imported inflation.</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Managed Floating */}
          <div className="p-5 rounded-2xl bg-sky-50/70 dark:bg-slate-900 border border-sky-200 dark:border-slate-700">
            <h3 className="font-bold text-lg text-sky-900 dark:text-sky-300">
              Managed Floating Exchange Rate System ("Dirty Floating")
            </h3>
            <p className="text-sm mt-1">
              Used by India and most major economies today, <strong>Managed Floating</strong> blends market flexibility with central bank stability. Daily exchange rates move according to market demand and supply, but the <strong>RBI intervenes</strong> when volatility turns excessive—selling US Dollars to curb sharp Rupee depreciation and buying US Dollars to prevent sharp appreciation that would hurt Indian exporters.
            </p>
          </div>

          {/* Clearly Marked Supplementary Section: Foreign Exchange Reserves */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border-2 border-dashed border-slate-300 dark:border-slate-700">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-bold uppercase">
                Supplementary (Additional Understanding)
              </span>
              <span className="text-xs text-slate-500">
                Marked as supplementary — not separately prescribed as a standalone compulsory syllabus topic in CBSE Class 12
              </span>
            </div>
            <h4 className="font-bold text-base text-slate-900 dark:text-white">
              Foreign Exchange Reserves (Role &amp; Components)
            </h4>
            <p className="text-xs sm:text-sm mt-1">
              <strong>Meaning:</strong> Foreign exchange reserves are reserve assets held by a country’s Central Bank (RBI in India), mainly consisting of foreign currency assets (US Dollars, Euros, etc.), gold reserves, Special Drawing Rights (SDRs), and Reserve Tranche Position with the IMF.
              <br />
              <strong>Purpose:</strong> They act as an emergency cushion to finance temporary BOP deficits, support managed floating intervention, and maintain global confidence in the Rupee.
            </p>
          </div>
        </div>

        {renderPrevNext(4)}
      </article>

      {/* =================================================================== */}
      {/* 4.06: UNDERSTAND FROM ZERO, FORMULAS & SOLVED NUMERICALS            */}
      {/* =================================================================== */}
      <article
        id="ch4-sec-6"
        className="scroll-mt-24 bg-white dark:bg-[#141a18] rounded-3xl border border-blue-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-xs"
      >
        {renderSectionHeader(
          'ch4-sec-6',
          'Module 4.06 • Concept Clarity, Formulas & Maths',
          'Understand From Zero, Formula Library & Solved Numericals'
        )}

        <div className="space-y-10 text-slate-700 dark:text-slate-300">
          {/* Understand From Zero */}
          <div className="space-y-4">
            <div>
              <h3 className="editorial-heading text-2xl font-bold text-blue-900 dark:text-blue-300">
                UNDERSTAND FROM ZERO — Tricky Chapter 4 Concepts Made Effortless
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Click any topic below for simple English, a daily-life analogy, NCERT definition, step-by-step breakdown, CBSE question pattern, and exam-ready answer.
              </p>
            </div>
            <div className="space-y-3">
              {CH4_UNDERSTAND_FROM_ZERO.map((topic) => {
                const isOpen = openUfz === topic.id;
                return (
                  <div
                    key={topic.id}
                    className="rounded-2xl border border-blue-200 dark:border-slate-700 overflow-hidden bg-white dark:bg-slate-900"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenUfz(isOpen ? '' : topic.id)}
                      className="w-full text-left px-5 py-4 flex items-center justify-between gap-3 bg-blue-50/60 dark:bg-slate-800/60 hover:bg-blue-50 dark:hover:bg-slate-800 transition"
                    >
                      <span className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                        {topic.title}
                      </span>
                      <span className="text-xs font-bold text-blue-700 dark:text-blue-400 shrink-0">
                        {isOpen ? 'Hide ▲' : 'Read ▼'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="p-5 space-y-4 text-sm border-t border-blue-100 dark:border-slate-800">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                            <strong className="text-blue-800 dark:text-blue-300 block mb-1">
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
              Chapter 4 Formula Library (Click to Copy)
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {CH4_FORMULAS.map((f, idx) => (
                <div key={idx} className="blue-formula-box p-4 rounded-2xl flex flex-col justify-between gap-2">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-bold text-sm text-blue-900 dark:text-blue-300">{f.title}</h4>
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
              {CH4_NUMERICALS.map((num, idx) => {
                const isOpen = !!openSteps[num.id];
                return (
                  <div
                    key={num.id}
                    className="p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-900"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                        Problem {idx + 1} • {num.category}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenSteps((prev) => ({ ...prev, [num.id]: !prev[num.id] }))
                        }
                        className="text-xs font-semibold px-3 py-1 rounded-lg bg-white dark:bg-slate-800 border border-blue-200 dark:border-slate-700 text-blue-800 dark:text-blue-300 no-print"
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
                        <div className="font-mono text-blue-900 dark:text-blue-300">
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

            {/* Interactive Self-Check Numerical Solver */}
            <div className="p-5 rounded-2xl bg-blue-50/70 dark:bg-slate-900 border border-blue-200 dark:border-slate-700 space-y-3 no-print">
              <h4 className="font-bold text-base text-blue-900 dark:text-blue-300">
                Quick Numerical Self-Check: BOT Calculator &amp; Challenge
              </h4>
              <p className="text-xs sm:text-sm">
                Enter Exports of Goods and Imports of Goods (in ₹ crore), compute the Balance of Trade yourself first, and then check your answer.
              </p>
              <div className="grid sm:grid-cols-3 gap-3">
                <input
                  type="number"
                  value={numBotX}
                  onChange={(e) => {
                    setNumBotX(e.target.value);
                    setNumSelfChecked(false);
                  }}
                  placeholder="Exports of Goods (e.g. 6400)"
                  className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                />
                <input
                  type="number"
                  value={numBotM}
                  onChange={(e) => {
                    setNumBotM(e.target.value);
                    setNumSelfChecked(false);
                  }}
                  placeholder="Imports of Goods (e.g. 7900)"
                  className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                />
                <input
                  type="number"
                  value={numSelfAnswer}
                  onChange={(e) => {
                    setNumSelfAnswer(e.target.value);
                    setNumSelfChecked(false);
                  }}
                  placeholder="Your BOT Answer (₹ cr)"
                  className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                />
              </div>
              <button
                type="button"
                disabled={!numBotX || !numBotM || !numSelfAnswer}
                onClick={() => setNumSelfChecked(true)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                  numBotX && numBotM && numSelfAnswer
                    ? 'bg-blue-700 hover:bg-blue-800 text-white'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                }`}
              >
                Verify My Calculation
              </button>
              {numSelfChecked && (
                <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-blue-200 dark:border-slate-700 text-sm">
                  {Number(numSelfAnswer) === Number(numBotX) - Number(numBotM) ? (
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold">
                      ✓ Correct! BOT = {Number(numBotX) - Number(numBotM)} crore ({Number(numBotX) - Number(numBotM) >= 0 ? 'Trade Surplus' : 'Trade Deficit'}).
                    </span>
                  ) : (
                    <span className="text-amber-700 dark:text-amber-300 font-bold">
                      Check again: BOT = Exports ({numBotX}) − Imports ({numBotM}) = {Number(numBotX) - Number(numBotM)} crore.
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
      {/* 4.07: GLOSSARY, BOARD QUESTIONS, PRACTICE CENTRE & 30-MIN REVISION  */}
      {/* =================================================================== */}
      <article
        id="ch4-sec-7"
        className="scroll-mt-24 bg-white dark:bg-[#141a18] rounded-3xl border border-blue-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-xs"
      >
        {renderSectionHeader(
          'ch4-sec-7',
          'Module 4.07 • Glossary, Board Bank, Practice & Revision',
          'Glossary, CBSE Board Questions, Practice Centre & 30-Minute Revision'
        )}

        <div className="space-y-12 text-slate-700 dark:text-slate-300">
          {/* Alphabetical Glossary */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="editorial-heading text-2xl font-bold text-slate-900 dark:text-white">
                Complete Alphabetical Glossary ({CH4_GLOSSARY.length} Key Terms)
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
                  <div className="font-bold text-base text-blue-900 dark:text-blue-300">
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
                  <p className="p-2 rounded-lg bg-blue-50 dark:bg-slate-800 text-blue-950 dark:text-blue-200">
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
              {CH4_BOARD_QUESTIONS.map((bq) => {
                const draft = boardDrafts[bq.id] || '';
                const isRevealed = !!revealedBoardQs[bq.id];
                const canReveal = draft.trim().length >= 5;
                return (
                  <div
                    key={bq.id}
                    className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                        Board Q{bq.id} · {bq.marks}
                      </span>
                    </div>
                    <p className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white">
                      {bq.q}
                    </p>
                    <textarea
                      rows={2}
                      value={draft}
                      onChange={(e) =>
                        setBoardDrafts((prev) => ({ ...prev, [bq.id]: e.target.value }))
                      }
                      placeholder="Jot down your key points first to unlock the model CBSE answer..."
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
                          ? 'bg-blue-700 hover:bg-blue-800 text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      {isRevealed ? 'Hide Marking Scheme Answer' : 'View Marking Scheme Answer'}
                    </button>
                    {isRevealed && (
                      <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-slate-800 border border-blue-200 dark:border-slate-700 text-xs sm:text-sm whitespace-pre-line">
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
            chapterNumber={4}
            chapterTitle="Open Economy Macroeconomics"
            bank={CH4_PRACTICE_BANK}
            accentColor="blue"
          />

          {/* 30-Minute Last-Minute Revision Centre */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-blue-50 to-sky-50 dark:from-slate-900 dark:to-slate-800 border-2 border-blue-200 dark:border-slate-700 space-y-6">
            <div>
              <span className="px-3 py-1 rounded-full bg-blue-700 text-white text-xs font-bold uppercase tracking-wider">
                30-MINUTE LAST-MINUTE REVISION CENTRE
              </span>
              <h3 className="editorial-heading text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-3">
                Chapter 4 Rapid Revision Sheet
              </h3>
            </div>

            <div className="grid md:grid-cols-2 gap-5 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-700 space-y-2">
                <h4 className="font-bold text-blue-900 dark:text-blue-300">Key Definitions</h4>
                <ul className="space-y-1.5">
                  {CH4_REVISION_30MIN.keyDefinitions.map((d) => (
                    <li key={d.term}>
                      <strong>{d.term}:</strong> {d.text}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-700 space-y-2">
                <h4 className="font-bold text-blue-900 dark:text-blue-300">Must-Memorize Formulas</h4>
                <ul className="space-y-1.5 font-mono text-xs">
                  {CH4_REVISION_30MIN.mustMemorizeFormulas.map((f, i) => (
                    <li key={i}>• {f}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-700 space-y-2">
                <h4 className="font-bold text-blue-900 dark:text-blue-300">High-Yield Comparisons</h4>
                <ul className="list-disc pl-4 space-y-1">
                  {CH4_REVISION_30MIN.highYieldComparisons.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-2xl bg-red-50/70 dark:bg-red-950/30 border border-red-200 dark:border-red-800 space-y-2">
                <h4 className="font-bold text-red-900 dark:text-red-300">Common Exam Mistakes to Avoid</h4>
                <ul className="list-disc pl-4 space-y-1">
                  {CH4_REVISION_30MIN.commonMistakes.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-700 text-xs sm:text-sm space-y-2">
              <h4 className="font-bold text-blue-900 dark:text-blue-300">
                One-Page Chapter 4 Summary (Read 10 Mins Before Exam)
              </h4>
              <ul className="space-y-1">
                {CH4_REVISION_30MIN.onePageSummary.map((line, i) => (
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
