import React from 'react';

export const FunctionsOfMoneyDiagram: React.FC = () => (
  <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-700 overflow-x-auto">
    <svg viewBox="0 0 740 280" className="w-full min-w-[540px] h-auto" role="img" aria-label="NCERT Functions of Money Tree">
      <rect x="245" y="14" width="250" height="42" rx="10" fill="#1d4ed8" />
      <text x="370" y="40" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">
        FUNCTIONS OF MONEY (NCERT)
      </text>

      <line x1="370" y1="56" x2="370" y2="82" stroke="#64748b" strokeWidth="2" />
      <line x1="185" y1="82" x2="555" y2="82" stroke="#64748b" strokeWidth="2" />
      <line x1="185" y1="82" x2="185" y2="104" stroke="#64748b" strokeWidth="2" />
      <line x1="555" y1="82" x2="555" y2="104" stroke="#64748b" strokeWidth="2" />

      {/* Primary */}
      <rect x="65" y="104" width="240" height="38" rx="8" fill="#0369a1" />
      <text x="185" y="128" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="700">
        PRIMARY FUNCTIONS
      </text>

      <rect x="25" y="162" width="150" height="92" rx="8" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
      <text x="100" y="185" textAnchor="middle" fill="#1e3a8a" fontSize="11.5" fontWeight="700">Medium of Exchange</text>
      <text x="100" y="205" textAnchor="middle" fill="#334155" fontSize="10">Eliminates double</text>
      <text x="100" y="220" textAnchor="middle" fill="#334155" fontSize="10">coincidence of wants;</text>
      <text x="100" y="235" textAnchor="middle" fill="#1d4ed8" fontSize="10" fontWeight="600">Separates buy &amp; sell</text>

      <rect x="190" y="162" width="155" height="92" rx="8" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
      <text x="267" y="185" textAnchor="middle" fill="#1e3a8a" fontSize="11.5" fontWeight="700">Measure of Value</text>
      <text x="267" y="205" textAnchor="middle" fill="#334155" fontSize="10">Unit of Account;</text>
      <text x="267" y="220" textAnchor="middle" fill="#334155" fontSize="10">Common pricing</text>
      <text x="267" y="235" textAnchor="middle" fill="#1d4ed8" fontSize="10" fontWeight="600">yardstick (₹ prices)</text>

      {/* Secondary */}
      <rect x="435" y="104" width="240" height="38" rx="8" fill="#0f766e" />
      <text x="555" y="128" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="700">
        SECONDARY FUNCTIONS
      </text>

      <rect x="395" y="162" width="150" height="92" rx="8" fill="#f0fdfa" stroke="#5eead4" strokeWidth="1.5" />
      <text x="470" y="185" textAnchor="middle" fill="#115e59" fontSize="11.5" fontWeight="700">Store of Value</text>
      <text x="470" y="205" textAnchor="middle" fill="#334155" fontSize="10">Convenient wealth</text>
      <text x="470" y="220" textAnchor="middle" fill="#334155" fontSize="10">saving without</text>
      <text x="470" y="235" textAnchor="middle" fill="#0f766e" fontSize="10" fontWeight="600">spoilage over time</text>

      <rect x="560" y="162" width="160" height="92" rx="8" fill="#f0fdfa" stroke="#5eead4" strokeWidth="1.5" />
      <text x="640" y="185" textAnchor="middle" fill="#115e59" fontSize="11" fontWeight="700">Deferred Payments</text>
      <text x="640" y="205" textAnchor="middle" fill="#334155" fontSize="10">Standard for future</text>
      <text x="640" y="220" textAnchor="middle" fill="#334155" fontSize="10">loans, EMIs, contracts</text>
      <text x="640" y="235" textAnchor="middle" fill="#0f766e" fontSize="10" fontWeight="600">&amp; credit markets</text>
    </svg>
  </div>
);

