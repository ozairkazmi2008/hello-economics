import {
  ChapterQuickRevisionPack,
  MacroComparisonItem,
  MacroDefinitionItem,
  MacroFormulaItem,
  MacroNumericalProblem,
  MockExamQuestion,
  SixMarkAnswer,
  UnifiedCaseStudy,
  UnifiedQuestionItem,
} from '../types';

export const MACRO_SIX_MARK_ANSWERS: SixMarkAnswer[] = [
  {
    id: 'm6-1',
    book: 'macro',
    chapterNum: 1,
    chapterTitle: 'National Income and Related Aggregates',
    topic: 'Measurement of National Income & Precautions',
    question:
      'Explain the steps and precautions involved in estimating National Income by the Expenditure Method.',
    directIntro:
      'The Expenditure Method estimates National Income (NNP_FC) by summing all final expenditures incurred on domestically produced final goods and services during an accounting year.',
    definition:
      'According to the Expenditure Method, Gross Domestic Product at Market Price (GDP_MP) equals the sum of Private Final Consumption Expenditure (PFCE), Government Final Consumption Expenditure (GFCE), Gross Domestic Capital Formation (GDCF), and Net Exports (X − M).',
    numberedPoints: [
      {
        heading: '1. Private Final Consumption Expenditure (C / PFCE)',
        explanation:
          'Includes expenditure by households and non-profit institutions serving households on durable, semi-durable, non-durable goods, and services.',
      },
      {
        heading: '2. Government Final Consumption Expenditure (G / GFCE)',
        explanation:
          'Covers government spending on collective services like defence, law and order, public education, and healthcare (compensation of employees + intermediate purchases).',
      },
      {
        heading: '3. Gross Domestic Capital Formation (I / GDCF)',
        explanation:
          'Equals Gross Domestic Fixed Capital Formation (business fixed investment, residential construction, public investment) PLUS Change in Stock (Closing Stock − Opening Stock).',
      },
      {
        heading: '4. Net Exports (X − M)',
        explanation:
          'Difference between exports of goods/services (X, foreign spending on domestic output) and imports of goods/services (M, deducted since included in C, G, and I).',
      },
      {
        heading: '5. Conversion from GDP_MP to NNP_FC (National Income)',
        explanation:
          'Subtract Depreciation to obtain NDP_MP, subtract Net Indirect Taxes (NIT = Indirect Taxes − Subsidies) to get NDP_FC, and add Net Factor Income from Abroad (NFIA) to reach NNP_FC.',
      },
      {
        heading: '6. Mandatory Precautions to Avoid Errors',
        explanation:
          'Exclude intermediate expenditure, transfer payments (pensions, scholarships), second-hand goods purchases (except brokerage), and financial assets (shares/bonds), while including imputed rent of owner-occupied houses and own-account production.',
      },
    ],
    economicReasoning:
      'Because every rupee spent on final output becomes factor income for someone in the circular flow, total final expenditure on domestic output must identically equal total domestic value added.',
    formula:
      'GDP_MP = PFCE + GFCE + GDCF + (X − M) | NNP_FC = GDP_MP − Depreciation − NIT + NFIA',
    diagramOrTableTitle: 'Step-by-Step Conversion Summary',
    diagramOrTable: {
      headers: ['Step', 'Aggregate Obtained', 'Adjustment Applied'],
      rows: [
        ['1', 'GDP_MP', 'PFCE + GFCE + (GDFCF + ΔStock) + (X − M)'],
        ['2', 'NDP_MP', 'GDP_MP − Consumption of Fixed Capital (Depreciation)'],
        ['3', 'NDP_FC (Domestic Income)', 'NDP_MP − Net Indirect Taxes (IT − Subsidies)'],
        ['4', 'NNP_FC (National Income)', 'NDP_FC + Net Factor Income from Abroad (NFIA)'],
      ],
    },
    example:
      'If PFCE = ₹1,200 cr, GFCE = ₹400 cr, Gross Fixed Capital Formation = ₹300 cr, Change in Stock = ₹50 cr, and Net Exports = −₹30 cr, then GDP_MP = 1,200 + 400 + (300 + 50) − 30 = ₹1,920 crore.',
    conclusion:
      'Accurate application of the Expenditure Method requires including only final purchases of newly produced goods and applying the three standard adjustments (Depreciation, NIT, and NFIA) precisely.',
    keywords: ['PFCE', 'GFCE', 'GDCF', 'Change in Stock', 'Net Exports', 'Double Counting', 'NNP_FC'],
  },
  {
    id: 'm6-2',
    book: 'macro',
    chapterNum: 1,
    chapterTitle: 'National Income and Related Aggregates',
    topic: 'GDP and Economic Welfare',
    question:
      '“Gross Domestic Product (GDP) is not always a true indicator of economic welfare.” Discuss any four limitations of using GDP as a measure of welfare.',
    directIntro:
      'While higher Real GDP generally signals greater availability of goods and services, GDP alone fails to capture how output is distributed, what is produced, and what social or environmental costs occur.',
    definition:
      'Economic welfare refers to the overall material well-being, health, and quality of life enjoyed by residents of an economy.',
    numberedPoints: [
      {
        heading: '1. Unequal Distribution of GDP',
        explanation:
          'If GDP growth concentrates largely among the richest 10% while ordinary households see stagnant incomes, average welfare does not improve for the majority.',
      },
      {
        heading: '2. Composition of GDP',
        explanation:
          'GDP counts defence weapons, tobacco, and luxury items equally with food, medicine, and schools; rising output of war goods raises GDP without raising citizen welfare.',
      },
      {
        heading: '3. Non-Monetary Exchanges',
        explanation:
          'Important welfare-creating activities without market price—such as household cooking, childcare, or village barter—are omitted from GDP, understating true welfare in developing economies.',
      },
      {
        heading: '4. Externalities (Positive and Negative)',
        explanation:
          'Externalities are benefits or harms caused to third parties without market payment. Industrial river pollution lowers citizen health (negative externality) without deducting from GDP, whereas public parks raise welfare (positive externality) without adding to GDP.',
      },
      {
        heading: '5. Population Growth Adjustment (Real vs Per Capita)',
        explanation:
          'Total GDP may rise while population grows even faster, leaving per capita availability of goods lower than before.',
      },
    ],
    economicReasoning:
      'GDP measures only market-valued production volume, whereas welfare depends on equity, environmental quality, leisure, health, and unpaid social services.',
    example:
      'A chemical plant producing ₹500 crore of output while polluting local drinking water increases GDP by ₹500 crore, yet fails to subtract the medical cost borne by residents.',
    conclusion:
      'Therefore, Real GDP per capita must be supplemented with distribution metrics, environmental indicators, and human development measures to assess genuine economic welfare.',
    keywords: ['Distribution of GDP', 'Composition of GDP', 'Non-Monetary Exchanges', 'Externalities', 'Real GDP'],
  },
  {
    id: 'm6-3',
    book: 'macro',
    chapterNum: 2,
    chapterTitle: 'Money and Banking',
    topic: 'Credit Creation by Commercial Banks',
    question:
      'Explain the process of credit (money) creation by commercial banks with the help of a numerical example. Also state two limitations of credit creation.',
    directIntro:
      'Commercial banks create credit far exceeding their initial cash deposits through the fractional reserve banking system, where banks retain only a legally required fraction as reserves and lend out the rest.',
    definition:
      'Credit creation is the process by which commercial banks expand total demand deposits as a multiple of initial primary deposits, governed by the Money Multiplier (1 / LRR).',
    numberedPoints: [
      {
        heading: '1. Key Assumptions of the Process',
        explanation:
          'All commercial banks form a single unified banking system; all receipts and payments are routed through bank accounts; and banks hold only the Legal Reserve Ratio (LRR = CRR + SLR).',
      },
      {
        heading: '2. Round 1 — Initial Primary Deposit',
        explanation:
          'Suppose a customer deposits ₹1,000 in cash and LRR is 20% (0.20). The bank keeps ₹200 as required reserve and lends out ₹800 as a secondary deposit.',
      },
      {
        heading: '3. Round 2 & Subsequent Rounds',
        explanation:
          'The borrower spends ₹800, which returns to the banking system as a fresh deposit. Banks again retain 20% (₹160) and lend ₹640, continuing in a converging geometric series.',
      },
      {
        heading: '4. Convergence at Total Deposits',
        explanation:
          'Total deposits expand until total reserves held across all banks equal the initial cash deposit of ₹1,000: Total Deposits = ₹1,000 × (1 / 0.20) = ₹5,000.',
      },
      {
        heading: '5. Limitations of Credit Creation',
        explanation:
          'First, cash leakage (people holding cash rather than depositing in banks) reduces reserves. Second, weak credit demand during recessions or higher LRR set by RBI limits bank lending.',
      },
    ],
    economicReasoning:
      'Because every loan granted by one bank becomes a deposit in another bank and depositors rarely withdraw all cash simultaneously, each rupee of base reserve supports multiple rupees of demand deposits.',
    formula: 'Money Multiplier = 1 / LRR | Total Deposits = Initial Deposit × (1 / LRR)',
    diagramOrTableTitle: 'Credit Creation Table (Initial Deposit = ₹1,000, LRR = 20%)',
    diagramOrTable: {
      headers: ['Round', 'Deposits (₹)', 'Loans Given (₹)', 'Legal Reserves 20% (₹)'],
      rows: [
        ['Round 1 (Initial)', '1,000', '800', '200'],
        ['Round 2', '800', '640', '160'],
        ['Round 3', '640', '512', '128'],
        ['Total (All Rounds)', '5,000', '4,000', '1,000'],
      ],
    },
    example:
      'With an initial deposit of ₹1,000 and LRR = 20%, commercial banks generate ₹4,000 in new loans and ₹5,000 in total demand deposits.',
    conclusion:
      'Thus, the credit creation power of commercial banks varies inversely with LRR and remains regulated by the Reserve Bank of India to preserve monetary stability.',
    keywords: ['Primary Deposit', 'Secondary Deposit', 'LRR', 'Money Multiplier', 'Cash Leakage'],
  },
  {
    id: 'm6-4',
    book: 'macro',
    chapterNum: 2,
    chapterTitle: 'Money and Banking',
    topic: 'RBI Quantitative & Qualitative Credit Controls',
    question:
      'Explain any four instruments used by the Reserve Bank of India (RBI) to control credit and money supply in the economy.',
    directIntro:
      'As India’s Central Bank, the RBI regulates money supply and bank credit to control inflation and support stable growth using both Quantitative (volume-based) and Qualitative (direction-based) tools.',
    definition:
      'Monetary policy instruments are tools operated by the Central Bank to expand or contract commercial bank credit and overall liquidity.',
    numberedPoints: [
      {
        heading: '1. Repo Rate (Quantitative)',
        explanation:
          'The interest rate at which the RBI lends short-term funds to commercial banks against government securities. Raising Repo Rate makes bank borrowing costlier, forcing banks to raise lending rates and curb credit during inflation.',
      },
      {
        heading: '2. Cash Reserve Ratio — CRR (Quantitative)',
        explanation:
          'The minimum percentage of Net Demand and Time Liabilities (NDTL) commercial banks must keep as cash reserves with the RBI. Raising CRR reduces banks’ lendable funds and shrinks the money multiplier.',
      },
      {
        heading: '3. Open Market Operations — OMO (Quantitative)',
        explanation:
          'Buying and selling of government securities by the RBI in the open market. Selling securities absorbs excess cash reserves from banks (curbing inflation); buying securities injects liquidity (fighting recession).',
      },
      {
        heading: '4. Margin Requirements (Qualitative)',
        explanation:
          'The difference between the market value of collateral pledged and the loan sanctioned. Increasing margin requirements (e.g., from 20% to 40%) reduces borrowing capacity against speculative assets.',
      },
      {
        heading: '5. Moral Suasion (Qualitative)',
        explanation:
          'Persuasion, advisories, and meetings through which the RBI guides commercial banks to follow responsible lending norms without formal legal coercion.',
      },
    ],
    economicReasoning:
      'Quantitative tools alter the overall cost and availability of bank reserves across the economy, while qualitative tools redirect credit away from speculative hoarding toward productive sectors.',
    formula: 'Loan Sanctioned = Collateral Value × (1 − Margin Requirement %)',
    example:
      'To combat rising inflation, the RBI raises the Repo Rate and sells government bonds under OMO, reducing excess liquidity with commercial banks.',
    conclusion:
      'By coordinating quantitative and qualitative credit instruments, the RBI balances price stability with adequate credit flow for productive investment.',
    keywords: ['Repo Rate', 'CRR', 'Open Market Operations', 'Margin Requirements', 'Moral Suasion'],
  },
  {
    id: 'm6-5',
    book: 'macro',
    chapterNum: 3,
    chapterTitle: 'Determination of Income and Employment',
    topic: 'Equilibrium Income (AD–AS & S–I Approaches)',
    question:
      'Explain the determination of equilibrium level of income using the Aggregate Demand–Aggregate Supply (AD–AS) approach. What happens when AD is greater than AS?',
    directIntro:
      'Under Keynesian short-run macroeconomics, equilibrium income is determined at the point where planned Aggregate Demand (AD) equals Aggregate Supply (AS) at constant price level.',
    definition:
      'Equilibrium level of income occurs where ex-ante Aggregate Demand (C + I) equals ex-ante Aggregate Supply (Y = C + S), so there is no unintended change in inventories.',
    numberedPoints: [
      {
        heading: '1. Components of AD and AS',
        explanation:
          'In a two-sector economy, AD = C + I (Consumption + Autonomous Investment) and AS = Y = C + S, represented graphically by a 45° line through the origin.',
      },
      {
        heading: '2. Equilibrium Condition (AD = AS)',
        explanation:
          'At the intersection of the AD curve and the 45° AS line (Point E), planned spending equals planned output, and ex-ante Saving equals ex-ante Investment (S = I).',
      },
      {
        heading: '3. Adjustment When Ex-Ante AD > AS',
        explanation:
          'When planned buyers wish to buy more than firms planned to produce, firms’ existing inventories fall below desired levels (unplanned inventory decumulation). To restore stocks, producers expand output and employment until Y rises back to equilibrium.',
      },
      {
        heading: '4. Adjustment When Ex-Ante AD < AS',
        explanation:
          'When planned demand falls short of output, unsold goods pile up (unplanned inventory accumulation). Firms cut back production and employment until income falls back to equilibrium.',
      },
    ],
    economicReasoning:
      'Unplanned inventory changes act as the automatic adjustment signal in the Keynesian goods market: falling stocks prompt higher output, while piling stocks trigger output cuts.',
    formula: 'Equilibrium: Y = C + I = (C̄ + bY) + Ī  ⇒  Y* = (C̄ + Ī) / (1 − b)',
    diagramOrTableTitle: 'Adjustment Mechanism Summary',
    diagramOrTable: {
      headers: ['Disequilibrium Case', 'Inventory Signal', 'Producer Action & Result'],
      rows: [
        ['AD > AS (S < I)', 'Unplanned fall in inventories', 'Firms expand output & employment → Y rises to Y*'],
        ['AD = AS (S = I)', 'Zero unplanned inventory change', 'Stable Equilibrium Level of Income (Y*)'],
        ['AD < AS (S > I)', 'Unplanned pile-up of inventories', 'Firms cut output & employment → Y falls to Y*'],
      ],
    },
    example:
      'If C = 100 + 0.8Y and I = ₹200 crore, equilibrium income is Y* = (100 + 200) / (1 − 0.8) = 300 / 0.2 = ₹1,500 crore.',
    conclusion:
      'Equilibrium income need not always coincide with full employment; if aggregate demand is insufficient, underemployment equilibrium can persist without policy stimulus.',
    keywords: ['Ex-ante AD', '45-degree AS Line', 'Unplanned Inventory', 'S = I Equivalence', 'Underemployment Equilibrium'],
  },
  {
    id: 'm6-6',
    book: 'macro',
    chapterNum: 3,
    chapterTitle: 'Determination of Income and Employment',
    topic: 'Investment Multiplier & Excess/Deficient Demand',
    question:
      'Explain the working of the Investment Multiplier with a numerical schedule. How does Fiscal and Monetary policy correct Deficient Demand?',
    directIntro:
      'An initial change in autonomous investment causes a multiple times larger change in national income through successive rounds of induced consumption spending.',
    definition:
      'Investment Multiplier (k) is the ratio of change in equilibrium income (ΔY) to the initial change in autonomous investment (ΔI): k = ΔY / ΔI = 1 / (1 − MPC) = 1 / MPS.',
    numberedPoints: [
      {
        heading: '1. Logic of the Multiplier (One Person’s Spending = Another’s Income)',
        explanation:
          'Suppose autonomous investment rises by ₹100 crore and MPC = 0.8. Income immediately rises by ₹100 crore in Round 1.',
      },
      {
        heading: '2. Induced Consumption Rounds',
        explanation:
          'Receivers spend 80% (₹80 cr) and save 20% (₹20 cr). That ₹80 cr becomes Round 2 income, generating ₹64 cr spending in Round 3, continuing until total ΔY = 100 × [1/(1 − 0.8)] = ₹500 crore.',
      },
      {
        heading: '3. Direct Relationship with MPC',
        explanation:
          'Higher MPC means less income leaks into saving in each round, yielding a larger multiplier value.',
      },
      {
        heading: '4. Correcting Deficient Demand (Deflationary Gap)',
        explanation:
          'Fiscal Policy: Government increases public expenditure (G) and reduces taxes to raise disposable income and AD. Monetary Policy: RBI cuts Repo Rate, lowers CRR/SLR, and buys government securities (OMO) to cheapen credit and stimulate investment.',
      },
    ],
    economicReasoning:
      'Deficient demand arises when planned AD falls short of the full-employment AS level; expansionary fiscal and monetary measures inject autonomous spending that multiplies upward via k.',
    formula: 'k = ΔY / ΔI = 1 / (1 − MPC) = 1 / MPS',
    diagramOrTableTitle: 'Multiplier Schedule (ΔI = ₹100 cr, MPC = 0.8, k = 5)',
    diagramOrTable: {
      headers: ['Round', 'ΔI / ΔY (₹ cr)', 'Induced ΔC (80%)', 'Induced ΔS (20%)'],
      rows: [
        ['Round 1', '100', '80', '20'],
        ['Round 2', '80', '64', '16'],
        ['Round 3', '64', '51.2', '12.8'],
        ['Total (Infinite Rounds)', '500', '400', '100'],
      ],
    },
    example:
      'If MPC = 0.75 (k = 4) and an economy has a deflationary output gap requiring ₹800 crore income expansion, raising public investment by ₹200 crore closes the gap.',
    conclusion:
      'The multiplier magnifies both positive investment injections and negative demand drops, making coordinated fiscal and monetary action vital.',
    keywords: ['Investment Multiplier', 'MPC', 'MPS', 'Deflationary Gap', 'Fiscal & Monetary Policy'],
  },
  {
    id: 'm6-7',
    book: 'macro',
    chapterNum: 4,
    chapterTitle: 'Government Budget and the Economy',
    topic: 'Objectives of Government Budget & Budget Deficits',
    question:
      'Explain any three objectives of a Government Budget and distinguish between Revenue Deficit, Fiscal Deficit, and Primary Deficit.',
    directIntro:
      'A Government Budget is an annual financial statement of estimated receipts and expenditures for the coming fiscal year (1 April to 31 March), designed to steer allocation, equity, and macro-stability.',
    definition:
      'Government Budget is a constitutional policy instrument used to achieve socio-economic goals, while budget deficits quantify gaps between public spending and non-debt or revenue receipts.',
    numberedPoints: [
      {
        heading: '1. Reallocation of Resources',
        explanation:
          'Private firms chase profit and ignore public/socially vital goods. Through taxes (on alcohol/cigarettes) and subsidies or direct public investment (highways, rural power), the budget balances profit and social welfare.',
      },
      {
        heading: '2. Redistribution of Income and Wealth',
        explanation:
          'Using progressive income taxation on high earners alongside targeted welfare subsidies, free healthcare, and education for poorer sections narrows income inequality.',
      },
      {
        heading: '3. Economic Stability',
        explanation:
          'During inflation (excess demand), government cuts spending and runs surplus budgets; during recession (deficient demand), it expands expenditure to revive aggregate demand.',
      },
      {
        heading: '4. Revenue Deficit vs Fiscal Deficit vs Primary Deficit',
        explanation:
          'Revenue Deficit = Revenue Expenditure − Revenue Receipts (shows dissaving). Fiscal Deficit = Total Expenditure − Total Receipts excluding borrowings (equals total borrowing requirement). Primary Deficit = Fiscal Deficit − Interest Payments (shows current-year borrowing excluding past debt burden).',
      },
    ],
    economicReasoning:
      'Separating Revenue Deficit from Fiscal Deficit distinguishes borrowing used to cover routine consumption from borrowing used to build productive capital assets.',
    formula:
      'RD = RE − RR | FD = Total Exp − (RR + Non-Debt Cap. Receipts) | PD = FD − Interest Payments',
    diagramOrTableTitle: 'Three Budget Deficits Comparison',
    diagramOrTable: {
      headers: ['Deficit Measure', 'Formula', 'What It Signals'],
      rows: [
        ['Revenue Deficit', 'Revenue Exp − Revenue Receipts', 'Government dissaving on day-to-day administration'],
        ['Fiscal Deficit', 'Total Exp − Non-Debt Receipts', 'Total borrowing needed by government during the year'],
        ['Primary Deficit', 'Fiscal Deficit − Interest Payments', 'Borrowing needed purely for current policies (excl. old interest)'],
      ],
    },
    example:
      'If Fiscal Deficit = ₹500 crore and Interest Payments = ₹150 crore, Primary Deficit = ₹350 crore.',
    conclusion:
      'Prudent fiscal management aims to eliminate revenue deficits while keeping fiscal deficits productive through capital expenditure.',
    keywords: ['Allocation of Resources', 'Redistribution', 'Economic Stability', 'Revenue Deficit', 'Fiscal Deficit', 'Primary Deficit'],
  },
  {
    id: 'm6-8',
    book: 'macro',
    chapterNum: 5,
    chapterTitle: 'Balance of Payments',
    topic: 'BOP Components, Autonomous/Accommodating Items & Exchange Rate',
    question:
      'Distinguish between Autonomous and Accommodating items in Balance of Payments. Explain how equilibrium exchange rate is determined in a Flexible Exchange Rate market.',
    directIntro:
      'The Balance of Payments (BOP) systematically records all economic transactions between residents of a country and the rest of the world during a given period.',
    definition:
      'Autonomous items ("above the line") are international transactions undertaken for economic profit/self-interest independent of BOP status, whereas Accommodating items ("below the line") are official reserve adjustments made solely to balance BOP deficits or surpluses.',
    numberedPoints: [
      {
        heading: '1. Autonomous Transactions (Above the Line)',
        explanation:
          'Driven by commercial gain or income motive—such as merchandise exports/imports, FDI inflows, or foreign tourist spending. They directly determine whether BOP is in surplus or deficit.',
      },
      {
        heading: '2. Accommodating Transactions (Below the Line)',
        explanation:
          'Undertaken by the Central Bank (official reserve transactions) to bridge a BOP gap—drawing down forex reserves to cover a deficit or adding reserves during a surplus.',
      },
      {
        heading: '3. Demand for Foreign Exchange (Downward Sloping)',
        explanation:
          'Arises from imports, foreign travel, remittances sent abroad, and overseas investment. When the price of foreign currency (e.g., ₹/$) falls, imports become cheaper, increasing quantity demanded of dollars.',
      },
      {
        heading: '4. Supply of Foreign Exchange (Upward Sloping)',
        explanation:
          'Arises from exports, inward FDI/FPI, and remittances received from NRIs. A higher ₹/$ rate makes Indian exports cheaper for foreigners, raising foreign exchange inflow.',
      },
      {
        heading: '5. Flexible Market Equilibrium & Managed Floating',
        explanation:
          'Equilibrium exchange rate occurs where Demand for Forex equals Supply of Forex (D = S). Under Managed Floating ("dirty floating"), market forces determine the rate while RBI intervenes selectively to curb excessive volatility.',
      },
    ],
    economicReasoning:
      'An autonomous BOP deficit creates excess demand for foreign currency, pushing up the flexible exchange rate (domestic currency depreciation) until exports rise, imports fall, and equilibrium returns.',
    formula: 'BOP Balance = Current Account + Capital Account + Errors & Omissions = − Δ Official Reserves',
    diagramOrTableTitle: 'Autonomous vs Accommodating Transactions',
    diagramOrTable: {
      headers: ['Basis', 'Autonomous Items', 'Accommodating Items'],
      rows: [
        ['Motive', 'Profit, income, or trade independent of BOP', 'To settle BOP deficit or surplus'],
        ['BOP Position', 'Cause of BOP disequilibrium ("above the line")', 'Correcting/compensating entries ("below the line")'],
        ['Accounts Affected', 'Both Current and Capital Accounts', 'Capital / Official Reserves Account only'],
      ],
    },
    example:
      'If Indian software exports surge, supply of USD shifts right, lowering the ₹/$ exchange rate and causing appreciation of the Indian Rupee.',
    conclusion:
      'Distinguishing autonomous causes from accommodating settlements helps policymakers identify true external imbalances and manage exchange rate stability.',
    keywords: ['Autonomous Items', 'Accommodating Items', 'Official Reserves', 'Demand & Supply of Forex', 'Managed Floating'],
  },
];

