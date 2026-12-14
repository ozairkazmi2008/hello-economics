// @ts-nocheck
// Verbatim interactive runtime for Chapters 1, 2, and 3 extracted from the original MACRO_MASTER website.
// Kept intact so Chapters 1, 2, and 3 behave 100% identically to the original website.

export interface LegacyCallbacks {
  onToggleComplete: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  showToast: (msg: string) => void;
}

export function initLegacyChapters123(callbacks: LegacyCallbacks) {
  const showToast = callbacks.showToast;
  (window as any).toggleComplete = (id: string) => callbacks.onToggleComplete(id);
  (window as any).toggleBookmark = (id: string) => callbacks.onToggleBookmark(id);

    // =========================================================================
    // 2. FORMULA LIBRARY DATA & COPY FUNCTIONALITY
    // =========================================================================
    const FORMULAS = [
      { title: 'NDP at Market Price', formula: 'NDP_MP = GDP_MP − Depreciation', note: 'Converts Gross domestic to Net domestic.' },
      { title: 'NDP at Factor Cost (Domestic Income)', formula: 'NDP_FC = NDP_MP − NIT', note: 'Removes Net Indirect Taxes from NDP_MP.' },
      { title: 'GDP at Factor Cost', formula: 'GDP_FC = GDP_MP − NIT', note: 'Removes Net Indirect Taxes from GDP_MP.' },
      { title: 'GNP at Market Price', formula: 'GNP_MP = GDP_MP + NFIA', note: 'Adds Net Factor Income from Abroad.' },
      { title: 'GNP at Factor Cost', formula: 'GNP_FC = GNP_MP − NIT', note: 'Gross National Product at factor cost.' },
      { title: 'NNP at Market Price', formula: 'NNP_MP = GNP_MP − Depreciation', note: 'Net National Product at market price.' },
      { title: 'NNP at Factor Cost (National Income)', formula: 'NNP_FC = NNP_MP − NIT', note: 'Official National Income aggregate.' },
      { title: 'National Income Identity', formula: 'National Income = NNP_FC', note: 'Always compute NNP_FC when asked for NI.' },
      { title: 'Master Bridge from GDP_MP to NI', formula: 'National Income = GDP_MP + NFIA − Depreciation − NIT', note: 'Single-step conversion formula.' },
      { title: 'Net Indirect Taxes (NIT)', formula: 'NIT = Indirect Taxes − Subsidies', note: 'Bridges Market Price and Factor Cost.' },
      { title: 'Net Factor Income from Abroad', formula: 'NFIA = Factor Income from Abroad − Factor Income to Abroad', note: 'Bridges Domestic and National.' },
      { title: 'Value Added (GVA_MP)', formula: 'GVA_MP = Value of Output − Intermediate Consumption', note: 'Value of Output = Sales + ΔStock.' },
      { title: 'Income Method (Domestic Income)', formula: 'NDP_FC = COE + Operating Surplus + Mixed Income', note: 'Add NFIA to obtain NNP_FC.' },
      { title: 'Expenditure Method (GDP_MP)', formula: 'GDP_MP = PFCE + GFCE + GDCF + (X − M)', note: 'GDCF = GDFCF + Change in Stock.' },
      { title: 'Real GDP & Nominal GDP', formula: 'Real GDP = Q1 × P0  |  Nominal GDP = Q1 × P1', note: 'Q1 = Current Qty, P0 = Base Price, P1 = Current Price.' },
      { title: 'GDP Deflator', formula: 'GDP Deflator = (Nominal GDP / Real GDP) × 100', note: 'Measures overall price level change.' },
    ];

    function copyFormulaText(text) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showToast(`Copied: ${text}`);
      } catch (err) {
        showToast('Unable to copy formula');
      }
      document.body.removeChild(textarea);
    }

    function renderFormulas() {
      const container = document.getElementById('formula-cards-grid');
      container.innerHTML = FORMULAS.map(f => `
        <div class="formula-box p-4 rounded-2xl border border-stone-200 dark:border-stone-800 flex flex-col justify-between gap-3">
          <div>
            <div class="flex items-start justify-between gap-2">
              <h4 class="font-bold text-sm text-charcoal dark:text-white">${f.title}</h4>
              <button onclick="copyFormulaText('${f.formula.replace(/'/g, "\\'")}')" class="shrink-0 px-2.5 py-1 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-[11px] font-semibold text-forest-700 dark:text-forest-300 hover:bg-forest-700 hover:text-white transition">
                Copy
              </button>
            </div>
            <div class="mt-2.5 p-2.5 rounded-xl bg-white dark:bg-stone-900 font-mono text-xs sm:text-sm font-bold text-forest-800 dark:text-forest-300 break-words">
              ${f.formula}
            </div>
          </div>
          <p class="text-xs text-stone-500 dark:text-stone-400">${f.note}</p>
        </div>
      `).join('');
    }

    // =========================================================================
    // 3. 15 COMPLETE STEP-BY-STEP SOLVED CBSE NUMERICALS
    // =========================================================================
    const NUMERICALS = [
      {
        id: 1, category: 'aggregates', title: 'Numerical 1: GDP_MP to National Income (NNP_FC)',
        question: 'Calculate National Income from the following data (in ₹ Crore): GDP at Market Price = 4,800; Consumption of fixed capital = 400; Indirect taxes = 350; Subsidies = 50; Factor income from abroad = 180; Factor income to abroad = 230.',
        given: 'GDP_MP = ₹4,800 Cr; Depreciation = ₹400 Cr; Indirect Taxes = ₹350 Cr; Subsidies = ₹50 Cr; FIFA = ₹180 Cr; FITA = ₹230 Cr.',
        required: 'National Income (NNP_FC)',
        formula: 'NNP_FC = GDP_MP − Depreciation − NIT + NFIA',
        steps: [
          'NIT = Indirect Taxes − Subsidies = 350 − 50 = ₹300 Cr',
          'NFIA = Factor Income from Abroad − Factor Income to Abroad = 180 − 230 = −₹50 Cr',
          'NNP_FC = 4,800 − 400 − 300 + (−50)',
          'NNP_FC = 4,800 − 750 = 4,050'
        ],
        answer: 'National Income (NNP_FC) = ₹4,050 Crore'
      },
      {
        id: 2, category: 'aggregates', title: 'Numerical 2: National Income (NNP_FC) to GDP_MP',
        question: 'Calculate GDP at Market Price (in ₹ Crore): National Income = 6,200; Depreciation = 550; Net Indirect Taxes = 450; Net Factor Income to Abroad = 100.',
        given: 'NNP_FC = ₹6,200 Cr; Depreciation = ₹550 Cr; NIT = ₹450 Cr; Net Factor Income to Abroad = ₹100 Cr (so NFIA = −₹100 Cr).',
        required: 'GDP at Market Price (GDP_MP)',
        formula: 'GDP_MP = NNP_FC + Depreciation + NIT − NFIA',
        steps: [
          'Note carefully: Net factor income TO abroad = ₹100 Cr ⇒ NFIA = −₹100 Cr',
          'GDP_MP = 6,200 + 550 + 450 − (−100)',
          'GDP_MP = 7,200 + 100 = 7,300'
        ],
        answer: 'GDP_MP = ₹7,300 Crore'
      },
      {
        id: 3, category: 'aggregates', title: 'Numerical 3: Finding Net Factor Income from Abroad (NFIA)',
        question: 'Find Net Factor Income from Abroad (in ₹ Crore) if GNP at Factor Cost = 3,450; NDP at Market Price = 3,300; Depreciation = 250; Indirect Taxes = 200; Subsidies = 40.',
        given: 'GNP_FC = ₹3,450 Cr; NDP_MP = ₹3,300 Cr; Depreciation = ₹250 Cr; Indirect Taxes = ₹200 Cr; Subsidies = ₹40 Cr.',
        required: 'Net Factor Income from Abroad (NFIA)',
        formula: 'NFIA = GNP_FC − GDP_FC',
        steps: [
          'First convert NDP_MP to GDP_FC: GDP_FC = NDP_MP + Depreciation − NIT',
          'NIT = 200 − 40 = ₹160 Cr',
          'GDP_FC = 3,300 + 250 − 160 = ₹3,390 Cr',
          'NFIA = GNP_FC − GDP_FC = 3,450 − 3,390 = 60'
        ],
        answer: 'NFIA = ₹60 Crore'
      },
      {
        id: 4, category: 'aggregates', title: 'Numerical 4: Finding Subsidies via NIT',
        question: 'Calculate Subsidies (in ₹ Crore): GNP at Market Price = 5,100; NDP at Factor Cost = 4,400; Consumption of Fixed Capital = 300; NFIA = 150; Indirect Taxes = 320.',
        given: 'GNP_MP = ₹5,100 Cr; NDP_FC = ₹4,400 Cr; Depreciation = ₹300 Cr; NFIA = ₹150 Cr; Indirect Taxes = ₹320 Cr.',
        required: 'Subsidies',
        formula: 'NIT = GNP_MP − GNP_FC  and  Subsidies = Indirect Taxes − NIT',
        steps: [
          'Convert NDP_FC to GNP_FC: GNP_FC = NDP_FC + Depreciation + NFIA = 4,400 + 300 + 150 = ₹4,850 Cr',
          'NIT = GNP_MP − GNP_FC = 5,100 − 4,850 = ₹250 Cr',
          'Since NIT = Indirect Taxes − Subsidies ⇒ 250 = 320 − Subsidies',
          'Subsidies = 320 − 250 = 70'
        ],
        answer: 'Subsidies = ₹70 Crore'
      },
      {
        id: 5, category: 'aggregates', title: 'Numerical 5: Finding Depreciation (Consumption of Fixed Capital)',
        question: 'Calculate Consumption of Fixed Capital (in ₹ Crore): NNP at Factor Cost = 2,800; GDP at Market Price = 3,400; Net Indirect Taxes = 300; Net Factor Income from Abroad = −80.',
        given: 'NNP_FC = ₹2,800 Cr; GDP_MP = ₹3,400 Cr; NIT = ₹300 Cr; NFIA = −₹80 Cr.',
        required: 'Depreciation (Consumption of Fixed Capital)',
        formula: 'Depreciation = GNP_FC − NNP_FC',
        steps: [
          'Convert GDP_MP to GNP_FC: GNP_FC = GDP_MP + NFIA − NIT',
          'GNP_FC = 3,400 + (−80) − 300 = ₹3,020 Cr',
          'Depreciation = GNP_FC − NNP_FC = 3,020 − 2,800 = 220'
        ],
        answer: 'Consumption of Fixed Capital = ₹220 Crore'
      },
      {
        id: 6, category: 'aggregates', title: 'Numerical 6: Calculating NDP_MP and NNP_MP',
        question: 'Given Gross National Product at Factor Cost = ₹7,500 Cr, Depreciation = ₹600 Cr, Indirect Taxes = ₹500 Cr, Subsidies = ₹120 Cr, NFIA = ₹200 Cr. Calculate (a) NNP_MP and (b) NDP_MP.',
        given: 'GNP_FC = ₹7,500 Cr; Depreciation = ₹600 Cr; Indirect Taxes = ₹500 Cr; Subsidies = ₹120 Cr; NFIA = ₹200 Cr.',
        required: '(a) NNP_MP and (b) NDP_MP',
        formula: 'NNP_MP = GNP_FC − Depreciation + NIT  |  NDP_MP = NNP_MP − NFIA',
        steps: [
          'NIT = Indirect Taxes − Subsidies = 500 − 120 = ₹380 Cr',
          '(a) NNP_MP = 7,500 − 600 + 380 = ₹7,280 Cr',
          '(b) NDP_MP = NNP_MP − NFIA = 7,280 − 200 = ₹7,080 Cr'
        ],
        answer: '(a) NNP_MP = ₹7,280 Crore | (b) NDP_MP = ₹7,080 Crore'
      },
      {
        id: 7, category: 'methods', title: 'Numerical 7: Value Added Method (Finding NVA_FC)',
        question: 'Calculate Net Value Added at Factor Cost (in ₹ Lakh) from the following data of a firm: Domestic Sales = 1,200; Exports = 300; Opening Stock = 150; Closing Stock = 110; Purchase of Raw Materials = 600; Purchase of Machinery = 400; Depreciation = 80; GST = 120; Subsidy = 20.',
        given: 'Domestic Sales = ₹1,200 L; Exports = ₹300 L; Opening Stock = ₹150 L; Closing Stock = ₹110 L; Intermediate Consumption = ₹600 L; Depreciation = ₹80 L; Indirect Tax (GST) = ₹120 L; Subsidy = ₹20 L. (Purchase of machinery is capital expenditure, excluded from IC).',
        required: 'Net Value Added at Factor Cost (NVA_FC)',
        formula: 'NVA_FC = (Total Sales + Change in Stock) − Intermediate Consumption − Depreciation − NIT',
        steps: [
          'Total Sales = Domestic Sales + Exports = 1,200 + 300 = ₹1,500 Lakh',
          'Change in Stock = Closing Stock − Opening Stock = 110 − 150 = −₹40 Lakh',
          'Value of Output = 1,500 + (−40) = ₹1,460 Lakh',
          'GVA_MP = 1,460 − 600 = ₹860 Lakh',
          'NIT = 120 − 20 = ₹100 Lakh',
          'NVA_FC = 860 − 80 − 100 = 680'
        ],
        answer: 'NVA_FC = ₹680 Lakh'
      },
      {
        id: 8, category: 'methods', title: 'Numerical 8: Value Added Method (Multi-Sector Economy)',
        question: 'In a two-firm economy, Firm A sells goods worth ₹500 Cr to Firm B and ₹300 Cr to households. Firm A purchases inputs worth ₹200 Cr from abroad. Firm B sells its entire output worth ₹1,100 Cr to households. Calculate (a) Value Added by Firm A and Firm B, and (b) GDP_MP.',
        given: 'Sales of Firm A = 500 + 300 = ₹800 Cr; IC of Firm A = ₹200 Cr; Sales of Firm B = ₹1,100 Cr; IC of Firm B (purchased from A) = ₹500 Cr.',
        required: 'GVA_MP of Firm A, GVA_MP of Firm B, and Total GDP_MP',
        formula: 'GVA_MP = Value of Output − Intermediate Consumption  |  GDP_MP = GVA_A + GVA_B',
        steps: [
          'GVA_MP of Firm A = 800 − 200 = ₹600 Cr',
          'GVA_MP of Firm B = 1,100 − 500 = ₹600 Cr',
          'GDP_MP = 600 + 600 = ₹1,200 Cr'
        ],
        answer: 'GVA_A = ₹600 Cr, GVA_B = ₹600 Cr | GDP_MP = ₹1,200 Crore'
      },
      {
        id: 9, category: 'methods', title: 'Numerical 9: Income Method (Standard CBSE Pattern)',
        question: 'Calculate National Income (in ₹ Crore) using Income Method: Wages and salaries = 1,400; Employers’ contribution to social security = 160; Employees’ contribution to social security = 140; Rent and Royalty = 250; Interest = 180; Corporate Tax = 90; Dividend = 110; Undistributed Profit = 100; Mixed income of self-employed = 450; NFIA = −40.',
        given: 'Wages = ₹1,400 Cr; Employers’ SS = ₹160 Cr (Employees’ SS ignored); Rent & Royalty = ₹250 Cr; Interest = ₹180 Cr; Corporate Tax = ₹90 Cr; Dividend = ₹110 Cr; Retained Earnings = ₹100 Cr; Mixed Income = ₹450 Cr; NFIA = −₹40 Cr.',
        required: 'National Income (NNP_FC)',
        formula: 'NDP_FC = COE + Operating Surplus + Mixed Income  |  NNP_FC = NDP_FC + NFIA',
        steps: [
          'COE = 1,400 + 160 = ₹1,560 Cr',
          'Profit = 90 + 110 + 100 = ₹300 Cr',
          'Operating Surplus = Rent (250) + Interest (180) + Profit (300) = ₹730 Cr',
          'NDP_FC = 1,560 + 730 + 450 = ₹2,740 Cr',
          'NNP_FC = 2,740 + (−40) = 2,700'
        ],
        answer: 'National Income (NNP_FC) = ₹2,700 Crore'
      },
      {
        id: 10, category: 'methods', title: 'Numerical 10: Income Method (Trap: Operating Surplus Already Given)',
        question: 'Calculate Domestic Income (NDP_FC) in ₹ Crore: Compensation of employees = 2,100; Operating Surplus = 1,250; Rent = 300; Profit = 500; Mixed Income = 650; Depreciation = 200.',
        given: 'COE = ₹2,100 Cr; Operating Surplus = ₹1,250 Cr; Mixed Income = ₹650 Cr. (Rent and Profit are already included in Operating Surplus; Depreciation is not used in Income Method).',
        required: 'Domestic Income (NDP_FC)',
        formula: 'NDP_FC = Compensation of Employees + Operating Surplus + Mixed Income',
        steps: [
          'Do NOT add Rent (300) and Profit (500) again because Operating Surplus (1,250) is already given.',
          'NDP_FC = 2,100 + 1,250 + 650 = 4,000'
        ],
        answer: 'Domestic Income (NDP_FC) = ₹4,000 Crore'
      },
      {
        id: 11, category: 'methods', title: 'Numerical 11: Expenditure Method (Finding National Income)',
        question: 'Calculate National Income (in ₹ Crore) by Expenditure Method: Private final consumption expenditure = 2,400; Government final consumption expenditure = 850; Gross domestic fixed capital formation = 650; Opening stock = 90; Closing stock = 140; Exports = 320; Imports = 380; Consumption of fixed capital = 180; NIT = 220; NFIA = 50.',
        given: 'PFCE = ₹2,400 Cr; GFCE = ₹850 Cr; GDFCF = ₹650 Cr; Opening Stock = ₹90 Cr; Closing Stock = ₹140 Cr; Exports = ₹320 Cr; Imports = ₹380 Cr; Depreciation = ₹180 Cr; NIT = ₹220 Cr; NFIA = ₹50 Cr.',
        required: 'National Income (NNP_FC)',
        formula: 'GDP_MP = PFCE + GFCE + [GDFCF + ΔStock] + (X − M)  |  NNP_FC = GDP_MP − Dep − NIT + NFIA',
        steps: [
          'Change in Stock = 140 − 90 = ₹50 Cr ⇒ GDCF = 650 + 50 = ₹700 Cr',
          'Net Exports = 320 − 380 = −₹60 Cr',
          'GDP_MP = 2,400 + 850 + 700 + (−60) = ₹3,890 Cr',
          'NNP_FC = 3,890 − 180 − 220 + 50 = 3,540'
        ],
        answer: 'National Income (NNP_FC) = ₹3,540 Crore'
      },
      {
        id: 12, category: 'methods', title: 'Numerical 12: Expenditure Method (Trap: Net Capital Formation & Net Imports)',
        question: 'Calculate GNP at Factor Cost (in ₹ Crore): PFCE = 1,800; GFCE = 600; Net Domestic Capital Formation = 420; Depreciation = 80; Net Imports = 50; NIT = 150; NFIA = −30.',
        given: 'PFCE = ₹1,800 Cr; GFCE = ₹600 Cr; NDCF = ₹420 Cr; Depreciation = ₹80 Cr; Net Imports = ₹50 Cr (so Net Exports = −₹50 Cr); NIT = ₹150 Cr; NFIA = −₹30 Cr.',
        required: 'GNP at Factor Cost (GNP_FC)',
        formula: 'GDCF = NDCF + Depreciation  |  GDP_MP = PFCE + GFCE + GDCF + Net Exports  |  GNP_FC = GDP_MP + NFIA − NIT',
        steps: [
          'GDCF = NDCF + Depreciation = 420 + 80 = ₹500 Cr',
          'Net Exports = −(Net Imports) = −₹50 Cr',
          'GDP_MP = 1,800 + 600 + 500 + (−50) = ₹2,850 Cr',
          'GNP_FC = 2,850 + (−30) − 150 = 2,670'
        ],
        answer: 'GNP_FC = ₹2,670 Crore'
      },
      {
        id: 13, category: 'gdp', title: 'Numerical 13: Finding Real GDP from Nominal GDP & Price Index',
        question: 'If Nominal GDP of India is ₹4,400 Crore and the GDP Price Index (Base = 100) is 110, calculate Real GDP.',
        given: 'Nominal GDP = ₹4,400 Crore; Price Index (GDP Deflator) = 110.',
        required: 'Real GDP',
        formula: 'Real GDP = (Nominal GDP / Price Index) × 100',
        steps: [
          'Real GDP = (4,400 / 110) × 100',
          'Real GDP = 40 × 100 = 4,000'
        ],
        answer: 'Real GDP = ₹4,000 Crore'
      },
      {
        id: 14, category: 'gdp', title: 'Numerical 14: Finding Nominal GDP from Real GDP & GDP Deflator',
        question: 'If Real GDP is ₹5,200 Crore and the GDP Deflator is 125, find Nominal GDP.',
        given: 'Real GDP = ₹5,200 Crore; GDP Deflator = 125.',
        required: 'Nominal GDP',
        formula: 'Nominal GDP = (Real GDP × GDP Deflator) / 100',
        steps: [
          'Nominal GDP = (5,200 × 125) / 100',
          'Nominal GDP = 52 × 125 = 6,500'
        ],
        answer: 'Nominal GDP = ₹6,500 Crore'
      },
      {
        id: 15, category: 'gdp', title: 'Numerical 15: Calculating GDP Deflator & Inflation Rate',
        question: 'In an economy, Nominal GDP rose from ₹3,000 Crore in the base year to ₹4,320 Crore in the current year, while Real GDP rose from ₹3,000 Crore to ₹3,600 Crore. Calculate (a) GDP Deflator and (b) Percentage rise in price level.',
        given: 'Base Year GDP = ₹3,000 Cr; Current Nominal GDP = ₹4,320 Cr; Current Real GDP = ₹3,600 Cr.',
        required: '(a) GDP Deflator and (b) Percentage rise in price level',
        formula: 'GDP Deflator = (Nominal GDP / Real GDP) × 100',
        steps: [
          '(a) GDP Deflator = (4,320 / 3,600) × 100 = 1.2 × 100 = 120',
          '(b) Base Year Deflator = 100 ⇒ Percentage rise in price level = 120 − 100 = 20%'
        ],
        answer: '(a) GDP Deflator = 120 | (b) Price level increased by 20%'
      }
    ];

    function renderNumericals(filter = 'all') {
      const container = document.getElementById('numericals-container');
      const filtered = filter === 'all' ? NUMERICALS : NUMERICALS.filter(n => n.category === filter);

      container.innerHTML = filtered.map(n => `
        <div class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-paper dark:bg-stone-900 overflow-hidden">
          <div class="p-4 sm:p-5">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span class="text-xs font-bold uppercase tracking-wider text-forest-700 dark:text-forest-400">${n.title}</span>
              <button onclick="toggleNumericalSolution(${n.id})" id="num-btn-${n.id}" class="px-3 py-1 rounded-lg bg-forest-700 text-white text-xs font-semibold hover:bg-forest-800 transition">
                Hide Solution
              </button>
            </div>
            <p class="text-sm sm:text-base font-medium text-charcoal dark:text-white">${n.question}</p>
          </div>
          <div id="num-sol-${n.id}" class="px-4 sm:px-5 pb-5 pt-3 border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-[#141a18] text-xs sm:text-sm space-y-2">
            <div><strong class="text-stone-900 dark:text-stone-100">1. Given:</strong> ${n.given}</div>
            <div><strong class="text-stone-900 dark:text-stone-100">2. Required:</strong> ${n.required}</div>
            <div class="p-2.5 rounded-xl bg-forest-50 dark:bg-forest-950/60 font-mono text-xs text-forest-900 dark:text-forest-200">
              <strong>3. Formula:</strong> ${n.formula}
            </div>
            <div>
              <strong class="text-stone-900 dark:text-stone-100">4. Step-by-Step Calculation:</strong>
              <ul class="list-disc pl-5 mt-1 space-y-1 font-mono text-xs">
                ${n.steps.map(s => `<li>${s}</li>`).join('')}
              </ul>
            </div>
            <div class="mt-2 p-3 rounded-xl bg-emerald-600 text-white font-bold text-sm">
              ✓ Final Answer: ${n.answer}
            </div>
          </div>
        </div>
      `).join('');
    }

    function toggleNumericalSolution(id) {
      const sol = document.getElementById(`num-sol-${id}`);
      const btn = document.getElementById(`num-btn-${id}`);
      if (sol.classList.contains('hidden')) {
        sol.classList.remove('hidden');
        btn.textContent = 'Hide Solution';
      } else {
        sol.classList.add('hidden');
        btn.textContent = 'Show Solution';
      }
    }

    function filterNumericals(category) {
      document.querySelectorAll('.num-filter-btn').forEach(btn => {
        btn.className = 'num-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300';
      });
      event.target.className = 'num-filter-btn active px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-forest-700 text-white';
      renderNumericals(category);
    }

    function checkInteractiveNumerical() {
      const val = parseFloat(document.getElementById('interactive-num-input').value);
      const fb = document.getElementById('interactive-num-feedback');
      fb.classList.remove('hidden');
      // Calculation: 2500 - 200 (Dep) - (300 - 50) (NIT) + (120 - 160) (NFIA) = 2500 - 200 - 250 - 40 = 2010
      if (val === 2010) {
        fb.className = 'mt-3 text-sm p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-800 font-medium';
        fb.innerHTML = '<strong>Correct! ₹2,010 Crore.</strong> Step check: GDP_MP (2,500) − Dep (200) − NIT (250) + NFIA (−40) = ₹2,010 Cr.';
      } else {
        fb.className = 'mt-3 text-sm p-3 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-800';
        fb.innerHTML = '<strong>Not quite.</strong> Remember: NIT = 300 − 50 = 250; NFIA = 120 − 160 = −40. Try: 2,500 − 200 − 250 − 40.';
      }
    }

    // =========================================================================
    // 4. INTERACTIVE MCQ & ASSERTION-REASON QUIZ
    // =========================================================================
    const MCQS = [
      {
        q: '1. Which of the following is a stock variable?',
        options: ['National Income', 'Capital Formation (Investment)', 'Money Supply on 31st March', 'Consumption Expenditure'],
        correct: 2,
        explanation: 'Money supply is measured at a particular point of time (31st March), so it is a stock variable. All others are flow variables.'
      },
      {
        q: '2. Which of the following is NOT included in India’s Domestic Territory?',
        options: ['Air India aircraft flying between Delhi and London', 'Indian Embassy in Tokyo', 'Japanese Embassy in New Delhi', 'ONGC oil rigs in international waters'],
        correct: 2,
        explanation: 'Foreign embassies located in India form part of the domestic territory of their respective foreign countries, not India.'
      },
      {
        q: '3. If GDP_MP = ₹1,000 Cr and Subsidies = ₹50 Cr while Indirect Taxes = ₹120 Cr, what is GDP_FC?',
        options: ['₹1,070 Cr', '₹930 Cr', '₹830 Cr', '₹1,170 Cr'],
        correct: 1,
        explanation: 'NIT = Indirect Taxes − Subsidies = 120 − 50 = ₹70 Cr. GDP_FC = GDP_MP − NIT = 1,000 − 70 = ₹930 Cr.'
      },
      {
        q: '4. Assertion (A): Purchase of a tractor by a farmer is treated as a final good.\nReason (R): A tractor is used by the farmer for several years in agricultural production and does not lose its identity.',
        options: [
          'Both A and R are true and R is the correct explanation of A.',
          'Both A and R are true but R is NOT the correct explanation of A.',
          'A is true but R is false.',
          'A is false but R is true.'
        ],
        correct: 0,
        explanation: 'A tractor bought by a farmer is a fixed capital good (final investment good), so both A and R are true and R explains A.'
      },
      {
        q: '5. Assertion (A): Scholarships given by the Government of India are included in National Income.\nReason (R): Scholarships are unilateral transfer payments made without any corresponding production of goods and services.',
        options: [
          'Both A and R are true and R is the correct explanation of A.',
          'Both A and R are true but R is NOT the correct explanation of A.',
          'A is true but R is false.',
          'A is false but R is true.'
        ],
        correct: 3,
        explanation: 'Assertion (A) is false because scholarships are transfer payments and are EXCLUDED from National Income. Reason (R) is true.'
      },
      {
        q: '6. Operating Surplus is equal to:',
        options: [
          'Compensation of Employees + Profit',
          'Rent + Royalty + Interest + Profit',
          'Wages + Rent + Interest + Mixed Income',
          'Corporate Tax + Dividend + Retained Earnings'
        ],
        correct: 1,
        explanation: 'Operating Surplus represents income from property and entrepreneurship: Rent + Royalty + Interest + Profit.'
      },
      {
        q: '7. Which aggregate is officially defined as National Income?',
        options: ['GDP at Market Price', 'GNP at Factor Cost', 'NNP at Market Price', 'NNP at Factor Cost'],
        correct: 3,
        explanation: 'Net National Product at Factor Cost (NNP_FC) is the sum of factor incomes earned by normal residents and is defined as National Income.'
      },
      {
        q: '8. When Nominal GDP is ₹3,300 Cr and Real GDP is ₹3,000 Cr, the GDP Deflator is:',
        options: ['90.9', '110', '300', '100'],
        correct: 1,
        explanation: 'GDP Deflator = (Nominal GDP / Real GDP) × 100 = (3,300 / 3,000) × 100 = 110.'
      }
    ];

    let quizAnswers = {};

    function renderQuiz() {
      document.getElementById('quiz-total').textContent = MCQS.length;
      const container = document.getElementById('mcq-quiz-container');
      container.innerHTML = MCQS.map((item, qIdx) => {
        const chosen = quizAnswers[qIdx];
        return `
          <div class="p-4 rounded-2xl bg-white dark:bg-[#141a18] border border-stone-200 dark:border-stone-800">
            <p class="font-semibold text-sm text-charcoal dark:text-white whitespace-pre-line">${item.q}</p>
            <div class="grid sm:grid-cols-2 gap-2 mt-3">
              ${item.options.map((opt, oIdx) => {
                let btnStyle = 'border-stone-200 dark:border-stone-700 hover:bg-forest-50 dark:hover:bg-forest-950/50 text-stone-700 dark:text-stone-300';
                if (chosen !== undefined) {
                  if (oIdx === item.correct) {
                    btnStyle = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold';
                  } else if (oIdx === chosen && chosen !== item.correct) {
                    btnStyle = 'border-red-500 bg-red-50 dark:bg-red-950/50 text-red-900 dark:text-red-200';
                  }
                }
                return `
                  <button onclick="selectQuizOption(${qIdx}, ${oIdx})" class="text-left p-2.5 rounded-xl border text-xs sm:text-sm transition ${btnStyle}">
                    <span class="font-bold mr-1.5">${String.fromCharCode(65 + oIdx)}.</span>${opt}
                  </button>
                `;
              }).join('')}
            </div>
            ${chosen !== undefined ? `
              <div class="mt-3 p-2.5 rounded-xl text-xs ${chosen === item.correct ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200' : 'bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'}">
                <strong>${chosen === item.correct ? '✓ Correct!' : '✕ Incorrect.'}</strong> ${item.explanation}
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
    }

    function selectQuizOption(qIdx, oIdx) {
      quizAnswers[qIdx] = oIdx;
      let score = 0;
      Object.keys(quizAnswers).forEach(k => {
        if (quizAnswers[k] === MCQS[k].correct) score++;
      });
      document.getElementById('quiz-score').textContent = score;
      renderQuiz();
    }

    // =========================================================================
    // 5. SUBJECTIVE CBSE QUESTIONS BANK (1M, 2M, 3M, 4M, 6M & CASE-BASED)
    // =========================================================================
    const SUBJECTIVE_QA = [
      {
        marks: '1 Mark',
        q: 'Define Consumption of Fixed Capital.',
        a: 'Consumption of fixed capital (depreciation) refers to the fall in the value of fixed capital assets due to normal wear and tear, passage of time, and expected obsolescence during the production process.'
      },
      {
        marks: '2 Marks',
        q: 'Distinguish between Factor Income and Transfer Income with one Indian example each.',
        a: '(1) Factor Income is bilateral income earned for rendering productive factor services (e.g., wages earned by a worker in Maruti Suzuki). It is INCLUDED in National Income.\n(2) Transfer Income is unilateral receipt obtained without rendering any productive service in return (e.g., old-age pension paid by the government). It is EXCLUDED from National Income.'
      },
      {
        marks: '3 Marks',
        q: 'Giving valid reasons, state whether the following will be included in India’s National Income: (a) Salary paid to an Indian working in the Russian Embassy in New Delhi; (b) Profits earned by a branch of State Bank of India (SBI) in London; (c) Pocket money given by a father to his son.',
        a: '(a) INCLUDED: The Russian Embassy in New Delhi is not part of India’s domestic territory, so the Indian employee is a normal resident earning factor income from abroad (+NFIA).\n(b) INCLUDED: SBI is a resident enterprise of India; profits earned by its foreign branch form part of factor income received from abroad.\n(c) EXCLUDED: Pocket money is a unilateral transfer payment within the household with no productive service rendered.'
      },
      {
        marks: '4 Marks',
        q: 'Explain the problem of Double Counting in estimating National Income. State the two ways to avoid it.',
        a: 'Meaning: Double counting refers to counting the value of the same commodity more than once at different stages of production, which overestimates National Income.\nExample: Counting both the value of wheat (₹500) sold by a farmer and the value of flour (₹800) sold by a mill counts wheat twice.\nWays to Avoid:\n1. Final Output Method: Count only the market value of final goods and services.\n2. Value Added Method: Sum only the net value added (Value of Output − Intermediate Consumption) at each stage of production.'
      },
      {
        marks: '6 Marks',
        q: '"Real GDP is a better indicator of economic growth than Nominal GDP, yet it is not a complete index of economic welfare." Justify this statement.',
        a: 'Part 1 (Why Real GDP > Nominal GDP): Nominal GDP is valued at current prices and can rise solely due to inflation without any increase in physical goods. Real GDP is valued at constant base-year prices, so it increases only when the physical volume of output rises.\nPart 2 (Why Real GDP ≠ Complete Welfare Index):\n1. Distribution of Income: Unequal distribution means benefits of growth may not reach the poor.\n2. Non-Monetary Exchanges: Services of homemakers and barter activities are omitted.\n3. Externalities: Industrial pollution harms health and environment without reducing GDP.\n4. Composition of GDP: Growth driven by defence weapons or harmful goods does not enhance citizen welfare.'
      },
      {
        marks: 'Case-Based (4M)',
        q: 'Read the passage and answer: "During 2025–26, Country X recorded a 12% rise in Nominal GDP, while its GDP Deflator rose from 100 to 108. Meanwhile, rapid industrial expansion led to severe river pollution in major manufacturing hubs." (i) Did physical output grow by 12%? Why? (ii) Identify the economic concept illustrated by river pollution and state its impact on welfare.',
        a: '(i) No, physical output did not grow by 12%. Out of the 12% Nominal GDP rise, 8% was merely due to price inflation (GDP Deflator rose from 100 to 108). Real output grew by approximately 3.7%.\n(ii) River pollution illustrates a Negative Externality. It reduces social and economic welfare of citizens, though GDP figures do not penalize or deduct this environmental harm.'
      }
    ];

    function renderSubjectiveQA() {
      const container = document.getElementById('subjective-qa-container');
      container.innerHTML = SUBJECTIVE_QA.map((item, idx) => `
        <div class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-paper dark:bg-stone-900 overflow-hidden">
          <div class="p-4 flex items-start justify-between gap-3">
            <div>
              <span class="inline-block px-2.5 py-0.5 rounded-lg bg-forest-100 dark:bg-forest-950 text-forest-800 dark:text-forest-300 text-xs font-bold mb-1.5">${item.marks}</span>
              <p class="text-sm font-semibold text-charcoal dark:text-white">${item.q}</p>
            </div>
            <button onclick="toggleQA(${idx})" id="qa-btn-${idx}" class="shrink-0 px-3 py-1.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs font-semibold hover:bg-forest-50 dark:hover:bg-forest-950 transition">
              Show Answer
            </button>
          </div>
          <div id="qa-ans-${idx}" class="hidden px-4 pb-4 pt-3 border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-[#141a18] text-xs sm:text-sm text-stone-700 dark:text-stone-300 whitespace-pre-line">
            <strong class="text-forest-800 dark:text-forest-300">CBSE Model Answer:</strong>\n${item.a}
          </div>
        </div>
      `).join('');
    }

    function toggleQA(idx) {
      const ans = document.getElementById(`qa-ans-${idx}`);
      const btn = document.getElementById(`qa-btn-${idx}`);
      if (ans.classList.contains('hidden')) {
        ans.classList.remove('hidden');
        btn.textContent = 'Hide Answer';
      } else {
        ans.classList.add('hidden');
        btn.textContent = 'Show Answer';
      }
    }


    // 9. CHAPTER 2 FORMULAS, DIAGRAMS INDEX, NUMERICALS & EXAM CORNER DATA
    // =========================================================================
    const CH2_FORMULAS = [
      { title: 'Aggregate Demand (Open Economy)', formula: 'AD = C + I + G + (X − M)', note: 'Sum of planned expenditure across all 4 sectors.' },
      { title: 'Aggregate Demand (Two-Sector Model)', formula: 'AD = C + Ī', note: 'Consumption plus autonomous investment.' },
      { title: 'Aggregate Supply (AS)', formula: 'AS = C + S = Y', note: '45° income line starting from origin.' },
      { title: 'Linear Consumption Function', formula: 'C = c̄ + bY', note: 'c̄ = autonomous consumption; b = MPC.' },
      { title: 'Linear Saving Function', formula: 'S = −c̄ + (1 − b)Y', note: '−c̄ = dissaving at Y=0; (1−b) = MPS.' },
      { title: 'Average Propensity to Consume (APC)', formula: 'APC = C / Y', note: 'Can be > 1, = 1, or < 1, never zero.' },
      { title: 'Marginal Propensity to Consume (MPC)', formula: 'MPC = ΔC / ΔY', note: 'Slope of C curve; lies between 0 and 1.' },
      { title: 'Average Propensity to Save (APS)', formula: 'APS = S / Y', note: 'Can be negative, 0, or positive (< 1).' },
      { title: 'Marginal Propensity to Save (MPS)', formula: 'MPS = ΔS / ΔY', note: 'Slope of S curve; lies between 0 and 1.' },
      { title: 'APC & APS Identity', formula: 'APC + APS = 1', note: 'Since Y = C + S.' },
      { title: 'MPC & MPS Identity', formula: 'MPC + MPS = 1', note: 'Since ΔY = ΔC + ΔS.' },
      { title: 'Investment Multiplier (k)', formula: 'k = ΔY / ΔI = 1 / (1 − MPC) = 1 / MPS', note: 'Minimum k = 1; Maximum k = ∞.' },
      { title: 'Equilibrium Income Condition', formula: 'AD = AS  (or)  Ex-ante S = Ex-ante I', note: 'Determines equilibrium output OY.' },
      { title: 'Equilibrium Income Formula', formula: 'Y = (c̄ + Ī) / (1 − MPC)', note: 'Direct formula when C = c̄ + bY and I = Ī.' },
      { title: 'Ch 3: Revenue Deficit', formula: 'Revenue Deficit = Revenue Expenditure − Revenue Receipts', note: 'Excess of revenue expenditure over revenue receipts.' },
      { title: 'Ch 3: Fiscal Deficit', formula: 'Fiscal Deficit = Total Expenditure − Total Receipts (excl. borrowings)', note: 'Equals total borrowing requirements of government.' },
      { title: 'Ch 3: Primary Deficit', formula: 'Primary Deficit = Fiscal Deficit − Interest Payments', note: 'Borrowing need excluding past debt interest.' },
    ];

    function renderCh2Formulas() {
      const container = document.getElementById('ch2-formulas-grid');
      if (!container) return;
      container.innerHTML = CH2_FORMULAS.map(f => `
        <div class="formula-box p-4 rounded-2xl border border-stone-200 dark:border-stone-800 flex flex-col justify-between gap-3">
          <div>
            <div class="flex items-start justify-between gap-2">
              <h4 class="font-bold text-sm text-charcoal dark:text-white">${f.title}</h4>
              <button onclick="copyFormulaText('${f.formula.replace(/'/g, "\\'")}')" class="shrink-0 px-2.5 py-1 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-[11px] font-semibold text-sky-700 dark:text-sky-300 hover:bg-sky-700 hover:text-white transition">
                Copy
              </button>
            </div>
            <div class="mt-2.5 p-2.5 rounded-xl bg-white dark:bg-stone-900 font-mono text-xs sm:text-sm font-bold text-sky-800 dark:text-sky-300 break-words">
              ${f.formula}
            </div>
          </div>
          <p class="text-xs text-stone-500 dark:text-stone-400">${f.note}</p>
        </div>
      `).join('');
    }

    const DIAGRAMS_INDEX = [
      { ch: 'Ch 1', title: '1. Circular Flow of Income (Two-Sector)', href: '#section-2', desc: 'Households & Firms with Real Flow and Money Flow loops.' },
      { ch: 'Ch 1', title: '2. Production Boundary & Double Counting', href: '#section-4', desc: 'Amul Dairy to Bikaner Sweets value addition boundary.' },
      { ch: 'Ch 1', title: '3. Three Pillars of Aggregate Conversion', href: '#section-5', desc: 'Gross/Net, Domestic/National, MP/FC bridges.' },
      { ch: 'Ch 1', title: '4. Master Aggregate Conversion Ladder', href: '#section-7', desc: 'Step-by-step path from GDP_MP to NNP_FC.' },
      { ch: 'Ch 1', title: '5. Three Methods Convergence Diagram', href: '#section-8', desc: 'Value Added, Income & Expenditure methods to NNP_FC.' },
      { ch: 'Ch 1', title: '6. Value Addition Chain (Farmer–Mill–Bakery)', href: '#section-8', desc: 'Stage-wise GVA summing to final bread value.' },
      { ch: 'Ch 1', title: '7. Real GDP vs. Nominal GDP Bar Chart', href: '#section-9', desc: 'Constant base-year vs. current-year output comparison.' },
      { ch: 'Ch 2', title: '8. Aggregate Demand Curve (AD = C + Ī)', href: '#ch2-sec-1', desc: 'Upward sloping AD curve parallel to C curve.' },
      { ch: 'Ch 2', title: '9. Break-Even Point Diagram (Y = C, S = 0)', href: '#ch2-sec-2', desc: 'Intersection of 45° income line and Consumption curve.' },
      { ch: 'Ch 2', title: '10. Derivation of Saving Curve from C Curve', href: '#ch2-sec-3', desc: 'Two-panel derivation showing −c̄ and break-even E₁.' },
      { ch: 'Ch 2', title: '11. Induced vs. Autonomous Investment Curves', href: '#ch2-sec-4', desc: 'Upward sloping I curve vs. horizontal Ī curve.' },
      { ch: 'Ch 2', title: '12. AD–AS Equilibrium Diagram (From Notes)', href: '#ch2-sec-5', desc: '45° AS=Y line intersecting AD=C+Ī at E with AD>AS & AS>AD.' },
      { ch: 'Ch 2', title: '13. Saving–Investment Equilibrium (From Notes)', href: '#ch2-sec-5', desc: 'Ex-ante S and Ī intersecting at E with I>S & S>I zones.' },
      { ch: 'Ch 2', title: '14. Inflationary Gap / Excess Demand (From Notes)', href: '#ch2-sec-6', desc: 'AD₂ above full-employment AD₁ showing vertical gap E₁F.' },
      { ch: 'Ch 2', title: '15. Deflationary Gap / Deficient Demand', href: '#ch2-sec-6', desc: 'AD_D below full-employment AD_F showing underemployment E_U.' },
      { ch: 'Ch 3', title: '16. Complete Structure of Government Budget', href: '#ch3-sec-2', desc: 'Tree classification of Revenue & Capital Receipts and Expenditure.' },
      { ch: 'Ch 3', title: '17. Relationship Between Three Budget Deficits', href: '#ch3-sec-4', desc: 'Bridge from Revenue Deficit → Fiscal Deficit → Primary Deficit.' },
    ];

    function renderDiagramsIndex() {
      const container = document.getElementById('diagrams-index-grid');
      if (!container) return;
      container.innerHTML = DIAGRAMS_INDEX.map(d => `
        <a href="${d.href}" class="p-4 rounded-2xl border border-stone-200 dark:border-stone-800 bg-paper dark:bg-stone-900 hover:border-sky-600 transition block">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold ${d.ch === 'Ch 1' ? 'bg-forest-100 text-forest-800 dark:bg-forest-950 dark:text-forest-300' : 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'}">${d.ch}</span>
          <h4 class="font-bold text-charcoal dark:text-white mt-1.5">${d.title}</h4>
          <p class="text-xs text-stone-500 dark:text-stone-400 mt-1">${d.desc}</p>
        </a>
      `).join('');
    }

    const CH2_NUMERICALS = [
      {
        id: 101, title: 'Ch 2 Numerical 1: Finding APC, APS, MPC & MPS from Income & Consumption Schedule',
        question: 'Complete the missing values: At Income (Y) = ₹100 Cr, Consumption (C) = ₹120 Cr. When Income rises to ₹200 Cr, Consumption rises to ₹180 Cr. Calculate APC and APS at both income levels, and find MPC and MPS.',
        given: 'Y₁ = ₹100 Cr, C₁ = ₹120 Cr; Y₂ = ₹200 Cr, C₂ = ₹180 Cr.',
        required: 'APC₁, APS₁, APC₂, APS₂, MPC, and MPS',
        formula: 'S = Y − C  |  APC = C/Y  |  APS = S/Y  |  MPC = ΔC/ΔY  |  MPS = 1 − MPC',
        steps: [
          'At Y₁ = 100: S₁ = 100 − 120 = −₹20 Cr ⇒ APC₁ = 120/100 = 1.2; APS₁ = −20/100 = −0.2 (Check: 1.2 − 0.2 = 1)',
          'At Y₂ = 200: S₂ = 200 − 180 = ₹20 Cr ⇒ APC₂ = 180/200 = 0.9; APS₂ = 20/200 = 0.1 (Check: 0.9 + 0.1 = 1)',
          'MPC = ΔC / ΔY = (180 − 120) / (200 − 100) = 60 / 100 = 0.6',
          'MPS = 1 − MPC = 1 − 0.6 = 0.4'
        ],
        answer: 'APC₁ = 1.2, APS₁ = −0.2 | APC₂ = 0.9, APS₂ = 0.1 | MPC = 0.6, MPS = 0.4'
      },
      {
        id: 102, title: 'Ch 2 Numerical 2: Equilibrium Level of Income via AD = AS (C + I Approach)',
        question: 'In an economy, autonomous consumption (c̄) = ₹80 Crore, Marginal Propensity to Consume (MPC) = 0.8, and Autonomous Investment (Ī) = ₹120 Crore. Find (a) Equilibrium level of income (Y), (b) Consumption at equilibrium, and (c) Saving at equilibrium.',
        given: 'c̄ = ₹80 Cr; MPC (b) = 0.8; Ī = ₹120 Cr.',
        required: 'Equilibrium Y, C, and S',
        formula: 'Y = C + Ī = (c̄ + bY) + Ī  |  S = Y − C',
        steps: [
          '(a) At equilibrium, Y = 80 + 0.8Y + 120 ⇒ Y − 0.8Y = 200 ⇒ 0.2Y = 200 ⇒ Y = 200 / 0.2 = ₹1,000 Cr',
          '(b) Consumption at equilibrium: C = 80 + 0.8(1,000) = 80 + 800 = ₹880 Cr',
          '(c) Saving at equilibrium: S = Y − C = 1,000 − 880 = ₹120 Cr (Matches Ī = ₹120 Cr!)'
        ],
        answer: 'Equilibrium Income (Y) = ₹1,000 Cr | C = ₹880 Cr | S = ₹120 Cr'
      },
      {
        id: 103, title: 'Ch 2 Numerical 3: Equilibrium Level of Income via Saving–Investment (S = I) Approach',
        question: 'Given the Saving Function S = −60 + 0.25Y and Autonomous Investment Ī = ₹140 Crore, calculate (a) Equilibrium level of income, (b) Break-even level of income, and (c) Investment Multiplier.',
        given: 'S = −60 + 0.25Y (so c̄ = 60, MPS = 0.25); Ī = ₹140 Cr.',
        required: 'Equilibrium Y, Break-Even Y, and Multiplier (k)',
        formula: 'At Equilibrium: S = Ī  |  At Break-Even: S = 0  |  k = 1 / MPS',
        steps: [
          '(a) Equilibrium: −60 + 0.25Y = 140 ⇒ 0.25Y = 200 ⇒ Y = 200 / 0.25 = ₹800 Cr',
          '(b) Break-Even (S = 0): −60 + 0.25Y = 0 ⇒ 0.25Y = 60 ⇒ Y = 60 / 0.25 = ₹240 Cr',
          '(c) Investment Multiplier: k = 1 / MPS = 1 / 0.25 = 4'
        ],
        answer: 'Equilibrium Y = ₹800 Cr | Break-Even Y = ₹240 Cr | Multiplier (k) = 4'
      },
      {
        id: 104, title: 'Ch 2 Numerical 4: Investment Multiplier & Change in Income (ΔY)',
        question: 'In an economy, Marginal Propensity to Save (MPS) is 0.2. If investment increases by ₹250 Crore, calculate the total increase in National Income (ΔY) and total increase in Consumption Expenditure (ΔC).',
        given: 'MPS = 0.2; ΔI = ₹250 Crore.',
        required: 'ΔY and ΔC',
        formula: 'k = 1 / MPS  |  ΔY = k × ΔI  |  ΔC = MPC × ΔY',
        steps: [
          'Multiplier (k) = 1 / 0.2 = 5',
          'Total increase in Income (ΔY) = 5 × 250 = ₹1,250 Cr',
          'MPC = 1 − MPS = 1 − 0.2 = 0.8 ⇒ ΔC = 0.8 × 1,250 = ₹1,000 Cr'
        ],
        answer: 'Increase in Income (ΔY) = ₹1,250 Crore | Increase in Consumption (ΔC) = ₹1,000 Crore'
      },
      {
        id: 105, title: 'Ch 2 Numerical 5: Finding Required Investment to Reach Full Employment',
        question: 'In an economy, actual equilibrium income is ₹3,000 Crore while full-employment income is ₹4,200 Crore. If Marginal Propensity to Consume (MPC) is 0.75, how much additional investment (ΔI) is required to achieve full employment?',
        given: 'Actual Y = ₹3,000 Cr; Full-Employment Y_F = ₹4,200 Cr; MPC = 0.75.',
        required: 'Additional Investment Required (ΔI)',
        formula: 'ΔY = Y_F − Y  |  k = 1 / (1 − MPC)  |  ΔI = ΔY / k',
        steps: [
          'Required increase in Income (ΔY) = 4,200 − 3,000 = ₹1,200 Cr',
          'Multiplier (k) = 1 / (1 − 0.75) = 1 / 0.25 = 4',
          'ΔI = ΔY / k = 1,200 / 4 = ₹300 Cr'
        ],
        answer: 'Additional Investment Required (ΔI) = ₹300 Crore'
      },
      {
        id: 106, title: 'Ch 2 Numerical 6: Finding MPC & MPS from Investment & Income Change',
        question: 'An increase of ₹400 Crore in investment leads to a rise in national income by ₹2,000 Crore. Find the values of (a) Investment Multiplier (k), (b) Marginal Propensity to Consume (MPC), and (c) Marginal Propensity to Save (MPS).',
        given: 'ΔI = ₹400 Crore; ΔY = ₹2,000 Crore.',
        required: 'k, MPC, and MPS',
        formula: 'k = ΔY / ΔI  |  k = 1 / MPS  |  MPC = 1 − MPS',
        steps: [
          '(a) k = 2,000 / 400 = 5',
          '(b) Since k = 1 / MPS ⇒ 5 = 1 / MPS ⇒ MPS = 1 / 5 = 0.2',
          '(c) MPC = 1 − 0.2 = 0.8'
        ],
        answer: 'k = 5 | MPS = 0.2 | MPC = 0.8'
      }
    ];

    function renderCh2Numericals() {
      const container = document.getElementById('ch2-numericals-container');
      if (!container) return;
      container.innerHTML = CH2_NUMERICALS.map(n => `
        <div class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-paper dark:bg-stone-900 overflow-hidden">
          <div class="p-4 sm:p-5">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span class="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">${n.title}</span>
              <button onclick="toggleNumericalSolution(${n.id})" id="num-btn-${n.id}" class="px-3 py-1 rounded-lg bg-sky-700 text-white text-xs font-semibold hover:bg-sky-800 transition">
                Hide Solution
              </button>
            </div>
            <p class="text-sm sm:text-base font-medium text-charcoal dark:text-white">${n.question}</p>
          </div>
          <div id="num-sol-${n.id}" class="px-4 sm:px-5 pb-5 pt-3 border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-[#141a18] text-xs sm:text-sm space-y-2">
            <div><strong class="text-stone-900 dark:text-stone-100">1. Given:</strong> ${n.given}</div>
            <div><strong class="text-stone-900 dark:text-stone-100">2. Required:</strong> ${n.required}</div>
            <div class="p-2.5 rounded-xl bg-sky-50 dark:bg-sky-950/60 font-mono text-xs text-sky-900 dark:text-sky-200">
              <strong>3. Formula:</strong> ${n.formula}
            </div>
            <div>
              <strong class="text-stone-900 dark:text-stone-100">4. Step-by-Step Calculation:</strong>
              <ul class="list-disc pl-5 mt-1 space-y-1 font-mono text-xs">
                ${n.steps.map(s => `<li>${s}</li>`).join('')}
              </ul>
            </div>
            <div class="mt-2 p-3 rounded-xl bg-emerald-600 text-white font-bold text-sm">
              ✓ Final Answer: ${n.answer}
            </div>
          </div>
        </div>
      `).join('');
    }

    function checkCh2Numerical() {
      const val = parseFloat(document.getElementById('ch2-num-input').value);
      const fb = document.getElementById('ch2-num-feedback');
      fb.classList.remove('hidden');
      // Y = 100 + 0.75Y + 400 => 0.25Y = 500 => Y = 2000
      if (val === 2000) {
        fb.className = 'mt-3 text-sm p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-800 font-medium';
        fb.innerHTML = '<strong>Correct! ₹2,000 Crore.</strong> Step check: Y = C + Ī = 100 + 0.75Y + 400 ⇒ 0.25Y = 500 ⇒ Y = ₹2,000 Cr.';
      } else {
        fb.className = 'mt-3 text-sm p-3 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-800';
        fb.innerHTML = '<strong>Try again.</strong> Set Y = C + Ī ⇒ Y = 100 + 0.75Y + 400 ⇒ 0.25Y = 500.';
      }
    }

    const CH2_MCQS = [
      {
        q: '1. In a two-sector economy, Aggregate Supply (AS) is represented by a straight line starting from the origin making an angle of:',
        options: ['30°', '45°', '60°', '90°'],
        correct: 1,
        explanation: 'As shown in your notes, the AS curve is a 45° line starting from the origin where AS = Y at every point.'
      },
      {
        q: '2. Which of the following statements about Autonomous Investment is TRUE?',
        options: ['It is driven by profit motive', 'It is income elastic and slopes upward', 'It is parallel to the X-axis and unaffected by income level', 'It is mainly undertaken by private households'],
        correct: 2,
        explanation: 'Autonomous investment is undertaken for social welfare (mainly by government), is income inelastic, and its curve is parallel to the X-axis.'
      },
      {
        q: '3. At the Break-Even Point in an economy:',
        options: ['APC = 0 and APS = 1', 'Consumption = Income and Saving = 0', 'Investment = 0 and Saving = Income', 'MPC = 1 and MPS = 0'],
        correct: 1,
        explanation: 'At the break-even point, the entire income is consumed (Y = C), so APC = 1 and Saving = 0 (APS = 0).'
      },
      {
        q: '4. If MPC = 0.8 and initial increase in investment (ΔI) is ₹1,000 Crore, total increase in income (ΔY) will be:',
        options: ['₹800 Crore', '₹1,800 Crore', '₹5,000 Crore', '₹4,000 Crore'],
        correct: 2,
        explanation: 'Multiplier k = 1/(1 − 0.8) = 5. Therefore, ΔY = 5 × 1,000 = ₹5,000 Crore (exact table example from your notes).'
      },
      {
        q: '5. If ex-ante Saving is greater than ex-ante Investment (S > I) at a given income level, what will happen?',
        options: ['Inventories will fall and income will rise', 'Unplanned inventories will accumulate and producers will reduce output (Y falls)', 'Prices will rise due to excess demand', 'The economy is in stable equilibrium'],
        correct: 1,
        explanation: 'When S > I (same as AD < AS), unsold inventory accumulates, prompting producers to cut output until S = I.'
      },
      {
        q: '6. Assertion (A): Inflationary gap leads to an increase in real output and employment in the economy.\nReason (R): Inflationary gap occurs when Aggregate Demand exceeds Aggregate Supply at the full employment level.',
        options: [
          'Both A and R are true and R is the correct explanation of A.',
          'Both A and R are true but R is NOT the correct explanation of A.',
          'A is true but R is false.',
          'A is false but R is true.'
        ],
        correct: 3,
        explanation: 'Assertion (A) is false because full employment is already achieved, so real output and employment remain unchanged; only prices rise (Inflation). Reason (R) is true.'
      },
      {
        q: '7. To correct a situation of Deficient Demand (Deflationary Gap), the Reserve Bank of India (RBI) should:',
        options: ['Increase Repo Rate and CRR', 'Sell government securities in the open market', 'Decrease Bank Rate, Repo Rate, and CRR', 'Increase margin requirements'],
        correct: 2,
        explanation: 'Lowering Bank Rate, Repo Rate, and CRR makes credit cheaper and increases money supply, raising AD to close the deflationary gap.'
      },
      {
        q: '8. Which of the following can never be negative?',
        options: ['APS', 'Saving (S)', 'APC', 'Net Exports'],
        correct: 2,
        explanation: 'APC = C/Y can never be negative or zero because consumption (C) is always positive even at zero income due to autonomous consumption (c̄).'
      }
    ];

    let ch2QuizAnswers = {};
    function renderCh2Quiz() {
      const totalEl = document.getElementById('ch2-quiz-total');
      const container = document.getElementById('ch2-mcq-container');
      if (!totalEl || !container) return;
      totalEl.textContent = CH2_MCQS.length;
      container.innerHTML = CH2_MCQS.map((item, qIdx) => {
        const chosen = ch2QuizAnswers[qIdx];
        return `
          <div class="p-4 rounded-2xl bg-white dark:bg-[#141a18] border border-stone-200 dark:border-stone-800">
            <p class="font-semibold text-sm text-charcoal dark:text-white whitespace-pre-line">${item.q}</p>
            <div class="grid sm:grid-cols-2 gap-2 mt-3">
              ${item.options.map((opt, oIdx) => {
                let btnStyle = 'border-stone-200 dark:border-stone-700 hover:bg-sky-50 dark:hover:bg-sky-950/50 text-stone-700 dark:text-stone-300';
                if (chosen !== undefined) {
                  if (oIdx === item.correct) {
                    btnStyle = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold';
                  } else if (oIdx === chosen && chosen !== item.correct) {
                    btnStyle = 'border-red-500 bg-red-50 dark:bg-red-950/50 text-red-900 dark:text-red-200';
                  }
                }
                return `
                  <button onclick="selectCh2QuizOption(${qIdx}, ${oIdx})" class="text-left p-2.5 rounded-xl border text-xs sm:text-sm transition ${btnStyle}">
                    <span class="font-bold mr-1.5">${String.fromCharCode(65 + oIdx)}.</span>${opt}
                  </button>
                `;
              }).join('')}
            </div>
            ${chosen !== undefined ? `
              <div class="mt-3 p-2.5 rounded-xl text-xs ${chosen === item.correct ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200' : 'bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'}">
                <strong>${chosen === item.correct ? '✓ Correct!' : '✕ Incorrect.'}</strong> ${item.explanation}
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
    }

    function selectCh2QuizOption(qIdx, oIdx) {
      ch2QuizAnswers[qIdx] = oIdx;
      let score = 0;
      Object.keys(ch2QuizAnswers).forEach(k => {
        if (ch2QuizAnswers[k] === CH2_MCQS[k].correct) score++;
      });
      document.getElementById('ch2-quiz-score').textContent = score;
      renderCh2Quiz();
    }

    const CH2_SUBJECTIVE_QA = [
      {
        marks: 'Very Short (1M)',
        q: 'What is meant by Ex-ante Investment?',
        a: 'Ex-ante investment refers to the desired or planned level of investment expenditure that firms intend to make during an accounting year.'
      },
      {
        marks: 'Short Answer (3M)',
        q: 'Distinguish between Marginal Propensity to Consume (MPC) and Average Propensity to Consume (APC).',
        a: '1. Meaning: MPC is the ratio of change in consumption to change in income (MPC = ΔC/ΔY), whereas APC is the ratio of total consumption to total income (APC = C/Y).\n2. Value > 1: The value of MPC cannot be more than 1 (0 ≤ MPC ≤ 1), whereas APC can be more than 1 before the break-even point when C > Y.\n3. Slope: MPC indicates the slope of the consumption curve, whereas APC does not indicate the slope of the consumption curve.'
      },
      {
        marks: 'Short Answer (4M)',
        q: 'Explain the working mechanism of the Investment Multiplier (k) with a numerical schedule assuming MPC = 0.8 and initial increase in investment = ₹1,000 Crore.',
        a: 'Working Mechanism: Investment multiplier (k = ΔY/ΔI = 1/(1−MPC)) works on the principle that one person’s expenditure is another person’s income (ΔI → ΔY → ΔC → ΔY...).\nSchedule (MPC = 0.8, ΔI = ₹1,000 Cr):\n• Round 1: ΔI = ₹1,000 Cr → ΔY = ₹1,000 Cr → Induced ΔC (0.8 × 1,000) = ₹800 Cr\n• Round 2: ΔY = ₹800 Cr → Induced ΔC (0.8 × 800) = ₹640 Cr\n• Round 3: ΔY = ₹640 Cr → Induced ΔC (0.8 × 640) = ₹512 Cr\n• Continuing infinitely: Total ΔY = 1,000 + 800 + 640 + ... = [1/(1−0.8)] × 1,000 = 5 × 1,000 = ₹5,000 Crore.'
      },
      {
        marks: 'Long Answer (6M)',
        q: 'Explain the determination of equilibrium level of income and output using the Saving–Investment (Ex-ante S & Ex-ante I) approach with a suitable diagram. What happens when S > I and when I > S?',
        a: '1. Equilibrium Condition: Under the S–I approach, equilibrium is achieved where Ex-ante Savings (S) = Ex-ante Investment (I).\n2. Diagram Explanation: S curve slopes upward starting from −c̄ on the negative Y-axis; autonomous investment Ī is a horizontal line parallel to the X-axis. Both intersect at Point E, determining equilibrium income OY.\n3. Disequilibrium Adjustments:\n• Left of E (I > S): Planned investment exceeds planned savings (equivalent to AD > AS). Inventories fall below desired levels, prompting producers to expand output and employment until Y rises to OY where S = I.\n• Right of E (S > I): Planned savings exceed planned investment (equivalent to AD < AS). Unsold stocks accumulate, prompting firms to cut production until Y falls back to OY where S = I.'
      },
      {
        marks: 'Long Answer (6M)',
        q: 'What is meant by Inflationary Gap? State its two impacts on the economy and explain any two fiscal and two monetary measures to correct it.',
        a: '1. Meaning: Inflationary gap refers to the situation where actual Aggregate Demand exceeds Aggregate Supply at the full employment level (AD > AS at full employment).\n2. Two Impacts: (i) It causes a rise in the general price level (Inflation). (ii) Since full employment is already reached, real output and employment remain unchanged.\n3. Corrective Measures:\n• Fiscal Measures: (a) Increase Taxes to reduce disposable income and consumption; (b) Decrease Government Expenditure on public works.\n• Monetary Measures: (a) Increase Repo Rate / Bank Rate to make credit costlier and curb investment; (b) Increase CRR/SLR or sell government securities in open market to absorb excess bank liquidity.'
      },
      {
        marks: 'Case-Based (4M)',
        q: 'Read the passage and answer: "During an economic slowdown, households become pessimistic and increase their desired savings out of income, while firms postpone capital expansion. Consequently, planned Aggregate Demand falls short of the full-employment output level." (i) Identify the macroeconomic gap created in the economy. (ii) State its impact on output and employment. (iii) Suggest one fiscal and one monetary measure by the Government and RBI to correct this situation.',
        a: '(i) The economy faces Deficient Demand / Deflationary Gap (AD < AS at full employment).\n(ii) It leads to deflation (fall in price level) and a fall in output and employment below the full-employment level (Underemployment Equilibrium).\n(iii) Fiscal Measure: Government should increase public expenditure (or reduce taxes) to boost AD. Monetary Measure: RBI should reduce Repo Rate / CRR (or purchase government securities in open market) to expand credit and investment.'
      }
    ];

    function renderCh2SubjectiveQA() {
      const container = document.getElementById('ch2-subjective-container');
      if (!container) return;
      container.innerHTML = CH2_SUBJECTIVE_QA.map((item, idx) => `
        <div class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-paper dark:bg-stone-900 overflow-hidden">
          <div class="p-4 flex items-start justify-between gap-3">
            <div>
              <span class="inline-block px-2.5 py-0.5 rounded-lg bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 text-xs font-bold mb-1.5">${item.marks}</span>
              <p class="text-sm font-semibold text-charcoal dark:text-white">${item.q}</p>
            </div>
            <button onclick="toggleCh2QA(${idx})" id="ch2-qa-btn-${idx}" class="shrink-0 px-3 py-1.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs font-semibold hover:bg-sky-50 dark:hover:bg-sky-950 transition">
              Show Answer
            </button>
          </div>
          <div id="ch2-qa-ans-${idx}" class="hidden px-4 pb-4 pt-3 border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-[#141a18] text-xs sm:text-sm text-stone-700 dark:text-stone-300 whitespace-pre-line">
            <strong class="text-sky-800 dark:text-sky-300">CBSE Model Answer:</strong>\n${item.a}
          </div>
        </div>
      `).join('');
    }

    function toggleCh2QA(idx) {
      const ans = document.getElementById(`ch2-qa-ans-${idx}`);
      const btn = document.getElementById(`ch2-qa-btn-${idx}`);
      if (ans.classList.contains('hidden')) {
        ans.classList.remove('hidden');
        btn.textContent = 'Hide Answer';
      } else {
        ans.classList.add('hidden');
        btn.textContent = 'Show Answer';
      }
    }

    // =========================================================================
    // 10. CHAPTER 3 NUMERICAL MASTERCLASS, QUIZ & SUBJECTIVE Q&A
    // =========================================================================
    const CH3_NUMERICALS = [
      {
        id: 201, title: 'Ch 3 Numerical 1: Calculating Revenue Deficit, Fiscal Deficit & Primary Deficit',
        question: 'From the following budget data (in ₹ Crore), calculate (a) Revenue Deficit, (b) Fiscal Deficit, and (c) Primary Deficit: Tax Revenue = 850; Non-Tax Revenue = 150; Revenue Expenditure = 1,300; Capital Expenditure = 700; Recovery of Loans = 120; Disinvestment Proceeds = 80; Interest Payments = 220.',
        given: 'Revenue Receipts = 850 + 150 = ₹1,000 Cr; Revenue Expenditure = ₹1,300 Cr; Capital Expenditure = ₹700 Cr; Non-Debt Capital Receipts = 120 + 80 = ₹200 Cr; Interest Payments = ₹220 Cr.',
        required: '(a) Revenue Deficit, (b) Fiscal Deficit, and (c) Primary Deficit',
        formula: 'RD = Rev. Exp − Rev. Receipts  |  FD = Total Exp − (Rev. Receipts + Non-Debt Cap. Receipts)  |  PD = FD − Interest Payments',
        steps: [
          '(a) Revenue Deficit = 1,300 − 1,000 = ₹300 Cr',
          '(b) Total Expenditure = 1,300 + 700 = ₹2,000 Cr; Total Receipts (excl. borrowings) = 1,000 + 200 = ₹1,200 Cr ⇒ Fiscal Deficit = 2,000 − 1,200 = ₹800 Cr',
          '(c) Primary Deficit = 800 − 220 = ₹580 Cr'
        ],
        answer: '(a) Revenue Deficit = ₹300 Cr | (b) Fiscal Deficit = ₹800 Cr | (c) Primary Deficit = ₹580 Cr'
      },
      {
        id: 202, title: 'Ch 3 Numerical 2: Finding Fiscal Deficit when Revenue Deficit & Capital Items are Given',
        question: 'Calculate Fiscal Deficit and Primary Deficit (in ₹ Crore): Revenue Deficit = 450; Capital Expenditure = 650; Non-Debt-Creating Capital Receipts = 150; Interest Payments = 300.',
        given: 'Revenue Deficit = ₹450 Cr; Capital Expenditure = ₹650 Cr; Non-Debt Capital Receipts = ₹150 Cr; Interest Payments = ₹300 Cr.',
        required: 'Fiscal Deficit and Primary Deficit',
        formula: 'Fiscal Deficit = Revenue Deficit + Capital Expenditure − Non-Debt Capital Receipts  |  Primary Deficit = FD − Interest Payments',
        steps: [
          'Fiscal Deficit = 450 + 650 − 150 = ₹950 Cr',
          'Primary Deficit = 950 − 300 = ₹650 Cr'
        ],
        answer: 'Fiscal Deficit = ₹950 Crore | Primary Deficit = ₹650 Crore'
      },
      {
        id: 203, title: 'Ch 3 Numerical 3: Trap Question — Borrowings Already Given',
        question: 'In a government budget: Revenue Expenditure = ₹2,400 Cr, Revenue Receipts = ₹2,000 Cr, Borrowings = ₹900 Cr, and Interest Payments = ₹350 Cr. Calculate (a) Revenue Deficit, (b) Fiscal Deficit, and (c) Primary Deficit.',
        given: 'Rev. Exp = ₹2,400 Cr; Rev. Receipts = ₹2,000 Cr; Borrowings = ₹900 Cr; Interest Payments = ₹350 Cr.',
        required: 'RD, FD, and PD',
        formula: 'RD = Rev. Exp − Rev. Receipts  |  Fiscal Deficit = Borrowings  |  PD = FD − Interest Payments',
        steps: [
          '(a) Revenue Deficit = 2,400 − 2,000 = ₹400 Cr',
          '(b) By definition, Fiscal Deficit equals total borrowing requirements of the government ⇒ Fiscal Deficit = ₹900 Cr',
          '(c) Primary Deficit = 900 − 350 = ₹550 Cr'
        ],
        answer: '(a) RD = ₹400 Cr | (b) FD = ₹900 Cr | (c) PD = ₹550 Cr'
      },
      {
        id: 204, title: 'Ch 3 Numerical 4: Missing Value — Finding Interest Payments',
        question: 'If Primary Deficit is ₹3,500 Crore and Fiscal Deficit is ₹5,200 Crore, calculate Interest Payments.',
        given: 'Primary Deficit = ₹3,500 Crore; Fiscal Deficit = ₹5,200 Crore.',
        required: 'Interest Payments',
        formula: 'Primary Deficit = Fiscal Deficit − Interest Payments  ⇒  Interest Payments = Fiscal Deficit − Primary Deficit',
        steps: [
          'Interest Payments = 5,200 − 3,500 = 1,700'
        ],
        answer: 'Interest Payments = ₹1,700 Crore'
      },
      {
        id: 205, title: 'Ch 3 Numerical 5: Missing Value — Finding Revenue Expenditure',
        question: 'Given Revenue Deficit = ₹600 Cr, Tax Revenue = ₹1,450 Cr, and Non-Tax Revenue = ₹350 Cr. Calculate Revenue Expenditure.',
        given: 'RD = ₹600 Cr; Tax Revenue = ₹1,450 Cr; Non-Tax Revenue = ₹350 Cr.',
        required: 'Revenue Expenditure',
        formula: 'Revenue Deficit = Revenue Expenditure − Revenue Receipts  ⇒  Revenue Expenditure = Revenue Deficit + Revenue Receipts',
        steps: [
          'Total Revenue Receipts = 1,450 + 350 = ₹1,800 Cr',
          'Revenue Expenditure = 600 + 1,800 = ₹2,400 Cr'
        ],
        answer: 'Revenue Expenditure = ₹2,400 Crore'
      },
      {
        id: 206, title: 'Ch 3 Numerical 6: Missing Value — Finding Non-Debt-Creating Capital Receipts',
        question: 'Calculate Non-Debt-Creating Capital Receipts (in ₹ Crore): Fiscal Deficit = 1,200; Revenue Expenditure = 3,000; Revenue Receipts = 2,500; Capital Expenditure = 1,100.',
        given: 'FD = ₹1,200 Cr; Rev. Exp = ₹3,000 Cr; Rev. Receipts = ₹2,500 Cr; Cap. Exp = ₹1,100 Cr.',
        required: 'Non-Debt-Creating Capital Receipts',
        formula: 'FD = (Rev. Exp + Cap. Exp) − (Rev. Receipts + Non-Debt Cap. Receipts)',
        steps: [
          'Total Expenditure = 3,000 + 1,100 = ₹4,100 Cr',
          '1,200 = 4,100 − (2,500 + Non-Debt Cap. Receipts)',
          '2,500 + Non-Debt Cap. Receipts = 4,100 − 1,200 = 2,900',
          'Non-Debt Cap. Receipts = 2,900 − 2,500 = 400'
        ],
        answer: 'Non-Debt-Creating Capital Receipts = ₹400 Crore'
      },
      {
        id: 207, title: 'Ch 3 Numerical 7: Finding Fiscal Deficit when Interest Payments are 25% of Revenue Deficit',
        question: 'In a government budget, Primary Deficit is ₹6,900 Crore and Revenue Deficit is ₹4,000 Crore. If Interest Payments are 25% of Revenue Deficit, calculate Fiscal Deficit.',
        given: 'Primary Deficit = ₹6,900 Cr; Revenue Deficit = ₹4,000 Cr; Interest Payments = 25% of RD.',
        required: 'Fiscal Deficit',
        formula: 'Fiscal Deficit = Primary Deficit + Interest Payments',
        steps: [
          'Interest Payments = 25% of 4,000 = 0.25 × 4,000 = ₹1,000 Cr',
          'Fiscal Deficit = 6,900 + 1,000 = ₹7,900 Cr'
        ],
        answer: 'Fiscal Deficit = ₹7,900 Crore'
      },
      {
        id: 208, title: 'Ch 3 Numerical 8: Zero Revenue Deficit Case',
        question: 'In a budget, Revenue Receipts = ₹1,500 Cr, Revenue Expenditure = ₹1,500 Cr, Capital Expenditure = ₹800 Cr, Recovery of Loans = ₹100 Cr, Disinvestment = ₹150 Cr, and Interest Payments = ₹200 Cr. Calculate RD, FD, and PD.',
        given: 'Rev. Receipts = ₹1,500 Cr; Rev. Exp = ₹1,500 Cr; Cap. Exp = ₹800 Cr; Non-Debt Cap. Receipts = 100 + 150 = ₹250 Cr; Interest = ₹200 Cr.',
        required: 'RD, FD, and PD',
        formula: 'RD = Rev. Exp − Rev. Receipts  |  FD = RD + Cap. Exp − Non-Debt Cap. Receipts  |  PD = FD − Interest',
        steps: [
          'Revenue Deficit = 1,500 − 1,500 = ₹0 (Balanced Revenue Account)',
          'Fiscal Deficit = 0 + 800 − 250 = ₹550 Cr (Shows FD can exist even when RD = 0)',
          'Primary Deficit = 550 − 200 = ₹350 Cr'
        ],
        answer: 'RD = ₹0 | FD = ₹550 Crore | PD = ₹350 Crore'
      }
    ];

    function renderCh3Numericals() {
      const container = document.getElementById('ch3-numericals-container');
      if (!container) return;
      container.innerHTML = CH3_NUMERICALS.map(n => `
        <div class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-paper dark:bg-stone-900 overflow-hidden">
          <div class="p-4 sm:p-5">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span class="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">${n.title}</span>
              <button onclick="toggleNumericalSolution(${n.id})" id="num-btn-${n.id}" class="px-3 py-1 rounded-lg bg-indigo-700 text-white text-xs font-semibold hover:bg-indigo-800 transition">
                Hide Solution
              </button>
            </div>
            <p class="text-sm sm:text-base font-medium text-charcoal dark:text-white">${n.question}</p>
          </div>
          <div id="num-sol-${n.id}" class="px-4 sm:px-5 pb-5 pt-3 border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-[#141a18] text-xs sm:text-sm space-y-2">
            <div><strong class="text-stone-900 dark:text-stone-100">1. Given:</strong> ${n.given}</div>
            <div><strong class="text-stone-900 dark:text-stone-100">2. Required:</strong> ${n.required}</div>
            <div class="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 font-mono text-xs text-indigo-900 dark:text-indigo-200">
              <strong>3. Formula:</strong> ${n.formula}
            </div>
            <div>
              <strong class="text-stone-900 dark:text-stone-100">4. Step-by-Step Calculation:</strong>
              <ul class="list-disc pl-5 mt-1 space-y-1 font-mono text-xs">
                ${n.steps.map(s => `<li>${s}</li>`).join('')}
              </ul>
            </div>
            <div class="mt-2 p-3 rounded-xl bg-emerald-600 text-white font-bold text-sm">
              ✓ Final Answer: ${n.answer}
            </div>
          </div>
        </div>
      `).join('');
    }

    function checkCh3Numerical() {
      const val = parseFloat(document.getElementById('ch3-num-input').value);
      const fb = document.getElementById('ch3-num-feedback');
      fb.classList.remove('hidden');
      // RD = 1400 - 1100 = 300; FD = 300 + 600 - 200 = 700; PD = 700 - 250 = 450
      if (val === 450) {
        fb.className = 'mt-3 text-sm p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-800 font-medium';
        fb.innerHTML = '<strong>Correct! ₹450 Crore.</strong> Step check: RD = 1,400 − 1,100 = ₹300 Cr ⇒ FD = 300 + 600 − 200 = ₹700 Cr ⇒ PD = 700 − 250 = ₹450 Cr.';
      } else {
        fb.className = 'mt-3 text-sm p-3 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-800';
        fb.innerHTML = '<strong>Try again.</strong> First find Fiscal Deficit = (1,400 + 600) − (1,100 + 200) = 700; then subtract Interest Payments (250).';
      }
    }

    const CH3_MCQS = [
      {
        q: '1. Which of the following is a Capital Receipt of the Government of India?',
        options: ['Goods and Services Tax (GST)', 'Dividend received from ONGC', 'Disinvestment of shares of a Public Sector Undertaking', 'Interest received on loans given to State Governments'],
        correct: 2,
        explanation: 'Disinvestment reduces the financial assets of the government, so it is a non-debt-creating Capital Receipt. The other three are Revenue Receipts.'
      },
      {
        q: '2. Primary Deficit is equal to:',
        options: ['Revenue Deficit − Interest Payments', 'Fiscal Deficit − Interest Payments', 'Fiscal Deficit + Interest Payments', 'Total Expenditure − Total Receipts'],
        correct: 1,
        explanation: 'Primary Deficit = Fiscal Deficit − Interest Payments.'
      },
      {
        q: '3. Which of the following is an example of Direct Tax?',
        options: ['Goods and Services Tax (GST)', 'Customs Duty', 'Corporate Profit Tax', 'Excise Duty on Petrol'],
        correct: 2,
        explanation: 'Corporate Profit Tax is levied directly on the profits of companies and its burden cannot be shifted, making it a Direct Tax.'
      },
      {
        q: '4. Expenditure on construction of a new National Highway by the Government is classified as:',
        options: ['Revenue Expenditure because it is paid from tax revenue', 'Capital Expenditure because it creates a public asset', 'Revenue Receipt because it generates toll income', 'Capital Receipt because it increases liabilities'],
        correct: 1,
        explanation: 'Construction of highways creates physical capital assets for the economy, so it is Capital Expenditure.'
      },
      {
        q: '5. Assertion (A): Grants given by the Central Government to State Governments are treated as Revenue Expenditure.\nReason (R): Grants given by the Central Government neither create any asset nor reduce any liability of the Central Government.',
        options: [
          'Both A and R are true and R is the correct explanation of A.',
          'Both A and R are true but R is NOT the correct explanation of A.',
          'A is true but R is false.',
          'A is false but R is true.'
        ],
        correct: 0,
        explanation: 'Grants to State Governments do not create an asset or reduce a liability for the Central Government, so both A and R are true and R explains A.'
      },
      {
        q: '6. If Fiscal Deficit is ₹1,500 Crore and Primary Deficit is ₹950 Crore, what is the amount of Interest Payments?',
        options: ['₹2,450 Crore', '₹550 Crore', '₹950 Crore', '₹1,500 Crore'],
        correct: 1,
        explanation: 'Interest Payments = Fiscal Deficit − Primary Deficit = 1,500 − 950 = ₹550 Crore.'
      },
      {
        q: '7. To control a situation of severe inflation in the economy, which budget policy should the government adopt?',
        options: ['Deficit Budget by cutting taxes', 'Surplus Budget by reducing public expenditure and raising taxes', 'Increasing subsidies and fiscal deficit', 'Borrowing more from the RBI'],
        correct: 1,
        explanation: 'A Surplus Budget (raising taxes and cutting government expenditure) reduces Aggregate Demand and helps control inflation.'
      },
      {
        q: '8. Claim of the government on the property of a person who dies without leaving any legal heir or will is known as:',
        options: ['Special Assessment', 'Forfeiture', 'Escheat', 'Corporate Tax'],
        correct: 2,
        explanation: 'Escheat refers to the claim of the government on the property of a person who dies without any legal heir or will.'
      }
    ];

    let ch3QuizAnswers = {};
    function renderCh3Quiz() {
      const totalEl = document.getElementById('ch3-quiz-total');
      const container = document.getElementById('ch3-mcq-container');
      if (!totalEl || !container) return;
      totalEl.textContent = CH3_MCQS.length;
      container.innerHTML = CH3_MCQS.map((item, qIdx) => {
        const chosen = ch3QuizAnswers[qIdx];
        return `
          <div class="p-4 rounded-2xl bg-white dark:bg-[#141a18] border border-stone-200 dark:border-stone-800">
            <p class="font-semibold text-sm text-charcoal dark:text-white whitespace-pre-line">${item.q}</p>
            <div class="grid sm:grid-cols-2 gap-2 mt-3">
              ${item.options.map((opt, oIdx) => {
                let btnStyle = 'border-stone-200 dark:border-stone-700 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 text-stone-700 dark:text-stone-300';
                if (chosen !== undefined) {
                  if (oIdx === item.correct) {
                    btnStyle = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold';
                  } else if (oIdx === chosen && chosen !== item.correct) {
                    btnStyle = 'border-red-500 bg-red-50 dark:bg-red-950/50 text-red-900 dark:text-red-200';
                  }
                }
                return `
                  <button onclick="selectCh3QuizOption(${qIdx}, ${oIdx})" class="text-left p-2.5 rounded-xl border text-xs sm:text-sm transition ${btnStyle}">
                    <span class="font-bold mr-1.5">${String.fromCharCode(65 + oIdx)}.</span>${opt}
                  </button>
                `;
              }).join('')}
            </div>
            ${chosen !== undefined ? `
              <div class="mt-3 p-2.5 rounded-xl text-xs ${chosen === item.correct ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200' : 'bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'}">
                <strong>${chosen === item.correct ? '✓ Correct!' : '✕ Incorrect.'}</strong> ${item.explanation}
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
    }

    function selectCh3QuizOption(qIdx, oIdx) {
      ch3QuizAnswers[qIdx] = oIdx;
      let score = 0;
      Object.keys(ch3QuizAnswers).forEach(k => {
        if (ch3QuizAnswers[k] === CH3_MCQS[k].correct) score++;
      });
      document.getElementById('ch3-quiz-score').textContent = score;
      renderCh3Quiz();
    }

    const CH3_SUBJECTIVE_QA = [
      {
        marks: '1 Mark',
        q: 'Define a Tax.',
        a: 'A tax is a legally compulsory payment imposed by the government on individuals and firms without any expectation of direct return or benefit (quid pro quo) in exchange.'
      },
      {
        marks: '2 Marks',
        q: 'Distinguish between Debt-Creating and Non-Debt-Creating Capital Receipts with one example each.',
        a: '1. Debt-Creating Capital Receipts: Receipts that create a liability of repayment with interest for the government (e.g., Borrowings from public, RBI, or World Bank).\n2. Non-Debt-Creating Capital Receipts: Receipts that do not create any debt liability, but reduce financial assets of the government (e.g., Recovery of loans or Disinvestment of PSU shares).'
      },
      {
        marks: '3 Marks',
        q: 'Classify the following into Revenue Expenditure and Capital Expenditure, giving valid reasons: (a) Repayment of loan by the government; (b) Subsidies given on LPG cylinders; (c) Expenditure on construction of metro rail.',
        a: '(a) Repayment of loan: Capital Expenditure, because it reduces the financial liability of the government.\n(b) Subsidies on LPG cylinders: Revenue Expenditure, because it neither creates any asset nor reduces any liability of the government.\n(c) Construction of metro rail: Capital Expenditure, because it creates a physical capital asset for the economy.'
      },
      {
        marks: '4 Marks',
        q: 'Explain the "Redistribution of Income" objective of a Government Budget.',
        a: '1. Meaning: In a free market economy, wealth and income tend to get concentrated in a few hands. Through its budgetary policy, the government aims to reduce inequalities between the rich and the poor.\n2. Taxation Policy: The government imposes progressive direct taxes (higher tax rates on higher income slabs and luxury goods) so the rich contribute a larger share.\n3. Public Expenditure Policy: The revenue collected is spent on welfare programmes for the poor—such as free education, public healthcare, subsidised food grains, and housing—thereby raising their standard of living.'
      },
      {
        marks: '6 Marks',
        q: 'What is meant by Fiscal Deficit? Explain any four major implications of a high Fiscal Deficit in an economy.',
        a: 'Meaning: Fiscal Deficit is the excess of total budget expenditure over total budget receipts excluding borrowings during a fiscal year. It represents the total borrowing requirements of the government.\nFour Implications:\n1. Debt Trap: Large borrowings increase future interest obligations, which further widen the revenue and fiscal deficits, pushing the economy into a vicious cycle of borrowing to repay old loans.\n2. Inflationary Pressure: When the government borrows from the RBI (deficit financing), new money is printed and injected into circulation, increasing Aggregate Demand and causing inflation.\n3. Burden on Future Generations: Future citizens will have to bear higher taxes to repay the principal and interest on current borrowings.\n4. Crowding Out Effect: Heavy government borrowing from the domestic market absorbs loanable funds, raising interest rates and reducing funds available for private sector investment.'
      },
      {
        marks: 'Case-Based (4M)',
        q: 'Read the passage and answer: "In Union Budget 2026–27, the Government of India raised capital outlay on expressways and railways by 15%, imposed higher cess on luxury and sin goods, and targeted bringing down the Fiscal Deficit to 4.5% of GDP." (i) Identify the two budget objectives reflected in higher capital outlay and higher cess on sin goods. (ii) Why is a high Revenue Deficit considered more alarming than a Fiscal Deficit incurred for infrastructure?',
        a: '(i) Higher capital outlay on expressways and railways reflects the "Economic Growth" objective, while higher cess on sin goods reflects the "Reallocation of Resources" objective.\n(ii) A high Revenue Deficit means the government is borrowing merely to finance its day-to-day consumption/administrative expenses without creating any productive assets, whereas Fiscal Deficit incurred for infrastructure builds capital assets that generate future income and growth.'
      }
    ];

    function renderCh3SubjectiveQA() {
      const container = document.getElementById('ch3-subjective-container');
      if (!container) return;
      container.innerHTML = CH3_SUBJECTIVE_QA.map((item, idx) => `
        <div class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-paper dark:bg-stone-900 overflow-hidden">
          <div class="p-4 flex items-start justify-between gap-3">
            <div>
              <span class="inline-block px-2.5 py-0.5 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 text-xs font-bold mb-1.5">${item.marks}</span>
              <p class="text-sm font-semibold text-charcoal dark:text-white">${item.q}</p>
            </div>
            <button onclick="toggleCh3QA(${idx})" id="ch3-qa-btn-${idx}" class="shrink-0 px-3 py-1.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs font-semibold hover:bg-indigo-50 dark:hover:bg-indigo-950 transition">
              Show Answer
            </button>
          </div>
          <div id="ch3-qa-ans-${idx}" class="hidden px-4 pb-4 pt-3 border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-[#141a18] text-xs sm:text-sm text-stone-700 dark:text-stone-300 whitespace-pre-line">
            <strong class="text-indigo-800 dark:text-indigo-300">CBSE Model Answer:</strong>\n${item.a}
          </div>
        </div>
      `).join('');
    }

    function toggleCh3QA(idx) {
      const ans = document.getElementById(`ch3-qa-ans-${idx}`);
      const btn = document.getElementById(`ch3-qa-btn-${idx}`);
      if (ans.classList.contains('hidden')) {
        ans.classList.remove('hidden');
        btn.textContent = 'Hide Answer';
      } else {
        ans.classList.add('hidden');
        btn.textContent = 'Show Answer';
      }
    }


  // Expose functions referenced by inline onclick handlers in verbatim Chapters 1-3 HTML
  (window as any).copyFormulaText = copyFormulaText;
  (window as any).toggleNumericalSolution = toggleNumericalSolution;
  (window as any).filterNumericals = filterNumericals;
  (window as any).checkInteractiveNumerical = checkInteractiveNumerical;
  (window as any).selectQuizOption = selectQuizOption;
  (window as any).toggleQA = toggleQA;
  (window as any).checkCh2Numerical = checkCh2Numerical;
  (window as any).selectCh2QuizOption = selectCh2QuizOption;
  (window as any).toggleCh2QA = toggleCh2QA;
  (window as any).checkCh3Numerical = checkCh3Numerical;
  (window as any).selectCh3QuizOption = selectCh3QuizOption;
  (window as any).toggleCh3QA = toggleCh3QA;

  // Render initial dynamic blocks inside Chapters 1, 2, and 3
  renderFormulas();
  renderNumericals("all");
  renderQuiz();
  renderSubjectiveQA();
  renderCh2Formulas();
  renderDiagramsIndex();
  renderCh2Numericals();
  renderCh2Quiz();
  renderCh2SubjectiveQA();
  renderCh3Numericals();
  renderCh3Quiz();
  renderCh3SubjectiveQA();
}
