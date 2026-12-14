import React from 'react';

export const BopClassificationDiagram: React.FC = () => (
  <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-700 overflow-x-auto">
    <svg viewBox="0 0 760 350" className="w-full min-w-[560px] h-auto" role="img" aria-label="Classification of Balance of Payments">
      <rect x="240" y="12" width="280" height="44" rx="10" fill="#1d4ed8" />
      <text x="380" y="39" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">
        BALANCE OF PAYMENTS (BOP)
      </text>

      {/* Connector lines */}
      <line x1="380" y1="56" x2="380" y2="82" stroke="#64748b" strokeWidth="2" />
      <line x1="185" y1="82" x2="575" y2="82" stroke="#64748b" strokeWidth="2" />
      <line x1="185" y1="82" x2="185" y2="104" stroke="#64748b" strokeWidth="2" />
      <line x1="575" y1="82" x2="575" y2="104" stroke="#64748b" strokeWidth="2" />

      {/* Current Account Box */}
      <rect x="40" y="104" width="290" height="42" rx="8" fill="#0369a1" />
      <text x="185" y="130" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">
        1. CURRENT ACCOUNT
      </text>

      {/* Current Account Sub-items */}
      <rect x="30" y="162" width="145" height="62" rx="8" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
      <text x="102" y="184" textAnchor="middle" fill="#1e3a8a" fontSize="11" fontWeight="700">Visible Goods</text>
      <text x="102" y="201" textAnchor="middle" fill="#334155" fontSize="10">Exports (+) &amp; Imports (−)</text>
      <text x="102" y="215" textAnchor="middle" fill="#1d4ed8" fontSize="10" fontWeight="600">= Balance of Trade</text>

      <rect x="190" y="162" width="145" height="62" rx="8" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
      <text x="262" y="184" textAnchor="middle" fill="#1e3a8a" fontSize="11" fontWeight="700">Invisibles</text>
      <text x="262" y="200" textAnchor="middle" fill="#334155" fontSize="10">Services, Factor Income</text>
      <text x="262" y="215" textAnchor="middle" fill="#334155" fontSize="10">&amp; Unilateral Transfers</text>

      {/* Capital Account Box */}
      <rect x="430" y="104" width="290" height="42" rx="8" fill="#0f766e" />
      <text x="575" y="130" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">
        2. CAPITAL ACCOUNT
      </text>

      {/* Capital Account Sub-items */}
      <rect x="415" y="162" width="150" height="62" rx="8" fill="#f0fdfa" stroke="#5eead4" strokeWidth="1.5" />
      <text x="490" y="184" textAnchor="middle" fill="#115e59" fontSize="11" fontWeight="700">Foreign Investment</text>
      <text x="490" y="200" textAnchor="middle" fill="#334155" fontSize="10">FDI (Direct Control)</text>
      <text x="490" y="215" textAnchor="middle" fill="#334155" fontSize="10">Portfolio (FPI / Shares)</text>

      <rect x="580" y="162" width="150" height="62" rx="8" fill="#f0fdfa" stroke="#5eead4" strokeWidth="1.5" />
      <text x="655" y="184" textAnchor="middle" fill="#115e59" fontSize="11" fontWeight="700">Loans &amp; Reserves</text>
      <text x="655" y="200" textAnchor="middle" fill="#334155" fontSize="10">External Borrowings</text>
      <text x="655" y="215" textAnchor="middle" fill="#334155" fontSize="10">Banking &amp; Official Reserves</text>

      {/* Accounting rule banner */}
      <rect x="40" y="254" width="680" height="76" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="380" y="278" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">
        DOUBLE-ENTRY ACCOUNTING RULE IN BOP
      </text>
      <text x="200" y="302" textAnchor="middle" fill="#15803d" fontSize="11" fontWeight="700">
        CREDIT (+) = Foreign Exchange Inflow
      </text>
      <text x="200" y="318" textAnchor="middle" fill="#475569" fontSize="10">
        (Exports, Tourists in India, FDI Inflows, Borrowings)
      </text>
      <text x="560" y="302" textAnchor="middle" fill="#b91c1c" fontSize="11" fontWeight="700">
        DEBIT (−) = Foreign Exchange Outflow
      </text>
      <text x="560" y="318" textAnchor="middle" fill="#475569" fontSize="10">
        (Imports, Foreign Travel, Outward Investment, Repayments)
      </text>
    </svg>
  </div>
);

