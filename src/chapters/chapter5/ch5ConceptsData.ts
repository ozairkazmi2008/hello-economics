import {
  GlossaryItem,
  SolvedNumericalItem,
  SubjectiveQuestion,
  UnderstandFromZeroTopic,
} from '../../types/textbook';

export interface Ch5FormulaItem {
  title: string;
  formula: string;
  note: string;
}

export const CH5_FORMULAS: Ch5FormulaItem[] = [
  {
    title: 'Money Supply (M1 — NCERT Prescribed Measure)',
    formula: 'M1 = C + DD + OD',
    note: 'C = Currency (notes & coins) with public; DD = Net Demand Deposits with commercial banks; OD = Other Deposits with RBI.',
  },
  {
    title: 'Money / Credit Multiplier',
    formula: 'Money Multiplier (k) = 1 / CRR  (with CRR in decimal form)',
    note: 'Example: If CRR = 20% = 0.20, then Money Multiplier = 1 / 0.20 = 5 times. (Also expressed as 1 / LRR where LRR = CRR + SLR).',
  },
  {
    title: 'Total Credit (Deposit) Created',
    formula: 'Total Deposits Created = Initial (Primary) Deposit × (1 / CRR)',
    note: 'Example: Initial Deposit = ₹1,000, CRR = 10% (0.10) → Total Deposits = ₹1,000 × 10 = ₹10,000.',
  },
  {
    title: 'Total Loans (Secondary Credit) Created',
    formula: 'Total Loans Created = Total Deposits Created − Initial Deposit',
    note: 'Alternatively: Initial Excess Reserves × (1 / CRR). For ₹1,000 deposit & 10% CRR, Total Loans = ₹10,000 − ₹1,000 = ₹9,000.',
  },
  {
    title: 'Required Reserves & Excess Reserves',
    formula: 'Required Reserves = Deposit × CRR  |  Excess Reserves (Loanable) = Deposit − Required Reserves',
    note: 'Banks must keep Required Reserves with RBI/vault and can lend only Excess Reserves.',
  },
  {
    title: 'Initial Deposit from Total Credit Creation',
    formula: 'Initial Deposit = Total Deposits Created × CRR',
    note: 'Rearranged multiplier formula: if Total Deposits = ₹25,000 and CRR = 20% (0.20), Initial Deposit = 25,000 × 0.20 = ₹5,000.',
  },
];