export const MACRO_NUMERICALS: MacroNumericalProblem[] = [
  {
    id: 'mnum-1',
    chapterNum: 1,
    chapterTitle: 'National Income and Related Aggregates',
    topic: 'Value Added Method',
    difficulty: 'Beginner',
    title: 'Calculating NVA_FC (Value Added Method)',
    question:
      'Calculate Net Value Added at Factor Cost (NVA_FC) from: Sales = ₹800 cr, Change in Stock = (−)₹40 cr, Intermediate Consumption = ₹350 cr, Depreciation = ₹50 cr, Goods and Services Tax (Indirect Tax) = ₹60 cr, Subsidies = ₹20 cr.',
    given: [
      'Sales = ₹800 cr',
      'Change in Stock (ΔStock) = −₹40 cr',
      'Intermediate Consumption (IC) = ₹350 cr',
      'Depreciation = ₹50 cr',
      'Indirect Taxes = ₹60 cr, Subsidies = ₹20 cr',
    ],
    formula:
      'Value of Output = Sales + ΔStock | GVA_MP = Value of Output − IC | NVA_FC = GVA_MP − Depreciation − (IT − Subsidies)',
    substitution:
      'Value of Output = 800 + (−40) = 760 | GVA_MP = 760 − 350 = 410 | NVA_FC = 410 − 50 − (60 − 20)',
    calculation: [
      'Step 1: Value of Output = 800 − 40 = ₹760 crore',
      'Step 2: GVA_MP = 760 − 350 = ₹410 crore',
      'Step 3: Net Indirect Taxes (NIT) = 60 − 20 = ₹40 crore',
      'Step 4: NVA_FC = 410 − 50 − 40 = ₹320 crore',
    ],
    finalAnswer: '₹320 crore',
    explanation:
      'Negative change in stock means closing stock was lower than opening stock, so sales drew down existing inventories rather than new production.',
    commonMistake:
      'Students often add Change in Stock when it is negative instead of respecting the minus sign, or forget to subtract Subsidies from Indirect Taxes.',
    validShortcut: 'Always compute NIT = (IT − Subsidies) first to prevent sign flips inside brackets.',
  },
  {
    id: 'mnum-2',
    chapterNum: 1,
    chapterTitle: 'National Income and Related Aggregates',
    topic: 'Income & Expenditure Methods (Board Level)',
    difficulty: 'Board-Level',
    title: 'National Income via Income Method',
    question:
      'Calculate National Income (NNP_FC): Compensation of Employees = ₹1,200 cr, Rent & Royalty = ₹250 cr, Interest = ₹180 cr, Corporate Tax = ₹90 cr, Dividend = ₹110 cr, Undistributed Profits = ₹70 cr, Mixed Income of Self-Employed = ₹400 cr, Net Factor Income to Abroad = ₹30 cr.',
    given: [
      'Compensation of Employees (COE) = ₹1,200 cr',
      'Rent & Royalty = ₹250 cr; Interest = ₹180 cr',
      'Profit = Corporate Tax (90) + Dividend (110) + Undistributed Profit (70)',
      'Mixed Income = ₹400 cr',
      'Net Factor Income TO Abroad = ₹30 cr ⇒ NFIA = −₹30 cr',
    ],
    formula: 'NDP_FC = COE + Operating Surplus (Rent + Royalty + Interest + Profit) + Mixed Income | NNP_FC = NDP_FC + NFIA',
    substitution:
      'Profit = 90 + 110 + 70 = 270 | Operating Surplus = 250 + 180 + 270 = 700 | NDP_FC = 1,200 + 700 + 400 | NNP_FC = 2,300 + (−30)',
    calculation: [
      'Step 1: Profit = 90 + 110 + 70 = ₹270 crore',
      'Step 2: Operating Surplus = 250 + 180 + 270 = ₹700 crore',
      'Step 3: NDP_FC = 1,200 + 700 + 400 = ₹2,300 crore',
      'Step 4: NNP_FC = 2,300 + (−30) = ₹2,270 crore',
    ],
    finalAnswer: '₹2,270 crore',
    explanation:
      'Watch carefully: "Net Factor Income TO Abroad" means outflows exceeded inflows, so NFIA is negative (−₹30 cr).',
    commonMistake:
      'Adding "Net Factor Income TO Abroad" instead of subtracting it, or double-counting Corporate Tax if Total Profit is already given.',
    validShortcut: 'Read the preposition ("FROM abroad" vs "TO abroad") twice before applying NFIA.',
  },
  {
    id: 'mnum-3',
    chapterNum: 1,
    chapterTitle: 'National Income and Related Aggregates',
    topic: 'Real vs Nominal GDP & GDP Deflator',
    difficulty: 'Intermediate',
    title: 'Finding Real GDP Using GDP Deflator',
    question:
      'If Nominal GDP in 2025 is ₹2,640 crore and the Price Index (GDP Deflator) with base 100 is 120, calculate Real GDP.',
    given: ['Nominal GDP = ₹2,640 crore', 'GDP Deflator (Price Index) = 120'],
    formula: 'Real GDP = (Nominal GDP / Price Index) × 100',
    substitution: 'Real GDP = (2,640 / 120) × 100',
    calculation: ['Step 1: 2,640 ÷ 120 = 22', 'Step 2: 22 × 100 = ₹2,200 crore'],
    finalAnswer: '₹2,200 crore',
    explanation:
      'GDP Deflator removes the 20% price inflation since the base year to reveal the true physical volume of output valued at constant base-year prices.',
    commonMistake: 'Dividing Price Index by Nominal GDP instead of Nominal GDP by Price Index.',
  },
  {
    id: 'mnum-4',
    chapterNum: 2,
    chapterTitle: 'Money and Banking',
    topic: 'Money Multiplier & LRR',
    difficulty: 'Beginner',
    title: 'Credit Creation Multiplier Calculation',
    question:
      'If Legal Reserve Ratio (LRR) is 12.5% and initial primary deposits equal ₹4,000 crore, find the Money Multiplier and Total Deposits created.',
    given: ['LRR = 12.5% = 0.125', 'Initial Deposit = ₹4,000 crore'],
    formula: 'Money Multiplier (k) = 1 / LRR | Total Deposits = Initial Deposit × k',
    substitution: 'k = 1 / 0.125 | Total Deposits = 4,000 × 8',
    calculation: [
      'Step 1: k = 1 ÷ 0.125 = 8 times',
      'Step 2: Total Deposits = 4,000 × 8 = ₹32,000 crore',
      'Step 3: Total Credit Created (Loans) = 32,000 − 4,000 = ₹28,000 crore',
    ],
    finalAnswer: 'Multiplier = 8 times; Total Deposits = ₹32,000 crore',
    explanation:
      'Every rupee of primary cash reserve supports ₹8 of demand deposits when banks retain 12.5% reserves.',
    commonMistake: 'Confusing Total Deposits (₹32,000 cr) with Total Loans/Credit Created (₹28,000 cr).',
  },
  {
    id: 'mnum-5',
    chapterNum: 3,
    chapterTitle: 'Determination of Income and Employment',
    topic: 'MPC, MPS, Multiplier & Equilibrium Income',
    difficulty: 'Intermediate',
    title: 'Consumption Function & Equilibrium Output',
    question:
      'In an economy, autonomous consumption is ₹150 crore, Marginal Propensity to Save (MPS) is 0.25, and autonomous investment is ₹350 crore. Find: (a) Equilibrium Income (Y*), and (b) Investment Multiplier (k).',
    given: ['C̄ = ₹150 crore', 'MPS = 0.25 ⇒ MPC = 1 − 0.25 = 0.75', 'Ī = ₹350 crore'],
    formula: 'k = 1 / MPS | Y* = (C̄ + Ī) / (1 − MPC)',
    substitution: 'k = 1 / 0.25 | Y* = (150 + 350) / 0.25',
    calculation: [
      'Step 1: k = 1 ÷ 0.25 = 4',
      'Step 2: Autonomous Spending (C̄ + Ī) = 150 + 350 = ₹500 crore',
      'Step 3: Y* = 500 × 4 = ₹2,000 crore',
    ],
    finalAnswer: 'Equilibrium Income = ₹2,000 crore; Multiplier (k) = 4',
    explanation:
      'At Y = ₹2,000 cr, Consumption C = 150 + 0.75(2,000) = ₹1,650 cr, Saving S = 2,000 − 1,650 = ₹350 cr = Investment.',
    commonMistake: 'Forgetting to convert MPS into MPC before writing C = C̄ + bY.',
  },
  {
    id: 'mnum-6',
    chapterNum: 3,
    chapterTitle: 'Determination of Income and Employment',
    topic: 'Multiplier Gap Closing (Board Level)',
    difficulty: 'Board-Level',
    title: 'Required Investment to Reach Full Employment',
    question:
      'An economy is in equilibrium at ₹1,800 crore while its Full Employment income level is ₹2,600 crore. If Marginal Propensity to Consume (MPC) is 0.80, how much additional autonomous investment is needed to eliminate the deflationary gap?',
    given: [
      'Current Equilibrium Y = ₹1,800 cr',
      'Full Employment Y_F = ₹2,600 cr',
      'Required ΔY = 2,600 − 1,800 = ₹800 cr',
      'MPC = 0.80',
    ],
    formula: 'k = 1 / (1 − MPC) | ΔY = k × ΔI ⇒ ΔI = ΔY / k',
    substitution: 'k = 1 / (1 − 0.80) = 5 | ΔI = 800 / 5',
    calculation: [
      'Step 1: Required income increase ΔY = 2,600 − 1,800 = ₹800 crore',
      'Step 2: Multiplier k = 1 / 0.20 = 5',
      'Step 3: Required ΔI = 800 ÷ 5 = ₹160 crore',
    ],
    finalAnswer: '₹160 crore of additional autonomous investment',
    explanation:
      'Because k = 5, an injection of ₹160 crore multiplies fivefold to create ₹800 crore of extra output and restore full employment.',
    commonMistake: 'Answering ₹800 crore directly without dividing by the multiplier k.',
  },
  {
    id: 'mnum-7',
    chapterNum: 4,
    chapterTitle: 'Government Budget and the Economy',
    topic: 'Revenue, Fiscal & Primary Deficits',
    difficulty: 'Intermediate',
    title: 'Calculating All Three Government Deficits',
    question:
      'From the following budget data (₹ crore), calculate Revenue Deficit, Fiscal Deficit, and Primary Deficit: Tax Revenue = 470, Non-Tax Revenue = 130, Revenue Expenditure = 780, Capital Expenditure = 320, Recovery of Loans = 40, Disinvestment Receipts = 60, Interest Payments = 90.',
    given: [
      'Revenue Receipts (RR) = Tax (470) + Non-Tax (130) = ₹600 cr',
      'Revenue Expenditure (RE) = ₹780 cr',
      'Capital Expenditure (CE) = ₹320 cr',
      'Non-Debt Capital Receipts = Recovery of Loans (40) + Disinvestment (60) = ₹100 cr',
      'Interest Payments = ₹90 cr',
    ],
    formula:
      'RD = RE − RR | FD = (RE + CE) − (RR + Non-Debt Cap. Receipts) | PD = FD − Interest Payments',
    substitution:
      'RD = 780 − 600 | FD = (780 + 320) − (600 + 100) | PD = FD − 90',
    calculation: [
      'Step 1: Revenue Deficit = 780 − 600 = ₹180 crore',
      'Step 2: Total Expenditure = 780 + 320 = ₹1,100 crore',
      'Step 3: Total Non-Debt Receipts = 600 + 100 = ₹700 crore',
      'Step 4: Fiscal Deficit = 1,100 − 700 = ₹400 crore',
      'Step 5: Primary Deficit = 400 − 90 = ₹310 crore',
    ],
    finalAnswer: 'RD = ₹180 cr | FD = ₹400 cr | PD = ₹310 cr',
    explanation:
      'Notice that Recovery of Loans and Disinvestment are non-debt capital receipts and MUST be subtracted to avoid overstating Fiscal Deficit.',
    commonMistake: 'Including borrowings inside Capital Receipts when computing Fiscal Deficit (Borrowings ARE the Fiscal Deficit).',
  },
  {
    id: 'mnum-8',
    chapterNum: 5,
    chapterTitle: 'Balance of Payments',
    topic: 'BOT, Current Account & BOP Equilibrium',
    difficulty: 'Intermediate',
    title: 'Balance of Trade vs Current Account Balance',
    question:
      'If Merchandise Exports = ₹450 cr, Merchandise Imports = ₹610 cr, Net Invisibles (Services + Income + Transfers) = +₹210 cr, and Capital Account Surplus = ₹90 cr, compute: (a) Balance of Trade, (b) Current Account Balance, and (c) Overall BOP Balance.',
    given: [
      'Visible Exports = ₹450 cr; Visible Imports = ₹610 cr',
      'Net Invisibles = +₹210 cr',
      'Capital Account Balance = +₹90 cr',
    ],
    formula:
      'BOT = Visible Exports − Visible Imports | Current Account = BOT + Net Invisibles | Overall BOP = Current Account + Capital Account',
    substitution:
      'BOT = 450 − 610 | Current Account = (−160) + 210 | Overall BOP = 50 + 90',
    calculation: [
      'Step 1: BOT = 450 − 610 = −₹160 crore (Trade Deficit)',
      'Step 2: Current Account = −160 + 210 = +₹50 crore (Current Account Surplus)',
      'Step 3: Overall BOP = 50 + 90 = +₹140 crore (BOP Surplus)',
    ],
    finalAnswer: 'BOT = −₹160 cr | Current Account = +₹50 cr | Overall BOP = +₹140 cr',
    explanation:
      'Even when visible merchandise trade shows a deficit (−₹160 cr), strong net service/remittance exports (+₹210 cr) can turn the overall Current Account into surplus (+₹50 cr).',
    commonMistake: 'Confusing Balance of Trade (goods only) with Current Account Balance (goods + invisibles).',
  },
];

