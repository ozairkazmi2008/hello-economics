import {
  GlossaryItem,
  SolvedNumericalItem,
  SubjectiveQuestion,
  UnderstandFromZeroTopic,
} from '../../types/textbook';

export interface Ch4FormulaItem {
  title: string;
  formula: string;
  note: string;
}

export const CH4_FORMULAS: Ch4FormulaItem[] = [
  {
    title: 'Balance of Trade (BOT)',
    formula: 'BOT = Value of Exports of Goods − Value of Imports of Goods',
    note: 'Includes ONLY visible items (merchandise). Also called Merchandise Trade Balance.',
  },
  {
    title: 'Balance on Current Account',
    formula: 'Current Account Balance = BOT + Net Invisibles (Net Services + Net Factor Income + Net Unilateral Transfers)',
    note: 'Shows net balance of trade in goods, services, factor income, and current transfers.',
  },
  {
    title: 'Balance on Capital Account',
    formula: 'Capital Account Balance = Capital Inflows (Credits) − Capital Outflows (Debits)',
    note: 'Covers Foreign Investment (FDI & FPI), External Borrowings/Loans, and Banking Capital.',
  },
  {
    title: 'Overall Balance of Payments (Autonomous)',
    formula: 'Overall BOP = Current Account Balance + Capital Account Balance + Errors & Omissions',
    note: 'In accounting (double-entry), Total Credits = Total Debits after accommodating official reserve transactions.',
  },
  {
    title: 'Change in Official Forex Reserves',
    formula: 'Δ Official Reserves = − (Current Account Balance + Capital Account Balance + Errors & Omissions)',
    note: 'A BOP surplus increases official forex reserves; a BOP deficit reduces official forex reserves.',
  },
  {
    title: 'Currency Conversion (Direct Quote: ₹ per $)',
    formula: 'Amount in ₹ = Amount in $ × Exchange Rate (₹/$)  |  Amount in $ = Amount in ₹ ÷ Exchange Rate (₹/$)',
    note: 'If $1 = ₹84, then $500 = ₹42,000, and ₹8,400 = $100.',
  },
  {
    title: 'Percentage Depreciation / Appreciation of Rupee',
    formula: '% Change in Exchange Rate = [(New Rate − Old Rate) ÷ Old Rate] × 100',
    note: 'If rate rises from ₹80/$ to ₹88/$, Rupee depreciates by 10% (more ₹ needed for $1).',
  },
];