export const CH5_NUMERICALS: SolvedNumericalItem[] = [
  {
    id: 'ch5-num-1',
    title: 'Calculating Money Supply (M1)',
    category: 'Money Supply',
    question:
      'Calculate M1 measure of Money Supply from the following data (in ₹ crore): Currency held by the public = 2,400; Demand deposits with commercial banks = 5,600; Time deposits with commercial banks = 8,000; Other deposits with RBI = 350; Cash reserves held by banks = 500.',
    given: 'C = ₹2,400 cr; DD = ₹5,600 cr; OD = ₹350 cr (Time deposits & bank cash reserves are excluded from M1)',
    required: 'M1 Money Supply',
    formula: 'M1 = C + DD + OD',
    steps: [
      'Step 1: Identify M1 components: Currency with public (C) = 2,400, Demand Deposits (DD) = 5,600, Other Deposits with RBI (OD) = 350.',
      'Step 2: Exclude Time Deposits (not part of M1) and Cash Reserves held by commercial banks (money-creating sector, not public).',
      'Step 3: M1 = 2,400 + 5,600 + 350 = ₹8,350 crore.',
    ],
    answer: 'M1 = ₹8,350 crore',
  },
  {
    id: 'ch5-num-2',
    title: 'Money Multiplier and Total Deposit Creation',
    category: 'Credit Creation',
    question:
      'If initial primary deposits in a banking system are ₹2,000 crore and the Cash Reserve Ratio (CRR) is 20%, calculate (a) Money Multiplier, (b) Total Deposits created, and (c) Total Loans created.',
    given: 'Initial Deposit = ₹2,000 cr; CRR = 20% = 0.20',
    required: 'Money Multiplier, Total Deposits, and Total Loans',
    formula: 'k = 1 / CRR; Total Deposits = Initial Deposit × k; Total Loans = Total Deposits − Initial Deposit',
    steps: [
      'Step 1: Money Multiplier (k) = 1 / 0.20 = 5 times.',
      'Step 2: Total Deposits Created = ₹2,000 × 5 = ₹10,000 crore.',
      'Step 3: Total Loans (Secondary Credit) Created = ₹10,000 − ₹2,000 = ₹8,000 crore.',
    ],
    answer: 'Multiplier = 5; Total Deposits = ₹10,000 crore; Total Loans = ₹8,000 crore',
  },
  {
    id: 'ch5-num-3',
    title: 'Finding CRR from Total Credit Creation',
    category: 'Credit Creation',
    question:
      'An initial deposit of ₹5,000 crore in the banking system leads to total deposit creation of ₹50,000 crore. Find the Money Multiplier and the Cash Reserve Ratio (CRR).',
    given: 'Initial Deposit = ₹5,000 cr; Total Deposits = ₹50,000 cr',
    required: 'Money Multiplier and CRR (%)',
    formula: 'Total Deposits = Initial Deposit × (1 / CRR)',
    steps: [
      'Step 1: Money Multiplier (k) = Total Deposits ÷ Initial Deposit = 50,000 ÷ 5,000 = 10.',
      'Step 2: Since k = 1 / CRR → 10 = 1 / CRR → CRR = 1 / 10 = 0.10 = 10%.',
    ],
    answer: 'Money Multiplier = 10; CRR = 10%',
  },
  {
    id: 'ch5-num-4',
    title: 'Finding Initial Primary Deposit',
    category: 'Credit Creation',
    question:
      'Calculate the initial deposit required if commercial banks create total deposits of ₹40,000 crore when the reserve ratio (CRR) is 12.5%.',
    given: 'Total Deposits = ₹40,000 cr; CRR = 12.5% = 0.125',
    required: 'Initial Primary Deposit',
    formula: 'Initial Deposit = Total Deposits × CRR',
    steps: [
      'Step 1: Money Multiplier = 1 / 0.125 = 8.',
      'Step 2: Initial Deposit = 40,000 ÷ 8 = ₹5,000 crore.',
    ],
    answer: 'Initial Primary Deposit = ₹5,000 crore',
  },
  {
    id: 'ch5-num-5',
    title: 'Effect of Increase in CRR on Credit Creation',
    category: 'Monetary Policy',
    question:
      'With an initial deposit of ₹1,000 crore, compare total credit created when RBI raises CRR from 10% to 25%.',
    given: 'Initial Deposit = ₹1,000 cr; Old CRR = 10% (0.10); New CRR = 25% (0.25)',
    required: 'Change in Total Deposits created',
    formula: 'Total Deposits = Initial Deposit × (1 / CRR)',
    steps: [
      'Step 1: At CRR = 10% (0.10): Multiplier = 1 / 0.10 = 10 → Total Deposits = 1,000 × 10 = ₹10,000 crore.',
      'Step 2: At CRR = 25% (0.25): Multiplier = 1 / 0.25 = 4 → Total Deposits = 1,000 × 4 = ₹4,000 crore.',
      'Step 3: Credit contraction = ₹10,000 − ₹4,000 = ₹6,000 crore reduction.',
    ],
    answer: 'Total deposits drop from ₹10,000 crore to ₹4,000 crore (credit falls by ₹6,000 crore)',
  },
  {
    id: 'ch5-num-6',
    title: 'Required Reserves vs Excess Reserves in First Three Rounds',
    category: 'Credit Creation',
    question:
      'A customer deposits ₹10,000 cash in Bank A when CRR is 20%. Show the deposit, required reserve, and loan amount in Round 1, Round 2, and Round 3.',
    given: 'Round 1 Deposit = ₹10,000; CRR = 20% (0.20)',
    required: 'Round 1 to Round 3 table breakdown',
    formula: 'Reserve = 0.20 × Deposit; Loan = 0.80 × Deposit (becomes next round Deposit)',
    steps: [
      'Round 1: Deposit = ₹10,000 | Reserve (20%) = ₹2,000 | Loan = ₹8,000',
      'Round 2: Deposit = ₹8,000 | Reserve (20%) = ₹1,600 | Loan = ₹6,400',
      'Round 3: Deposit = ₹6,400 | Reserve (20%) = ₹1,280 | Loan = ₹5,120',
      'Eventually: Total Deposits = 10,000 × (1/0.20) = ₹50,000; Total Reserves = ₹10,000; Total Loans = ₹40,000.',
    ],
    answer: 'Loans across Rounds 1, 2, 3 are ₹8,000, ₹6,400, ₹5,120 (Grand Total Deposits = ₹50,000)',
  },
];