export const MACRO_DEFINITIONS: MacroDefinitionItem[] = [
  { id: 'md-1', chapterNum: 1, term: 'Final Goods vs Intermediate Goods', definition: 'Final goods have crossed the production boundary for final consumption or investment; intermediate goods are used up as raw materials or resold within the same year.', easyMeaning: 'End-use decides: milk bought by a household is final; milk bought by a sweet shop is intermediate.', example: 'A tractor bought by a farmer = Final Capital Good; tyres bought by a car maker = Intermediate Good.' },
  { id: 'md-2', chapterNum: 1, term: 'Stock vs Flow', definition: 'A stock variable is measured at a particular point of time; a flow variable is measured per unit of time.', easyMeaning: 'Stock = snapshot on a date (wealth, water in tank); Flow = speed over a year/month (income, investment).', example: 'Capital stock on 31 March is Stock; Depreciation during FY 2026–27 is Flow.' },
  { id: 'md-3', chapterNum: 1, term: 'Normal Residents & Domestic Territory', definition: 'Normal residents are individuals/institutions ordinarily residing in a country whose centre of economic interest lies there; Domestic territory is the economic territory administered by a government where persons, goods, and capital circulate freely.', easyMeaning: 'Resident = economic home base (>1 year); Domestic territory includes embassies, ships, and aircraft operated by residents.', example: 'Indian embassy in Tokyo is part of India’s domestic territory.' },
  { id: 'md-4', chapterNum: 1, term: 'GDP Deflator', definition: 'Ratio of Nominal GDP (at current prices) to Real GDP (at constant base-year prices) multiplied by 100.', easyMeaning: 'Shows how much GDP rose purely because of higher prices rather than more goods.', example: 'GDP Deflator = (Nominal GDP / Real GDP) × 100.' },
  { id: 'md-5', chapterNum: 2, term: 'Money Supply (M1)', definition: 'Total stock of money held by the public at a point in time: M1 = C + DD + OD (Currency with public + Net Demand Deposits with banks + Other Deposits with RBI).', easyMeaning: 'Spendable money held by ordinary households and firms—excluding cash held by banks or government.', example: 'Cash in your wallet plus balance in your savings bank account.' },
  { id: 'md-6', chapterNum: 2, term: 'Legal Reserve Ratio (CRR + SLR)', definition: 'Minimum fraction of bank deposits that commercial banks are legally mandated to hold either with the RBI (CRR) or in liquid assets themselves (SLR).', easyMeaning: 'Safety cash/liquid cushion banks cannot lend out, which limits credit creation.', example: 'If CRR = 4% and SLR = 18%, LRR = 22%.' },
  { id: 'md-7', chapterNum: 3, term: 'Aggregate Demand (AD) & MPC', definition: 'Ex-ante total planned expenditure on final goods (C + I); MPC is the ratio of change in consumption to change in income (ΔC / ΔY).', easyMeaning: 'MPC tells how many paise out of each extra ₹1 earned households choose to spend.', example: 'If income rises by ₹100 and consumption rises by ₹75, MPC = 0.75.' },
  { id: 'md-8', chapterNum: 3, term: 'Inflationary Gap & Deflationary Gap', definition: 'Inflationary gap is the excess of planned AD over full-employment AS (AD − AD_F); Deflationary gap is the shortfall of planned AD below full-employment AS.', easyMeaning: 'Too much spending at full capacity causes price inflation; too little spending causes unsold stocks and unemployment.', example: 'Corrected via Repo Rate hikes / tax hikes (inflationary) or rate cuts / public works (deflationary).' },
  { id: 'md-9', chapterNum: 4, term: 'Revenue Receipts vs Capital Receipts', definition: 'Revenue receipts neither create a liability nor reduce government assets (taxes, dividends); Capital receipts either create a liability (borrowings) or reduce an asset (disinvestment, loan recovery).', easyMeaning: 'Regular non-repayable earnings vs debt/asset-sale money.', example: 'Income tax & GST = Revenue Receipt; PSU share sale = Capital Receipt.' },
  { id: 'md-10', chapterNum: 4, term: 'Fiscal Deficit & Primary Deficit', definition: 'Fiscal deficit is excess of total budget expenditure over total non-debt receipts; Primary deficit equals Fiscal deficit minus interest payments.', easyMeaning: 'Fiscal deficit = total new borrowing needed; Primary deficit = borrowing for current programmes excluding old debt interest.', example: 'If FD = ₹100 cr and interest = ₹25 cr, Primary Deficit = ₹75 cr.' },
  { id: 'md-11', chapterNum: 5, term: 'Balance of Trade vs Balance of Payments', definition: 'BOT records only visible exports and imports of goods; BOP records all economic transactions (goods, services, income, transfers, and capital flows) between residents and non-residents.', easyMeaning: 'BOT is just goods; BOP is the full international account.', example: 'IT software exports enter BOP Current Account (Invisibles), NOT Balance of Trade.' },
  { id: 'md-12', chapterNum: 5, term: 'Managed Floating Exchange Rate', definition: 'A hybrid system where market demand and supply determine the exchange rate, while the Central Bank intervenes via forex buying/selling to curb excessive volatility.', easyMeaning: 'Market-driven exchange rate with RBI acting as a stabiliser during sharp swings.', example: 'India follows a managed floating exchange rate regime.' },
];

