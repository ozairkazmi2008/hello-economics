import React, { useState } from 'react';
import { IedUnitId } from '../types';

export interface IedDiagramMeta {
  id: string;
  num: number;
  unit: IedUnitId;
  lessonIds: number[];
  title: string;
  subtitle: string;
  explanation: string;
  examPoints: string[];
  renderSvg: () => React.ReactNode;
}

export const IED_DIAGRAMS: IedDiagramMeta[] = [
  {
    id: 'diag-timeline',
    num: 1,
    unit: 6,
    lessonIds: [1, 2, 6, 8],
    title: 'Timeline of Major Indian Economic Developments (1947–2017)',
    subtitle: 'Chronological milestones from Independence through Planning, LPG Reforms & Tax Modernisation',
    explanation:
      'Understanding chronological order helps link cause and effect across Unit 6—from colonial stagnation to Five Year Plans (1951), Green Revolution (mid-1960s), the 1991 LPG watershed, Demonetisation (8 Nov 2016), and GST (1 July 2017).',
    examPoints: [
      '1921: Year of Great Divide (Stage 1 to Stage 2 demographic transition).',
      '1950: Planning Commission | 1955: Karve Committee | 1956: IPR Schedule A/B/C.',
      '1991: New Economic Policy (LPG) | 1995: WTO founded.',
      '8 Nov 2016: Demonetisation | 1 July 2017: GST rollout.',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 820 260" className="w-full h-auto" role="img" aria-label="Timeline of Major Indian Economic Developments">
        <rect x="0" y="0" width="820" height="260" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        {/* Main horizontal spine */}
        <line x1="45" y1="130" x2="775" y2="130" stroke="#0d9488" strokeWidth="3.5" strokeLinecap="round" />
        {[
          { x: 65, yr: '1921', label: 'Great Divide', sub: 'Stage 2 Pop.', top: true, col: '#0f766e' },
          { x: 155, yr: '1947', label: 'Independence', sub: 'Stagnant Eco.', top: false, col: '#0f766e' },
          { x: 245, yr: '1950–56', label: 'Plans & IPR', sub: 'Mixed Eco.', top: true, col: '#0284c7' },
          { x: 345, yr: 'Mid-1960s', label: 'Green Rev.', sub: 'HYV Wheat/Rice', top: false, col: '#15803d' },
          { x: 445, yr: '1982', label: 'NABARD', sub: 'Apex Rural Credit', top: true, col: '#b45309' },
          { x: 545, yr: '1991', label: 'NEP (LPG)', sub: 'Lib·Priv·Glob', top: false, col: '#4f46e5' },
          { x: 645, yr: '1995', label: 'WTO', sub: 'Global Trade', top: true, col: '#4f46e5' },
          { x: 745, yr: '2016–17', label: 'DeMon & GST', sub: '8 Nov / 1 Jul', top: false, col: '#be123c' },
        ].map((m) => (
          <g key={m.yr}>
            <line
              x1={m.x}
              y1="130"
              x2={m.x}
              y2={m.top ? 88 : 172}
              stroke={m.col}
              strokeWidth="2"
              strokeDasharray="3 2"
            />
            <circle cx={m.x} cy="130" r="6.5" fill={m.col} stroke="#ffffff" strokeWidth="2" />
            <rect
              x={m.x - 44}
              y={m.top ? 22 : 174}
              width="88"
              height="62"
              rx="8"
              fill={m.col}
              fillOpacity="0.12"
              stroke={m.col}
              strokeWidth="1.2"
            />
            <text
              x={m.x}
              y={m.top ? 41 : 193}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill={m.col}
            >
              {m.yr}
            </text>
            <text
              x={m.x}
              y={m.top ? 57 : 209}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              className="fill-stone-800 dark:fill-stone-100"
            >
              {m.label}
            </text>
            <text
              x={m.x}
              y={m.top ? 72 : 224}
              textAnchor="middle"
              fontSize="9.2"
              className="fill-stone-600 dark:fill-stone-400"
            >
              {m.sub}
            </text>
          </g>
        ))}
      </svg>
    ),
  },
  {
    id: 'diag-plan-goals',
    num: 2,
    unit: 6,
    lessonIds: [2],
    title: 'Four Common Goals of Five Year Plans & Potential Trade-offs',
    subtitle: 'Growth, Modernisation, Self-Reliance, and Equity within India’s 20-Year Perspective Plan',
    explanation:
      'Every Five Year Plan balanced four pillars—often creating real policy trade-offs (for example, rapid machine-based Modernisation can clash temporarily with Equity if unskilled workers lose jobs).',
    examPoints: [
      'Growth = higher GDP capacity & output of goods and services.',
      'Modernisation = new technology + progressive social outlook (gender equality).',
      'Self-Reliance = reducing import & foreign-aid vulnerability in food/strategic items.',
      'Equity = ensuring growth reaches poor households with food, shelter, health & education.',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 800 310" className="w-full h-auto" role="img" aria-label="Four Common Goals of Five Year Plans">
        <rect x="0" y="0" width="800" height="310" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        {/* Center Hub */}
        <rect x="295" y="112" width="210" height="86" rx="14" fill="#0f766e" />
        <text x="400" y="147" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#ffffff">
          FIVE YEAR PLANS
        </text>
        <text x="400" y="167" textAnchor="middle" fontSize="11" fill="#ccfbf1">
          20-Year Perspective Framework
        </text>
        <text x="400" y="184" textAnchor="middle" fontSize="10" fill="#99f6e4">
          Planning Commission (1950)
        </text>

        {/* Connectors */}
        <line x1="295" y1="135" x2="215" y2="80" stroke="#0d9488" strokeWidth="2.2" />
        <line x1="505" y1="135" x2="585" y2="80" stroke="#0284c7" strokeWidth="2.2" />
        <line x1="295" y1="175" x2="215" y2="230" stroke="#b45309" strokeWidth="2.2" />
        <line x1="505" y1="175" x2="585" y2="230" stroke="#4f46e5" strokeWidth="2.2" />

        {/* Goal 1 */}
        <rect x="30" y="26" width="220" height="92" rx="12" fill="#0d9488" fillOpacity="0.12" stroke="#0d9488" strokeWidth="1.5" />
        <text x="140" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f766e">1. GROWTH</text>
        <text x="140" y="70" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">Expand productive capacity,</text>
        <text x="140" y="86" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">capital stock &amp; real GDP</text>
        <text x="140" y="104" textAnchor="middle" fontSize="9.5" fill="#0f766e">Indicator: GDP &amp; Sector Shares</text>

        {/* Goal 2 */}
        <rect x="550" y="26" width="220" height="92" rx="12" fill="#0284c7" fillOpacity="0.12" stroke="#0284c7" strokeWidth="1.5" />
        <text x="660" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0369a1">2. MODERNISATION</text>
        <text x="660" y="70" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">New technology (HYV/machines)</text>
        <text x="660" y="86" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">+ social outlook (gender equity)</text>
        <text x="660" y="104" textAnchor="middle" fontSize="9.5" fill="#0369a1">Not mere Western imitation</text>

        {/* Goal 3 */}
        <rect x="30" y="192" width="220" height="92" rx="12" fill="#b45309" fillOpacity="0.12" stroke="#b45309" strokeWidth="1.5" />
        <text x="140" y="216" textAnchor="middle" fontSize="13" fontWeight="700" fill="#b45309">3. SELF-RELIANCE</text>
        <text x="140" y="236" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">Produce essentials at home;</text>
        <text x="140" y="252" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">avoid foreign food/aid pressure</text>
        <text x="140" y="270" textAnchor="middle" fontSize="9.5" fill="#b45309">Protects national sovereignty</text>

        {/* Goal 4 */}
        <rect x="550" y="192" width="220" height="92" rx="12" fill="#4f46e5" fillOpacity="0.12" stroke="#4f46e5" strokeWidth="1.5" />
        <text x="660" y="216" textAnchor="middle" fontSize="13" fontWeight="700" fill="#4338ca">4. EQUITY</text>
        <text x="660" y="236" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">Reduce extreme inequality;</text>
        <text x="660" y="252" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">basic needs for every citizen</text>
        <text x="660" y="270" textAnchor="middle" fontSize="9.5" fill="#4338ca">Makes growth truly inclusive</text>
      </svg>
    ),
  },
  {
    id: 'diag-agri-green',
    num: 3,
    unit: 6,
    lessonIds: [3],
    title: 'Agricultural Transformation (1950–1990): Land Reforms & Green Revolution',
    subtitle: 'Twin institutional and technological engines from PL-480 import dependence to food self-sufficiency',
    explanation:
      'India combined institutional Land Reforms (removing zamindars and setting land ceilings) with technological Green Revolution (HYV seeds + assured irrigation + fertilisers) to build marketable surplus and FCI buffer stocks.',
    examPoints: [
      'Abolition of Zamindari brought ~200 lakh tenants into direct contact with the state.',
      'Phase 1 Green Revolution (mid-1960s): Punjab, Haryana, AP, TN (wheat/rice).',
      'Marketable surplus lowered real food prices and enabled public buffer stocks.',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 800 300" className="w-full h-auto" role="img" aria-label="Agricultural Development Flowchart">
        <rect x="0" y="0" width="800" height="300" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        {/* Top Root */}
        <rect x="235" y="20" width="330" height="48" rx="10" fill="#15803d" />
        <text x="400" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff">
          INDIAN AGRICULTURE STRATEGY (1950–1990)
        </text>
        <text x="400" y="58" textAnchor="middle" fontSize="10" fill="#dcfce7">
          Overcoming Low Productivity &amp; Food Shortages
        </text>

        <line x1="310" y1="68" x2="200" y2="105" stroke="#15803d" strokeWidth="2.2" />
        <line x1="490" y1="68" x2="600" y2="105" stroke="#0d9488" strokeWidth="2.2" />

        {/* Institutional Branch */}
        <rect x="40" y="105" width="320" height="96" rx="12" fill="#15803d" fillOpacity="0.1" stroke="#15803d" strokeWidth="1.5" />
        <text x="200" y="128" textAnchor="middle" fontSize="12" fontWeight="700" fill="#15803d">
          A. INSTITUTIONAL: LAND REFORMS
        </text>
        <text x="200" y="149" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">
          • Abolition of Intermediaries (Zamindars)
        </text>
        <text x="200" y="167" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">
          • Land Ceiling (max holding size fixed)
        </text>
        <text x="200" y="185" textAnchor="middle" fontSize="9.8" fill="#166534">
          Best executed in Kerala &amp; West Bengal
        </text>

        {/* Technological Branch */}
        <rect x="440" y="105" width="320" height="96" rx="12" fill="#0d9488" fillOpacity="0.1" stroke="#0d9488" strokeWidth="1.5" />
        <text x="600" y="128" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f766e">
          B. TECHNOLOGICAL: GREEN REVOLUTION
        </text>
        <text x="600" y="149" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">
          • HYV Seeds (Wheat &amp; Rice) + Fertilisers
        </text>
        <text x="600" y="167" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">
          • Assured Irrigation + Subsidies &amp; Rural Credit
        </text>
        <text x="600" y="185" textAnchor="middle" fontSize="9.8" fill="#0f766e">
          Phase 1: Punjab, Haryana, AP, TN → Phase 2: All-India
        </text>

        {/* Converging Outcomes */}
        <line x1="200" y1="201" x2="360" y2="226" stroke="#15803d" strokeWidth="2" />
        <line x1="600" y1="201" x2="440" y2="226" stroke="#0d9488" strokeWidth="2" />

        <rect x="120" y="226" width="560" height="56" rx="12" fill="#b45309" fillOpacity="0.12" stroke="#b45309" strokeWidth="1.5" />
        <text x="400" y="249" textAnchor="middle" fontSize="12" fontWeight="700" fill="#b45309">
          OUTCOMES: Food Self-Sufficiency • Higher Marketable Surplus • Buffer Stocks
        </text>
        <text x="400" y="268" textAnchor="middle" fontSize="10" className="fill-stone-700 dark:fill-stone-300">
          Watch-outs: Regional &amp; crop bias (wheat/rice vs pulses), risk of pest attacks, subsidy debate
        </text>
      </svg>
    ),
  },
  {
    id: 'diag-ipr-1956',
    num: 4,
    unit: 6,
    lessonIds: [4],
    title: 'Industrial Policy Resolution (IPR 1956) & SSI Protection Architecture',
    subtitle: 'Three-Schedule classification and Karve Committee (1955) small-scale industry incentives',
    explanation:
      'IPR 1956 gave the public sector the "commanding heights" of heavy industry while regulating private industry through licensing and promoting Small-Scale Industries (SSIs) for rural job creation.',
    examPoints: [
      'Schedule A (17): Exclusive state ownership (e.g., arms, atomic energy, iron & steel).',
      'Schedule B (12): Progressively state-owned; private sector supplements state effort.',
      'Schedule C: Remaining industries open to private sector under industrial licensing.',
      'Karve Committee (1955): Reserved products & tax/credit concessions for labour-intensive SSIs.',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 800 300" className="w-full h-auto" role="img" aria-label="IPR 1956 Three Schedules and SSI">
        <rect x="0" y="0" width="800" height="300" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        <rect x="230" y="18" width="340" height="44" rx="10" fill="#1d4ed8" />
        <text x="400" y="45" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
          INDUSTRIAL POLICY RESOLUTION (IPR 1956)
        </text>

        {/* Lines to 3 Schedules */}
        <line x1="290" y1="62" x2="140" y2="96" stroke="#1d4ed8" strokeWidth="2" />
        <line x1="400" y1="62" x2="400" y2="96" stroke="#0284c7" strokeWidth="2" />
        <line x1="510" y1="62" x2="660" y2="96" stroke="#0d9488" strokeWidth="2" />

        {/* Schedule A */}
        <rect x="30" y="96" width="220" height="106" rx="12" fill="#1d4ed8" fillOpacity="0.1" stroke="#1d4ed8" strokeWidth="1.5" />
        <text x="140" y="120" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1e40af">SCHEDULE A (17)</text>
        <text x="140" y="140" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">Exclusively owned by</text>
        <text x="140" y="156" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">the Public Sector (State)</text>
        <text x="140" y="180" textAnchor="middle" fontSize="9.5" fill="#1e40af">Defence, Railways, Steel, Coal</text>

        {/* Schedule B */}
        <rect x="290" y="96" width="220" height="106" rx="12" fill="#0284c7" fillOpacity="0.1" stroke="#0284c7" strokeWidth="1.5" />
        <text x="400" y="120" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0369a1">SCHEDULE B (12)</text>
        <text x="400" y="140" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">State takes initiative;</text>
        <text x="400" y="156" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">Private supplements state</text>
        <text x="400" y="180" textAnchor="middle" fontSize="9.5" fill="#0369a1">Fertilisers, Machine Tools</text>

        {/* Schedule C */}
        <rect x="550" y="96" width="220" height="106" rx="12" fill="#0d9488" fillOpacity="0.1" stroke="#0d9488" strokeWidth="1.5" />
        <text x="660" y="120" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0f766e">SCHEDULE C (Rest)</text>
        <text x="660" y="140" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">Open to Private Sector</text>
        <text x="660" y="156" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">under Strict Licensing</text>
        <text x="660" y="180" textAnchor="middle" fontSize="9.5" fill="#0f766e">Controlled by IDR Act 1951</text>

        {/* Bottom SSI Box */}
        <rect x="65" y="222" width="670" height="60" rx="12" fill="#b45309" fillOpacity="0.12" stroke="#b45309" strokeWidth="1.5" />
        <text x="400" y="245" textAnchor="middle" fontSize="12" fontWeight="700" fill="#b45309">
          SMALL-SCALE INDUSTRIES (Karve Committee, 1955) — Asset cap ₹5 lakh (1950)
        </text>
        <text x="400" y="265" textAnchor="middle" fontSize="10.2" className="fill-stone-700 dark:fill-stone-300">
          Labour-intensive rural jobs • Product reservation from large mills • Lower excise duty &amp; cheap bank loans
        </text>
      </svg>
    ),
  },
  {
    id: 'diag-nep-1991',
    num: 5,
    unit: 6,
    lessonIds: [6, 7],
    title: 'New Economic Policy (NEP 1991): Crisis → Stabilisation & LPG Reforms',
    subtitle: 'How India bridged short-term BOP stress and long-term structural bottlenecks',
    explanation:
      'Triggered by <2 weeks of forex reserves and fiscal deficits, NEP 1991 paired immediate Stabilisation (rupee devaluation, inflation control) with long-term Structural LPG reforms across industry, finance, taxes, PSUs, and global trade.',
    examPoints: [
      'Stabilisation = Short-term correction of BOP deficit & inflation.',
      'Liberalisation = Delicensing, RBI as facilitator, lower tax rates, market-driven forex.',
      'Privatisation = Disinvestment (minority equity sale) + strategic PSU sales + Navratnas autonomy.',
      'Globalisation = Lower tariffs, FDI inflows, outsourcing hub (IT/BPO), WTO rules.',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 820 320" className="w-full h-auto" role="img" aria-label="NEP 1991 LPG Flowchart">
        <rect x="0" y="0" width="820" height="320" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        {/* Crisis Box */}
        <rect x="200" y="14" width="420" height="48" rx="10" fill="#be123c" />
        <text x="410" y="35" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#ffffff">
          1991 ECONOMIC CRISIS &amp; $7B IMF/IBRD LOAN
        </text>
        <text x="410" y="51" textAnchor="middle" fontSize="10" fill="#ffe4e6">
          Forex &lt; 2 weeks imports • High Fiscal Deficit • Gulf War Oil Shock
        </text>

        <line x1="300" y1="62" x2="180" y2="96" stroke="#be123c" strokeWidth="2" />
        <line x1="520" y1="62" x2="540" y2="96" stroke="#0f766e" strokeWidth="2" />

        {/* Stabilisation */}
        <rect x="30" y="96" width="260" height="196" rx="12" fill="#d97706" fillOpacity="0.1" stroke="#d97706" strokeWidth="1.5" />
        <text x="160" y="122" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#b45309">STABILISATION MEASURES</text>
        <text x="160" y="140" textAnchor="middle" fontSize="10" fill="#b45309">(Short-Term Crisis Control)</text>
        <line x1="60" y1="150" x2="260" y2="150" stroke="#d97706" strokeWidth="1" strokeOpacity="0.4" />
        <text x="160" y="174" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">1. Correct BOP Deficit</text>
        <text x="160" y="198" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">2. Control Inflation</text>
        <text x="160" y="222" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">3. Rupee Devaluation (July 1991)</text>
        <text x="160" y="246" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">4. Rebuild Foreign Reserves</text>

        {/* Structural LPG */}
        <rect x="315" y="96" width="475" height="196" rx="12" fill="#0f766e" fillOpacity="0.08" stroke="#0f766e" strokeWidth="1.5" />
        <text x="552" y="122" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0f766e">STRUCTURAL REFORM MEASURES (LPG)</text>
        <text x="552" y="140" textAnchor="middle" fontSize="10" fill="#0f766e">(Long-Term Efficiency &amp; Global Competitiveness)</text>

        {/* L P G 3 columns */}
        <rect x="330" y="154" width="140" height="122" rx="10" fill="#0d9488" fillOpacity="0.14" stroke="#0d9488" strokeWidth="1.2" />
        <text x="400" y="174" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f766e">LIBERALISATION</text>
        <text x="400" y="195" textAnchor="middle" fontSize="9.8" className="fill-stone-700 dark:fill-stone-300">• Delicensing</text>
        <text x="400" y="213" textAnchor="middle" fontSize="9.8" className="fill-stone-700 dark:fill-stone-300">• RBI as Facilitator</text>
        <text x="400" y="231" textAnchor="middle" fontSize="9.8" className="fill-stone-700 dark:fill-stone-300">• Tax &amp; Trade Cuts</text>
        <text x="400" y="249" textAnchor="middle" fontSize="9.8" className="fill-stone-700 dark:fill-stone-300">• Market Forex Rate</text>

        <rect x="482" y="154" width="140" height="122" rx="10" fill="#0284c7" fillOpacity="0.14" stroke="#0284c7" strokeWidth="1.2" />
        <text x="552" y="174" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0369a1">PRIVATISATION</text>
        <text x="552" y="195" textAnchor="middle" fontSize="9.8" className="fill-stone-700 dark:fill-stone-300">• PSU Disinvestment</text>
        <text x="552" y="213" textAnchor="middle" fontSize="9.8" className="fill-stone-700 dark:fill-stone-300">• Outright PSU Sales</text>
        <text x="552" y="231" textAnchor="middle" fontSize="9.8" className="fill-stone-700 dark:fill-stone-300">• Narrow Reserved List</text>
        <text x="552" y="249" textAnchor="middle" fontSize="9.8" className="fill-stone-700 dark:fill-stone-300">• Navratna Autonomy</text>

        <rect x="634" y="154" width="140" height="122" rx="10" fill="#4f46e5" fillOpacity="0.14" stroke="#4f46e5" strokeWidth="1.2" />
        <text x="704" y="174" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#4338ca">GLOBALISATION</text>
        <text x="704" y="195" textAnchor="middle" fontSize="9.8" className="fill-stone-700 dark:fill-stone-300">• World Integration</text>
        <text x="704" y="213" textAnchor="middle" fontSize="9.8" className="fill-stone-700 dark:fill-stone-300">• FDI &amp; MNC Entry</text>
        <text x="704" y="231" textAnchor="middle" fontSize="9.8" className="fill-stone-700 dark:fill-stone-300">• IT/BPO Outsourcing</text>
        <text x="704" y="249" textAnchor="middle" fontSize="9.8" className="fill-stone-700 dark:fill-stone-300">• WTO (1995) Alignment</text>
      </svg>
    ),
  },
  {
    id: 'diag-hcf-sources',
    num: 6,
    unit: 7,
    lessonIds: [9],
    title: 'Human Capital Formation: 5 Core Sources & Economic Growth Cycle',
    subtitle: 'How investments in people generate productivity, innovation, higher incomes, and social returns',
    explanation:
      'Education, Health, On-the-job Training, Migration, and Information expand India’s stock of human capital. Higher productivity raises national income, which funds even deeper investment in skills and health.',
    examPoints: [
      'Always list all 5 sources: Education, Health, Training, Migration, Information.',
      'Education & Health generate positive social externalities beyond private wages.',
      'Regulators: NCERT (schools), UGC (universities), AICTE (technical), ICMR (medical).',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 800 300" className="w-full h-auto" role="img" aria-label="5 Sources of Human Capital Formation">
        <rect x="0" y="0" width="800" height="300" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        {/* 5 Input Boxes on Top */}
        {[
          { x: 24, title: '1. Education', sub: 'Skills & Thinking', col: '#0f766e' },
          { x: 176, title: '2. Health', sub: 'Prev./Curative/Social', col: '#0284c7' },
          { x: 328, title: '3. Job Training', sub: 'Workplace Skill', col: '#4f46e5' },
          { x: 480, title: '4. Migration', sub: 'Better Job Access', col: '#b45309' },
          { x: 632, title: '5. Information', sub: 'Career & Pay Data', col: '#059669' },
        ].map((item) => (
          <g key={item.title}>
            <rect x={item.x} y="22" width="144" height="66" rx="10" fill={item.col} fillOpacity="0.12" stroke={item.col} strokeWidth="1.5" />
            <text x={item.x + 72} y="49" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={item.col}>
              {item.title}
            </text>
            <text x={item.x + 72} y="68" textAnchor="middle" fontSize="9.8" className="fill-stone-700 dark:fill-stone-300">
              {item.sub}
            </text>
            <line x1={item.x + 72} y1="88" x2="400" y2="128" stroke={item.col} strokeWidth="1.6" />
          </g>
        ))}

        {/* Middle Hub */}
        <rect x="220" y="128" width="360" height="52" rx="12" fill="#0f766e" />
        <text x="400" y="151" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
          HUMAN CAPITAL FORMATION (HCF)
        </text>
        <text x="400" y="168" textAnchor="middle" fontSize="10" fill="#ccfbf1">
          Stock of Skill, Knowledge, Health &amp; Ability Added Over Time
        </text>

        <line x1="400" y1="180" x2="400" y2="212" stroke="#0f766e" strokeWidth="2.4" />
        <polygon points="394,208 406,208 400,218" fill="#0f766e" />

        {/* Outcomes */}
        <rect x="65" y="218" width="670" height="62" rx="12" fill="#0284c7" fillOpacity="0.1" stroke="#0284c7" strokeWidth="1.5" />
        <text x="400" y="242" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369a1">
          GROWTH CYCLE: Higher Productivity → Innovation → Higher Income → Better Living &amp; More HCF
        </text>
        <text x="400" y="262" textAnchor="middle" fontSize="10" className="fill-stone-700 dark:fill-stone-300">
          Target Benchmark: 6% of GDP on Education (1964–66 Commission) • RTE Act 2009 (Free &amp; Compulsory ages 6–14)
        </text>
      </svg>
    ),
  },
  {
    id: 'diag-rural-credit',
    num: 7,
    unit: 7,
    lessonIds: [10],
    title: 'Rural Credit Structure in India (Non-Institutional vs Institutional)',
    subtitle: 'Role of NABARD (1982), Cooperative Societies, RRBs, Commercial Banks & Self-Help Groups (SHGs)',
    explanation:
      'Expanding institutional credit after 1969 bank nationalisation and NABARD’s creation in 1982 freed millions of farmers from exploitative moneylenders, though overdue loans and collateral gaps remain challenges addressed partly by women-led SHGs.',
    examPoints: [
      'Non-institutional: Moneylenders, traders, landlords (high interest, debt trap).',
      'Institutional: NABARD (apex, 1982), Cooperatives, Commercial Banks, RRBs, Land Dev. Banks.',
      'SHGs: Pool thrift savings and provide low-interest micro-credit without asset collateral.',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 800 300" className="w-full h-auto" role="img" aria-label="Rural Credit Structure Diagram">
        <rect x="0" y="0" width="800" height="300" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        <rect x="260" y="18" width="280" height="44" rx="10" fill="#0f766e" />
        <text x="400" y="45" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
          SOURCES OF RURAL CREDIT IN INDIA
        </text>

        <line x1="330" y1="62" x2="180" y2="96" stroke="#be123c" strokeWidth="2.2" />
        <line x1="470" y1="62" x2="570" y2="96" stroke="#0f766e" strokeWidth="2.2" />

        {/* Non-institutional */}
        <rect x="30" y="96" width="260" height="176" rx="12" fill="#be123c" fillOpacity="0.09" stroke="#be123c" strokeWidth="1.5" />
        <text x="160" y="122" textAnchor="middle" fontSize="12" fontWeight="700" fill="#be123c">NON-INSTITUTIONAL</text>
        <text x="160" y="148" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">• Village Moneylenders</text>
        <text x="160" y="168" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">• Agricultural Traders &amp; Agents</text>
        <text x="160" y="188" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">• Relatives &amp; Rich Landlords</text>
        <rect x="48" y="210" width="224" height="44" rx="8" fill="#be123c" fillOpacity="0.14" />
        <text x="160" y="229" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#9f1239">Major Flaws:</text>
        <text x="160" y="245" textAnchor="middle" fontSize="9.5" className="fill-stone-700 dark:fill-stone-300">Exorbitant interest &amp; debt traps</text>

        {/* Institutional */}
        <rect x="320" y="96" width="450" height="176" rx="12" fill="#0f766e" fillOpacity="0.09" stroke="#0f766e" strokeWidth="1.5" />
        <text x="545" y="120" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f766e">INSTITUTIONAL (Multi-Agency System)</text>
        <rect x="360" y="132" width="370" height="34" rx="8" fill="#0f766e" />
        <text x="545" y="153" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
          NABARD (Est. 1982) — Apex Rural Credit Coordinator
        </text>

        {[
          { x: 336, label: 'Co-op Banks', sub: 'Primary Credit' },
          { x: 444, label: 'RRBs', sub: 'Regional Focus' },
          { x: 552, label: 'Comm. Banks', sub: 'Priority Lending' },
          { x: 660, label: 'SHGs', sub: 'No-Collateral' },
        ].map((box) => (
          <g key={box.label}>
            <rect x={box.x} y="182" width="96" height="68" rx="8" fill="#ffffff" className="dark:fill-stone-900" stroke="#0d9488" strokeWidth="1.2" />
            <text x={box.x + 48} y="209" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#0f766e">{box.label}</text>
            <text x={box.x + 48} y="229" textAnchor="middle" fontSize="9.4" className="fill-stone-600 dark:fill-stone-400">{box.sub}</text>
          </g>
        ))}
      </svg>
    ),
  },
  {
    id: 'diag-agri-marketing',
    num: 8,
    unit: 7,
    lessonIds: [10],
    title: 'Agricultural Marketing: 4 Government Measures & Alternative Channels',
    subtitle: 'Preventing distress sales and improving farmer share in the consumer rupee',
    explanation:
      'Agricultural marketing covers assembling, grading, storage, processing, and distribution of farm produce. Government interventions tackle middlemen exploitation, while farmer-direct markets unlock better margins.',
    examPoints: [
      '4 Govt Steps: (1) Regulated Markets, (2) Storage/Cold Chain Infra, (3) Cooperative Marketing (Amul), (4) Policy Tools (MSP, Buffer Stocks, PDS).',
      'Alternative Channels: Apni Mandi (Punjab/Haryana/Rajasthan), Rythu Bazaar (AP/Telangana), Uzhavar Sandies (TN), Hadapsar Mandi (Pune).',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 800 290" className="w-full h-auto" role="img" aria-label="Agricultural Marketing Flowchart">
        <rect x="0" y="0" width="800" height="290" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        <rect x="200" y="16" width="400" height="44" rx="10" fill="#0284c7" />
        <text x="400" y="43" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
          AGRICULTURAL MARKETING REFORMS IN INDIA
        </text>

        {/* 4 Govt Pillars */}
        {[
          { x: 28, t: '1. Regulated Markets', d1: 'Transparent weights', d2: '& fair open auctions' },
          { x: 216, t: '2. Physical Infra', d1: 'Rural roads, godowns', d2: '& cold storages' },
          { x: 404, t: '3. Co-op Marketing', d1: 'Collective bargaining', d2: '(e.g., Amul Dairy)' },
          { x: 592, t: '4. Policy Tools', d1: 'MSP, FCI Buffer', d2: 'Stocks & PDS supply' },
        ].map((p) => (
          <g key={p.t}>
            <line x1="400" y1="60" x2={p.x + 88} y2="96" stroke="#0284c7" strokeWidth="1.6" />
            <rect x={p.x} y="96" width="176" height="82" rx="10" fill="#0284c7" fillOpacity="0.1" stroke="#0284c7" strokeWidth="1.4" />
            <text x={p.x + 88} y="120" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="#0369a1">{p.t}</text>
            <text x={p.x + 88} y="142" textAnchor="middle" fontSize="10" className="fill-stone-700 dark:fill-stone-300">{p.d1}</text>
            <text x={p.x + 88} y="159" textAnchor="middle" fontSize="10" className="fill-stone-700 dark:fill-stone-300">{p.d2}</text>
          </g>
        ))}

        {/* Alternative Channels */}
        <rect x="40" y="204" width="720" height="66" rx="12" fill="#15803d" fillOpacity="0.1" stroke="#15803d" strokeWidth="1.5" />
        <text x="400" y="228" textAnchor="middle" fontSize="12" fontWeight="700" fill="#15803d">
          EMERGING ALTERNATIVE CHANNELS (Direct Farmer-to-Consumer Sales — Zero Middlemen)
        </text>
        <text x="400" y="250" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">
          Apni Mandi (PB/HR/RJ) • Hadapsar Mandi (Pune) • Rythu Bazaar (AP/TS) • Uzhavar Sandies (TN) • MNC Contract Farming
        </text>
      </svg>
    ),
  },
  {
    id: 'diag-workforce',
    num: 9,
    unit: 7,
    lessonIds: [11],
    title: 'Workforce Classification, WPR & Informalisation Structure',
    subtitle: 'Employment status split (~52% Self-Employed, ~25% Casual, ~23% Regular) and Formal vs Informal rule',
    explanation:
      'Over half of India’s workforce is self-employed and over 90% works in the informal sector (units with <10 hired workers without social security). Reducing casualisation and raising formal jobs are key priorities.',
    examPoints: [
      'WPR = (Total Workers / Total Population) × 100.',
      'Distribution by status: Self-employed (~52%) > Casual Wage (~25%) > Regular Salaried (~23%).',
      'Formal sector = Public sector + Private establishments employing 10 or more hired workers.',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 800 310" className="w-full h-auto" role="img" aria-label="Workforce Distribution and Formal vs Informal Chart">
        <rect x="0" y="0" width="800" height="310" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        {/* Left Panel: Employment Status Bars */}
        <text x="200" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0f766e">
          WORKFORCE BY EMPLOYMENT STATUS (NCERT Ref.)
        </text>
        {[
          { y: 60, label: 'Self-Employed (~52%)', pct: 52, w: 185, col: '#0f766e' },
          { y: 112, label: 'Casual Wage (~25%)', pct: 25, w: 92, col: '#d97706' },
          { y: 164, label: 'Regular Salaried (~23%)', pct: 23, w: 85, col: '#0284c7' },
        ].map((bar) => (
          <g key={bar.label}>
            <text x="30" y={bar.y + 14} fontSize="11" fontWeight="600" className="fill-stone-800 dark:fill-stone-200">
              {bar.label}
            </text>
            <rect x="30" y={bar.y + 22} width="330" height="18" rx="6" className="fill-stone-200 dark:fill-stone-800" />
            <rect x="30" y={bar.y + 22} width={bar.w * 1.65} height="18" rx="6" fill={bar.col} />
          </g>
        ))}

        {/* WPR Formula Pill */}
        <rect x="30" y="226" width="335" height="62" rx="10" fill="#0f766e" fillOpacity="0.1" stroke="#0f766e" strokeWidth="1.3" />
        <text x="197" y="249" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">
          WPR = (Total Workers ÷ Total Population) × 100
        </text>
        <text x="197" y="269" textAnchor="middle" fontSize="9.8" className="fill-stone-700 dark:fill-stone-300">
          Rural WPR &gt; Urban WPR • Male WPR &gt; Female WPR
        </text>

        {/* Divider */}
        <line x1="400" y1="24" x2="400" y2="288" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* Right Panel: Formal vs Informal */}
        <text x="600" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#4338ca">
          FORMAL VS INFORMAL SECTOR RULE
        </text>
        <rect x="430" y="58" width="340" height="92" rx="12" fill="#0284c7" fillOpacity="0.1" stroke="#0284c7" strokeWidth="1.5" />
        <text x="600" y="82" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369a1">
          FORMAL SECTOR (~6%–8% of Workforce)
        </text>
        <text x="600" y="104" textAnchor="middle" fontSize="10.2" className="fill-stone-700 dark:fill-stone-300">
          Public firms + Private units with ≥ 10 hired workers
        </text>
        <text x="600" y="124" textAnchor="middle" fontSize="9.8" fill="#0369a1">
          PF, Pension, Gratuity, Maternity Leave &amp; Union Laws
        </text>

        <rect x="430" y="168" width="340" height="118" rx="12" fill="#be123c" fillOpacity="0.09" stroke="#be123c" strokeWidth="1.5" />
        <text x="600" y="194" textAnchor="middle" fontSize="12" fontWeight="700" fill="#be123c">
          INFORMAL SECTOR (&gt; 90% of Workforce)
        </text>
        <text x="600" y="216" textAnchor="middle" fontSize="10.2" className="fill-stone-700 dark:fill-stone-300">
          Private units with &lt; 10 hired workers + casual/farm labour
        </text>
        <text x="600" y="236" textAnchor="middle" fontSize="9.8" className="fill-stone-700 dark:fill-stone-300">
          No written contract, no paid leave, irregular daily wages
        </text>
        <text x="600" y="262" textAnchor="middle" fontSize="10" fontWeight="700" fill="#9f1239">
          Key Issue: Casualisation &amp; Jobless Growth
        </text>
      </svg>
    ),
  },
  {
    id: 'diag-sustainable',
    num: 10,
    unit: 7,
    lessonIds: [12],
    title: 'Environment Functions, Crisis Thresholds & Sustainable Strategies',
    subtitle: 'Carrying Capacity, Absorptive Capacity, and India’s 6-Point Sustainable Action Plan',
    explanation:
      'When resource extraction stays below regeneration and pollution remains within nature’s absorptive capacity, development is sustainable. Crossing those thresholds triggers environmental crisis—requiring clean energy and eco-friendly strategies.',
    examPoints: [
      '4 Environment Functions: Resources, Waste Assimilation, Life Support (biodiversity), Aesthetic Services.',
      'Carrying Capacity + Absorptive Capacity define ecological safe limits.',
      '6 Strategies: Solar/Wind, LPG/Gobar Gas, CNG, Mini-Hydel, Traditional Knowledge, Biocompost & Biopests.',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 800 300" className="w-full h-auto" role="img" aria-label="Sustainable Development Flowchart">
        <rect x="0" y="0" width="800" height="300" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        {/* 4 Functions Box */}
        <rect x="28" y="20" width="240" height="162" rx="12" fill="#0f766e" fillOpacity="0.1" stroke="#0f766e" strokeWidth="1.5" />
        <text x="148" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f766e">4 ENVIRONMENT FUNCTIONS</text>
        <text x="148" y="72" textAnchor="middle" fontSize="10.2" className="fill-stone-700 dark:fill-stone-300">1. Supplies Resources</text>
        <text x="148" y="96" textAnchor="middle" fontSize="10.2" className="fill-stone-700 dark:fill-stone-300">2. Assimilates Waste</text>
        <text x="148" y="120" textAnchor="middle" fontSize="10.2" className="fill-stone-700 dark:fill-stone-300">3. Sustains Biodiversity/Life</text>
        <text x="148" y="144" textAnchor="middle" fontSize="10.2" className="fill-stone-700 dark:fill-stone-300">4. Aesthetic Services</text>

        {/* Arrow to Threshold */}
        <line x1="268" y1="100" x2="296" y2="100" stroke="#be123c" strokeWidth="2.2" />
        <polygon points="292,94 292,106 302,100" fill="#be123c" />

        {/* Threshold Crisis Box */}
        <rect x="302" y="20" width="215" height="162" rx="12" fill="#be123c" fillOpacity="0.09" stroke="#be123c" strokeWidth="1.5" />
        <text x="410" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#be123c">CRISIS TRIGGERS</text>
        <text x="410" y="72" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-stone-800 dark:fill-stone-200">Extraction &gt; Regeneration</text>
        <text x="410" y="88" textAnchor="middle" fontSize="9.2" fill="#9f1239">(Violates Carrying Capacity)</text>
        <text x="410" y="116" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-stone-800 dark:fill-stone-200">Waste &gt; Assimilation</text>
        <text x="410" y="132" textAnchor="middle" fontSize="9.2" fill="#9f1239">(Exceeds Absorptive Capacity)</text>
        <text x="410" y="162" textAnchor="middle" fontSize="9.5" className="fill-stone-600 dark:fill-stone-400">Global Warming &amp; Ozone Hole</text>

        {/* Arrow to Strategies */}
        <line x1="517" y1="100" x2="545" y2="100" stroke="#15803d" strokeWidth="2.2" />
        <polygon points="541,94 541,106 551,100" fill="#15803d" />

        {/* 6 Strategies Box */}
        <rect x="551" y="20" width="221" height="162" rx="12" fill="#15803d" fillOpacity="0.1" stroke="#15803d" strokeWidth="1.5" />
        <text x="661" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#15803d">SUSTAINABLE STRATEGIES</text>
        <text x="661" y="70" textAnchor="middle" fontSize="10" className="fill-stone-700 dark:fill-stone-300">• Solar &amp; Wind Power</text>
        <text x="661" y="90" textAnchor="middle" fontSize="10" className="fill-stone-700 dark:fill-stone-300">• LPG &amp; Gobar Gas (Rural)</text>
        <text x="661" y="110" textAnchor="middle" fontSize="10" className="fill-stone-700 dark:fill-stone-300">• CNG in Urban Transport</text>
        <text x="661" y="130" textAnchor="middle" fontSize="10" className="fill-stone-700 dark:fill-stone-300">• Mini-Hydel in Mountains</text>
        <text x="661" y="150" textAnchor="middle" fontSize="10" className="fill-stone-700 dark:fill-stone-300">• Biocompost &amp; Biopests</text>
        <text x="661" y="170" textAnchor="middle" fontSize="10" className="fill-stone-700 dark:fill-stone-300">• Traditional Knowledge</text>

        {/* Bottom Brundtland Goal */}
        <rect x="28" y="206" width="744" height="72" rx="12" fill="#0284c7" fillOpacity="0.1" stroke="#0284c7" strokeWidth="1.4" />
        <text x="400" y="232" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369a1">
          BRUNDTLAND COMMISSION (1987) GOAL: INTER-GENERATIONAL EQUITY
        </text>
        <text x="400" y="254" textAnchor="middle" fontSize="10.5" className="fill-stone-700 dark:fill-stone-300">
          “Development that meets the needs of the present generation without compromising future generations’ ability to meet theirs.”
        </text>
      </svg>
    ),
  },
  {
    id: 'diag-neighbours',
    num: 11,
    unit: 8,
    lessonIds: [13],
    title: 'India, China & Pakistan: Comparative Metrics Visual (NCERT 2015–19 Ref.)',
    subtitle: 'Side-by-side comparison of HDI, Urbanisation %, Annual Population Growth & Industry GVA Share',
    explanation:
      'Visualising NCERT reference indicators (2015–19) clarifies how China surged in HDI (0.758), urbanisation (59%), and industry (41% GVA), while India built strong services & democratic Liberty Indicators, and Pakistan struggled with high population growth (2.05%) and weak industry (19%).',
    examPoints: [
      'Always state exact NCERT reference years (2017–19 / 2018–19) in answers.',
      'China HDI: 0.758 (Rank 85) > India: 0.647 (Rank 129) > Pakistan: 0.560 (Rank 152).',
      'India leads both in democratic Liberty Indicators and sustained recent service-led growth (~7.3% in 2015–17).',
    ],
    renderSvg: () => (
      <svg viewBox="0 0 820 310" className="w-full h-auto" role="img" aria-label="India China Pakistan Comparative Bar Chart">
        <rect x="0" y="0" width="820" height="310" rx="14" className="fill-stone-50 dark:fill-stone-950" />
        {/* Legend */}
        <g transform="translate(245, 16)">
          <rect x="0" y="4" width="14" height="14" rx="3" fill="#0f766e" />
          <text x="20" y="15" fontSize="11.5" fontWeight="700" className="fill-stone-800 dark:fill-stone-100">India</text>
          <rect x="95" y="4" width="14" height="14" rx="3" fill="#d97706" />
          <text x="115" y="15" fontSize="11.5" fontWeight="700" className="fill-stone-800 dark:fill-stone-100">China</text>
          <rect x="195" y="4" width="14" height="14" rx="3" fill="#4f46e5" />
          <text x="215" y="15" fontSize="11.5" fontWeight="700" className="fill-stone-800 dark:fill-stone-100">Pakistan</text>
        </g>

        {/* 4 Metric Clusters */}
        {[
          {
            title: 'HDI Score (2017–19)',
            x: 35,
            items: [
              { lbl: '0.647', h: 98, col: '#0f766e' },
              { lbl: '0.758', h: 115, col: '#d97706' },
              { lbl: '0.560', h: 85, col: '#4f46e5' },
            ],
          },
          {
            title: 'Urbanisation % (2017–18)',
            x: 225,
            items: [
              { lbl: '34%', h: 72, col: '#0f766e' },
              { lbl: '59%', h: 124, col: '#d97706' },
              { lbl: '37%', h: 78, col: '#4f46e5' },
            ],
          },
          {
            title: 'Industry GVA % (2018–19)',
            x: 425,
            items: [
              { lbl: '30%', h: 78, col: '#0f766e' },
              { lbl: '41%', h: 108, col: '#d97706' },
              { lbl: '19%', h: 50, col: '#4f46e5' },
            ],
          },
          {
            title: 'Pop. Growth % (2017–18)',
            x: 625,
            items: [
              { lbl: '1.03%', h: 58, col: '#0f766e' },
              { lbl: '0.46%', h: 28, col: '#d97706' },
              { lbl: '2.05%', h: 115, col: '#4f46e5' },
            ],
          },
        ].map((grp) => (
          <g key={grp.title}>
            <line x1={grp.x} y1="228" x2={grp.x + 150} y2="228" stroke="#94a3b8" strokeWidth="1.5" />
            {grp.items.map((b, idx) => {
              const bx = grp.x + 14 + idx * 44;
              const by = 228 - b.h;
              return (
                <g key={idx}>
                  <rect x={bx} y={by} width="32" height={b.h} rx="5" fill={b.col} />
                  <text
                    x={bx + 16}
                    y={by - 6}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    className="fill-stone-800 dark:fill-stone-200"
                  >
                    {b.lbl}
                  </text>
                </g>
              );
            })}
            <text
              x={grp.x + 75}
              y="250"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              className="fill-stone-700 dark:fill-stone-300"
            >
              {grp.title}
            </text>
          </g>
        ))}

        <text x="410" y="286" textAnchor="middle" fontSize="10" className="fill-stone-500 dark:fill-stone-400">
          Note: Values reflect prescribed NCERT Indian Economic Development comparative tables (2015–19 reference years).
        </text>
      </svg>
    ),
  },
];