export const CH5_UNDERSTAND_FROM_ZERO: UnderstandFromZeroTopic[] = [
  {
    id: 'ufz-ch5-1',
    title: 'How Do Commercial Banks "Create Money" Out of Thin Air?',
    simpleEnglish:
      'Banks cannot print paper notes (only RBI does that). Instead, banks create CREDIT (bank deposits). Why? Because people do not withdraw all their deposited cash at once! If 100 people deposit ₹1,000, the bank knows only 10–20% cash is needed daily for withdrawals. So the bank keeps 20% as reserve and lends out the remaining 80% into another person’s bank account—creating a brand-new deposit!',
    dailyLifeExample:
      'Suppose Priya deposits ₹1,000 in Bank A. With 20% reserve rule (CRR), Bank A locks ₹200 safely and lends ₹800 to Rohan to pay his supplier Meera. Meera deposits that ₹800 into her bank account. Now Priya still has ₹1,000 in her account AND Meera has ₹800 in her account—total bank balances jumped from ₹1,000 to ₹1,800 in just one round!',
    ncertDefinition:
      'Credit creation (money creation) is the process by which commercial banks expand demand deposits in multiple amounts of their initial primary deposits, determined by the Money Multiplier (1 / CRR).',
    stepByStep: [
      'Step 1: Primary Deposit arrives (e.g., ₹1,000 cash deposited into banking system).',
      'Step 2: Bank sets aside CRR (say 20% = ₹200) and lends Excess Reserves (₹800).',
      'Step 3: Borrower spends ₹800; recipient deposits ₹800 back into the banking system (Round 2 deposit).',
      'Step 4: Bank keeps 20% of ₹800 (₹160) and lends ₹640 (Round 3 deposit).',
      'Step 5: Process repeats until Total Reserves equal the original ₹1,000 cash and Total Deposits reach ₹1,000 × (1 / 0.20) = ₹5,000.',
    ],
    howCbseAsks:
      'Explain the process of credit creation by commercial banks with the help of a numerical example. (4–6 Marks)',
    examReadyAnswer:
      'Commercial banks create credit through secondary demand deposits on the basis of initial primary deposits and the Cash Reserve Ratio (CRR). Since all depositors do not withdraw cash simultaneously, banks retain only a fraction (CRR) as reserves and lend the rest. Every loan spent returns to the banking system as a fresh deposit, multiplying total deposits by 1/CRR.',
  },
  {
    id: 'ufz-ch5-2',
    title: 'Why Are Inter-Bank Deposits & Govt Cash Excluded from Money Supply (M1)?',
    simpleEnglish:
      'Money Supply (M1) only counts money in the hands of the "public" (households and firms who actually buy goods and services). Money sitting inside government treasuries or commercial bank vaults/RBI reserves is NOT circulating in shops—it is the stock held by money-creators/producers of money. Counting both bank reserves AND customer deposits would count the same rupee twice!',
    dailyLifeExample:
      'When you count how much drinking water is available in glasses on a dining table, you do not also count the water inside the kitchen tap pipe feeding those glasses—otherwise you double-count.',
    ncertDefinition:
      'Money supply is the total stock of money held by the public at a particular point of time, measured in NCERT primarily as M1 = C + DD + OD, where "public" excludes the government and the banking system.',
    stepByStep: [
      'Step 1: Include C = currency notes & coins held by households and business firms.',
      'Step 2: Include DD = net demand deposits of the public with commercial banks (inter-bank deposits excluded).',
      'Step 3: Include OD = other deposits with RBI (e.g., deposits of public financial institutions/foreign central banks, excluding Govt of India & commercial banks).',
      'Step 4: Remember M1 is a STOCK variable measured at a specific point in time.',
    ],
    howCbseAsks:
      'Define Money Supply and explain its components. Why is it called a stock concept? (3–4 Marks)',
    examReadyAnswer:
      'Money supply refers to the total stock of money in circulation among the public at a specific point in time. Under NCERT, M1 = C + DD + OD (currency with public + net demand deposits with commercial banks + other deposits with RBI). It is a stock variable because it is measured at a particular moment rather than over a time period.',
  },
  {
    id: 'ufz-ch5-3',
    title: 'Repo Rate vs. Bank Rate vs. Reverse Repo Rate — Zero Confusion',
    simpleEnglish:
      'Think of RBI as the wholesale bank and Commercial Banks (like SBI, HDFC) as retail banks. When SBI needs SHORT-TERM cash from RBI against government securities, the interest rate is Repo Rate. When SBI takes LONG-TERM uncollateralized loans from RBI, it is Bank Rate. When SBI parks its EXTRA idle cash with RBI to earn safe interest, RBI pays SBI the Reverse Repo Rate.',
    dailyLifeExample:
      'Repo Rate = borrowing urgent cash for a week by pledging gold. Bank Rate = taking a long-term business loan without pledging securities. Reverse Repo Rate = depositing your spare pocket money in a safe savings account to earn interest.',
    ncertDefinition:
      'Repo Rate is the rate at which the Central Bank lends short-term funds to commercial banks against approved securities; Bank Rate is the rate at which the Central Bank discounts bills or grants long-term credit to commercial banks without collateral; Reverse Repo Rate is the rate at which RBI borrows funds from commercial banks.',
    stepByStep: [
      'Step 1: During INFLATION (Excess Demand), RBI wants less money in the market → RBI RAISES Repo Rate, Bank Rate, and Reverse Repo Rate.',
      'Step 2: Borrowing from RBI becomes costlier → commercial banks raise their lending rates → people borrow less → Aggregate Demand falls.',
      'Step 3: During DEFLATION (Deficient Demand), RBI LOWERS these rates → loans become cheaper → borrowing and Aggregate Demand rise.',
    ],
    howCbseAsks:
      'Distinguish between Repo Rate and Reverse Repo Rate. How does RBI use Repo Rate to control excess demand? (3–4 Marks)',
    examReadyAnswer:
      'Repo Rate is the rate at which RBI lends short-term funds to commercial banks against securities, whereas Reverse Repo Rate is the rate at which RBI absorbs surplus liquidity from commercial banks. To control inflation (excess demand), RBI increases Repo Rate, raising commercial bank borrowing costs and interest rates, which reduces credit creation and aggregate demand.',
  },
  {
    id: 'ufz-ch5-4',
    title: 'Open Market Operations (OMO) — Buying vs. Selling Securities',
    simpleEnglish:
      'Students often mix up whether RBI buys or sells government bonds during inflation! Remember one golden trick: Follow the CASH! When RBI SELLS bonds to banks/public, banks give CASH to RBI and take paper bonds. Less cash in banks = less lending = Inflation controlled! When RBI BUYS bonds, RBI gives CASH to banks. More cash in banks = more lending = Deflation cured!',
    dailyLifeExample:
      'If a shopkeeper wants to pull extra cash out of your wallet, he SELLS you a gift voucher. If he wants to put cash back into your wallet, he BUYS that voucher back from you.',
    ncertDefinition:
      'Open Market Operations refer to the buying and selling of government securities by the Central Bank from/to the public and commercial banks in the open market to regulate money supply.',
    stepByStep: [
      'Step 1: Inflation (Excess Liquidity) → RBI SELLS government securities → cash moves from banks/public to RBI → bank reserves & credit creation FALL.',
      'Step 2: Deflation (Deficient Demand) → RBI BUYS government securities → cash flows from RBI into commercial banks → bank reserves & credit creation RISE.',
    ],
    howCbseAsks:
      'How does the Central Bank use Open Market Operations to control credit during inflation and deflation? (3–4 Marks)',
    examReadyAnswer:
      'Under Open Market Operations, the Central Bank sells government securities during inflation to soak up excess reserves from commercial banks, contracting credit creation and aggregate demand. During deflation, it buys government securities to inject liquidity into banks, expanding credit creation.',
  },
  {
    id: 'ufz-ch5-5',
    title: 'Margin Requirement — The Qualitative Credit Filter',
    simpleEnglish:
      'Suppose you want a loan against ₹10 lakh worth of property/shares, and the bank only gives you ₹7 lakh. That ₹3 lakh (30%) safety gap is the Margin Requirement! If RBI raises the margin requirement from 30% to 50%, you can only borrow ₹5 lakh against the same ₹10 lakh collateral—instant credit slowdown without changing interest rates!',
    dailyLifeExample:
      'Pledging a ₹1,00,000 gold chain: at 20% margin, you get an ₹80,000 loan; if RBI raises margin to 40%, you only get ₹60,000.',
    ncertDefinition:
      'Margin requirement refers to the difference between the current market value of the security offered for a loan and the value of the loan actually granted by the commercial bank.',
    stepByStep: [
      'Step 1: Formula: Loan Allowed = Market Value of Collateral × (100% − Margin %).',
      'Step 2: During Inflation/Speculation → RBI INCREASES Margin Requirement → borrowers get smaller loans against the same collateral → credit falls.',
      'Step 3: During Deflation → RBI DECREASES Margin Requirement → borrowers get larger loans → credit and demand expand.',
    ],
    howCbseAsks:
      'What is meant by Margin Requirement? How does RBI adjust it to correct deficient demand? (3 Marks)',
    examReadyAnswer:
      'Margin requirement is the difference between the market value of security offered and the loan sanctioned. To correct deficient demand, RBI reduces the margin requirement so borrowers receive larger loans against given collateral, stimulating borrowing and aggregate demand.',
  },
  {
    id: 'ufz-ch5-6',
    title: 'Lender of Last Resort vs. Banker’s Bank',
    simpleEnglish:
      'Banker’s Bank means RBI does for commercial banks what commercial banks do for you: holds their reserve accounts, transfers funds between banks (clearing house), and sets safety rules. Lender of Last Resort is the emergency lifeline: when a healthy bank faces sudden panic withdrawals and nobody else will lend to it, RBI steps in as the final rescue lender so depositors never panic.',
    dailyLifeExample:
      'Banker’s Bank is like your regular family doctor doing routine checkups; Lender of Last Resort is the emergency ICU ambulance saving the patient during a sudden crisis.',
    ncertDefinition:
      'As Lender of Last Resort, the Central Bank guarantees financial accommodation to solvent commercial banks facing temporary liquidity crises when all other funding sources fail.',
    stepByStep: [
      'Step 1: Sudden withdrawal panic hits a solvent commercial bank.',
      'Step 2: Inter-bank call money market refuses to lend.',
      'Step 3: Bank approaches RBI with eligible securities; RBI supplies emergency liquidity.',
      'Step 4: Public confidence is restored and a system-wide banking collapse is prevented.',
    ],
    howCbseAsks:
      'Explain the role of the Central Bank as (a) Banker’s Bank and (b) Lender of Last Resort. (4 Marks)',
    examReadyAnswer:
      'As Banker’s Bank, the RBI holds cash reserves of commercial banks, settles inter-bank claims, and supervises banking operations. As Lender of Last Resort, it provides emergency loans against eligible securities to solvent commercial banks facing temporary liquidity shortages, maintaining stability and public trust in the banking system.',
  },
];