export const CH4_NUMERICALS: SolvedNumericalItem[] = [
  {
    id: 'ch4-num-1',
    title: 'Balance of Trade & Current Account Balance',
    category: 'BOP Accounts',
    question:
      'In a financial year, India exported goods worth ₹4,500 crore and imported goods worth ₹5,800 crore. Net invisible exports stood at ₹1,900 crore. Calculate (a) Balance of Trade and (b) Current Account Balance.',
    given: 'Exports of goods = ₹4,500 cr; Imports of goods = ₹5,800 cr; Net invisibles = +₹1,900 cr',
    required: 'Balance of Trade (BOT) and Current Account Balance',
    formula: 'BOT = Exports of Goods − Imports of Goods; Current Account Balance = BOT + Net Invisibles',
    steps: [
      'Step 1: BOT = 4,500 − 5,800 = −₹1,300 crore (Trade Deficit).',
      'Step 2: Current Account Balance = −1,300 + 1,900 = +₹600 crore (Current Account Surplus).',
    ],
    answer: 'BOT = −₹1,300 crore (Deficit); Current Account Balance = +₹600 crore (Surplus)',
  },
  {
    id: 'ch4-num-2',
    title: 'Finding Missing Imports from BOT',
    category: 'BOP Accounts',
    question:
      'If a country’s Balance of Trade shows a deficit of ₹2,400 crore and the value of imports of goods is ₹9,000 crore, find the value of exports of goods.',
    given: 'BOT = −₹2,400 cr (deficit); Imports of goods = ₹9,000 cr',
    required: 'Value of Exports of goods',
    formula: 'BOT = Exports − Imports',
    steps: [
      'Step 1: Substitute values: −2,400 = Exports − 9,000',
      'Step 2: Exports = 9,000 − 2,400 = ₹6,600 crore',
    ],
    answer: 'Exports of goods = ₹6,600 crore',
  },
  {
    id: 'ch4-num-3',
    title: 'Current Account Balance from Detailed Transactions',
    category: 'BOP Accounts',
    question:
      'Calculate Current Account Balance from the following data (in ₹ crore): Exports of visible goods = 3,200; Imports of visible goods = 4,000; Software services exported = 1,400; Shipping services imported = 500; Remittances received from NRIs = 600; Gifts sent abroad = 200.',
    given:
      'Visible Exports = 3,200; Visible Imports = 4,000; Service Exports = 1,400; Service Imports = 500; Transfer Receipts = 600; Transfer Payments = 200',
    required: 'Balance of Trade and Current Account Balance',
    formula: 'Current Account = (Visible X − Visible M) + (Service X − Service M) + (Transfer Receipts − Transfer Payments)',
    steps: [
      'Step 1: Balance of Trade = 3,200 − 4,000 = −₹800 crore.',
      'Step 2: Net Services = 1,400 − 500 = +₹900 crore.',
      'Step 3: Net Unilateral Transfers = 600 − 200 = +₹400 crore.',
      'Step 4: Current Account Balance = −800 + 900 + 400 = +₹500 crore.',
    ],
    answer: 'Current Account Balance = +₹500 crore (Surplus)',
  },
  {
    id: 'ch4-num-4',
    title: 'Capital Account & Overall BOP Balance',
    category: 'BOP Accounts',
    question:
      'From the following data (in $ million), compute Capital Account Balance and Overall BOP Balance: Current Account Deficit = $1,800 million; Foreign Direct Investment inflows = $1,500 million; Indian investment abroad = $400 million; External Commercial Borrowings received = $950 million; Loan repayments abroad = $300 million.',
    given:
      'Current Account = −$1,800M; FDI Inflow = +1,500; Outward Investment = −400; Borrowings = +950; Loan Repayment = −300',
    required: 'Capital Account Balance and Overall BOP Balance',
    formula: 'Capital Account = Total Capital Credits − Total Capital Debits; Overall BOP = Current + Capital',
    steps: [
      'Step 1: Capital Credits = 1,500 + 950 = $2,450 million.',
      'Step 2: Capital Debits = 400 + 300 = $700 million.',
      'Step 3: Capital Account Balance = 2,450 − 700 = +$1,750 million (Surplus).',
      'Step 4: Overall BOP = −1,800 + 1,750 = −$50 million (Deficit, met by drawing down $50 million of RBI forex reserves).',
    ],
    answer: 'Capital Account = +$1,750 million; Overall BOP = −$50 million (Deficit)',
  },
  {
    id: 'ch4-num-5',
    title: 'Foreign Exchange Import Cost & Currency Depreciation',
    category: 'Foreign Exchange',
    question:
      'An Indian importer buys machinery worth $10,000 from the USA when the exchange rate is $1 = ₹80. Before payment is made, the Indian Rupee depreciates to $1 = ₹86. Calculate the extra rupee cost borne by the importer and percentage change in the exchange rate.',
    given: 'Import value = $10,000; Old Rate = ₹80/$; New Rate = ₹86/$',
    required: 'Extra cost in ₹ and % change in exchange rate',
    formula: 'Rupee Cost = USD × Rate; % Change = [(New − Old) ÷ Old] × 100',
    steps: [
      'Step 1: Cost at Old Rate = 10,000 × 80 = ₹8,00,000.',
      'Step 2: Cost at New Rate = 10,000 × 86 = ₹8,60,000.',
      'Step 3: Extra cost = ₹8,60,000 − ₹8,00,000 = ₹60,000.',
      'Step 4: % increase in $/₹ rate = [(86 − 80) ÷ 80] × 100 = 7.5% depreciation of Rupee.',
    ],
    answer: 'Extra cost = ₹60,000; Rupee depreciated by 7.5%',
  },
  {
    id: 'ch4-num-6',
    title: 'Effect of Rupee Appreciation on Indian Exporters',
    category: 'Foreign Exchange',
    question:
      'An Indian garment exporter sells a shipment in the US for $5,000. Compare the exporter’s rupee earnings if the exchange rate appreciates from $1 = ₹85 to $1 = ₹80.',
    given: 'Export receipt = $5,000; Initial Rate = ₹85/$; New Rate = ₹80/$',
    required: 'Difference in exporter earnings in ₹',
    formula: 'Rupee Earnings = Dollar Receipt × Exchange Rate (₹/$)',
    steps: [
      'Step 1: Earnings at ₹85/$ = 5,000 × 85 = ₹4,25,000.',
      'Step 2: Earnings at ₹80/$ = 5,000 × 80 = ₹4,00,000.',
      'Step 3: Loss in rupee revenue = ₹4,25,000 − ₹4,00,000 = ₹25,000.',
    ],
    answer: 'Rupee earnings fall by ₹25,000 (from ₹4,25,000 to ₹4,00,000) because appreciation discourages exports.',
  },
  {
    id: 'ch4-num-7',
    title: 'Equilibrium Exchange Rate from Demand & Supply Equations',
    category: 'Foreign Exchange',
    question:
      'Suppose demand for US Dollars is given by Qd = 500 − 4R and supply of US Dollars is Qs = 100 + R, where R is the exchange rate in ₹ per $. Find the equilibrium exchange rate and equilibrium quantity of Dollars.',
    given: 'Qd = 500 − 4R; Qs = 100 + R',
    required: 'Equilibrium Rate (R*) and Equilibrium Quantity (Q*)',
    formula: 'At equilibrium, Demand for Forex (Qd) = Supply of Forex (Qs)',
    steps: [
      'Step 1: Set Qd = Qs → 500 − 4R = 100 + R',
      'Step 2: 500 − 100 = 4R + R → 400 = 5R → R = ₹80 per Dollar.',
      'Step 3: Substitute R = 80 into Qs: Q* = 100 + 80 = 180 million Dollars.',
    ],
    answer: 'Equilibrium Exchange Rate = ₹80/$; Equilibrium Quantity = $180 million',
  },
];