export const ForexDemandDiagram: React.FC = () => (
  <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-700">
    <svg viewBox="0 0 380 280" className="w-full h-auto" role="img" aria-label="Demand Curve for Foreign Exchange">
      {/* Axes */}
      <line x1="65" y1="25" x2="65" y2="230" stroke="#334155" strokeWidth="2.5" />
      <line x1="65" y1="230" x2="345" y2="230" stroke="#334155" strokeWidth="2.5" />
      <text x="20" y="35" fill="#1e3a8a" fontSize="11" fontWeight="700">Rate</text>
      <text x="15" y="50" fill="#1e3a8a" fontSize="10">(₹/$)</text>
      <text x="220" y="262" textAnchor="middle" fill="#1e3a8a" fontSize="11" fontWeight="700">
        Quantity of Foreign Exchange Demanded ($)
      </text>
      <text x="52" y="242" fill="#475569" fontSize="11" fontWeight="700">O</text>

      {/* Demand Curve */}
      <line x1="105" y1="60" x2="300" y2="205" stroke="#dc2626" strokeWidth="3.5" />
      <text x="108" y="52" fill="#dc2626" fontSize="13" fontWeight="700">D</text>
      <text x="305" y="208" fill="#dc2626" fontSize="13" fontWeight="700">D</text>

      {/* Points R2 -> R1 */}
      <line x1="65" y1="90" x2="145" y2="90" stroke="#94a3b8" strokeDasharray="4,4" strokeWidth="1.5" />
      <line x1="145" y1="90" x2="145" y2="230" stroke="#94a3b8" strokeDasharray="4,4" strokeWidth="1.5" />
      <circle cx="145" cy="90" r="4.5" fill="#dc2626" />
      <text x="38" y="94" fill="#0f172a" fontSize="11" fontWeight="700">₹90</text>
      <text x="145" y="246" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="700">Q₁</text>

      <line x1="65" y1="168" x2="250" y2="168" stroke="#94a3b8" strokeDasharray="4,4" strokeWidth="1.5" />
      <line x1="250" y1="168" x2="250" y2="230" stroke="#94a3b8" strokeDasharray="4,4" strokeWidth="1.5" />
      <circle cx="250" cy="168" r="4.5" fill="#dc2626" />
      <text x="38" y="172" fill="#0f172a" fontSize="11" fontWeight="700">₹75</text>
      <text x="250" y="246" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="700">Q₂</text>

      <text x="255" y="75" fill="#64748b" fontSize="10" fontWeight="600">Inverse Relation:</text>
      <text x="255" y="90" fill="#64748b" fontSize="10">Rate ↓ ⇒ Demand ↑</text>
    </svg>
  </div>
);