export const MACRO_FORMULAS: MacroFormulaItem[] = [
  { id: 'mf-1', chapterNum: 1, name: 'Gross to Net & MP to FC', formula: 'Net = Gross − Depreciation | FC = MP − NIT | National = Domestic + NFIA', symbols: 'NIT = Indirect Taxes − Subsidies; NFIA = Factor Income from Abroad − Factor Income to Abroad', assumptions: 'All values expressed in consistent domestic currency units for one accounting year.', example: 'NNP_FC = GDP_MP − Depreciation − NIT + NFIA.' },
  { id: 'mf-2', chapterNum: 1, name: 'Three Methods of National Income', formula: 'VA: ΣGVA_MP = Value of Output − IC | Inc: NDP_FC = COE + OS + MI | Exp: GDP_MP = PFCE + GFCE + GDCF + (X−M)', symbols: 'OS = Rent + Royalty + Interest + Profit; GDCF = GDFCF + ΔStock', assumptions: 'Identical true output yields identical NNP_FC under all three methods.', example: 'ΔStock = Closing Stock − Opening Stock.' },
  { id: 'mf-3', chapterNum: 1, name: 'Real GDP & GDP Deflator', formula: 'GDP Deflator = (Nominal GDP / Real GDP) × 100', symbols: 'Nominal GDP = P_current × Q_current; Real GDP = P_base × Q_current', assumptions: 'Base year price index = 100.', example: 'If Nominal = 300 and Real = 250, Deflator = 120.' },
  { id: 'mf-4', chapterNum: 2, name: 'Money Supply & Credit Multiplier', formula: 'M1 = C + DD + OD | k = 1 / LRR | Total Deposits = Initial Deposit × (1 / LRR)', symbols: 'C = Currency with public, DD = Net demand deposits, LRR = CRR + SLR', assumptions: 'Full deposit redepositing across unified banking system.', example: 'At LRR = 20%, k = 5.' },
  { id: 'mf-5', chapterNum: 3, name: 'Consumption, Saving & Propensities', formula: 'C = C̄ + bY | S = −C̄ + (1 − b)Y | APC + APS = 1 | MPC + MPS = 1', symbols: 'b = MPC = ΔC/ΔY; (1−b) = MPS = ΔS/ΔY; APC = C/Y; APS = S/Y', assumptions: 'Two-sector economy where Y = C + S.', example: 'If APC = 0.85, APS = 0.15.' },
  { id: 'mf-6', chapterNum: 3, name: 'Investment Multiplier & Equilibrium', formula: 'k = ΔY / ΔI = 1 / (1 − MPC) = 1 / MPS | Y* = (C̄ + Ī) / (1 − MPC)', symbols: 'Y* = Equilibrium income, Ī = Autonomous investment', assumptions: 'Constant price level & idle capacity.', example: 'If MPC = 0.8, k = 5.' },
  { id: 'mf-7', chapterNum: 4, name: 'Three Government Budget Deficits', formula: 'RD = RE − RR | FD = Total Exp − (RR + Non-Debt CR) | PD = FD − Interest Payments', symbols: 'RE = Revenue Exp, RR = Revenue Receipts, CR = Capital Receipts', assumptions: 'Fiscal Deficit equals Net Borrowings required.', example: 'FD = ₹500 cr, Interest = ₹120 cr ⇒ PD = ₹380 cr.' },
  { id: 'mf-8', chapterNum: 5, name: 'BOT, Current Account & BOP Identity', formula: 'BOT = X_goods − M_goods | CA = BOT + Net Invisibles | BOP = CA + Capital Account + E&O', symbols: 'E&O = Errors & Omissions', assumptions: 'In accounting sense, overall BOP always balances via Δ Official Reserves.', example: 'Autonomous surplus leads to rise in RBI forex reserves.' },
];

