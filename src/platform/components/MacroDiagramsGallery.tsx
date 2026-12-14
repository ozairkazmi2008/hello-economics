import React, { useState } from 'react';
import { Bookmark, Layers } from 'lucide-react';
import { BookmarkEntry } from '../types';

export interface MacroDiagramSpec {
  id: string;
  num: number;
  chapterNum: number;
  chapterTitle: string;
  title: string;
  explanation: string;
  examPoints: string[];
  renderSvg: () => React.ReactNode;
}

export const MACRO_DIAGRAMS_LIST: MacroDiagramSpec[] = [
  {
    id: 'mdiag-1',
    num: 1,
    chapterNum: 1,
    chapterTitle: 'National Income',
    title: 'Two-Sector Circular Flow of Income (Real & Money Flows)',
    explanation:
      'Households supply factor services (land, labour, capital, enterprise) to Firms (Real Flow) and earn Factor Payments (Money Flow). Firms sell final goods & services to Households (Real Flow) in exchange for Consumption Expenditure (Money Flow).',
    examPoints: [
      'Real Flow = physical flow of factor services & final goods (no money involved).',
      'Money Flow = opposite flow of factor incomes & consumption spending.',
      'Proves Production ≡ Income ≡ Expenditure in national income accounting.',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 780 280" className="w-full h-auto" role="img" aria-label="Two-Sector Circular Flow">
        <rect x="0" y="0" width="780" height="280" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        <rect x="45" y="95" width="175" height="90" rx="14" fill="#0f766e" />
        <text x="132" y="135" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">HOUSEHOLDS</text>
        <text x="132" y="156" textAnchor="middle" fontSize="10.5" fill="#ccfbf1">Factor Owners &amp; Buyers</text>

        <rect x="560" y="95" width="175" height="90" rx="14" fill="#1d4ed8" />
        <text x="647" y="135" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">FIRMS</text>
        <text x="647" y="156" textAnchor="middle" fontSize="10.5" fill="#dbeafe">Producers of Final Output</text>

        {/* Top Real Flow: Factor Services */}
        <path d="M 165 95 C 230 28, 550 28, 615 95" fill="none" stroke="#15803d" strokeWidth="2.5" />
        <polygon points="609,88 621,90 616,100" fill="#15803d" />
        <text x="390" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803d">
          REAL FLOW: Factor Services (Land, Labour, Capital, Enterprise)
        </text>

        {/* Inner Top Money Flow: Factor Payments */}
        <path d="M 560 112 C 470 72, 310 72, 220 112" fill="none" stroke="#d97706" strokeWidth="2.3" strokeDasharray="5 3" />
        <polygon points="226,105 216,114 228,118" fill="#d97706" />
        <text x="390" y="75" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b45309">
          MONEY FLOW: Factor Payments (Rent, Wages, Interest, Profit)
        </text>

        {/* Inner Bottom Real Flow: Goods & Services */}
        <path d="M 560 168 C 470 208, 310 208, 220 168" fill="none" stroke="#15803d" strokeWidth="2.5" />
        <polygon points="226,162 216,166 225,175" fill="#15803d" />
        <text x="390" y="214" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#15803d">
          REAL FLOW: Final Goods &amp; Services
        </text>

        {/* Outer Bottom Money Flow: Consumption Expenditure */}
        <path d="M 165 185 C 230 255, 550 255, 615 185" fill="none" stroke="#d97706" strokeWidth="2.3" strokeDasharray="5 3" />
        <polygon points="608,185 619,180 617,192" fill="#d97706" />
        <text x="390" y="256" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">
          MONEY FLOW: Consumption Expenditure on Goods &amp; Services
        </text>
      </svg>
    ),
  },
  {
    id: 'mdiag-2',
    num: 2,
    chapterNum: 3,
    chapterTitle: 'Income & Employment',
    title: 'Consumption Function (C = C̄ + bY) & Break-Even Point',
    explanation:
      'The Consumption curve starts from positive vertical intercept C̄ (Autonomous Consumption even at Y = 0) and slopes upward at constant MPC (b < 1). Where C intersects the 45° Income line (C = Y), Saving equals zero (Break-Even Point).',
    examPoints: [
      'Below Break-Even Point B: C > Y (Dissaving, APC > 1).',
      'At Point B: C = Y (Zero saving, APC = 1).',
      'Above Point B: C < Y (Positive saving, APC < 1).',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 460 280" className="w-full h-auto max-w-lg mx-auto" role="img" aria-label="Consumption Function Graph">
        <rect x="0" y="0" width="460" height="280" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        <line x1="60" y1="235" x2="410" y2="235" stroke="#64748b" strokeWidth="2" />
        <line x1="60" y1="235" x2="60" y2="25" stroke="#64748b" strokeWidth="2" />
        <text x="235" y="264" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-stone-700 dark:fill-stone-300">Income (Y)</text>
        <text x="22" y="130" textAnchor="middle" fontSize="11.5" fontWeight="700" transform="rotate(-90 22 130)" className="fill-stone-700 dark:fill-stone-300">Consumption / Income</text>

        {/* 45 degree line */}
        <line x1="60" y1="235" x2="355" y2="42" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="5 4" />
        <text x="355" y="36" fontSize="10.5" fontWeight="700" className="fill-stone-500">Y = C + S (45°)</text>

        {/* Consumption curve */}
        <line x1="60" y1="185" x2="395" y2="75" stroke="#0284c7" strokeWidth="2.8" />
        <text x="395" y="68" textAnchor="end" fontSize="11" fontWeight="700" fill="#0284c7">C = C̄ + bY</text>

        {/* Break-Even Point */}
        <circle cx="212" cy="135" r="5" fill="#dc2626" />
        <line x1="212" y1="135" x2="212" y2="235" stroke="#dc2626" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="220" y="130" fontSize="10.5" fontWeight="700" fill="#dc2626">B (Break-Even: C = Y)</text>
        <text x="48" y="189" textAnchor="end" fontSize="11" fontWeight="700" fill="#0284c7">C̄</text>
        <text x="128" y="176" fontSize="9.5" fill="#b45309">Dissaving (C &gt; Y)</text>
        <text x="305" y="128" fontSize="9.5" fill="#15803d">Saving (Y &gt; C)</text>
      </svg>
    ),
  },
  {
    id: 'mdiag-3',
    num: 3,
    chapterNum: 3,
    chapterTitle: 'Income & Employment',
    title: 'Saving Function (S = −C̄ + (1 − b)Y)',
    explanation:
      'Derived directly from Consumption, Saving begins at a negative vertical intercept (−C̄) because autonomous consumption at zero income must be funded from past savings. As income rises, Saving crosses zero at Break-Even income Y₀ and turns positive.',
    examPoints: [
      'Slope of Saving curve = MPS = (1 − MPC).',
      'At Y = 0, S = −C̄ (Autonomous dissaving).',
      'S = 0 exactly below the Break-Even Point B.',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 460 280" className="w-full h-auto max-w-lg mx-auto" role="img" aria-label="Saving Function Graph">
        <rect x="0" y="0" width="460" height="280" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        <line x1="60" y1="165" x2="415" y2="165" stroke="#64748b" strokeWidth="2" />
        <line x1="60" y1="255" x2="60" y2="25" stroke="#64748b" strokeWidth="2" />
        <text x="395" y="182" fontSize="11" fontWeight="700" className="fill-stone-700 dark:fill-stone-300">Income (Y)</text>
        <text x="22" y="135" textAnchor="middle" fontSize="11" fontWeight="700" transform="rotate(-90 22 135)" className="fill-stone-700 dark:fill-stone-300">Saving (S)</text>

        <line x1="60" y1="225" x2="395" y2="55" stroke="#15803d" strokeWidth="2.8" />
        <text x="395" y="48" textAnchor="end" fontSize="11" fontWeight="700" fill="#15803d">S = −C̄ + (1−b)Y</text>
        <circle cx="178" cy="165" r="5" fill="#dc2626" />
        <text x="184" y="156" fontSize="10.5" fontWeight="700" fill="#dc2626">S = 0 (Break-Even Y₀)</text>
        <text x="48" y="229" textAnchor="end" fontSize="11" fontWeight="700" fill="#dc2626">−C̄</text>
        <text x="115" y="218" fontSize="9.5" fill="#dc2626">Dissaving (S &lt; 0)</text>
        <text x="290" y="128" fontSize="9.5" fill="#15803d">Positive Saving (S &gt; 0)</text>
      </svg>
    ),
  },
  {
    id: 'mdiag-4',
    num: 4,
    chapterNum: 3,
    chapterTitle: 'Income & Employment',
    title: 'Aggregate Demand (AD = C + I) Curve',
    explanation:
      'In a two-sector model, Aggregate Demand equals Consumption (C) plus horizontal Autonomous Investment (Ī). Adding constant Ī shifts the C curve upward parallel to itself, so AD slope remains MPC.',
    examPoints: [
      'Vertical intercept of AD = C̄ + Ī (> 0 even at Y = 0).',
      'AD is parallel to Consumption curve C; vertical gap equals Autonomous Investment Ī.',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 460 280" className="w-full h-auto max-w-lg mx-auto" role="img" aria-label="Aggregate Demand Curve">
        <rect x="0" y="0" width="460" height="280" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        <line x1="60" y1="235" x2="410" y2="235" stroke="#64748b" strokeWidth="2" />
        <line x1="60" y1="235" x2="60" y2="25" stroke="#64748b" strokeWidth="2" />
        <text x="235" y="264" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-stone-700 dark:fill-stone-300">Income / Output (Y)</text>
        <text x="22" y="130" textAnchor="middle" fontSize="11" fontWeight="700" transform="rotate(-90 22 130)" className="fill-stone-700 dark:fill-stone-300">AD / C / I</text>

        <line x1="60" y1="198" x2="395" y2="198" stroke="#d97706" strokeWidth="2.2" />
        <text x="395" y="191" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#b45309">Autonomous I = Ī</text>

        <line x1="60" y1="168" x2="395" y2="95" stroke="#0284c7" strokeWidth="2.2" strokeDasharray="5 3" />
        <text x="395" y="114" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#0284c7">Consumption (C)</text>

        <line x1="60" y1="131" x2="395" y2="58" stroke="#4f46e5" strokeWidth="3" />
        <text x="395" y="50" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#4338ca">AD = C + Ī</text>
        <text x="48" y="134" textAnchor="end" fontSize="10" fontWeight="700" fill="#4338ca">C̄+Ī</text>
      </svg>
    ),
  },
  {
    id: 'mdiag-5',
    num: 5,
    chapterNum: 3,
    chapterTitle: 'Income & Employment',
    title: 'Aggregate Supply (AS = Y = C + S) 45° Line',
    explanation:
      'In Keynesian short-run analysis with excess capacity and fixed prices, producers supply whatever output is demanded at constant price. Since total output equals total factor income (Y = C + S), the AS curve forms a 45° straight line from the origin.',
    examPoints: [
      'Every point on the 45° line maintains vertical AS equal to horizontal Income Y.',
      'AS represents planned output value before reaching full employment.',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 460 280" className="w-full h-auto max-w-lg mx-auto" role="img" aria-label="Aggregate Supply 45 Degree Line">
        <rect x="0" y="0" width="460" height="280" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        <line x1="65" y1="235" x2="405" y2="235" stroke="#64748b" strokeWidth="2" />
        <line x1="65" y1="235" x2="65" y2="25" stroke="#64748b" strokeWidth="2" />
        <text x="235" y="264" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-stone-700 dark:fill-stone-300">Income (Y)</text>
        <text x="24" y="130" textAnchor="middle" fontSize="11" fontWeight="700" transform="rotate(-90 24 130)" className="fill-stone-700 dark:fill-stone-300">Aggregate Supply (AS)</text>

        <line x1="65" y1="235" x2="365" y2="45" stroke="#0f766e" strokeWidth="3" />
        <text x="365" y="38" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#0f766e">AS = Y = C + S</text>
        <path d="M 110 235 A 45 45 0 0 0 100 212" fill="none" stroke="#0f766e" strokeWidth="1.5" />
        <text x="120" y="222" fontSize="11" fontWeight="700" fill="#0f766e">45°</text>
      </svg>
    ),
  },
  {
    id: 'mdiag-6',
    num: 6,
    chapterNum: 3,
    chapterTitle: 'Income & Employment',
    title: 'Equilibrium Income (AD–AS & S–I Approaches)',
    explanation:
      'Equilibrium income Y* occurs where ex-ante AD intersects the 45° AS line (Point E), which identically corresponds to ex-ante Saving intersecting ex-ante Investment (S = I) at Y*.',
    examPoints: [
      'Left of Y*: AD > AS (S < I) → Unplanned inventory fall → Output expands.',
      'Right of Y*: AD < AS (S > I) → Unplanned inventory rise → Output contracts.',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 460 280" className="w-full h-auto max-w-lg mx-auto" role="img" aria-label="AD AS Equilibrium Graph">
        <rect x="0" y="0" width="460" height="280" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        <line x1="60" y1="235" x2="410" y2="235" stroke="#64748b" strokeWidth="2" />
        <line x1="60" y1="235" x2="60" y2="25" stroke="#64748b" strokeWidth="2" />
        <text x="235" y="264" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-stone-700 dark:fill-stone-300">Income / Output (Y)</text>
        <text x="22" y="130" textAnchor="middle" fontSize="11" fontWeight="700" transform="rotate(-90 22 130)" className="fill-stone-700 dark:fill-stone-300">AD / AS</text>

        <line x1="60" y1="235" x2="375" y2="42" stroke="#0f766e" strokeWidth="2.5" />
        <text x="375" y="35" textAnchor="end" fontSize="11" fontWeight="700" fill="#0f766e">AS (45°)</text>

        <line x1="60" y1="168" x2="395" y2="68" stroke="#4f46e5" strokeWidth="2.8" />
        <text x="395" y="61" textAnchor="end" fontSize="11" fontWeight="700" fill="#4338ca">AD = C + I</text>

        <circle cx="222" cy="120" r="5.5" fill="#dc2626" />
        <line x1="222" y1="120" x2="222" y2="235" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="230" y="114" fontSize="11" fontWeight="700" fill="#dc2626">E (AD = AS)</text>
        <text x="222" y="250" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">Y*</text>
        <text x="125" y="132" fontSize="9.5" fill="#15803d">AD &gt; AS (Y rises)</text>
        <text x="305" y="132" fontSize="9.5" fill="#b45309">AD &lt; AS (Y falls)</text>
      </svg>
    ),
  },
  {
    id: 'mdiag-7',
    num: 7,
    chapterNum: 3,
    chapterTitle: 'Income & Employment',
    title: 'Investment Multiplier Shift (ΔY = k × ΔI)',
    explanation:
      'An upward shift in autonomous investment by ΔI shifts AD upward from AD₀ to AD₁, moving equilibrium from E₀ to E₁. Because AD slopes upward with MPC > 0, the horizontal expansion in income ΔY is k times larger than the vertical shift ΔI.',
    examPoints: [
      'k = ΔY / ΔI = 1 / (1 − MPC) = 1 / MPS.',
      'Steeper AD curve (higher MPC) produces a larger horizontal ΔY.',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 460 280" className="w-full h-auto max-w-lg mx-auto" role="img" aria-label="Investment Multiplier Diagram">
        <rect x="0" y="0" width="460" height="280" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        <line x1="60" y1="235" x2="410" y2="235" stroke="#64748b" strokeWidth="2" />
        <line x1="60" y1="235" x2="60" y2="25" stroke="#64748b" strokeWidth="2" />
        <line x1="60" y1="235" x2="385" y2="35" stroke="#0f766e" strokeWidth="2.4" />
        <text x="385" y="29" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#0f766e">AS (45°)</text>

        <line x1="60" y1="185" x2="395" y2="95" stroke="#64748b" strokeWidth="2.2" />
        <text x="395" y="112" textAnchor="end" fontSize="10.5" fontWeight="700" className="fill-stone-500">AD₀ = C + I₀</text>

        <line x1="60" y1="145" x2="395" y2="55" stroke="#4f46e5" strokeWidth="2.8" />
        <text x="395" y="48" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#4338ca">AD₁ = C + I₀ + ΔI</text>

        <circle cx="176" cy="154" r="4.5" fill="#475569" />
        <circle cx="282" cy="86" r="5" fill="#dc2626" />
        <line x1="176" y1="154" x2="176" y2="235" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="282" y1="86" x2="282" y2="235" stroke="#dc2626" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="176" y="250" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-stone-600 dark:fill-stone-300">Y₀</text>
        <text x="282" y="250" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#dc2626">Y₁</text>
        <text x="229" y="227" textAnchor="middle" fontSize="10" fontWeight="700" fill="#dc2626">← ΔY = k·ΔI →</text>
        <text x="72" y="167" fontSize="9.8" fontWeight="700" fill="#4338ca">↑ ΔI</text>
      </svg>
    ),
  },
  {
    id: 'mdiag-8',
    num: 8,
    chapterNum: 3,
    chapterTitle: 'Income & Employment',
    title: 'Excess Demand & Inflationary Gap',
    explanation:
      'When actual Aggregate Demand (AD₁) exceeds the Aggregate Demand required at Full Employment (AD_F), the vertical gap EF between AD₁ and AD_F at full-employment output Y_F is the Inflationary Gap—driving prices upward because real output cannot grow beyond Y_F.',
    examPoints: [
      'Inflationary Gap = AD₁ − AD_F at Full Employment level Y_F.',
      'Corrected by cutting Govt spending, raising taxes, raising Repo/CRR, or OMO bond sales.',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 460 280" className="w-full h-auto max-w-lg mx-auto" role="img" aria-label="Inflationary Gap Diagram">
        <rect x="0" y="0" width="460" height="280" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        <line x1="60" y1="235" x2="410" y2="235" stroke="#64748b" strokeWidth="2" />
        <line x1="60" y1="235" x2="60" y2="25" stroke="#64748b" strokeWidth="2" />
        <line x1="60" y1="235" x2="375" y2="42" stroke="#0f766e" strokeWidth="2.4" />
        <text x="375" y="35" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#0f766e">AS (45°)</text>

        <line x1="60" y1="180" x2="395" y2="90" stroke="#0284c7" strokeWidth="2.3" />
        <text x="395" y="106" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#0284c7">AD_F (Full Emp.)</text>

        <line x1="60" y1="138" x2="395" y2="48" stroke="#dc2626" strokeWidth="2.8" />
        <text x="395" y="42" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#dc2626">AD₁ (Excess)</text>

        <circle cx="195" cy="144" r="4.5" fill="#0284c7" />
        <circle cx="195" cy="102" r="4.5" fill="#dc2626" />
        <line x1="195" y1="102" x2="195" y2="235" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="195" y="250" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">Y_F</text>
        <text x="204" y="126" fontSize="10" fontWeight="700" fill="#dc2626">Inflationary Gap (EF)</text>
      </svg>
    ),
  },
  {
    id: 'mdiag-9',
    num: 9,
    chapterNum: 3,
    chapterTitle: 'Income & Employment',
    title: 'Deficient Demand & Deflationary Gap',
    explanation:
      'When planned Aggregate Demand (AD₀) falls short of the Aggregate Demand needed to maintain Full Employment (AD_F), equilibrium settles below full employment (at Y_U), leaving an output gap and involuntary unemployment. The vertical shortfall EF at Y_F is the Deflationary Gap.',
    examPoints: [
      'Deflationary Gap = AD_F − AD₀ at Full Employment Y_F.',
      'Results in underemployment equilibrium at Y_U < Y_F.',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 460 280" className="w-full h-auto max-w-lg mx-auto" role="img" aria-label="Deflationary Gap Diagram">
        <rect x="0" y="0" width="460" height="280" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        <line x1="60" y1="235" x2="410" y2="235" stroke="#64748b" strokeWidth="2" />
        <line x1="60" y1="235" x2="60" y2="25" stroke="#64748b" strokeWidth="2" />
        <line x1="60" y1="235" x2="375" y2="42" stroke="#0f766e" strokeWidth="2.4" />
        <text x="375" y="35" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#0f766e">AS (45°)</text>

        <line x1="60" y1="142" x2="395" y2="52" stroke="#0284c7" strokeWidth="2.4" />
        <text x="395" y="46" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#0284c7">AD_F (Required)</text>

        <line x1="60" y1="184" x2="395" y2="94" stroke="#d97706" strokeWidth="2.8" />
        <text x="395" y="110" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#b45309">AD₀ (Actual)</text>

        <circle cx="285" cy="96" r="4.5" fill="#0284c7" />
        <circle cx="285" cy="124" r="4.5" fill="#b45309" />
        <line x1="285" y1="96" x2="285" y2="235" stroke="#0284c7" strokeWidth="1.4" strokeDasharray="3 3" />
        <text x="285" y="250" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0284c7">Y_F</text>
        <text x="294" y="114" fontSize="10" fontWeight="700" fill="#b45309">Deflationary Gap</text>
        <circle cx="182" cy="158" r="4" fill="#b45309" />
        <line x1="182" y1="158" x2="182" y2="235" stroke="#b45309" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="182" y="250" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b45309">Y_U</text>
      </svg>
    ),
  },
  {
    id: 'mdiag-10',
    num: 10,
    chapterNum: 5,
    chapterTitle: 'Balance of Payments',
    title: 'Foreign Exchange Market Equilibrium (Demand & Supply of Forex)',
    explanation:
      'In a flexible exchange rate market, Demand for foreign currency slopes downward (cheaper dollars raise Indian imports/travel) while Supply of foreign currency slopes upward (higher ₹/$ makes Indian exports cheaper globally, raising forex inflow). Equilibrium rate R* clears the market at E.',
    examPoints: [
      'Above R*: Excess Supply of Forex → Rate falls back to R* (Rupee appreciates).',
      'Below R*: Excess Demand for Forex → Rate rises back to R* (Rupee depreciates).',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 460 280" className="w-full h-auto max-w-lg mx-auto" role="img" aria-label="Foreign Exchange Market Equilibrium">
        <rect x="0" y="0" width="460" height="280" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        <line x1="65" y1="235" x2="405" y2="235" stroke="#64748b" strokeWidth="2" />
        <line x1="65" y1="235" x2="65" y2="25" stroke="#64748b" strokeWidth="2" />
        <text x="235" y="264" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-stone-700 dark:fill-stone-300">Quantity of Foreign Exchange ($)</text>
        <text x="22" y="130" textAnchor="middle" fontSize="11" fontWeight="700" transform="rotate(-90 22 130)" className="fill-stone-700 dark:fill-stone-300">Exchange Rate (₹ / $)</text>

        {/* Demand */}
        <line x1="105" y1="50" x2="365" y2="210" stroke="#dc2626" strokeWidth="2.8" />
        <text x="368" y="206" fontSize="11" fontWeight="700" fill="#dc2626">D_f</text>

        {/* Supply */}
        <line x1="105" y1="210" x2="365" y2="50" stroke="#15803d" strokeWidth="2.8" />
        <text x="368" y="56" fontSize="11" fontWeight="700" fill="#15803d">S_f</text>

        {/* Equilibrium */}
        <circle cx="235" cy="130" r="5.5" fill="#1d4ed8" />
        <line x1="65" y1="130" x2="235" y2="130" stroke="#1d4ed8" strokeWidth="1.4" strokeDasharray="3 3" />
        <line x1="235" y1="130" x2="235" y2="235" stroke="#1d4ed8" strokeWidth="1.4" strokeDasharray="3 3" />
        <text x="54" y="134" textAnchor="end" fontSize="11" fontWeight="700" fill="#1d4ed8">R*</text>
        <text x="235" y="250" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4ed8">Q*</text>
        <text x="247" y="128" fontSize="11" fontWeight="700" fill="#1d4ed8">E (D = S)</text>
      </svg>
    ),
  },
];