export const ForexSupplyDiagram: React.FC = () => (
  <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-700">
    <svg viewBox="0 0 380 280" className="w-full h-auto" role="img" aria-label="Supply Curve of Foreign Exchange">
      {/* Axes */}
      <line x1="65" y1="25" x2="65" y2="230" stroke="#334155" strokeWidth="2.5" />
      <line x1="65" y1="230" x2="345" y2="230" stroke="#334155" strokeWidth="2.5" />
      <text x="20" y="35" fill="#1e3a8a" fontSize="11" fontWeight="700">Rate</text>
      <text x="15" y="50" fill="#1e3a8a" fontSize="10">(₹/$)</text>
      <text x="220" y="262" textAnchor="middle" fill="#1e3a8a" fontSize="11" fontWeight="700">
        Quantity of Foreign Exchange Supplied ($)
      </text>
      <text x="52" y="242" fill="#475569" fontSize="11" fontWeight="700">O</text>

      {/* Supply Curve */}
      <line x1="105" y1="205" x2="300" y2="60" stroke="#15803d" strokeWidth="3.5" />
      <text x="95" y="216" fill="#15803d" fontSize="13" fontWeight="700">S</text>
      <text x="305" y="58" fill="#15803d" fontSize="13" fontWeight="700">S</text>

      {/* Points */}
      <line x1="65" y1="168" x2="155" y2="168" stroke="#94a3b8" strokeDasharray="4,4" strokeWidth="1.5" />
      <line x1="155" y1="168" x2="155" y2="230" stroke="#94a3b8" strokeDasharray="4,4" strokeWidth="1.5" />
      <circle cx="155" cy="168" r="4.5" fill="#15803d" />
      <text x="38" y="172" fill="#0f172a" fontSize="11" fontWeight="700">₹75</text>
      <text x="155" y="246" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="700">Q₁</text>

      <line x1="65" y1="90" x2="260" y2="90" stroke="#94a3b8" strokeDasharray="4,4" strokeWidth="1.5" />
      <line x1="260" y1="90" x2="260" y2="230" stroke="#94a3b8" strokeDasharray="4,4" strokeWidth="1.5" />
      <circle cx="260" cy="90" r="4.5" fill="#15803d" />
      <text x="38" y="94" fill="#0f172a" fontSize="11" fontWeight="700">₹90</text>
      <text x="260" y="246" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="700">Q₂</text>

      <text x="105" y="65" fill="#64748b" fontSize="10" fontWeight="600">Direct Relation:</text>
      <text x="105" y="80" fill="#64748b" fontSize="10">Rate ↑ ⇒ Supply ↑</text>
    </svg>
  </div>
);

export const ForexEquilibriumDiagram: React.FC = () => (
  <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-700">
    <svg viewBox="0 0 600 370" className="w-full h-auto" role="img" aria-label="Equilibrium Foreign Exchange Rate Determination">
      {/* Y Axis and X Axis */}
      <line x1="85" y1="30" x2="85" y2="305" stroke="#1e293b" strokeWidth="2.5" />
      <line x1="85" y1="305" x2="545" y2="305" stroke="#1e293b" strokeWidth="2.5" />

      {/* Axis labels */}
      <text x="35" y="34" fill="#1d4ed8" fontSize="12" fontWeight="700">Exchange</text>
      <text x="35" y="50" fill="#1d4ed8" fontSize="12" fontWeight="700">Rate (₹/$)</text>
      <text x="320" y="352" textAnchor="middle" fill="#1d4ed8" fontSize="12" fontWeight="700">
        Demand &amp; Supply of Foreign Exchange (Quantity in $ Billion)
      </text>
      <text x="70" y="320" fill="#475569" fontSize="12" fontWeight="700">O</text>

      {/* Demand Curve DD */}
      <line x1="140" y1="65" x2="465" y2="275" stroke="#dc2626" strokeWidth="3.5" />
      <text x="130" y="56" fill="#dc2626" fontSize="14" fontWeight="700">D</text>
      <text x="472" y="278" fill="#dc2626" fontSize="14" fontWeight="700">D</text>

      {/* Supply Curve SS */}
      <line x1="140" y1="275" x2="465" y2="65" stroke="#15803d" strokeWidth="3.5" />
      <text x="128" y="286" fill="#15803d" fontSize="14" fontWeight="700">S</text>
      <text x="472" y="65" fill="#15803d" fontSize="14" fontWeight="700">S</text>

      {/* Equilibrium Point E (302.5, 170) */}
      <line x1="85" y1="170" x2="302.5" y2="170" stroke="#1d4ed8" strokeDasharray="5,4" strokeWidth="2" />
      <line x1="302.5" y1="170" x2="302.5" y2="305" stroke="#1d4ed8" strokeDasharray="5,4" strokeWidth="2" />
      <circle cx="302.5" cy="170" r="6" fill="#1d4ed8" />
      <text x="315" y="175" fill="#1d4ed8" fontSize="14" fontWeight="700">E (Equilibrium)</text>
      <text x="58" y="175" fill="#1d4ed8" fontSize="13" fontWeight="700">R*</text>
      <text x="302.5" y="325" textAnchor="middle" fill="#1d4ed8" fontSize="13" fontWeight="700">Q*</text>

      {/* Excess Supply Band at R1 (y=105) */}
      <line x1="85" y1="105" x2="403" y2="105" stroke="#f59e0b" strokeDasharray="3,3" strokeWidth="1.8" />
      <circle cx="202" cy="105" r="4" fill="#dc2626" />
      <circle cx="403" cy="105" r="4" fill="#15803d" />
      <text x="58" y="109" fill="#b45309" fontSize="12" fontWeight="700">R₁</text>
      <line x1="210" y1="98" x2="395" y2="98" stroke="#b45309" strokeWidth="2" />
      <text x="302.5" y="88" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="700">
        EXCESS SUPPLY (S &gt; D) → Rate falls ↓ to R*
      </text>

      {/* Excess Demand Band at R2 (y=235) */}
      <line x1="85" y1="235" x2="403" y2="235" stroke="#7c3aed" strokeDasharray="3,3" strokeWidth="1.8" />
      <circle cx="202" cy="235" r="4" fill="#15803d" />
      <circle cx="403" cy="235" r="4" fill="#dc2626" />
      <text x="58" y="239" fill="#6d28d9" fontSize="12" fontWeight="700">R₂</text>
      <line x1="210" y1="244" x2="395" y2="244" stroke="#6d28d9" strokeWidth="2" />
      <text x="302.5" y="262" textAnchor="middle" fill="#6d28d9" fontSize="11" fontWeight="700">
        EXCESS DEMAND (D &gt; S) → Rate rises ↑ to R*
      </text>
    </svg>
  </div>
);