export const MACRO_COMPARISONS: MacroComparisonItem[] = [
  { id: 'mc-1', chapterNum: 1, title: 'GDP vs GNP', headers: ['Basis', 'GDP (Domestic)', 'GNP (National)'], rows: [['Scope', 'All output produced within domestic territory (residents + non-residents).', 'All output produced by normal residents anywhere in the world.'], ['Formula Link', 'GNP − NFIA', 'GDP + NFIA'], ['Focus', 'Geographical / economic territory.', 'Residency / nationality of economic interest.']] },
  { id: 'mc-2', chapterNum: 1, title: 'Stock vs Flow', headers: ['Basis', 'Stock', 'Flow'], rows: [['Time Dimension', 'Measured at a point of time (no time dimension).', 'Measured over a period of time (per month/year).'], ['Nature', 'Static concept.', 'Dynamic concept.'], ['Examples', 'Wealth, Capital on 31 March, Money supply M1.', 'National Income, Investment, Depreciation, Savings.']] },
  { id: 'mc-3', chapterNum: 1, title: 'Final Goods vs Intermediate Goods', headers: ['Basis', 'Final Goods', 'Intermediate Goods'], rows: [['Production Boundary', 'Outside production boundary; ready for final use.', 'Inside production boundary; need further processing or resale.'], ['National Income', 'Included in National Income.', 'Excluded to avoid double counting.'], ['Example', 'Bread eaten by family.', 'Flour bought by a bakery.']] },
  { id: 'mc-4', chapterNum: 3, title: 'MPC vs MPS', headers: ['Basis', 'Marginal Propensity to Consume (MPC)', 'Marginal Propensity to Save (MPS)'], rows: [['Meaning', 'Ratio of ΔC to ΔY.', 'Ratio of ΔS to ΔY.'], ['Range', '0 ≤ MPC ≤ 1 (adds up with MPS to 1).', '0 ≤ MPS ≤ 1 (adds up with MPC to 1).'], ['Multiplier Impact', 'Higher MPC increases the multiplier k.', 'Higher MPS reduces the multiplier k.']] },
  { id: 'mc-5', chapterNum: 4, title: 'Revenue Receipts vs Capital Receipts', headers: ['Basis', 'Revenue Receipts', 'Capital Receipts'], rows: [['Liability / Asset', 'Neither create liability nor reduce assets.', 'Either create liability OR reduce assets.'], ['Nature', 'Recurring and regular.', 'Non-recurring and occasional.'], ['Examples', 'Income tax, GST, PSU dividends, fees.', 'Borrowings, disinvestment, recovery of loans.']] },
  { id: 'mc-6', chapterNum: 4, title: 'Revenue Deficit vs Fiscal Deficit', headers: ['Basis', 'Revenue Deficit', 'Fiscal Deficit'], rows: [['Formula', 'Revenue Exp − Revenue Receipts.', 'Total Exp − Total Non-Debt Receipts.'], ['Meaning', 'Excess of routine consumption spending over routine income.', 'Total borrowing requirement of the government.'], ['Scope', 'Narrower (revenue budget only).', 'Broader (entire budget: revenue + capital).']] },
  { id: 'mc-7', chapterNum: 5, title: 'Current Account vs Capital Account (BOP)', headers: ['Basis', 'Current Account', 'Capital Account'], rows: [['Asset / Liability', 'Records flows that do NOT alter international assets/liabilities.', 'Records transactions that directly alter assets or liabilities.'], ['Components', 'Goods, Services, Income, Unilateral Transfers.', 'FDI, FPI, External Borrowings, Banking Capital.'], ['Nature', 'Flow transactions.', 'Change in financial stock/claims.']] },
];