export const MoneySupplyM1Diagram: React.FC = () => (
  <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-700 overflow-x-auto">
    <svg viewBox="0 0 740 240" className="w-full min-w-[540px] h-auto" role="img" aria-label="Money Supply M1 Structure">
      <rect x="220" y="12" width="300" height="42" rx="10" fill="#1e3a8a" />
      <text x="370" y="38" textAnchor="middle" fill="#ffffff" fontSize="13.5" fontWeight="700">
        MONEY SUPPLY (M1 = C + DD + OD)
      </text>

      <rect x="25" y="76" width="215" height="82" rx="10" fill="#eff6ff" stroke="#60a5fa" strokeWidth="1.5" />
      <text x="132" y="100" textAnchor="middle" fill="#1e3a8a" fontSize="12" fontWeight="700">1. C — Currency with Public</text>
      <text x="132" y="120" textAnchor="middle" fill="#334155" fontSize="10.5">Paper notes + Coins held</text>
      <text x="132" y="136" textAnchor="middle" fill="#334155" fontSize="10.5">by households &amp; firms</text>

      <rect x="262" y="76" width="215" height="82" rx="10" fill="#eff6ff" stroke="#60a5fa" strokeWidth="1.5" />
      <text x="370" y="100" textAnchor="middle" fill="#1e3a8a" fontSize="12" fontWeight="700">2. DD — Net Demand Deposits</text>
      <text x="370" y="120" textAnchor="middle" fill="#334155" fontSize="10.5">Chequable Savings/Current</text>
      <text x="370" y="136" textAnchor="middle" fill="#334155" fontSize="10.5">deposits (excludes inter-bank)</text>

      <rect x="500" y="76" width="215" height="82" rx="10" fill="#eff6ff" stroke="#60a5fa" strokeWidth="1.5" />
      <text x="607" y="100" textAnchor="middle" fill="#1e3a8a" fontSize="12" fontWeight="700">3. OD — Other Deposits w/ RBI</text>
      <text x="607" y="120" textAnchor="middle" fill="#334155" fontSize="10.5">Deposits of NABARD, foreign</text>
      <text x="607" y="136" textAnchor="middle" fill="#334155" fontSize="10.5">central banks &amp; IMF/IBRD</text>

      <rect x="25" y="176" width="690" height="48" rx="10" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1.5" />
      <text x="370" y="197" textAnchor="middle" fill="#991b1b" fontSize="11.5" fontWeight="700">
        EXCLUDED FROM M1 (Stock Concept Held by Public Only):
      </text>
      <text x="370" y="213" textAnchor="middle" fill="#7f1d1d" fontSize="10.5">
        Time Deposits (Fixed Deposits) • Cash Reserves inside Bank Vaults • Central/State Govt Cash Balances • Inter-Bank Deposits
      </text>
    </svg>
  </div>
);