export const CurrencyShiftDiagram: React.FC = () => (
  <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-700">
    <svg viewBox="0 0 640 270" className="w-full h-auto" role="img" aria-label="Depreciation vs Appreciation Shifts">
      {/* Left: Demand shift right -> Depreciation */}
      <text x="155" y="22" textAnchor="middle" fill="#b91c1c" fontSize="12" fontWeight="700">
        (A) Rupee Depreciation (D shifts right)
      </text>
      <line x1="55" y1="35" x2="55" y2="225" stroke="#334155" strokeWidth="2" />
      <line x1="55" y1="225" x2="275" y2="225" stroke="#334155" strokeWidth="2" />
      <line x1="85" y1="205" x2="245" y2="60" stroke="#15803d" strokeWidth="2.5" />
      <text x="248" y="58" fill="#15803d" fontSize="11" fontWeight="700">S</text>
      <line x1="85" y1="75" x2="215" y2="205" stroke="#dc2626" strokeWidth="2.5" />
      <text x="217" y="212" fill="#dc2626" fontSize="11" fontWeight="700">D</text>
      <line x1="120" y1="55" x2="255" y2="190" stroke="#ef4444" strokeDasharray="4,3" strokeWidth="2.5" />
      <text x="256" y="196" fill="#b91c1c" fontSize="11" fontWeight="700">D₁</text>
      <circle cx="152" cy="142" r="4" fill="#1d4ed8" />
      <circle cx="174" cy="122" r="4" fill="#b91c1c" />
      <text x="25" y="146" fill="#1d4ed8" fontSize="10" fontWeight="700">₹80</text>
      <text x="25" y="125" fill="#b91c1c" fontSize="10" fontWeight="700">₹86</text>
      <text x="165" y="250" textAnchor="middle" fill="#475569" fontSize="10">
        Rate rises (₹80 → ₹86/$): Rupee Weakens
      </text>

      {/* Right: Supply shift right -> Appreciation */}
      <text x="485" y="22" textAnchor="middle" fill="#047857" fontSize="12" fontWeight="700">
        (B) Rupee Appreciation (S shifts right)
      </text>
      <line x1="375" y1="35" x2="375" y2="225" stroke="#334155" strokeWidth="2" />
      <line x1="375" y1="225" x2="595" y2="225" stroke="#334155" strokeWidth="2" />
      <line x1="405" y1="70" x2="555" y2="205" stroke="#dc2626" strokeWidth="2.5" />
      <text x="558" y="210" fill="#dc2626" fontSize="11" fontWeight="700">D</text>
      <line x1="405" y1="205" x2="545" y2="60" stroke="#15803d" strokeWidth="2.5" />
      <text x="548" y="58" fill="#15803d" fontSize="11" fontWeight="700">S</text>
      <line x1="445" y1="215" x2="585" y2="75" stroke="#10b981" strokeDasharray="4,3" strokeWidth="2.5" />
      <text x="588" y="75" fill="#047857" fontSize="11" fontWeight="700">S₁</text>
      <circle cx="475" cy="133" r="4" fill="#1d4ed8" />
      <circle cx="496" cy="153" r="4" fill="#047857" />
      <text x="345" y="136" fill="#1d4ed8" fontSize="10" fontWeight="700">₹85</text>
      <text x="345" y="157" fill="#047857" fontSize="10" fontWeight="700">₹80</text>
      <text x="485" y="250" textAnchor="middle" fill="#475569" fontSize="10">
        Rate falls (₹85 → ₹80/$): Rupee Strengthens
      </text>
    </svg>
  </div>
);