export const CH5_GLOSSARY: GlossaryItem[] = [
  {
    term: 'Bank Rate',
    definition: 'The minimum rate at which the Central Bank provides long-term credit or rediscounts first-class bills of commercial banks without collateral.',
    simpleExplanation: 'Long-term lending interest rate charged by RBI to commercial banks.',
    example: 'RBI raising Bank Rate from 6.5% to 7.0% to curb inflation.',
    examWording: 'Bank rate is the standard rate at which the Central Bank lends long-term funds to commercial banks; raising it contracts credit.',
  },
  {
    term: 'Barter System (C–C Economy)',
    definition: 'A system of direct exchange of goods for goods without using money as a medium of exchange.',
    simpleExplanation: 'Trading wheat directly for shoes before money existed.',
    example: 'A potter giving 5 clay pots to a farmer in exchange for 10 kg of wheat.',
    examWording: 'Barter exchange refers to direct exchange of commodities for commodities, constrained by lack of double coincidence of wants.',
  },
  {
    term: 'Cash Reserve Ratio (CRR)',
    definition: 'The minimum percentage of a commercial bank’s Net Demand and Time Liabilities (NDTL) that must be kept as cash reserves with the RBI.',
    simpleExplanation: 'Compulsory cash share every bank must lock with RBI, which cannot be lent out.',
    example: 'If CRR = 10% and deposits = ₹1,000 crore, ₹100 crore must stay with RBI.',
    examWording: 'CRR is the statutory fraction of total deposits commercial banks are legally bound to hold as reserves with the Central Bank.',
  },
  {
    term: 'Central Bank (RBI)',
    definition: 'The apex monetary institution of a country that issues currency, regulates commercial banks, and controls credit and money supply.',
    simpleExplanation: 'The "boss bank" of India—Reserve Bank of India (established 1935)—which protects monetary stability.',
    example: 'Reserve Bank of India (RBI), Federal Reserve (USA), Bank of England (UK).',
    examWording: 'The Central Bank is the apex authority responsible for currency issue, banking supervision, and monetary policy.',
  },
  {
    term: 'Commercial Bank',
    definition: 'A financial institution that accepts deposits from the public and advances loans for profit.',
    simpleExplanation: 'Everyday banks like SBI, HDFC, or PNB where citizens keep savings and borrow money.',
    example: 'State Bank of India accepting demand deposits and offering home/business loans.',
    examWording: 'A commercial bank is a profit-seeking financial intermediary that accepts public deposits and creates credit through lending.',
  },
  {
    term: 'Credit Creation',
    definition: 'The multiple expansion of bank demand deposits by commercial banks based on initial primary deposits and reserve requirements.',
    simpleExplanation: 'How ₹1,000 deposited in a bank becomes ₹5,000 or ₹10,000 of total bank balances through repeated lending.',
    example: '₹1,000 initial deposit at 20% CRR creating ₹5,000 total deposits (₹4,000 loans).',
    examWording: 'Credit creation is the process whereby commercial banks multiply initial deposits into total demand deposits equal to Initial Deposit × (1 / CRR).',
  },
  {
    term: 'Demand Deposits',
    definition: 'Deposits held in bank accounts (saving/current) that can be withdrawn on demand via cheques, ATM, or UPI without prior notice.',
    simpleExplanation: 'Bank balance you can spend or withdraw immediately any day.',
    example: 'Money lying in your Savings Bank Account or Current Account.',
    examWording: 'Demand deposits are chequable liabilities of commercial banks payable on demand and included in M1 money supply.',
  },
  {
    term: 'Double Coincidence of Wants',
    definition: 'A barter condition where two individuals simultaneously possess the exact goods the other wants and agree to swap them.',
    simpleExplanation: 'You have extra wheat and want shoes; you must find someone who has extra shoes AND specifically wants wheat.',
    example: 'Fails when the shoemaker wants milk instead of wheat.',
    examWording: 'Lack of double coincidence of wants was the chief drawback of barter, solved when money emerged as a common medium of exchange.',
  },
  {
    term: 'Lender of Last Resort',
    definition: 'The Central Bank’s function of providing emergency financial help to solvent commercial banks facing temporary liquidity crises.',
    simpleExplanation: 'RBI acting as the final rescue bank so healthy banks don’t collapse during sudden cash withdrawals.',
    example: 'RBI extending emergency credit to a bank facing sudden deposit withdrawals.',
    examWording: 'As Lender of Last Resort, the Central Bank assists distressed solvent banks when no other lending source is available.',
  },
  {
    term: 'Margin Requirement',
    definition: 'The difference between the market value of the collateral pledged and the maximum loan amount sanctioned against it.',
    simpleExplanation: 'Safety cushion retained by the bank on pledged gold, property, or shares.',
    example: 'Loan of ₹75,000 against ₹1,00,000 collateral implies a 25% margin requirement.',
    examWording: 'Margin requirement is a qualitative credit control tool altered by RBI to regulate borrowing against securities.',
  },
  {
    term: 'Medium of Exchange',
    definition: 'The primary function of money whereby it acts as a generally accepted intermediary in buying and selling goods and services.',
    simpleExplanation: 'Using money to buy goods directly, separating the act of selling from the act of buying.',
    example: 'A teacher takes salary in Rupees and buys groceries without trading lectures for vegetables.',
    examWording: 'As a medium of exchange, money eliminates the need for double coincidence of wants in trade.',
  },
  {
    term: 'Money',
    definition: 'Anything that is generally acceptable as a medium of exchange and simultaneously serves as a measure of value, store of value, and standard of deferred payments.',
    simpleExplanation: 'Any legally accepted object or balance used across society to pay for goods, value items, and settle debts.',
    example: 'Indian Rupee notes, coins, and bank demand deposits.',
    examWording: 'Money is anything universally accepted by law and custom as a medium of exchange and measure of value.',
  },
  {
    term: 'Money Multiplier',
    definition: 'The ratio of total deposits created in the banking system to the initial primary deposit, equal to 1 / CRR (in decimal form).',
    simpleExplanation: 'The multiplying factor showing how many times an initial ₹1 deposit expands via bank lending.',
    example: 'At CRR = 10% (0.10), Money Multiplier = 1 / 0.10 = 10.',
    examWording: 'Money multiplier equals the reciprocal of the reserve ratio (1 / CRR) and moves inversely with CRR.',
  },
  {
    term: 'Money Supply (M1)',
    definition: 'The total stock of money (C + DD + OD) held by the public in an economy at a specific point of time.',
    simpleExplanation: 'All cash in people’s pockets + chequable bank balances + other RBI public deposits on a given date.',
    example: 'C = ₹500 cr, DD = ₹1,200 cr, OD = ₹50 cr → M1 = ₹1,750 cr.',
    examWording: 'M1 = C + DD + OD represents the narrow, most liquid measure of money supply prescribed in NCERT.',
  },
  {
    term: 'Moral Suasion',
    definition: 'Persuasion, advisory guidelines, and informal pressure exercised by the Central Bank on commercial banks to follow its credit policy.',
    simpleExplanation: 'RBI holding meetings and advising banks to tighten or relax lending voluntarily.',
    example: 'RBI Governor urging banks to restrain risky personal loans during high inflation.',
    examWording: 'Moral suasion is a qualitative instrument combining persuasion and policy direction without formal legal penalties.',
  },
  {
    term: 'Open Market Operations (OMO)',
    definition: 'Buying and selling of government securities by the Central Bank in the open market to influence bank reserves and liquidity.',
    simpleExplanation: 'RBI selling bonds to pull cash out (control inflation) or buying bonds to pump cash in (cure deflation).',
    example: 'RBI selling ₹20,000 crore of Treasury Bills to curb excess liquidity.',
    examWording: 'OMO alters commercial bank reserve balances directly through Central Bank purchase or sale of government securities.',
  },
  {
    term: 'Primary vs. Secondary Deposits',
    definition: 'Primary deposits are actual cash deposits placed by customers; secondary (derivative) deposits arise when banks grant loans by crediting borrowers’ accounts.',
    simpleExplanation: 'Primary = cash you put in; Secondary = loan money banks create inside accounts.',
    example: '₹1,000 cash deposit (Primary) generating ₹4,000 loan accounts (Secondary) at 20% CRR.',
    examWording: 'Primary deposits provide the cash base, while secondary deposits reflect active credit creation by commercial banks.',
  },
  {
    term: 'Repo Rate',
    definition: 'The interest rate at which the Central Bank lends short-term funds to commercial banks against government securities with a repurchase agreement.',
    simpleExplanation: 'Short-term loan rate RBI charges banks (the headline policy rate).',
    example: 'Raising Repo Rate forces banks to increase home and business loan EMIs.',
    examWording: 'Repo rate is the short-term policy lending rate of the RBI against approved securities.',
  },
  {
    term: 'Reverse Repo Rate',
    definition: 'The interest rate at which the Central Bank absorbs surplus short-term liquidity from commercial banks against government securities.',
    simpleExplanation: 'Interest rate RBI pays banks when banks park excess cash with RBI.',
    example: 'Higher Reverse Repo Rate encourages banks to park cash with RBI instead of lending.',
    examWording: 'Reverse repo rate is the rate at which commercial banks deposit surplus funds with the Central Bank.',
  },
  {
    term: 'Statutory Liquidity Ratio (SLR)',
    definition: 'The minimum percentage of Net Demand and Time Liabilities that commercial banks must maintain with themselves in liquid assets (cash, gold, approved securities).',
    simpleExplanation: 'Safe liquid assets every bank must keep inside its own balance sheet.',
    example: 'At 18% SLR, a bank keeps 18% of deposits in liquid government bonds/cash/gold.',
    examWording: 'SLR is the mandatory proportion of deposits banks must hold internally as liquid assets, limiting loanable funds.',
  },
  {
    term: 'Time Deposits',
    definition: 'Bank deposits accepted for a fixed maturity period (like Fixed Deposits), carrying higher interest and NOT withdrawable on demand via cheque.',
    simpleExplanation: 'Fixed Deposits (FDs) locked for months or years; excluded from M1.',
    example: 'A 3-year Fixed Deposit of ₹1,00,000 at 7% p.a.',
    examWording: 'Time deposits have a fixed tenure, are non-chequable, and are excluded from the M1 measure of money supply.',
  },
];