interface IedDiagramsHubProps {
  onOpenLesson?: (lessonId: number) => void;
}

export const IedDiagramsHub: React.FC<IedDiagramsHubProps> = ({ onOpenLesson }) => {
  const [unitFilter, setUnitFilter] = useState<'all' | IedUnitId>('all');

  const filtered =
    unitFilter === 'all'
      ? IED_DIAGRAMS
      : IED_DIAGRAMS.filter((d) => d.unit === unitFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="editorial-heading text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white">
            Diagrams, Timelines &amp; Visual Flowcharts (11 Visuals)
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
            Labelled timelines, structural flowcharts, and comparative charts for rapid visual recall across Units 6, 7 &amp; 8.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all' as const, label: 'All (11)' },
            { id: 6 as const, label: 'Unit 6 (5)' },
            { id: 7 as const, label: 'Unit 7 (5)' },
            { id: 8 as const, label: 'Unit 8 (1)' },
          ].map((tab) => (
            <button
              key={String(tab.id)}
              type="button"
              onClick={() => setUnitFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                unitFilter === tab.id
                  ? 'bg-teal-700 text-white shadow-xs'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {filtered.map((diag) => (
          <article
            key={diag.id}
            className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 sm:p-6 shadow-xs"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                  <span>Visual {diag.num}</span>
                  <span>•</span>
                  <span>Unit {diag.unit}</span>
                </div>
                <h3 className="editorial-heading text-xl font-bold text-stone-900 dark:text-white mt-0.5">
                  {diag.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-0.5">
                  {diag.subtitle}
                </p>
              </div>
              {onOpenLesson && (
                <div className="flex flex-wrap gap-1.5">
                  {diag.lessonIds.map((lid) => (
                    <button
                      key={lid}
                      type="button"
                      onClick={() => onOpenLesson(lid)}
                      className="px-2.5 py-1 rounded-lg bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-300 text-xs font-semibold hover:bg-teal-100 dark:hover:bg-teal-900 transition"
                    >
                      Open Lesson {lid}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-stone-200 dark:border-stone-800 overflow-hidden bg-stone-50 dark:bg-stone-950 p-2 sm:p-3">
              {diag.renderSvg()}
            </div>

            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800">
                <div className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1.5">
                  Simple Explanation
                </div>
                <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  {diag.explanation}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-teal-50/60 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900">
                <div className="text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-1.5">
                  CBSE Exam Key Points
                </div>
                <ul className="space-y-1 text-xs sm:text-sm text-stone-700 dark:text-stone-300 list-disc pl-4">
                  {diag.examPoints.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