export const CH4_UNDERSTAND_FROM_ZERO: UnderstandFromZeroTopic[] = [
  {
    id: 'ufz-ch4-1',
    title: 'How Can BOP Always Balance if Countries Face a BOP Deficit?',
    simpleEnglish:
      'People often get confused: news headlines talk about a "BOP deficit", yet textbooks say "BOP always balances". Both are true! Regular trade and investment transactions (autonomous items) may leave a shortage. To settle that shortage, the central bank (RBI) steps in using its foreign exchange reserves (accommodating items), making total receipts equal total payments on paper.',
    dailyLifeExample:
      'Imagine your monthly income is ₹40,000 and your shopping/bills are ₹45,000. You have a ₹5,000 deficit. To pay the shopkeepers, you withdraw ₹5,000 from your personal savings piggy bank. Now total cash arranged (₹40,000 + ₹5,000 = ₹45,000) equals total spending (₹45,000).',
    ncertDefinition:
      'In accounting sense (double-entry bookkeeping), the Balance of Payments always balances because every credit has an equal debit, and any surplus or deficit in autonomous transactions is offset by accommodating transactions (official reserve changes).',
    stepByStep: [
      'Step 1: Total all autonomous receipts (exports, FDI inflows, foreign loans) — Credits (+).',
      'Step 2: Total all autonomous payments (imports, outward investment, loan repayments) — Debits (−).',
      'Step 3: If Credits < Debits, there is an Autonomous BOP Deficit.',
      'Step 4: RBI supplies foreign currency from Official Reserves (recorded as a Credit/inflow entry in the Capital/Official Reserve account) to close the gap.',
      'Step 5: Result: Total Credits = Total Debits in the final accounting statement.',
    ],
    howCbseAsks:
      '"Balance of Payments always balances in the accounting sense, yet we talk about BOP deficit or surplus." Explain this statement. (3–4 Marks)',
    examReadyAnswer:
      'In the accounting sense, BOP is prepared on double-entry bookkeeping principles where every transaction has an equal credit and debit, so Total Credits always equal Total Debits. However, economically, BOP surplus or deficit refers only to autonomous transactions ("above the line"). When autonomous receipts fall short of autonomous payments, an economic BOP deficit arises, which is settled by accommodating transactions ("below the line") such as drawing down official forex reserves by the RBI.',
  },
  {
    id: 'ufz-ch4-2',
    title: 'Current Account vs. Capital Account — The Asset/Liability Rule',
    simpleEnglish:
      'Ask one simple question to classify any international transaction: "Does this create a future repayment obligation or change ownership of an asset?" If NO (it is one-time consumption, service, salary, or free gift), it goes to Current Account. If YES (buying land/company, shares, or taking/giving a loan), it goes to Capital Account.',
    dailyLifeExample:
      'Buying groceries or paying tuition fees abroad is Current Account (transaction finishes immediately). Buying a house in London or taking a 5-year bank loan from Japan is Capital Account (it changes your assets or liabilities for the future).',
    ncertDefinition:
      'The Current Account records exports and imports of goods and services and unilateral transfers, whereas the Capital Account records all international transactions of assets and liabilities such as foreign investment and external borrowings.',
    stepByStep: [
      'Step 1: Identify the transaction between a resident and a non-resident.',
      'Step 2: Check if it involves goods (Visible), services (Invisible), factor income, or unilateral transfers → Current Account.',
      'Step 3: Check if it involves FDI, portfolio shares/bonds, or loans/borrowings → Capital Account.',
      'Step 4: Determine Credit (+) if foreign exchange flows INTO India, and Debit (−) if foreign exchange flows OUT of India.',
    ],
    howCbseAsks:
      'Classify the following into Current Account and Capital Account with reasons (e.g., Export of IT services, Purchase of shares in US company, Remittances from UK, External borrowings). (3–4 Marks)',
    examReadyAnswer:
      'Transactions that do not alter the country’s international assets or liabilities (trade in goods, services, factor income, unilateral transfers) are recorded in the Current Account. Transactions that alter international assets or liabilities (FDI, portfolio investment, loans and borrowings) are recorded in the Capital Account.',
  },
  {
    id: 'ufz-ch4-3',
    title: 'Currency Depreciation vs. Appreciation (Why Depreciation Boosts Exports)',
    simpleEnglish:
      'Depreciation means our Rupee becomes weaker compared to the US Dollar: earlier $1 cost ₹80, now $1 costs ₹85. That means an American holding $1 can now buy ₹85 worth of Indian goods instead of ₹80 worth! Indian goods become cheaper for foreigners, so Indian exports rise. Meanwhile, foreign goods become costlier for Indians, so imports fall.',
    dailyLifeExample:
      'Suppose an Indian handicraft costs ₹850. At ₹85/$, an American pays $10. If the Rupee was stronger (appreciation) at ₹50/$, the same ₹850 craft would cost the American $17 — much more expensive! Thus weaker Rupee (depreciation) helps exporters, while stronger Rupee (appreciation) helps importers and students studying abroad.',
    ncertDefinition:
      'Depreciation of domestic currency is a fall in the value of domestic currency in terms of foreign currency due to market forces of demand and supply under a flexible exchange rate system. Appreciation is a rise in the value of domestic currency in terms of foreign currency due to market forces.',
    stepByStep: [
      'Step 1: Compare old and new ₹/$ rates. Higher ₹ per $ (e.g., ₹80 → ₹86) = Rupee Depreciation.',
      'Step 2: Lower ₹ per $ (e.g., ₹85 → ₹80) = Rupee Appreciation.',
      'Step 3: With Depreciation, foreigners get more ₹ per $, making Indian exports cheaper → Exports increase.',
      'Step 4: With Depreciation, Indians pay more ₹ per $, making imports costlier → Imports decrease.',
    ],
    howCbseAsks:
      'How does depreciation of domestic currency affect exports and imports of a country? Explain with an example. (3–4 Marks)',
    examReadyAnswer:
      'Depreciation of domestic currency (say, ₹/$ rising from ₹80 to ₹85) lowers the foreign-currency price of domestic goods, increasing exports. Simultaneously, it raises the rupee cost of foreign goods, reducing imports. Thus, depreciation generally improves the Balance of Trade.',
  },
  {
    id: 'ufz-ch4-4',
    title: 'Why Demand Curve for Foreign Exchange Slopes Downward',
    simpleEnglish:
      'When the price of a US Dollar rises from ₹75 to ₹90, everything priced in Dollars (iPhones, US college tuition, foreign holidays, foreign machinery) becomes more expensive in Rupees. Naturally, Indians buy fewer Dollars. So higher exchange rate = lower demand for Dollars. That inverse link makes the demand curve slope downward.',
    dailyLifeExample:
      'If a US holiday costs $2,000: at ₹75/$, it costs ₹1,50,000 (many families travel). At ₹95/$, the same trip costs ₹1,90,000 (many families cancel or postpone). Thus fewer Dollars are demanded.',
    ncertDefinition:
      'There is an inverse relationship between the foreign exchange rate and the quantity of foreign exchange demanded, ceteris paribus, causing the demand curve for foreign exchange to slope downward from left to right.',
    stepByStep: [
      'Step 1: Assume the exchange rate rises (₹/$ increases).',
      'Step 2: Imports become costlier in Rupees → import demand drops.',
      'Step 3: Foreign tourism, education abroad, and foreign asset purchases become costlier → fewer people convert ₹ to $.',
      'Step 4: Total quantity of foreign exchange demanded falls → downward-sloping curve.',
    ],
    howCbseAsks:
      'Explain why there is an inverse relationship between price of foreign currency and its demand. Draw the demand curve. (3–4 Marks)',
    examReadyAnswer:
      'A rise in the exchange rate makes foreign goods, foreign travel, and foreign investments costlier in domestic currency terms. As a result, residents reduce imports and overseas spending, reducing the quantity demanded of foreign exchange. Hence, the demand curve slopes downward.',
  },
  {
    id: 'ufz-ch4-5',
    title: 'Depreciation vs. Devaluation — Same Direction, Different Mechanism',
    simpleEnglish:
      'Both mean the domestic currency loses value against foreign currency (say ₹80/$ becomes ₹85/$). The difference is WHO causes it: Depreciation happens automatically in the free market when Dollar demand rises or supply falls (Flexible system). Devaluation is an official announcement/order by the Government or Central Bank under a Fixed Exchange Rate system.',
    dailyLifeExample:
      'Depreciation is like onion prices rising naturally in a vegetable market due to shortage. Devaluation is like the government officially revising the fixed MRP of rationed sugar upward.',
    ncertDefinition:
      'Depreciation refers to a fall in the market price of domestic currency caused by market forces of demand and supply under a flexible exchange rate system. Devaluation refers to a deliberate reduction in the external value of domestic currency by the government under a fixed exchange rate system.',
    stepByStep: [
      'Step 1: Check the exchange rate regime.',
      'Step 2: Flexible (market-driven) fall in currency value = Depreciation.',
      'Step 3: Fixed (government-ordered) fall in currency value = Devaluation.',
      'Step 4: Similarly, market-driven rise = Appreciation; government-ordered rise = Revaluation.',
    ],
    howCbseAsks:
      'Distinguish between Depreciation and Devaluation of domestic currency. (3 Marks)',
    examReadyAnswer:
      'Depreciation occurs due to market forces of demand and supply under a flexible exchange rate regime without government order. Devaluation is a deliberate official lowering of the domestic currency’s value by the government/monetary authority under a fixed exchange rate regime. Both make exports cheaper and imports costlier.',
  },
  {
    id: 'ufz-ch4-6',
    title: 'Managed Floating Exchange Rate (Hybrid System)',
    simpleEnglish:
      'In the real world today, India does not freeze the Rupee forever (pure fixed), nor does it ignore wild crashes (pure flexible). Instead, the Rupee moves freely according to demand and supply every day, BUT if it rises or crashes too sharply, the RBI enters the forex market to buy or sell Dollars and stabilize the rate.',
    dailyLifeExample:
      'Think of a river flowing naturally (market forces), with floodgates on the banks (RBI intervention) that open or close only when the water rises too high or drops too low.',
    ncertDefinition:
      'Managed floating exchange rate system (also called dirty floating) is a hybrid system wherein the exchange rate is determined by market forces of demand and supply, while the central bank intervenes by buying or selling foreign exchange to moderate extreme fluctuations.',
    stepByStep: [
      'Step 1: Market demand & supply set the daily exchange rate.',
      'Step 2: If Dollar rises too sharply (Rupee crashes), RBI sells US Dollars from its reserves to increase Dollar supply and cool down the rate.',
      'Step 3: If Dollar falls too sharply (Rupee appreciates excessively, hurting exporters), RBI buys US Dollars to increase Dollar demand and prevent sharp appreciation.',
    ],
    howCbseAsks:
      'Explain the Managed Floating Exchange Rate system. How does the Central Bank intervene in it? (3–4 Marks)',
    examReadyAnswer:
      'Managed floating combines features of flexible and fixed exchange rate systems. Normally, market demand and supply determine the exchange rate, but the central bank intervenes whenever needed—selling foreign currency to curb excessive depreciation and buying foreign currency to prevent excessive appreciation.',
  },
];