export const CreditCreationFlowDiagram: React.FC = () => (
  <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-700 overflow-x-auto">
    <svg viewBox="0 0 760 220" className="w-full min-w-[560px] h-auto" role="img" aria-label="Credit Creation Process Flowchart">
      <rect x="18" y="34" width="150" height="74" rx="10" fill="#1d4ed8" />
      <text x="93" y="60" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700">Primary Deposit</text>
      <text x="93" y="78" textAnchor="middle" fill="#dbeafe" fontSize="11">₹1,000 Cash</text>
      <text x="93" y="94" textAnchor="middle" fill="#dbeafe" fontSize="10">(Round 1)</text>

      <line x1="168" y1="71" x2="205" y2="71" stroke="#1d4ed8" strokeWidth="2.5" />
      <polygon points="205,66 215,71 205,76" fill="#1d4ed8" />

      <rect x="215" y="22" width="160" height="98" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
      <text x="295" y="45" textAnchor="middle" fill="#1e3a8a" fontSize="11.5" fontWeight="700">Bank Splits Deposit</text>
      <text x="295" y="66" textAnchor="middle" fill="#b45309" fontSize="10.5" fontWeight="600">Keep CRR (10%) = ₹100</text>
      <text x="295" y="85" textAnchor="middle" fill="#15803d" fontSize="10.5" fontWeight="600">Lend Excess = ₹900</text>
      <text x="295" y="105" textAnchor="middle" fill="#475569" fontSize="9.5">Reserves locked w/ RBI</text>

      <line x1="375" y1="71" x2="412" y2="71" stroke="#15803d" strokeWidth="2.5" />
      <polygon points="412,66 422,71 412,76" fill="#15803d" />

      <rect x="422" y="34" width="155" height="74" rx="10" fill="#f0fdf4" stroke="#22c55e" strokeWidth="2" />
      <text x="499" y="58" textAnchor="middle" fill="#14532d" fontSize="11.5" fontWeight="700">Loan Spent &amp; Re-deposited</text>
      <text x="499" y="77" textAnchor="middle" fill="#15803d" fontSize="11">₹900 → Round 2</text>
      <text x="499" y="94" textAnchor="middle" fill="#475569" fontSize="10">Keep ₹90, Lend ₹810...</text>

      <line x1="577" y1="71" x2="606" y2="71" stroke="#0f766e" strokeWidth="2.5" />
      <polygon points="606,66 616,71 606,76" fill="#0f766e" />

      <rect x="616" y="22" width="130" height="98" rx="10" fill="#0f766e" />
      <text x="681" y="48" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700">Multiplier = 10</text>
      <text x="681" y="68" textAnchor="middle" fill="#ccfbf1" fontSize="10.5">Total Deposits:</text>
      <text x="681" y="85" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">₹10,000</text>
      <text x="681" y="105" textAnchor="middle" fill="#ccfbf1" fontSize="10">Total Loans: ₹9,000</text>

      <rect x="18" y="145" width="728" height="54" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <text x="382" y="168" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">
        Money Multiplier (k) = 1 / CRR = 1 / 0.10 = 10  |  Total Deposits = Initial Deposit × (1 / CRR)
      </text>
      <text x="382" y="186" textAnchor="middle" fill="#475569" fontSize="10.5">
        Assumptions: (1) Single integrated banking system  (2) Zero cash leakage  (3) All excess reserves are lent out
      </text>
    </svg>
  </div>
);

export const IndianBankingSystemDiagram: React.FC = () => (
  <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-700 overflow-x-auto">
    <svg viewBox="0 0 700 220" className="w-full min-w-[500px] h-auto" role="img" aria-label="Central Bank and Commercial Banking Hierarchy">
      <rect x="200" y="12" width="300" height="54" rx="10" fill="#1e3a8a" />
      <text x="350" y="34" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">RESERVE BANK OF INDIA (RBI)</text>
      <text x="350" y="52" textAnchor="middle" fill="#bfdbfe" fontSize="10.5">Apex Central Bank • Currency Issue &amp; Credit Control</text>

      <line x1="350" y1="66" x2="350" y2="92" stroke="#64748b" strokeWidth="2" />
      <line x1="150" y1="92" x2="550" y2="92" stroke="#64748b" strokeWidth="2" />
      <line x1="150" y1="92" x2="150" y2="112" stroke="#64748b" strokeWidth="2" />
      <line x1="350" y1="92" x2="350" y2="112" stroke="#64748b" strokeWidth="2" />
      <line x1="550" y1="92" x2="550" y2="112" stroke="#64748b" strokeWidth="2" />

      <rect x="45" y="112" width="210" height="84" rx="10" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
      <text x="150" y="135" textAnchor="middle" fill="#1e3a8a" fontSize="11.5" fontWeight="700">Banker to Government</text>
      <text x="150" y="155" textAnchor="middle" fill="#334155" fontSize="10">Manages Govt accounts,</text>
      <text x="150" y="170" textAnchor="middle" fill="#334155" fontSize="10">public debt &amp; advice</text>

      <rect x="270" y="112" width="160" height="84" rx="10" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.5" />
      <text x="350" y="135" textAnchor="middle" fill="#14532d" fontSize="11.5" fontWeight="700">Commercial Banks</text>
      <text x="350" y="155" textAnchor="middle" fill="#334155" fontSize="10">Accept Public Deposits,</text>
      <text x="350" y="170" textAnchor="middle" fill="#334155" fontSize="10">Advance Loans &amp; Create Credit</text>

      <rect x="445" y="112" width="210" height="84" rx="10" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
      <text x="550" y="135" textAnchor="middle" fill="#1e3a8a" fontSize="11.5" fontWeight="700">Lender of Last Resort</text>
      <text x="550" y="155" textAnchor="middle" fill="#334155" fontSize="10">Emergency liquidity rescue</text>
      <text x="550" y="170" textAnchor="middle" fill="#334155" fontSize="10">for solvent banks</text>
    </svg>
  </div>
);