export const CH5_BOARD_QUESTIONS: SubjectiveQuestion[] = [
  {
    id: 1,
    marks: '1 Mark',
    q: 'Why is Money Supply considered a stock variable?',
    answer:
      'Because Money Supply is measured at a particular point of time (e.g., as on 31st March), not over a period of time.',
  },
  {
    id: 2,
    marks: '1 Mark',
    q: 'Write the formula for M1 measure of money supply as per NCERT.',
    answer:
      'M1 = C + DD + OD, where C = Currency held by public, DD = Net Demand Deposits with commercial banks, and OD = Other Deposits with RBI.',
  },
  {
    id: 3,
    marks: '1 Mark',
    q: 'If Cash Reserve Ratio (CRR) is 25%, what is the value of the Money Multiplier?',
    answer:
      'Money Multiplier = 1 / CRR = 1 / 0.25 = 4.',
  },
  {
    id: 4,
    marks: '2 Marks',
    q: 'State two limitations of the Barter System.',
    answer:
      '1. Lack of Double Coincidence of Wants: Trade required both parties to simultaneously want what the other possessed.\n2. Lack of Common Measure of Value: Without a common unit like money, determining exact exchange ratios among thousands of goods was extremely difficult.',
  },
  {
    id: 5,
    marks: '3 Marks',
    q: 'Distinguish between Primary Deposits and Secondary (Derivative) Deposits of commercial banks.',
    answer:
      '1. Origin: Primary deposits arise when customers deposit actual cash into banks; Secondary deposits arise when banks grant loans by opening deposit accounts for borrowers.\n2. Nature: Primary deposits reflect passive receipt of public savings; Secondary deposits reflect active credit creation by banks.\n3. Basis: Primary deposits form the base for credit creation, while secondary deposits are the multiplied result.',
  },
  {
    id: 6,
    marks: '3 Marks',
    q: 'Explain the "Store of Value" and "Standard of Deferred Payments" functions of money.',
    answer:
      '• Store of Value (Secondary): Money allows wealth to be saved and carried forward into the future conveniently without spoilage or high storage cost.\n• Standard of Deferred Payments (Secondary): Money serves as a stable unit for borrowing, lending, salaries, and future contractual payments over time.',
  },
  {
    id: 7,
    marks: '4 Marks',
    q: 'Distinguish between Quantitative and Qualitative instruments of credit control used by the RBI.',
    answer:
      '1. Target: Quantitative tools regulate the TOTAL VOLUME of credit across the whole economy; Qualitative tools regulate the DIRECTION and allocation of credit to specific sectors.\n2. Mechanism: Quantitative tools alter cost/availability of reserves (Repo Rate, Bank Rate, OMO, CRR, SLR); Qualitative tools influence lending terms and bank behaviour (Margin Requirement, Moral Suasion, Selective Credit Control).\n3. Impact: Quantitative tools are general and indirect; Qualitative tools are selective and targeted.',
  },
  {
    id: 8,
    marks: '4 Marks',
    q: 'How does the Reserve Bank of India act as (a) Bank of Issue and (b) Banker to the Government?',
    answer:
      '(a) Bank of Issue: RBI holds the legal monopoly of issuing currency notes in India (except ₹1 notes/coins issued by Ministry of Finance). This ensures uniformity, public trust, and effective control over money supply.\n(b) Banker to the Government: RBI manages government bank accounts, collects receipts, makes payments, manages public debt, grants short-term advances, and advises the government on financial and monetary policy.',
  },
  {
    id: 9,
    marks: '6 Marks',
    q: 'Explain the process of Credit Creation by commercial banks using a numerical schedule with an initial deposit of ₹1,000 and CRR of 10%. State two assumptions.',
    answer:
      'Assumptions: (1) All banks operate as one integrated banking system; (2) All transactions flow through bank accounts with zero cash leakage.\nProcess:\n• Round 1: Initial deposit = ₹1,000; Bank keeps 10% CRR (₹100) and lends ₹900.\n• Round 2: Borrower spends ₹900 which returns as ₹900 deposit; bank keeps ₹90 and lends ₹810.\n• Round 3: ₹810 deposit → ₹81 reserve → ₹729 loan.\nThis continues till total reserves equal ₹1,000.\nMultiplier = 1 / 0.10 = 10.\nTotal Deposits = 1,000 × 10 = ₹10,000; Total Loans = ₹9,000; Total Reserves = ₹1,000.',
  },
  {
    id: 10,
    marks: '6 Marks',
    q: 'How can the RBI control Inflation (Excess Demand) and Deflation (Deficient Demand) using (a) Repo Rate, (b) Open Market Operations, and (c) Cash Reserve Ratio?',
    answer:
      'During Inflation (Contractionary / Dear Money Policy):\n• Repo Rate: Raised → commercial bank borrowing cost rises → lending rates rise → borrowing & AD fall.\n• OMO: RBI SELLS government securities → absorbs cash reserves from banks → credit capacity falls.\n• CRR: Raised → banks lock more cash with RBI → excess reserves & money multiplier fall.\n\nDuring Deflation (Expansionary / Cheap Money Policy):\n• Repo Rate: Lowered → cheaper loans encourage consumption & investment.\n• OMO: RBI BUYS government securities → injects liquidity into banks → credit rises.\n• CRR: Lowered → banks hold more loanable funds → multiplier & AD rise.',
  },
];