export const CH4_GLOSSARY: GlossaryItem[] = [
  {
    term: 'Accommodating Items',
    definition: 'BOP transactions undertaken by monetary authorities specifically to bridge a surplus or deficit in autonomous items.',
    simpleExplanation: 'Rescue entries ("below the line"), like RBI using forex reserves, done to balance the BOP account.',
    example: 'RBI selling $2 billion from its foreign exchange reserves to cover a BOP deficit.',
    examWording: 'Accommodating items are compensating capital transactions undertaken by the central bank to settle imbalances arising from autonomous transactions.',
  },
  {
    term: 'Appreciation of Domestic Currency',
    definition: 'A rise in the value of domestic currency in terms of foreign currency driven by market forces of demand and supply.',
    simpleExplanation: 'Fewer Rupees are needed to buy $1 (e.g., $1 falls from ₹84 to ₹80). Domestic currency becomes stronger.',
    example: 'Rupee appreciating from ₹85/$ to ₹81/$ due to strong foreign investment inflows into India.',
    examWording: 'Currency appreciation occurs under a flexible exchange rate regime when market demand for foreign currency falls or supply increases, lowering the exchange rate.',
  },
  {
    term: 'Autonomous Items',
    definition: 'International economic transactions undertaken for profit or independent economic motives, irrespective of the BOP position.',
    simpleExplanation: 'Normal trade and investment transactions ("above the line") that decide whether BOP is in surplus or deficit.',
    example: 'Reliance exporting petrochemicals or Tata Motors acquiring an overseas plant.',
    examWording: 'Autonomous items refer to those BOP transactions that take place independently of the state of BOP, primarily for economic/profit motives.',
  },
  {
    term: 'Balance of Payments (BOP)',
    definition: 'A systematic accounting statement of all economic transactions between residents of a country and the rest of the world during a given period of time.',
    simpleExplanation: 'An annual international passbook recording all money coming into India (credits) and going out of India (debits).',
    example: 'India’s BOP statement for FY 2025–26 prepared by the RBI.',
    examWording: 'Balance of Payments is a systematic record of all economic transactions between residents of the reporting country and non-residents during a fiscal year.',
  },
  {
    term: 'Balance of Trade (BOT)',
    definition: 'The difference between the value of exports and imports of visible (merchandise) goods of a country during a given period.',
    simpleExplanation: 'Exports of physical goods minus imports of physical goods. Does not include services or capital.',
    example: 'If goods exports = ₹500 cr and goods imports = ₹650 cr, BOT = −₹150 cr (Trade Deficit).',
    examWording: 'Balance of Trade equals the value of exports of physical goods minus the value of imports of physical goods; it is a narrower concept than BOP.',
  },
  {
    term: 'BOP Deficit',
    definition: 'A situation where autonomous foreign exchange payments (debits) exceed autonomous foreign exchange receipts (credits).',
    simpleExplanation: 'More foreign currency is flowing out through normal trade and investment than flowing in.',
    example: 'Autonomous receipts = $100B, autonomous payments = $112B → BOP deficit of $12B.',
    examWording: 'BOP deficit arises when total autonomous inflows fall short of total autonomous outflows, requiring reduction in official forex reserves.',
  },
  {
    term: 'BOP Surplus',
    definition: 'A situation where autonomous foreign exchange receipts (credits) exceed autonomous foreign exchange payments (debits).',
    simpleExplanation: 'More foreign currency flows into the country from normal transactions than flows out.',
    example: 'Autonomous receipts = $120B, autonomous payments = $110B → BOP surplus of $10B.',
    examWording: 'BOP surplus occurs when autonomous receipts exceed autonomous payments, leading to an addition to official foreign exchange reserves.',
  },
  {
    term: 'Capital Account',
    definition: 'The BOP account that records all international transactions that cause a change in the assets or liabilities of residents of a country or its government.',
    simpleExplanation: 'Records cross-border loans, investments (FDI/FPI), and banking capital.',
    example: 'Japanese firm investing ₹2,000 crore in an Indian automobile factory (Credit).',
    examWording: 'The Capital Account records capital transfers, foreign investments, and external borrowings/loans that alter a nation’s external asset-liability position.',
  },
  {
    term: 'Closed Economy',
    definition: 'An economy that has no economic transactions (trade, factor income, or capital flows) with the rest of the world.',
    simpleExplanation: 'A self-contained economy with zero exports, zero imports, and zero foreign investment.',
    example: 'A purely theoretical isolated island economy without international shipping or banking links.',
    examWording: 'A closed economy is one in which neither exports nor imports take place, so GDP equals GNP.',
  },
  {
    term: 'Current Account',
    definition: 'The BOP account that records exports and imports of goods, services, factor income, and unilateral transfers.',
    simpleExplanation: 'Records everyday trade in goods/services, interest/profits, and one-way gifts/remittances.',
    example: 'Export of Indian IT services to the US (Credit) and import of crude oil (Debit).',
    examWording: 'Current Account records transactions in goods, services, primary income, and current transfers that do not create future repayment liabilities.',
  },
  {
    term: 'Depreciation of Domestic Currency',
    definition: 'A fall in the market value of domestic currency in terms of foreign currency under a flexible exchange rate system.',
    simpleExplanation: 'More Rupees are required to buy $1 (e.g., $1 rises from ₹80 to ₹86). Rupee gets weaker.',
    example: 'Rise in crude oil prices increasing Dollar demand, pushing ₹/$ from 82 to 85.',
    examWording: 'Currency depreciation is a market-driven fall in the external value of domestic currency, making exports cheaper and imports costlier.',
  },
  {
    term: 'Devaluation',
    definition: 'Deliberate downward adjustment in the official exchange rate of domestic currency by the government or central bank under a fixed exchange rate regime.',
    simpleExplanation: 'Government officially announces that domestic currency is now worth less against foreign currency.',
    example: 'India officially devaluing the Rupee in 1966 and 1991 to boost exports.',
    examWording: 'Devaluation is an official reduction in the value of domestic currency relative to foreign currency under a fixed exchange rate system.',
  },
  {
    term: 'Equilibrium Exchange Rate',
    definition: 'The exchange rate at which the quantity of foreign exchange demanded equals the quantity of foreign exchange supplied.',
    simpleExplanation: 'The stable market price of $1 in Rupees where Dollar buyers and Dollar sellers balance out.',
    example: 'If at ₹83/$, demand for USD equals supply of USD ($50B), then ₹83/$ is the equilibrium rate.',
    examWording: 'Equilibrium exchange rate is determined at the intersection of the downward-sloping demand curve and upward-sloping supply curve of foreign exchange.',
  },
  {
    term: 'Fixed Exchange Rate System',
    definition: 'An exchange rate system in which the rate is officially fixed and maintained by the government or central bank.',
    simpleExplanation: 'Government decides the price of $1 and buys/sells reserves to keep it locked at that price.',
    example: 'Bretton Woods par value system (1944–1971) or currency pegs.',
    examWording: 'Under a fixed exchange rate system, the monetary authority fixes the exchange rate and intervenes in the forex market to maintain stability.',
  },
  {
    term: 'Flexible Exchange Rate System',
    definition: 'An exchange rate system in which the exchange rate is determined solely by market forces of demand and supply without government intervention.',
    simpleExplanation: 'The price of Dollar floats freely every day based on buyers and sellers.',
    example: 'Pure floating exchange rate between USD and Euro.',
    examWording: 'Under a flexible (floating) exchange rate system, the exchange rate adjusts automatically to clear excess demand or supply in the forex market.',
  },
  {
    term: 'Foreign Direct Investment (FDI)',
    definition: 'Investment by a foreign entity in physical assets or controlling ownership of an enterprise in the domestic country.',
    simpleExplanation: 'Foreign company setting up a factory, office, or buying controlling stake in India.',
    example: 'Samsung setting up a mobile manufacturing plant in Noida, India (Capital Account Credit).',
    examWording: 'FDI involves long-term cross-border investment that confers lasting management control and is recorded as a credit in the Capital Account.',
  },
  {
    term: 'Foreign Exchange Rate',
    definition: 'The price of one currency expressed in terms of another currency.',
    simpleExplanation: 'How many Indian Rupees are needed to buy 1 unit of foreign currency (like $1 = ₹84).',
    example: 'Exchange rate of ₹84 per US Dollar.',
    examWording: 'Foreign exchange rate is the rate at which one unit of foreign currency is exchanged for units of domestic currency.',
  },
  {
    term: 'Managed Floating Exchange Rate',
    definition: 'A hybrid exchange rate system where market forces determine the rate, while the central bank intervenes periodically to prevent sharp volatility.',
    simpleExplanation: 'Mostly market-driven, but RBI steps in to smooth wild ups and downs ("dirty floating").',
    example: 'India’s current exchange rate framework managed by the Reserve Bank of India.',
    examWording: 'Managed floating is a blend of flexible and fixed exchange rate systems wherein the central bank buys or sells forex to stabilize extreme fluctuations.',
  },
  {
    term: 'Open Economy',
    definition: 'An economy that interacts with the rest of the world through trade in goods and services, financial assets, and factor flows.',
    simpleExplanation: 'An economy that exports, imports, and receives or sends investments across borders.',
    example: 'India exporting IT services and importing crude oil and electronics.',
    examWording: 'An open economy engages in international trade and capital flows with the rest of the world, linking domestic income to net exports.',
  },
  {
    term: 'Portfolio Investment (FPI/FII)',
    definition: 'Cross-border investment in financial securities like shares and bonds without acquiring management control.',
    simpleExplanation: 'Foreign funds buying Indian stock market shares or government bonds for financial returns.',
    example: 'A US mutual fund buying ₹500 crore worth of shares on the NSE.',
    examWording: 'Portfolio investment involves purchase of domestic financial assets by non-residents without direct control over the enterprise.',
  },
  {
    term: 'Revaluation',
    definition: 'Official upward revision in the exchange rate value of domestic currency by the government under a fixed exchange rate system.',
    simpleExplanation: 'Government officially makes the domestic currency stronger against foreign currency.',
    example: 'Monetary authority shifting official peg from ₹80/$ to ₹74/$.',
    examWording: 'Revaluation is a policy-driven increase in the external value of domestic currency within a fixed exchange rate framework.',
  },
  {
    term: 'Unilateral Transfers',
    definition: 'One-sided international receipts or payments without any corresponding quid pro quo (goods or services in return).',
    simpleExplanation: 'Free money transfers across borders such as gifts, grants, donations, and family remittances.',
    example: 'An Indian working in Dubai sending ₹50,000 home to parents in Kerala.',
    examWording: 'Unilateral transfers are unrequited current transfers (gifts, grants, remittances) recorded in the Current Account of BOP.',
  },
];