export const MACRO_CHAPTER_QUICK_REVISION: ChapterQuickRevisionPack[] = [
  {
    book: 'macro',
    chapterNum: 1,
    chapterTitle: 'National Income and Related Aggregates',
    onePageSummary: [
      'Circular flow links Households (factor owners) and Firms via Factor Market and Goods Market.',
      'Master 3 Conversions: Gross − Dep = Net; MP − NIT = FC; Domestic + NFIA = National.',
      'Three identical ways to measure NNP_FC: Value Added Method (ΣGVA_MP), Income Method (COE + OS + Mixed Income), Expenditure Method (PFCE + GFCE + GDCF + Net Exports).',
      'Real GDP uses base-year prices (reflects real welfare better); Nominal GDP uses current-year prices; GDP Deflator = (Nominal/Real) × 100.',
    ],
    definitions: [
      { term: 'Depreciation', meaning: 'Fall in value of fixed assets due to normal wear & tear, passage of time, or expected obsolescence.' },
      { term: 'Double Counting', meaning: 'Counting the value of an intermediate good more than once in national income.' },
      { term: 'Externalities', meaning: 'Unpaid positive or negative spillover effects of an economic activity on third parties.' },
    ],
    formulas: [
      { name: 'NNP_FC', formula: 'GDP_MP − Depreciation − NIT + NFIA' },
      { name: 'GDP Deflator', formula: '(Nominal GDP / Real GDP) × 100' },
    ],
    keywords: ['Production Boundary', 'Normal Resident', 'Domestic Territory', 'NIT', 'NFIA', 'Externalities'],
    comparisonHighlights: ['GDP vs GNP', 'Stock vs Flow', 'Final vs Intermediate', 'Real vs Nominal GDP'],
    diagramNames: ['Two-Sector Circular Flow of Income'],
    sixMarkOutlines: ['Expenditure Method steps & precautions', 'Why GDP is an imperfect welfare index (4 limitations)'],
    importantFacts: ['Transfers (pensions, gifts) and second-hand sales (except broker commission) are ALWAYS excluded from National Income.'],
    frequentlyTested: ['Net Factor Income TO Abroad sign trap', 'Change in Stock = Closing − Opening', 'Imputed rent of self-occupied houses IS included.'],
    checklist: ['Master 3 golden conversions', 'Practice all 3 methods numerically', 'Memorise 4 GDP & Welfare limitations'],
  },
  {
    book: 'macro',
    chapterNum: 2,
    chapterTitle: 'Money and Banking',
    onePageSummary: [
      'Money eliminated barter’s double coincidence of wants via 4 functions: Medium of Exchange, Measure of Value, Store of Value, Standard of Deferred Payments.',
      'M1 Money Supply = Currency with Public + Net Demand Deposits + Other Deposits with RBI.',
      'Commercial banks multiply primary deposits via 1 / LRR; Central Bank (RBI) serves as Note Issuer, Banker to Govt, Bankers’ Bank & Lender of Last Resort, Custodian of Forex, and Controller of Credit.',
      'Credit control uses Quantitative tools (Repo, Reverse Repo, Bank Rate, CRR, SLR, OMO) and Qualitative tools (Margin Requirements, Moral Suasion).',
    ],
    definitions: [
      { term: 'High-Powered Money (H)', meaning: 'Currency held by public plus cash reserves held by banks with RBI.' },
      { term: 'Lender of Last Resort', meaning: 'RBI providing emergency liquidity to solvent banks facing temporary cash crunches.' },
    ],
    formulas: [
      { name: 'M1', formula: 'C + DD + OD' },
      { name: 'Money Multiplier', formula: '1 / LRR (where LRR = CRR + SLR)' },
    ],
    keywords: ['Double Coincidence of Wants', 'M1', 'Primary vs Secondary Deposit', 'LRR', 'Repo Rate', 'OMO'],
    comparisonHighlights: ['Central Bank vs Commercial Bank', 'CRR vs SLR', 'Quantitative vs Qualitative Tools'],
    diagramNames: ['Credit Creation Multiplier Flow'],
    sixMarkOutlines: ['Process of Credit Creation with numerical schedule & limitations', '4 RBI Credit Control Instruments'],
    importantFacts: ['RBI holds monopoly over note issue (except ₹1 notes & coins issued by Ministry of Finance).'],
    frequentlyTested: ['Total Deposits vs Credit Created', 'How raising Repo/CRR checks inflation', 'OMO buy vs sell direction'],
    checklist: ['Distinguish C, DD, OD in M1', 'Solve LRR credit creation schedule', 'Link each RBI tool to inflation vs deflation'],
  },
  {
    book: 'macro',
    chapterNum: 3,
    chapterTitle: 'Determination of Income and Employment',
    onePageSummary: [
      'Ex-ante AD = C + I; AS = Y = C + S (45° line). Break-even income occurs where C = Y (S = 0).',
      'MPC + MPS = 1 and APC + APS = 1. Investment Multiplier k = ΔY/ΔI = 1/(1−MPC) = 1/MPS.',
      'Equilibrium occurs where AD = AS (or S = I). If AD > AS, unplanned fall in inventories prompts firms to expand output.',
      'Excess demand (Inflationary gap) and Deficient demand (Deflationary gap) are corrected using Fiscal (Taxes, G) and Monetary (Repo, CRR, OMO, Margin) policies.',
    ],
    definitions: [
      { term: 'Break-Even Point', meaning: 'Income level where Consumption equals Income (C = Y) and Saving is zero (S = 0).' },
      { term: 'Involuntary Unemployment', meaning: 'Willing and able workers cannot find jobs at the prevailing wage rate.' },
    ],
    formulas: [
      { name: 'Consumption & Saving', formula: 'C = C̄ + bY | S = −C̄ + (1−b)Y' },
      { name: 'Multiplier', formula: 'k = 1 / (1 − MPC) = 1 / MPS' },
    ],
    keywords: ['Ex-ante vs Ex-post', 'Autonomous Consumption', '45° AS Line', 'Unplanned Inventory', 'Inflationary/Deflationary Gap'],
    comparisonHighlights: ['APC vs APS', 'MPC vs MPS', 'Excess vs Deficient Demand', 'Full vs Underemployment Equilibrium'],
    diagramNames: ['Consumption & Saving Functions', 'AD-AS Equilibrium', 'Multiplier', 'Inflationary & Deflationary Gaps'],
    sixMarkOutlines: ['AD-AS Equilibrium & adjustment when AD > AS / AD < AS', 'Investment Multiplier schedule + Deficient Demand correction'],
    importantFacts: ['APC can exceed 1 below break-even income (dissaving), whereas MPC strictly lies between 0 and 1.'],
    frequentlyTested: ['Derive Saving curve from Consumption curve', 'Calculate ΔI needed to close output gap'],
    checklist: ['Practice deriving S from C', 'Memorise 3 fiscal + 3 monetary corrections', 'Draw clean AD-AS & Gap diagrams'],
  },
  {
    book: 'macro',
    chapterNum: 4,
    chapterTitle: 'Government Budget and the Economy',
    onePageSummary: [
      'Budget objectives: Allocation of Resources, Redistribution of Income, Economic Stability, and Management of Public Enterprises.',
      'Receipts split into Revenue (no asset/liability impact: taxes & non-tax) vs Capital (creates liability or cuts assets: borrowings, disinvestment, loan recovery).',
      'Expenditure splits into Revenue (routine salaries/interest/subsidies) vs Capital (highways, schools, machinery, loan repayment).',
      'Deficits: Revenue Deficit = RE − RR; Fiscal Deficit = Total Exp − Non-Debt Receipts; Primary Deficit = FD − Interest Payments.',
    ],
    definitions: [
      { term: 'Direct vs Indirect Tax', meaning: 'Direct tax burden cannot be shifted (Income Tax); Indirect tax incidence can be shifted to buyers (GST).' },
      { term: 'Zero Primary Deficit', meaning: 'Government borrows ONLY to pay interest on past accumulated debt.' },
    ],
    formulas: [
      { name: 'Revenue Deficit', formula: 'Revenue Expenditure − Revenue Receipts' },
      { name: 'Fiscal Deficit', formula: 'Total Expenditure − (Revenue Receipts + Non-Debt Capital Receipts)' },
      { name: 'Primary Deficit', formula: 'Fiscal Deficit − Interest Payments' },
    ],
    keywords: ['Public Goods', 'Progressive Tax', 'Disinvestment', 'Non-Debt Capital Receipts', 'Fiscal Consolidation'],
    comparisonHighlights: ['Revenue vs Capital Receipts', 'Revenue vs Capital Expenditure', 'Direct vs Indirect Taxes', 'RD vs FD vs PD'],
    diagramNames: ['Budget Structure & Three Deficits Classification'],
    sixMarkOutlines: ['3 Budget Objectives + Distinguishing RD, FD, and PD'],
    importantFacts: ['Fiscal Deficit is identically equal to the government’s total borrowing requirement in the year.'],
    frequentlyTested: ['Classify tricky items (e.g., Borrowing, Scholarships, Repayment of Loans, Metro construction)'],
    checklist: ['Classify 15 receipt/expenditure items accurately', 'Solve 3-deficit numericals', 'Explain why Primary Deficit excludes interest'],
  },
  {
    book: 'macro',
    chapterNum: 5,
    chapterTitle: 'Balance of Payments',
    onePageSummary: [
      'BOP records all resident–non-resident transactions (inflows = Credit +; outflows = Debit −).',
      'Current Account = Visible goods (BOT) + Invisible services, factor income, and unilateral transfers. Capital Account = FDI, FPI, external borrowings, and official reserves.',
      'Autonomous items ("above the line") cause BOP surplus/deficit; Accommodating items ("below the line") settle the imbalance.',
      'Flexible exchange rate clears at Demand = Supply of Forex; Managed floating mixes market determination with RBI stabilising intervention.',
    ],
    definitions: [
      { term: 'Depreciation vs Devaluation', meaning: 'Depreciation = fall in currency value via market forces; Devaluation = deliberate downward cut by government under fixed rate.' },
      { term: 'Unilateral Transfers', meaning: 'One-sided receipts/payments without quid pro quo (gifts, remittances, grants).' },
    ],
    formulas: [
      { name: 'Balance of Trade', formula: 'Exports of Goods − Imports of Goods' },
      { name: 'Current Account', formula: 'BOT + Net Invisibles' },
    ],
    keywords: ['Residents vs Non-Residents', 'Visibles vs Invisibles', 'Autonomous vs Accommodating', 'Appreciation vs Depreciation'],
    comparisonHighlights: ['BOT vs BOP', 'Current vs Capital Account', 'Autonomous vs Accommodating', 'Fixed vs Flexible vs Managed Floating'],
    diagramNames: ['Foreign Exchange Market Equilibrium & Shifts'],
    sixMarkOutlines: ['Autonomous vs Accommodating + Flexible Exchange Rate Equilibrium'],
    importantFacts: ['In pure accounting terms, BOP always balances to zero once Official Reserve Transactions are included.'],
    frequentlyTested: ['Effect of Rupee depreciation on exports & imports', 'Classify remittances, FDI, machinery imports into Credit/Debit & Current/Capital'],
    checklist: ['Distinguish Depreciation vs Devaluation', 'Draw Forex Demand & Supply shift curves', 'Classify 12 BOP entries cleanly'],
  },
];