export const MonetaryPolicyTransmissionDiagram: React.FC = () => (
  <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-slate-700 overflow-x-auto">
    <svg viewBox="0 0 740 250" className="w-full min-w-[540px] h-auto" role="img" aria-label="Expansionary vs Contractionary Monetary Policy">
      {/* Left: Contractionary */}
      <rect x="20" y="16" width="335" height="218" rx="12" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1.5" />
      <text x="187" y="42" textAnchor="middle" fill="#991b1b" fontSize="13" fontWeight="700">
        CONTRACTIONARY (DEAR MONEY) POLICY
      </text>
      <text x="187" y="60" textAnchor="middle" fill="#b91c1c" fontSize="10.5" fontWeight="600">
        Goal: Control INFLATION (Excess Demand)
      </text>
      <rect x="40" y="76" width="295" height="48" rx="8" fill="#ffffff" stroke="#fecaca" />
      <text x="187" y="96" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="700">
        RBI Raises: Repo Rate, Bank Rate, CRR, SLR, Margin
      </text>
      <text x="187" y="113" textAnchor="middle" fill="#991b1b" fontSize="10.5" fontWeight="700">
        + RBI SELLS Govt Securities (OMO)
      </text>
      <text x="187" y="146" textAnchor="middle" fill="#334155" fontSize="11">↓</text>
      <rect x="40" y="156" width="295" height="60" rx="8" fill="#ffffff" stroke="#fecaca" />
      <text x="187" y="177" textAnchor="middle" fill="#334155" fontSize="10.5">Bank reserves shrink &amp; loan rates rise</text>
      <text x="187" y="195" textAnchor="middle" fill="#991b1b" fontSize="11" fontWeight="700">
        Credit ↓ → Aggregate Demand ↓ → Inflation Cools
      </text>

      {/* Right: Expansionary */}
      <rect x="385" y="16" width="335" height="218" rx="12" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.5" />
      <text x="552" y="42" textAnchor="middle" fill="#166534" fontSize="13" fontWeight="700">
        EXPANSIONARY (CHEAP MONEY) POLICY
      </text>
      <text x="552" y="60" textAnchor="middle" fill="#15803d" fontSize="10.5" fontWeight="600">
        Goal: Cure DEFLATION (Deficient Demand)
      </text>
      <rect x="405" y="76" width="295" height="48" rx="8" fill="#ffffff" stroke="#bbf7d0" />
      <text x="552" y="96" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="700">
        RBI Lowers: Repo Rate, Bank Rate, CRR, SLR, Margin
      </text>
      <text x="552" y="113" textAnchor="middle" fill="#15803d" fontSize="10.5" fontWeight="700">
        + RBI BUYS Govt Securities (OMO)
      </text>
      <text x="552" y="146" textAnchor="middle" fill="#334155" fontSize="11">↓</text>
      <rect x="405" y="156" width="295" height="60" rx="8" fill="#ffffff" stroke="#bbf7d0" />
      <text x="552" y="177" textAnchor="middle" fill="#334155" fontSize="10.5">Bank reserves expand &amp; loan rates fall</text>
      <text x="552" y="195" textAnchor="middle" fill="#166534" fontSize="11" fontWeight="700">
        Credit ↑ → Aggregate Demand ↑ → Growth Revives
      </text>
    </svg>
  </div>
);