export const CH4_BOARD_QUESTIONS: SubjectiveQuestion[] = [
  {
    id: 1,
    marks: '1 Mark',
    q: 'Define Balance of Payments.',
    answer:
      'Balance of Payments (BOP) is a systematic accounting statement of all economic transactions between the residents of a country and the rest of the world during a given period of time (usually one financial year).',
  },
  {
    id: 2,
    marks: '1 Mark',
    q: 'State whether "Import of machinery by an Indian firm" is a credit or debit item in BOP, and in which account it is recorded.',
    answer:
      'It is a Debit (−) item because foreign exchange flows out of India, and it is recorded in the Current Account (under visible goods imports).',
  },
  {
    id: 3,
    marks: '1 Mark',
    q: 'Why is Balance of Trade considered a narrower concept than Balance of Payments?',
    answer:
      'Because Balance of Trade (BOT) records only visible goods (exports minus imports of merchandise), whereas Balance of Payments (BOP) records visible goods, invisible services, factor incomes, unilateral transfers, and all capital account transactions.',
  },
  {
    id: 4,
    marks: '2 Marks',
    q: 'Give two examples each of Credit and Debit entries in the Current Account of India’s BOP.',
    answer:
      'Credit entries (forex inflow): (i) Export of software services by Indian IT firms; (ii) Remittances received from Indian workers abroad.\nDebit entries (forex outflow): (i) Import of crude oil by India; (ii) Expenditure by Indian tourists visiting Europe.',
  },
  {
    id: 5,
    marks: '3 Marks',
    q: 'Distinguish between Autonomous and Accommodating items of Balance of Payments.',
    answer:
      '1. Meaning: Autonomous items are independent transactions undertaken for profit/economic motives; accommodating items are undertaken by the central bank to settle BOP surplus or deficit.\n2. Position: Autonomous items are called "above the line" items; accommodating items are called "below the line" items.\n3. Account coverage: Autonomous items appear in both Current and Capital accounts; accommodating items appear only in the Capital/Official Reserve account.',
  },
  {
    id: 6,
    marks: '3 Marks',
    q: 'How does appreciation of Indian Rupee affect India’s exports and imports? Explain.',
    answer:
      'Appreciation of Rupee means fewer Rupees are needed to buy one unit of foreign currency (e.g., ₹85/$ falls to ₹80/$).\n• Effect on Exports: Foreigners get fewer Rupees per Dollar, making Indian goods costlier abroad. Hence, exports tend to fall.\n• Effect on Imports: Indians pay fewer Rupees for imported goods, making imports cheaper. Hence, imports tend to rise.',
  },
  {
    id: 7,
    marks: '4 Marks',
    q: 'Explain four sources of Demand for Foreign Exchange and why the demand curve slopes downward.',
    answer:
      'Four sources of demand for foreign exchange:\n1. Imports of goods and services (e.g., crude oil, machinery).\n2. Foreign travel and tourism by Indian residents.\n3. Higher education and medical treatment abroad.\n4. Purchase of foreign assets (FDI/shares abroad) and repayment of foreign loans.\nDownward slope: When the exchange rate rises (foreign currency becomes costlier in ₹), imports and overseas travel become expensive, reducing the quantity demanded of foreign exchange. This inverse relationship produces a downward-sloping demand curve.',
  },
  {
    id: 8,
    marks: '4 Marks',
    q: 'Distinguish between Current Account and Capital Account of Balance of Payments.',
    answer:
      '1. Nature: Current account records trade in goods, services, factor income, and unilateral transfers; Capital account records transactions in international assets and liabilities.\n2. Asset/Liability impact: Current account does not alter future external assets/liabilities; Capital account alters external assets and liabilities.\n3. Concept type: Current account reflects flow of current income and expenditure; Capital account reflects change in capital stock/claims.\n4. Examples: Crude oil import, IT export, gifts (Current); FDI, FPI, external borrowings (Capital).',
  },
  {
    id: 9,
    marks: '6 Marks',
    q: 'Explain how the Equilibrium Foreign Exchange Rate is determined in a free market with the help of a diagram. How is equilibrium restored when there is excess demand for foreign exchange?',
    answer:
      '1. Market Equilibrium: In a flexible exchange rate system, equilibrium rate (R*) is determined where the downward-sloping Demand curve for forex (DD) intersects the upward-sloping Supply curve of forex (SS).\n2. Excess Demand Situation: Suppose the prevailing rate R1 is below equilibrium R*. At this low rate, foreign goods are cheap so Demand (Qd) > Supply (Qs), creating Excess Demand.\n3. Restoration of Equilibrium: Competition among buyers pushes the exchange rate upward (domestic currency depreciates). As the rate rises from R1 toward R*, quantity demanded falls (contraction along DD) and quantity supplied rises (extension along SS) until Qd = Qs at R*.',
  },
  {
    id: 10,
    marks: '6 Marks',
    q: 'Compare Fixed Exchange Rate System, Flexible Exchange Rate System, and Managed Floating Exchange Rate System.',
    answer:
      '1. Fixed System: Rate is pegged by government/central bank. Eliminates exchange risk and encourages trade stability, but requires large forex reserves and restricts monetary independence. Adjustments occur via Devaluation/Revaluation.\n2. Flexible System: Rate is set purely by market demand and supply. Requires no huge reserves and automatically corrects BOP imbalances, but creates currency volatility and uncertainty. Changes occur via Depreciation/Appreciation.\n3. Managed Floating: Hybrid used by countries like India. Market forces set the rate daily, while RBI intervenes by buying/selling forex to curb excessive volatility.',
  },
];