export const ExchangeRegimesDiagram: React.FC = () => (
  <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-700 overflow-x-auto">
    <svg viewBox="0 0 740 190" className="w-full min-w-[540px] h-auto" role="img" aria-label="Exchange Rate Regimes Spectrum">
      <line x1="90" y1="45" x2="650" y2="45" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />

      <circle cx="120" cy="45" r="10" fill="#1e3a8a" />
      <rect x="20" y="70" width="210" height="105" rx="10" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
      <text x="125" y="92" textAnchor="middle" fill="#1e3a8a" fontSize="12" fontWeight="700">1. FIXED EXCHANGE RATE</text>
      <text x="125" y="112" textAnchor="middle" fill="#334155" fontSize="10.5">Set &amp; maintained by Govt/RBI</text>
      <text x="125" y="129" textAnchor="middle" fill="#334155" fontSize="10.5">Changes: Devaluation / Revaluation</text>
      <text x="125" y="146" textAnchor="middle" fill="#334155" fontSize="10.5">Needs huge forex reserves</text>
      <text x="125" y="163" textAnchor="middle" fill="#1d4ed8" fontSize="10" fontWeight="600">Max Stability · Zero Market Float</text>

      <circle cx="370" cy="45" r="12" fill="#0369a1" />
      <rect x="260" y="70" width="220" height="105" rx="10" fill="#f0f9ff" stroke="#38bdf8" strokeWidth="2" />
      <text x="370" y="92" textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="700">2. MANAGED FLOATING (INDIA)</text>
      <text x="370" y="112" textAnchor="middle" fill="#334155" fontSize="10.5">Hybrid ("Dirty Floating")</text>
      <text x="370" y="129" textAnchor="middle" fill="#334155" fontSize="10.5">Daily market DD/SS determines rate</text>
      <text x="370" y="146" textAnchor="middle" fill="#334155" fontSize="10.5">RBI intervenes to curb volatility</text>
      <text x="370" y="163" textAnchor="middle" fill="#0369a1" fontSize="10" fontWeight="600">Balanced Flexibility + Stability</text>

      <circle cx="620" cy="45" r="10" fill="#0f766e" />
      <rect x="510" y="70" width="210" height="105" rx="10" fill="#f0fdfa" stroke="#5eead4" strokeWidth="1.5" />
      <text x="615" y="92" textAnchor="middle" fill="#115e59" fontSize="12" fontWeight="700">3. FLEXIBLE EXCHANGE RATE</text>
      <text x="615" y="112" textAnchor="middle" fill="#334155" fontSize="10.5">Pure Demand &amp; Supply (DD = SS)</text>
      <text x="615" y="129" textAnchor="middle" fill="#334155" fontSize="10.5">Changes: Depreciation / Appreciation</text>
      <text x="615" y="146" textAnchor="middle" fill="#334155" fontSize="10.5">No central bank intervention</text>
      <text x="615" y="163" textAnchor="middle" fill="#0f766e" fontSize="10" fontWeight="600">Auto BOP Balance · Higher Volatility</text>
    </svg>
  </div>
);