interface MacroDiagramsGalleryProps {
  bookmarkedIds?: Set<string>;
  onToggleBookmark?: (entry: BookmarkEntry) => void;
}

export const MacroDiagramsGallery: React.FC<MacroDiagramsGalleryProps> = ({
  bookmarkedIds,
  onToggleBookmark,
}) => {
  const [chFilter, setChFilter] = useState<'all' | number>('all');

  const filtered =
    chFilter === 'all'
      ? MACRO_DIAGRAMS_LIST
      : MACRO_DIAGRAMS_LIST.filter((d) => d.chapterNum === chFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest-700 dark:text-forest-400">
            <Layers className="w-4 h-4" />
            <span>Macroeconomics Visual Learning Centre</span>
          </div>
          <h2 className="editorial-heading text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white mt-0.5">
            Labelled Macroeconomics Diagrams ({filtered.length})
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400">
            Every key NCERT graph with axis labels, equilibrium points, and exam takeaways.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(['all', 1, 3, 5] as const).map((c) => (
            <button
              key={String(c)}
              type="button"
              onClick={() => setChFilter(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                chFilter === c
                  ? 'bg-forest-700 text-white'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300'
              }`}
            >
              {c === 'all' ? 'All Diagrams (10)' : `Chapter ${c}`}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {filtered.map((diag) => {
          const isBm = bookmarkedIds?.has(diag.id) ?? false;
          return (
            <article
              key={diag.id}
              className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-forest-700 dark:text-forest-400">
                    Diagram {diag.num} • Ch {diag.chapterNum}: {diag.chapterTitle}
                  </span>
                  <h3 className="editorial-heading text-lg font-bold text-stone-900 dark:text-white mt-0.5">
                    {diag.title}
                  </h3>
                </div>
                {onToggleBookmark && (
                  <button
                    type="button"
                    onClick={() =>
                      onToggleBookmark({
                        id: diag.id,
                        book: 'macro',
                        kind: 'diagram',
                        title: diag.title,
                        subtitle: `Macro Ch ${diag.chapterNum}`,
                        chapterNum: diag.chapterNum,
                      })
                    }
                    className={`p-2 rounded-lg border transition shrink-0 ${
                      isBm
                        ? 'bg-amber-50 border-amber-300 text-amber-600'
                        : 'border-stone-200 dark:border-stone-700 text-stone-400 hover:text-amber-500'
                    }`}
                    aria-label="Bookmark Diagram"
                  >
                    <Bookmark className={`w-4 h-4 ${isBm ? 'fill-amber-500' : ''}`} />
                  </button>
                )}
              </div>

              <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 p-2">
                {diag.renderSvg()}
              </div>

              <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                {diag.explanation}
              </p>

              <div className="p-3.5 rounded-xl bg-forest-50/70 dark:bg-forest-950/30 border border-forest-200 dark:border-forest-900">
                <div className="text-[11px] font-bold uppercase tracking-wider text-forest-800 dark:text-forest-300 mb-1">
                  Exam Takeaways
                </div>
                <ul className="space-y-1 text-xs text-stone-700 dark:text-stone-300 list-disc pl-4">
                  {diag.examPoints.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