export const CH4_REVISION_30MIN = {
  keyDefinitions: [
    { term: 'Open Economy', text: 'Economy having trade, service, factor, and capital links with the rest of the world.' },
    { term: 'Balance of Payments (BOP)', text: 'Systematic record of all economic transactions between residents and non-residents during a fiscal year.' },
    { term: 'Balance of Trade (BOT)', text: 'Value of exports of visible goods minus value of imports of visible goods.' },
    { term: 'Foreign Exchange Rate', text: 'Price of one unit of foreign currency expressed in terms of domestic currency (e.g., $1 = ₹84).' },
    { term: 'Managed Floating', text: 'Market-determined exchange rate with periodic RBI intervention to smooth sharp fluctuations.' },
  ],
  mustMemorizeFormulas: [
    'BOT = Exports of Goods − Imports of Goods',
    'Current Account = BOT + Net Services + Net Factor Income + Net Unilateral Transfers',
    'Capital Account = Foreign Investment (FDI + FPI) + Net Borrowings + Banking Capital',
    'Overall BOP Balance = Current Account + Capital Account + Errors & Omissions',
    'At Forex Equilibrium: Demand for Forex (DD) = Supply of Forex (SS)',
  ],
  highYieldComparisons: [
    'Current Account vs Capital Account (Flow of goods/services/transfers vs Change in assets/liabilities)',
    'BOT vs BOP (Only visible goods vs All visible, invisible & capital transactions)',
    'Autonomous vs Accommodating Items (Above the line / profit motive vs Below the line / BOP balancing)',
    'Depreciation vs Devaluation (Market forces in flexible rate vs Govt order in fixed rate)',
    'Fixed vs Flexible Exchange Rate (Govt-pegged stability vs Market-driven adjustment)',
  ],
  commonMistakes: [
    'Recording unilateral transfers (remittances/gifts) in Capital Account — WRONG! They are always Current Account.',
    'Confusing BOP accounting balance with economic deficit — BOP balances in double-entry accounting, but autonomous BOP can still be in deficit.',
    'Thinking Rupee rising from ₹80/$ to ₹85/$ is Appreciation — WRONG! Needing MORE Rupees for $1 means Rupee Depreciation.',
    'Forgetting that exports create SUPPLY of forex (dollars come into India), while imports create DEMAND for forex (dollars needed to pay abroad).',
  ],
  topBoardQuestions: [
    'Why does the demand curve for foreign exchange slope downward and supply curve slope upward?',
    'Distinguish between Current Account and Capital Account with 4 points and examples.',
    'Explain how Depreciation of domestic currency boosts exports and discourages imports.',
    'Differentiate between Autonomous and Accommodating transactions in BOP.',
    'Explain Managed Floating Exchange Rate and RBI’s stabilizing role.',
  ],
  onePageSummary: [
    '1. Residents vs Non-residents: BOP tracks every cross-border inflow (Credit +) and outflow (Debit −) over one year.',
    '2. Two Main Accounts: Current Account (Goods + Services + Factor Income + Unilateral Transfers) and Capital Account (FDI + FPI + Borrowings + Banking Capital).',
    '3. Deficit Rule: Autonomous Credits < Autonomous Debits = BOP Deficit → covered by RBI selling official forex reserves (Accommodating entry).',
    '4. Forex Market: Demand comes from imports, foreign travel, education/investment abroad (downward sloping). Supply comes from exports, tourists, FDI inflows, remittances (upward sloping).',
    '5. Rate Regimes: Fixed (Devaluation/Revaluation), Flexible (Depreciation/Appreciation), Managed Floating (market rate + RBI smoothing).',
  ],
};