export const MACRO_QUESTION_BANK: UnifiedQuestionItem[] = [
  {
    id: 'mq-1',
    book: 'macro',
    chapterNum: 1,
    chapterTitle: 'National Income and Related Aggregates',
    topic: 'Final vs Intermediate Goods',
    marks: '1 Mark',
    difficulty: 'Easy',
    questionType: 'Very Short',
    commandWord: 'Define',
    question: 'Define intermediate goods with one example.',
    answerPoints: [
      'Intermediate goods are those goods which are purchased by one production unit from another either for resale or for using them up completely as raw materials during the same accounting year.',
      'Example: Milk purchased by a restaurant to make tea or sweets.',
    ],
    keywords: ['production boundary', 'resale or raw material', 'same year'],
  },
  {
    id: 'mq-2',
    book: 'macro',
    chapterNum: 1,
    chapterTitle: 'National Income and Related Aggregates',
    topic: 'Factor Income vs Transfer Income',
    marks: '3 Marks',
    difficulty: 'Medium',
    questionType: 'CBSE PYQ-Aligned',
    commandWord: 'Distinguish',
    sourceNote: 'CBSE Board Pattern — Conceptual Distinction',
    question: 'Distinguish between Factor Income and Transfer Income with suitable examples.',
    answerPoints: ['Presented in structured basis table below.'],
    comparisonTable: {
      headers: ['Basis', 'Factor Income', 'Transfer Income'],
      rows: [
        ['Meaning', 'Income earned for rendering factor services (land, labour, capital, enterprise).', 'Income received without rendering any productive service in return.'],
        ['Nature', 'Bilateral (two-sided) earning concept.', 'Unilateral (one-sided) receipt concept.'],
        ['National Income', 'Included in National Income.', 'Excluded from National Income.'],
        ['Example', 'Wages, rent, interest, profit.', 'Old-age pension, scholarships, gifts.'],
      ],
    },
    keywords: ['factor services', 'bilateral vs unilateral', 'included vs excluded'],
  },
  {
    id: 'mq-3',
    book: 'macro',
    chapterNum: 2,
    chapterTitle: 'Money and Banking',
    topic: 'RBI Functions',
    marks: '4 Marks',
    difficulty: 'Medium',
    questionType: 'Short Answer',
    commandWord: 'Explain',
    question: 'Explain the "Lender of Last Resort" and "Banker to the Government" functions of the Central Bank (RBI).',
    answerPoints: [
      'Lender of Last Resort: When a solvent commercial bank faces an acute temporary liquidity shortage and cannot borrow elsewhere, RBI advances emergency credit against approved securities, preventing bank runs.',
      'Banker to the Government: RBI maintains Central and State government accounts, receives taxes/makes payments on their behalf, manages public debt, and advises on fiscal/monetary matters.',
    ],
    keywords: ['emergency liquidity', 'approved securities', 'public debt management'],
  },
  {
    id: 'mq-4',
    book: 'macro',
    chapterNum: 2,
    chapterTitle: 'Money and Banking',
    topic: 'Repo Rate & Credit Control',
    marks: '3 Marks',
    difficulty: 'Medium',
    questionType: 'Application',
    commandWord: 'Analyse',
    question: 'How does an increase in Repo Rate help RBI control inflation in the economy? Analyse.',
    answerPoints: [
      'Repo Rate is the rate at which RBI lends short-term funds to commercial banks against government securities.',
      'Raising Repo Rate increases banks’ cost of borrowing from RBI, prompting commercial banks to raise their lending interest rates.',
      'Higher loan rates discourage business and household borrowing, lowering Aggregate Demand and cooling inflationary pressure.',
    ],
    keywords: ['cost of borrowing', 'lending rates', 'contraction of credit', 'Aggregate Demand'],
  },
  {
    id: 'mq-5',
    book: 'macro',
    chapterNum: 3,
    chapterTitle: 'Determination of Income and Employment',
    topic: 'APC & MPC Relationship',
    marks: '2 Marks',
    difficulty: 'Easy',
    questionType: 'Very Short',
    commandWord: 'Explain',
    question: 'Can Average Propensity to Consume (APC) ever be greater than 1? Give reason.',
    answerPoints: [
      'Yes, APC (C/Y) is greater than 1 whenever Consumption exceeds Income (C > Y) below the break-even point.',
      'Because autonomous consumption persists even at very low or zero income, households draw on past savings (dissaving, S < 0).',
    ],
    keywords: ['C > Y', 'below break-even', 'dissaving'],
  },
  {
    id: 'mq-6',
    book: 'macro',
    chapterNum: 3,
    chapterTitle: 'Determination of Income and Employment',
    topic: 'Excess Demand Correction',
    marks: '4 Marks',
    difficulty: 'Medium',
    questionType: 'CBSE PYQ-Aligned',
    commandWord: 'Explain',
    sourceNote: 'CBSE Sample Paper Pattern — Policy Application',
    question: 'Explain two fiscal measures and two monetary measures to correct Excess Demand (Inflationary Gap).',
    answerPoints: [
      'Fiscal Measure 1 — Reduce Government Expenditure: Cuts direct autonomous spending in the economy, shifting AD downward.',
      'Fiscal Measure 2 — Increase Taxes: Lowers household disposable income and curtails consumption demand.',
      'Monetary Measure 1 — Raise Repo Rate / CRR: Makes credit costlier and shrinks bank lending power.',
      'Monetary Measure 2 — Sell Government Securities (OMO): Absorbs excess cash reserves from commercial banks.',
    ],
    keywords: ['public expenditure cut', 'tax hike', 'Repo Rate', 'OMO sale'],
  },
  {
    id: 'mq-7',
    book: 'macro',
    chapterNum: 4,
    chapterTitle: 'Government Budget and the Economy',
    topic: 'Classification of Receipts & Expenditures',
    marks: '4 Marks',
    difficulty: 'Hard',
    questionType: 'Application',
    commandWord: 'Analyse',
    question: 'Classify the following as Revenue or Capital with reasons: (a) Recovery of loans from states, (b) Payment of interest on public debt, (c) Sale of shares of a PSU, (d) Construction of a public highway.',
    answerPoints: [
      '(a) Recovery of Loans — Capital Receipt: Reduces financial assets of the government (debtors decrease).',
      '(b) Interest Payment — Revenue Expenditure: Neither creates any asset nor reduces any liability.',
      '(c) Sale of PSU Shares (Disinvestment) — Capital Receipt: Reduces public sector equity assets.',
      '(d) Highway Construction — Capital Expenditure: Creates a physical public infrastructure asset.',
    ],
    keywords: ['assets', 'liabilities', 'disinvestment', 'capital formation'],
  },
  {
    id: 'mq-8',
    book: 'macro',
    chapterNum: 4,
    chapterTitle: 'Government Budget and the Economy',
    topic: 'Primary Deficit Significance',
    marks: '2 Marks',
    difficulty: 'Medium',
    questionType: 'Short Answer',
    commandWord: 'Explain',
    question: 'What does a zero Primary Deficit signify about government borrowing?',
    answerPoints: [
      'Primary Deficit = Fiscal Deficit − Interest Payments.',
      'A zero Primary Deficit means the government is borrowing purely to pay interest obligations on past accumulated loans, while non-interest expenditure matches non-debt receipts.',
    ],
    keywords: ['past debt interest', 'current fiscal balance'],
  },
  {
    id: 'mq-9',
    book: 'macro',
    chapterNum: 5,
    chapterTitle: 'Balance of Payments',
    topic: 'Depreciation vs Devaluation',
    marks: '3 Marks',
    difficulty: 'Easy',
    questionType: 'CBSE PYQ-Aligned',
    commandWord: 'Distinguish',
    sourceNote: 'CBSE Board Pattern — Conceptual Distinction',
    question: 'Distinguish between Currency Depreciation and Currency Devaluation.',
    answerPoints: ['Presented in structured basis table below.'],
    comparisonTable: {
      headers: ['Basis', 'Currency Depreciation', 'Currency Devaluation'],
      rows: [
        ['Meaning', 'Fall in value of domestic currency in terms of foreign currency due to market forces.', 'Deliberate downward cut in domestic currency value by the government/Central Bank.'],
        ['Exchange Regime', 'Occurs under Flexible Exchange Rate system.', 'Occurs under Fixed Exchange Rate system.'],
        ['Role of Govt', 'No direct government order.', 'Direct official policy decision (e.g., July 1991).'],
      ],
    },
    keywords: ['market forces', 'flexible exchange rate', 'government order', 'fixed rate'],
  },
  {
    id: 'mq-10',
    book: 'macro',
    chapterNum: 5,
    chapterTitle: 'Balance of Payments',
    topic: 'Impact of Rupee Depreciation',
    marks: '3 Marks',
    difficulty: 'Hard',
    questionType: 'Application',
    commandWord: 'Analyse',
    question: 'Analyse the likely impact of a depreciation of the Indian Rupee (from ₹80/$ to ₹85/$) on India’s Exports and Imports.',
    answerPoints: [
      'Effect on Exports: Indian goods become cheaper in dollar terms for foreign buyers (a ₹850 shirt drops from $10.63 to $10.00), boosting export demand.',
      'Effect on Imports: Foreign goods become costlier in rupee terms for Indian buyers, discouraging non-essential imports.',
      'Combined Impact: Net exports (X − M) tend to improve, helping narrow a Current Account deficit.',
    ],
    keywords: ['exports cheaper', 'imports costlier', 'net exports rise'],
  },
];

export const MACRO_CASE_STUDIES: UnifiedCaseStudy[] = [
  {
    id: 'mcs-1',
    book: 'macro',
    chapterNum: 1,
    chapterTitle: 'National Income and Related Aggregates',
    topicTag: 'Real vs Nominal GDP & Externalities',
    title: 'Case Study (Macro Ch 1): Rising Factory Output vs Clean Air Costs',
    authenticityNote: 'Original CBSE-style practice case study (not an official past CBSE paper).',
    passage:
      'In the industrial town of Suryapur, nominal output of steel and dye factories rose by 18% during FY 2025–26, though general prices rose by 11% over the base year. Simultaneously, untreated chemical smoke increased respiratory clinic visits among nearby residents—a health cost not subtracted from the town’s output accounts, while an unpaid community volunteers’ kitchen fed 400 elderly citizens daily.',
    subQuestions: [
      { label: 'Q1', marks: 1, q: 'Did Real GDP rise by the full 18%? Explain briefly.', answer: 'No; roughly 11% of the nominal rise came from higher prices, so Real GDP grew much less (~6–7%).', explanation: 'Real GDP measures physical output at constant base-year prices.' },
      { label: 'Q2', marks: 1, q: 'Identify the negative externality mentioned in the passage.', answer: 'Health damage from untreated chemical factory smoke.', explanation: 'Harm imposed on third parties without market compensation.' },
      { label: 'Q3', marks: 2, q: 'Why is the community volunteers’ kitchen excluded from GDP, and what does this imply for GDP as a welfare measure?', answer: 'Unpaid non-monetary services lack market valuation and are excluded from GDP, meaning GDP understates true community welfare.', explanation: 'Non-monetary exchanges are one of the 4 standard GDP-welfare limitations.' },
    ],
  },
  {
    id: 'mcs-2',
    book: 'macro',
    chapterNum: 2,
    chapterTitle: 'Money and Banking',
    topicTag: 'RBI Monetary Policy & Credit Multiplier',
    title: 'Case Study (Macro Ch 2): Controlling Excess Liquidity Without Starving Growth',
    authenticityNote: 'Original CBSE-style practice case study.',
    passage:
      'Following strong post-harvest cash deposits of ₹2,000 crore into regional banks, retail prices began climbing rapidly. To prevent runaway credit expansion, the Central Bank raised the Cash Reserve Ratio (CRR) and conducted Open Market Sales of government bonds, while advising banks via circulars to restrict speculative loans against hoarded foodgrains.',
    subQuestions: [
      { label: 'Q1', marks: 1, q: 'If LRR was 20%, what maximum total deposits could ₹2,000 crore initially support?', answer: '₹10,000 crore [₹2,000 × (1 / 0.20)].', explanation: 'Money Multiplier = 1 / 0.20 = 5.' },
      { label: 'Q2', marks: 1, q: 'Classify Open Market Sales and Margin/Hoarding Advisories as Quantitative or Qualitative.', answer: 'Open Market Sales = Quantitative; Moral Suasion / Selective Credit Controls = Qualitative.', explanation: 'Quantitative alters aggregate reserves; Qualitative steers sector direction.' },
      { label: 'Q3', marks: 2, q: 'How does raising CRR check inflation?', answer: 'Banks must park a larger share of deposits with RBI, shrinking excess reserves and reducing credit creation.', explanation: 'Higher LRR lowers the money multiplier 1/LRR.' },
    ],
  },
  {
    id: 'mcs-3',
    book: 'macro',
    chapterNum: 3,
    chapterTitle: 'Determination of Income and Employment',
    topicTag: 'Deficient Demand & Multiplier Recovery',
    title: 'Case Study (Macro Ch 3): Tackling Unsold Inventories in Manufacturing',
    authenticityNote: 'Original CBSE-style practice case study.',
    passage:
      'During a sluggish quarter, households saved a larger fraction of income (MPS = 0.25), leaving planned Aggregate Demand ₹300 crore below full-employment output. Warehouses experienced unintended pile-ups of unsold consumer appliances, prompting firms to trim shifts unless autonomous spending stepped in.',
    subQuestions: [
      { label: 'Q1', marks: 1, q: 'Name the demand condition described in the passage.', answer: 'Deficient Demand (Deflationary Gap).', explanation: 'Ex-ante AD < full-employment AS.' },
      { label: 'Q2', marks: 1, q: 'Calculate the value of the Investment Multiplier when MPS = 0.25.', answer: 'k = 1 / 0.25 = 4.', explanation: 'Multiplier is the reciprocal of MPS.' },
      { label: 'Q3', marks: 2, q: 'Explain one fiscal measure the government can take to reverse the inventory pile-up.', answer: 'Increase government expenditure (e.g., rural infrastructure) or cut personal income taxes to stimulate AD.', explanation: 'Higher autonomous spending raises equilibrium income via multiplier k.' },
    ],
  },
  {
    id: 'mcs-4',
    book: 'macro',
    chapterNum: 4,
    chapterTitle: 'Government Budget and the Economy',
    topicTag: 'Budget Receipts & Fiscal Quality',
    title: 'Case Study (Macro Ch 4): Shifting Borrowing from Salaries to Expressways',
    authenticityNote: 'Original CBSE-style practice case study.',
    passage:
      'In its annual financial statement, a state government faced a Revenue Deficit of ₹120 crore because tax collections lagged routine subsidy and salary bills. To reform finances, it raised ₹80 crore by divesting minority equity in a state enterprise and dedicated fresh market borrowings exclusively toward constructing freight corridors and medical colleges.',
    subQuestions: [
      { label: 'Q1', marks: 1, q: 'Classify the ₹80 crore proceeds from divesting minority equity.', answer: 'Capital Receipt (Non-Debt), because it reduces government assets.', explanation: 'Disinvestment reduces public ownership assets.' },
      { label: 'Q2', marks: 1, q: 'What type of expenditure is building freight corridors and medical colleges?', answer: 'Capital Expenditure, as it creates physical public assets.', explanation: 'Long-term productive asset creation.' },
      { label: 'Q3', marks: 2, q: 'Why is using borrowed funds for Capital Expenditure healthier than using them to finance a Revenue Deficit?', answer: 'Capital expenditure creates productive assets that generate future growth and tax capacity, whereas financing a revenue deficit funds current consumption without asset creation.', explanation: 'Improves fiscal sustainability.' },
    ],
  },
  {
    id: 'mcs-5',
    book: 'macro',
    chapterNum: 5,
    chapterTitle: 'Balance of Payments',
    topicTag: 'BOP Accounts & Managed Floating',
    title: 'Case Study (Macro Ch 5): Surge in IT Exports vs Crude Oil Import Bill',
    authenticityNote: 'Original CBSE-style practice case study.',
    passage:
      'During FY 2025–26, India’s merchandise imports exceeded exports due to high global energy bills, creating a visible trade deficit. However, strong software service exports, inward NRI remittances, and long-term foreign factory investments (FDI) kept overall foreign exchange inflows buoyant, with RBI stepping in occasionally only to smooth abrupt daily rupee swings.',
    subQuestions: [
      { label: 'Q1', marks: 1, q: 'Which BOP sub-account records software exports and NRI remittances?', answer: 'Current Account — Invisible Items (Services & Unilateral Transfers).', explanation: 'Invisibles enter Current Account, not BOT.' },
      { label: 'Q2', marks: 1, q: 'How is long-term foreign factory investment (FDI) recorded in BOP?', answer: 'Credit (+) entry in the Capital Account.', explanation: 'Inflow of foreign capital creates an asset/ownership claim.' },
      { label: 'Q3', marks: 2, q: 'Identify the exchange rate regime illustrated by RBI smoothing abrupt daily swings.', answer: 'Managed Floating Exchange Rate System, where market forces set the rate while the Central Bank intervenes to prevent excessive volatility.', explanation: 'Standard RBI practice.' },
    ],
  },
];