export const CH5_REVISION_30MIN = {
  keyDefinitions: [
    { term: 'Money', text: 'Anything generally accepted as a medium of exchange, measure of value, store of value, and standard of deferred payments.' },
    { term: 'Money Supply (M1)', text: 'Total stock of money held by the public at a point in time: M1 = C + DD + OD.' },
    { term: 'Commercial Bank', text: 'Financial institution accepting public deposits and granting loans to earn profit while creating credit.' },
    { term: 'Central Bank (RBI)', text: 'Apex monetary authority with monopoly over note issue and responsibility for credit & monetary stability.' },
    { term: 'Money Multiplier', text: 'Reciprocal of reserve ratio (1 / CRR in decimal) measuring how many times initial deposits expand.' },
  ],
  mustMemorizeFormulas: [
    'M1 = C + DD + OD  (Stock concept; excludes Govt & bank cash reserves)',
    'Money Multiplier (k) = 1 / CRR  (CRR in decimal form, e.g. 20% = 0.20 → k = 5)',
    'Total Deposits Created = Initial Deposit × (1 / CRR)',
    'Total Loans Created = Total Deposits Created − Initial Deposit',
    'Required Reserve = Deposit × CRR; Excess Reserve = Deposit − Required Reserve',
  ],
  highYieldComparisons: [
    'Demand Deposits vs Time Deposits (Chequable & in M1 vs Fixed tenure & excluded from M1)',
    'Central Bank (RBI) vs Commercial Bank (Apex non-profit controller & note issuer vs Profit-driven deposit/loan bank)',
    'Repo Rate vs Reverse Repo Rate (RBI lends to banks vs RBI borrows surplus cash from banks)',
    'Quantitative vs Qualitative Credit Control (Total credit volume vs Sectoral direction & margin rules)',
    'Expansionary vs Contractionary Monetary Policy (Lower rates/buy bonds in deflation vs Raise rates/sell bonds in inflation)',
  ],
  commonMistakes: [
    'Writing M1 = C + DD + Time Deposits — WRONG! Time deposits (FDs) are NOT part of M1. M1 = C + DD + OD.',
    'Using percentage directly instead of decimal in 1/CRR (e.g., writing 1/20 instead of 1/0.20) — ALWAYS convert 20% to 0.20!',
    'Saying RBI SELLS bonds to fight Deflation — WRONG! Selling bonds sucks cash OUT (fights Inflation); Buying bonds puts cash IN (fights Deflation).',
    'Confusing Commercial Banks with Currency Printing — Commercial banks create CREDIT (demand deposits), NOT paper currency notes.',
  ],
  topBoardQuestions: [
    'Explain Credit Creation by commercial banks with a numerical table and assumptions.',
    'Explain the 4 NCERT functions of Money (Medium, Measure, Store, Deferred Payments).',
    'Explain 5 core functions of the Central Bank (RBI), especially Lender of Last Resort & Banker to Government.',
    'How do Repo Rate, CRR, OMO, and Margin Requirement control Inflation and Deflation?',
    'Calculate M1 or Money Multiplier & Total Deposits in 3–4 mark numericals.',
  ],
  onePageSummary: [
    '1. Money Solved Barter: Removed lack of double coincidence of wants via 2 Primary Functions (Medium of Exchange, Measure of Value) and 2 Secondary Functions (Store of Value, Standard of Deferred Payments).',
    '2. Money Supply M1: Stock held by public = Currency (C) + Demand Deposits (DD) + Other Deposits with RBI (OD).',
    '3. Credit Creation: Commercial banks keep CRR fraction and lend the rest; Total Deposits = Initial Deposit × (1 / CRR).',
    '4. RBI’s 5 Roles: Bank of Issue, Banker to Government, Banker’s Bank & Supervisor, Lender of Last Resort, Controller of Credit.',
    '5. Inflation vs Deflation Tools: Inflation → Raise Repo/Bank/Reverse Repo/CRR/SLR/Margin & SELL bonds. Deflation → Lower all rates/ratios/Margin & BUY bonds.',
  ],
};