// Official CBSE Macro 40-mark paper: 10x1M + 2x3M + 3x4M + 2x6M = 40 Marks
export const MACRO_MOCK_QUESTIONS: MockExamQuestion[] = [
  { id: 'mm-1', book: 'macro', chapterNum: 1, section: 'A', marks: 1, kind: 'MCQ', question: 'Which of the following is a "flow" variable?', options: ['National Wealth', 'Capital Stock on 31 March', 'Gross Domestic Capital Formation during a year', 'Money Supply M1 at 5 PM'], correct: 2, explanation: 'Capital formation (Investment) is measured over a period of time (per year), making it a flow variable.' },
  { id: 'mm-2', book: 'macro', chapterNum: 1, section: 'A', marks: 1, kind: 'MCQ', question: 'To convert Gross Domestic Product at Market Price (GDP_MP) into Net National Product at Factor Cost (NNP_FC), we compute:', options: ['GDP_MP + Depreciation + NIT − NFIA', 'GDP_MP − Depreciation − NIT + NFIA', 'GDP_MP − Depreciation + NIT + NFIA', 'GDP_MP + Depreciation − NIT + NFIA'], correct: 1, explanation: 'Gross − Dep = Net; MP − NIT = FC; Domestic + NFIA = National.' },
  { id: 'mm-3', book: 'macro', chapterNum: 2, section: 'A', marks: 1, kind: 'MCQ', question: 'Which of the following is NOT included in M1 measure of Money Supply?', options: ['Currency notes and coins held by the public', 'Net demand deposits held by commercial banks', 'Other deposits with the RBI', 'Cash reserves held by commercial banks with themselves'], correct: 3, explanation: 'M1 covers money held by the public, not inter-bank or vault reserves held by commercial banks.' },
  { id: 'mm-4', book: 'macro', chapterNum: 2, section: 'A', marks: 1, kind: 'Numerical', question: 'If Legal Reserve Ratio (LRR) is 10% and initial deposit is ₹500 crore, total credit (loans) created by the banking system will be:', options: ['₹5,000 crore', '₹4,500 crore', '₹500 crore', '₹50 crore'], correct: 1, explanation: 'Total Deposits = 500 × (1/0.10) = ₹5,000 cr; Total Credit Created = 5,000 − 500 = ₹4,500 cr.' },
  { id: 'mm-5', book: 'macro', chapterNum: 3, section: 'A', marks: 1, kind: 'AR', question: 'Assertion (A): Value of Average Propensity to Save (APS) can be negative.\nReason (R): At low income levels below break-even, consumption exceeds income.', options: ['Both (A) and (R) are true, and (R) is the correct explanation of (A).', 'Both (A) and (R) are true, but (R) is not the correct explanation of (A).', '(A) is true, but (R) is false.', '(A) is false, but (R) is true.'], correct: 0, explanation: 'When C > Y, Saving S = Y − C is negative (dissaving), making APS = S/Y negative.' },
  { id: 'mm-6', book: 'macro', chapterNum: 3, section: 'A', marks: 1, kind: 'Numerical', question: 'If MPS = 0.20, what is the value of the Investment Multiplier (k)?', options: ['2', '4', '5', '8'], correct: 2, explanation: 'k = 1 / MPS = 1 / 0.20 = 5.' },
  { id: 'mm-7', book: 'macro', chapterNum: 4, section: 'A', marks: 1, kind: 'MCQ', question: 'Which of the following is a Capital Receipt for the Union Government?', options: ['Goods and Services Tax collection', 'Dividends from public sector banks', 'Recovery of loans granted to State Governments', 'Income tax surcharge'], correct: 2, explanation: 'Recovery of loans reduces government financial assets, qualifying as a non-debt capital receipt.' },
  { id: 'mm-8', book: 'macro', chapterNum: 4, section: 'A', marks: 1, kind: 'Numerical', question: 'If Fiscal Deficit is ₹620 crore and Interest Payments are ₹180 crore, Primary Deficit equals:', options: ['₹800 crore', '₹440 crore', '₹180 crore', '₹620 crore'], correct: 1, explanation: 'Primary Deficit = Fiscal Deficit − Interest Payments = 620 − 180 = ₹440 crore.' },
  { id: 'mm-9', book: 'macro', chapterNum: 5, section: 'A', marks: 1, kind: 'MCQ', question: 'Export of software services by an Indian IT company to a US client is recorded in BOP as:', options: ['Debit in Capital Account', 'Credit in Current Account (Invisible item)', 'Debit in Balance of Trade', 'Accommodating item'], correct: 1, explanation: 'Software is a service (invisible), and exporting it brings foreign exchange inflow (Credit).' },
  { id: 'mm-10', book: 'macro', chapterNum: 5, section: 'A', marks: 1, kind: 'AR', question: 'Assertion (A): Accommodating items are called "above the line" items in BOP.\nReason (R): They are undertaken solely to correct a BOP surplus or deficit.', options: ['Both (A) and (R) are true, and (R) is the correct explanation of (A).', 'Both (A) and (R) are true, but (R) is not the correct explanation of (A).', '(A) is true, but (R) is false.', '(A) is false, but (R) is true.'], correct: 3, explanation: 'Assertion is false because Autonomous items are "above the line" while Accommodating items are "below the line". Reason is true.' },

  // Section B: 2 x 3 = 6M
  { id: 'mm-11', book: 'macro', chapterNum: 1, section: 'B', marks: 3, kind: 'Numerical', question: 'Calculate Net Domestic Product at Factor Cost (NDP_FC): GDP_MP = ₹2,500 cr, Depreciation = ₹200 cr, Indirect Taxes = ₹150 cr, Subsidies = ₹40 cr.', markingPoints: ['NIT = Indirect Taxes − Subsidies = 150 − 40 = ₹110 cr (1m)', 'NDP_FC = GDP_MP − Depreciation − NIT (1m)', 'NDP_FC = 2,500 − 200 − 110 = ₹2,190 crore (1m)'] },
  { id: 'mm-12', book: 'macro', chapterNum: 5, section: 'B', marks: 3, kind: 'Subjective', question: 'Distinguish between Balance of Trade and Current Account Balance of BOP.', markingPoints: ['BOT covers only visible goods (X_goods − M_goods), whereas Current Account covers goods PLUS services, factor income, and unilateral transfers (1.5m)', 'BOT can show a deficit even while Current Account is in surplus due to net invisible inflows (1.5m)'] },

  // Section C: 3 x 4 = 12M
  { id: 'mm-13', book: 'macro', chapterNum: 2, section: 'C', marks: 4, kind: 'Subjective', question: 'Explain how the Reserve Bank of India uses (a) Open Market Operations and (b) Margin Requirements to curb inflation.', markingPoints: ['OMO (2m): RBI sells government securities in the open market to commercial banks/public, absorbing excess cash reserves and lowering credit capacity.', 'Margin Requirements (2m): RBI increases the margin (collateral minus loan percentage), shrinking maximum loan sanctioned against pledged securities and curbing speculative demand.'] },
  { id: 'mm-14', book: 'macro', chapterNum: 4, section: 'C', marks: 4, kind: 'Subjective', question: 'Classify with reasons as Revenue or Capital: (i) Subsidies given on LPG, (ii) Repayment of foreign loan, (iii) Borrowing from public, (iv) Corporation tax.', markingPoints: ['(i) Revenue Expenditure — no asset created/liability reduced (1m)', '(ii) Capital Expenditure — reduces government debt liability (1m)', '(iii) Capital Receipt — creates repayment liability (1m)', '(iv) Revenue Receipt — neither creates liability nor reduces asset (1m)'] },
  { id: 'mm-15', book: 'macro', chapterNum: 3, section: 'C', marks: 4, kind: 'Numerical', question: 'If Consumption function C = 80 + 0.75Y and Autonomous Investment I = ₹120 crore, find: (a) Equilibrium Income Y*, and (b) Saving at equilibrium.', markingPoints: ['At equilibrium, Y = C + I ⇒ Y = 80 + 0.75Y + 120 (1m)', '0.25Y = 200 ⇒ Y* = ₹800 crore (2m)', 'Saving S = −80 + 0.25(800) = ₹120 crore (= Investment) (1m)'] },

  // Section D: 2 x 6 = 12M
  { id: 'mm-16', book: 'macro', chapterNum: 3, section: 'D', marks: 6, kind: 'Subjective', question: 'Explain the working of the Investment Multiplier with a numerical example assuming MPC = 0.75 and ΔI = ₹100 crore.', markingPoints: ['Define Multiplier k = ΔY/ΔI = 1/(1−MPC) (1.5m)', 'Show k = 1 / 0.25 = 4 (1m)', 'Schedule: Round 1 ΔY=100, ΔC=75, ΔS=25; Round 2 ΔY=75, ΔC=56.25; converging to Total ΔY = ₹400 cr (2.5m)', 'Conclusion linking higher MPC to larger k (1m)'] },
  { id: 'mm-17', book: 'macro', chapterNum: 1, section: 'D', marks: 6, kind: 'Subjective', question: 'Explain any four limitations of using Real GDP as an index of economic welfare.', markingPoints: ['1. Unequal Distribution of Income (1.5m)', '2. Composition of Output (e.g., war goods vs food/health) (1.5m)', '3. Non-Monetary Exchanges omitted from GDP (1.5m)', '4. Externalities (pollution vs public parks) not adjusted in GDP (1.5m)'] },
];
