import { IedUnitId } from '../../ied/types';
import {
  ChapterQuickRevisionPack,
  SixMarkAnswer,
  UnifiedCaseStudy,
  UnifiedQuestionItem,
} from '../types';

export interface IedEightChapterMeta {
  chapterNum: number; // 1 to 8
  unit: IedUnitId;
  title: string;
  subtitle: string;
  lessonIds: number[]; // Links cleanly to existing 13 deep lessons
  coverageSummary: string;
}

export const IED_EIGHT_CHAPTERS: IedEightChapterMeta[] = [
  {
    chapterNum: 1,
    unit: 6,
    title: 'Indian Economy on the Eve of Independence',
    subtitle: 'Colonial policies, agricultural & industrial stagnation, trade drain, demographics & infrastructure',
    lessonIds: [1],
    coverageSummary:
      'Zamindari system, commercialisation of agriculture, de-industrialisation, Drain of Wealth, 1921 Year of Great Divide, occupational structure, railways & positive British contributions (railways, uniform administration, monetary system).',
  },
  {
    chapterNum: 2,
    unit: 6,
    title: 'Indian Economy 1950–1990',
    subtitle: 'Five-Year Plans, Land Reforms, Green Revolution, IPR 1956, SSIs & Import Substitution',
    lessonIds: [2, 3, 4, 5],
    coverageSummary:
      'Mixed economy, 4 Plan Goals (Growth, Modernisation, Self-Reliance, Equity), Land reforms & Green Revolution, IPR 1956 (Schedules A/B/C), Karve Committee SSIs, and inward-looking Import Substitution (tariffs & quotas).',
  },
  {
    chapterNum: 3,
    unit: 6,
    title: 'Liberalisation, Privatisation and Globalisation: An Appraisal',
    subtitle: '1991 Crisis, New Economic Policy (LPG), WTO, Outsourcing, Appraisal, Demonetisation & GST',
    lessonIds: [6, 7, 8],
    coverageSummary:
      '1991 BOP crisis & IMF loan, Stabilisation vs Structural reforms, industrial/financial/tax/forex/trade liberalisation, PSU disinvestment, globalisation & WTO, sectoral appraisal, Demonetisation (8 Nov 2016) & GST (1 July 2017).',
  },
  {
    chapterNum: 4,
    unit: 7,
    title: 'Human Capital Formation in India',
    subtitle: '5 Sources, Education & Health, Human Capital vs Human Development, Government Role & Challenges',
    lessonIds: [9],
    coverageSummary:
      'Physical vs Human capital, 5 HCF sources (Education, Health, Training, Migration, Information), growth linkage, NCERT/UGC/AICTE/ICMR, RTE Act 2009, 6% GDP goal, and quality/gender gaps.',
  },
  {
    chapterNum: 5,
    unit: 7,
    title: 'Rural Development',
    subtitle: 'Institutional Credit, NABARD & SHGs, Agricultural Marketing, Diversification & Organic Farming',
    lessonIds: [10],
    coverageSummary:
      'Non-institutional vs Institutional credit (NABARD 1982, RRBs, Co-ops, SHGs), agricultural marketing defects & 4 govt steps + alternative mandis, livestock/fisheries/horticulture (Golden Revolution), and organic farming.',
  },
  {
    chapterNum: 6,
    unit: 7,
    title: 'Employment: Growth, Informalisation and Other Issues',
    subtitle: 'Worker, WPR Numericals, Self/Regular/Casual Split, Formal vs Informal, Jobless Growth & Solutions',
    lessonIds: [11],
    coverageSummary:
      'Worker, Workforce, Labour Force, WPR calculation, employment status & sectoral shares, formal (≥10 workers) vs informal (<10 workers), casualisation, disguised/seasonal/open unemployment & MGNREGA.',
  },
  {
    chapterNum: 7,
    unit: 7,
    title: 'Environment and Sustainable Development',
    subtitle: '4 Environment Functions, Carrying & Absorptive Capacity, Degradation & 6 Eco-Strategies',
    lessonIds: [12],
    coverageSummary:
      'Resource supply, waste assimilation, biodiversity & aesthetics; supply-demand reversal, global warming & ozone depletion (CFCs/Montreal Protocol), Brundtland definition, solar/wind, LPG/CNG, mini-hydel, biocompost & biopests.',
  },
  {
    chapterNum: 8,
    unit: 8,
    title: 'Comparative Development Experiences of India and Its Neighbours',
    subtitle: 'India, China & Pakistan: Strategies, Reforms, Growth, Demographics, Sectors, HDI & Liberty',
    lessonIds: [13],
    coverageSummary:
      'GLF (1958), Cultural Revolution, China 1978 reforms (Dual Pricing & SEZs), Pakistan 1988 reforms, India 1991 LPG, GDP & demographic comparison, sectoral GVA/employment shifts, HDI & Liberty Indicators (2015–19 NCERT data).',
  },
];

export const IED_SIX_MARK_ANSWERS: SixMarkAnswer[] = [
  {
    id: 'i6-1',
    book: 'ied',
    chapterNum: 1,
    chapterTitle: 'Indian Economy on the Eve of Independence',
    topic: 'Colonial Impact on Agriculture, Industry & Positive Contributions',
    question:
      'Analyse the state of India’s Agricultural and Industrial sectors on the eve of Independence. Were there any positive side-effects of British infrastructure policies?',
    directIntro:
      'British colonial policies deliberately transformed India into a supplier of cheap raw materials for British factories and a captive market for British manufactured goods, leaving agriculture stagnant and traditional industry devastated.',
    definition:
      'A colonial economy is one whose domestic resources and trade structure are subordinated to serve the industrial and imperial interests of the ruling foreign power.',
    numberedPoints: [
      {
        heading: '1. Exploitative Zamindari System in Agriculture',
        explanation:
          'Under Zamindari (especially Bengal Presidency), zamindars collected fixed lagaan regardless of cultivator distress and made zero investment in irrigation or soil quality.',
      },
      {
        heading: '2. Forced Commercialisation & Low Productivity',
        explanation:
          'Farmers were pushed to grow cash crops (indigo, cotton, jute) instead of foodgrains, increasing vulnerability to devastating famines without improving agricultural tools.',
      },
      {
        heading: '3. Systematic De-industrialisation (Decline of Handicrafts)',
        explanation:
          'Discriminatory tariff policies taxed Indian handicraft exports heavily while allowing duty-free entry of cheap British machine-made textiles, causing massive artisan unemployment.',
      },
      {
        heading: '4. Virtual Absence of Capital Goods Industries',
        explanation:
          'Although modern cotton/jute mills and TISCO (1907) emerged, India lacked machine-tool and heavy capital goods industries needed for self-sustaining industrialisation.',
      },
      {
        heading: '5. Limited Positive Side-Effects of British Infrastructure',
        explanation:
          'Although built for imperial troop movement and raw material export, Railways (1850), postal telegraph, ports, uniform currency, and administrative unification unintentionally broke geographical isolation and integrated domestic markets.',
      },
    ],
    economicReasoning:
      'Extracting agricultural surplus through zamindars while destroying urban handicrafts pushed 70–75% of India’s workforce onto overcrowded land, locking the economy in low-income stagnation (~0.5% per capita annual growth).',
    diagramOrTableTitle: 'Colonial India Snapshot (Pre-1947 Indicators)',
    diagramOrTable: {
      headers: ['Sector / Indicator', 'Condition in 1947', 'Key Cause'],
      rows: [
        ['Agriculture', '~70–75% workforce; low yield & recurrent famines', 'Zamindari extraction, lack of irrigation/credit'],
        ['Industry', 'Declined handicrafts; weak capital goods base', 'Two-fold tariff policy favouring British mills'],
        ['Demographics', 'Literacy ~16% (female ~7%); IMR ~218/1,000', 'Neglect of public health & mass schooling'],
        ['Trade', 'Export surplus of primary goods, yet Drain of Wealth', 'Surplus used for British Home Charges & wars'],
      ],
    },
    example:
      'Bengal’s world-famous muslin and handloom industry collapsed as Manchester cotton cloth flooded Indian markets duty-free.',
    conclusion:
      'Thus, independent India inherited a backward, semi-feudal, and unbalanced economy requiring planned public investment in agriculture, irrigation, and heavy industry.',
    keywords: ['Zamindari System', 'Commercialisation', 'De-industrialisation', 'TISCO 1907', 'Drain of Wealth', 'Railways 1850'],
  },
  {
    id: 'i6-2',
    book: 'ied',
    chapterNum: 2,
    chapterTitle: 'Indian Economy 1950–1990',
    topic: 'Five-Year Plan Goals & Green Revolution Assessment',
    question:
      'Explain the four long-term goals of India’s Five-Year Plans. Critically evaluate the achievements and limitations of the Green Revolution (1950–1990).',
    directIntro:
      'To overcome colonial stagnation, India launched Five-Year Plans in 1951 guided by a 20-year Perspective Plan balancing Growth, Modernisation, Self-Reliance, and Equity, alongside the mid-1960s Green Revolution in agriculture.',
    definition:
      'The Green Revolution refers to the large leap in foodgrain output (especially wheat and rice) achieved through High Yielding Variety (HYV) seeds, assured irrigation, chemical fertilisers, and pesticides.',
    numberedPoints: [
      {
        heading: '1. Four Long-Term Goals of Five-Year Plans',
        explanation:
          'Growth (expanding productive capacity & GDP), Modernisation (adopting new technology AND progressive social outlook like women’s equality), Self-Reliance (producing essentials domestically to protect sovereignty), and Equity (ensuring basic needs reach the poor).',
      },
      {
        heading: '2. Achievement — Food Self-Sufficiency & Buffer Stocks',
        explanation:
          'India ended its humiliating dependence on US PL-480 food imports and built large public grain buffer stocks through FCI to prevent famines.',
      },
      {
        heading: '3. Achievement — Rise in Marketable Surplus & Lower Food Prices',
        explanation:
          'Farmers sold larger surpluses after self-consumption, stabilising food prices and benefiting low-income urban and rural households.',
      },
      {
        heading: '4. Limitation — Regional & Crop Disparity',
        explanation:
          'Phase 1 concentrated heavily in Punjab, Haryana, western UP, Andhra Pradesh, and Tamil Nadu, and favoured wheat and rice over pulses and coarse grains.',
      },
      {
        heading: '5. Limitation — Initial Inequality & Ecological Stress',
        explanation:
          'Early HYV adoption favoured large farmers able to afford tubewells and fertilisers until cheap state credit and subsidies bridged access; excessive chemical use also degraded soil and water tables.',
      },
    ],
    economicReasoning:
      'By raising land productivity through biochemical inputs rather than expanding scarce cultivated area, the Green Revolution freed industrial workers from chronic food shortages.',
    formula: 'Marketable Surplus = Total Agricultural Output − Farmer’s Self-Consumption',
    example:
      'Wheat yields in Punjab multiplied rapidly in the late 1960s, turning India from a food-deficit importer into a grain-surplus nation.',
    conclusion:
      'While the Green Revolution secured India’s food sovereignty, spreading sustainable technology to rain-fed eastern and dryland farms remains essential for inclusive equity.',
    keywords: ['Growth', 'Modernisation', 'Self-Reliance', 'Equity', 'HYV Seeds', 'Marketable Surplus', 'Buffer Stocks'],
  },
  {
    id: 'i6-3',
    book: 'ied',
    chapterNum: 3,
    chapterTitle: 'Liberalisation, Privatisation and Globalisation',
    topic: 'Appraisal of 1991 LPG Economic Reforms',
    question:
      'Critically appraise the impact of the 1991 New Economic Policy (LPG Reforms) on the Indian economy across growth, employment, agriculture, and industry.',
    directIntro:
      'Triggered by a severe 1991 Balance of Payments crisis (<2 weeks of forex reserves), India’s New Economic Policy restructured the economy around Liberalisation, Privatisation, and Globalisation—yielding strong GDP acceleration alongside sectoral imbalances.',
    definition:
      'The 1991 reforms combined short-term Stabilisation measures (controlling inflation and BOP deficit) with long-term Structural Reform measures (LPG) to raise efficiency and global competitiveness.',
    numberedPoints: [
      {
        heading: '1. Positive — Acceleration in GDP & Service Exports',
        explanation:
          'GDP growth stepped up decisively after 1991, powered primarily by IT, telecom, banking, and BPO outsourcing exports leveraging India’s skilled English-speaking workforce.',
      },
      {
        heading: '2. Positive — Robust Foreign Exchange & FDI Inflows',
        explanation:
          'Foreign exchange reserves expanded from ~$1.2 billion in 1991 into hundreds of billions later, while FDI and FPI inflows surged sharply.',
      },
      {
        heading: '3. Limitation — Jobless Growth',
        explanation:
          'Although GDP expanded rapidly, capital-intensive technology and casualisation meant formal employment generation lagged well behind economic growth.',
      },
      {
        heading: '4. Limitation — Neglect & Slowdown in Agriculture',
        explanation:
          'Public investment in rural roads, irrigation, and agricultural research declined under fiscal austerity, while fertiliser subsidy cuts and lower import duties exposed small farmers to global price volatility.',
      },
      {
        heading: '5. Limitation — Uneven Industrial Impact & Disinvestment Concerns',
        explanation:
          'Cheaper imports under WTO rules pressured domestic manufacturers facing poor power/transport infrastructure, while critics argued valuable PSU assets were sometimes undervalued during disinvestment.',
      },
    ],
    economicReasoning:
      'Deregulation unlocked private enterprise and global integration in capital- and skill-intensive sectors, yet without matching public investment in agriculture and rural infrastructure, benefits bypassed millions of farm households.',
    diagramOrTableTitle: 'Pre-1991 vs Post-1991 Policy Paradigm',
    diagramOrTable: {
      headers: ['Dimension', 'Pre-1991 Era (1950–90)', 'Post-1991 Era (LPG)'],
      rows: [
        ['Industrial Control', 'Strict Licence Raj; IPR 1956 Schedules', 'Delicensed except small negative list'],
        ['Trade & Exchange Rate', 'Import Substitution (high tariffs & quotas)', 'Lower tariffs, WTO alignment, market-led forex'],
        ['Public Sector Role', 'Commanding heights across 17+ sectors', 'Disinvestment, Navratna autonomy, narrower list'],
      ],
    },
    example:
      'Bengaluru and Hyderabad emerged as global IT outsourcing hubs after telecom and trade liberalisation, while farm distress rose in rain-fed belts.',
    conclusion:
      'The 1991 reforms successfully rescued India from external insolvency and boosted growth, yet inclusive rural investment and quality job creation remain unfinished priorities.',
    keywords: ['Stabilisation vs Structural', 'LPG', 'Jobless Growth', 'Public Investment in Agri', 'Forex Reserves', 'WTO'],
  },
  {
    id: 'i6-4',
    book: 'ied',
    chapterNum: 4,
    chapterTitle: 'Human Capital Formation in India',
    topic: 'Sources, Economic Growth Linkage & Challenges',
    question:
      'Explain the major sources of Human Capital Formation in India and discuss four persistent challenges facing India’s education and health sectors.',
    directIntro:
      'Human capital formation transforms raw population into skilled, healthy, innovative citizens who drive long-run economic growth and social progress.',
    definition:
      'Human capital formation is the process of adding to the stock of skills, ability, expertise, education, and health in a nation over time.',
    numberedPoints: [
      {
        heading: '1. Five Core Sources of Human Capital Formation',
        explanation:
          '(i) Expenditure on Education builds analytical and technical skills; (ii) Expenditure on Health (preventive vaccination, curative treatment, social health literacy, clean sanitation) keeps labour productive; (iii) On-the-Job Training cuts learning delays; (iv) Migration connects talent to higher-paying jobs; (v) Information spending reduces wrong career/training choices.',
      },
      {
        heading: '2. Link Between Human Capital and Economic Growth',
        explanation:
          'Educated, healthy workers use machines better, absorb new technologies faster, and generate inventions—boosting productivity and national income, which in turn finances further education and health.',
      },
      {
        heading: '3. Challenge 1 — Inadequate Public Expenditure vs 6% Benchmark',
        explanation:
          'Although the Education Commission (1964–66) recommended spending at least 6% of GDP on education, actual public spending has historically remained well below that target (hovering around ~3%–4%).',
      },
      {
        heading: '4. Challenge 2 — Rising Educated Unemployment & Quality Deficit',
        explanation:
          'Rapid expansion of degree holders without practical vocational skills leaves many graduates unemployed or underemployed.',
      },
      {
        heading: '5. Challenge 3 — Gender & Rural–Urban Inequalities & Brain Drain',
        explanation:
          'Female literacy and rural secondary/healthcare infrastructure trail urban benchmarks, while migration of top engineers and doctors abroad causes brain drain of public training investment.',
      },
    ],
    economicReasoning:
      'Because education and health create strong positive social externalities—an educated mother improves child survival and vaccination—private markets alone under-invest unless the state funds basic schooling and healthcare.',
    example:
      'Institutions like NCERT (schooling), UGC (universities), AICTE (technical), and ICMR (medical research) alongside RTE Act (2009) anchor India’s public human capital framework.',
    conclusion:
      'Bridging the 6% GDP funding gap, scaling vocational training, and strengthening rural primary healthcare are crucial for converting India’s young demographic profile into real prosperity.',
    keywords: ['5 Sources of HCF', 'NCERT / UGC / AICTE / ICMR', '6% GDP Benchmark', 'RTE Act 2009', 'Brain Drain'],
  },
  {
    id: 'i6-5',
    book: 'ied',
    chapterNum: 5,
    chapterTitle: 'Rural Development',
    topic: 'Rural Credit, Agricultural Marketing & Diversification',
    question:
      'Explain the role of NABARD and Self-Help Groups (SHGs) in rural credit. Also explain how Agricultural Diversification and Organic Farming strengthen rural incomes.',
    directIntro:
      'Because over half of India’s population still depends on rural livelihoods, sustainable poverty reduction requires affordable institutional credit, fair crop markets, non-crop diversification, and eco-friendly farming.',
    definition:
      'Rural development is a comprehensive strategy for uplifting lagging village economies through credit, marketing reform, human capital, infrastructure, and diversification.',
    numberedPoints: [
      {
        heading: '1. NABARD (1982) as Apex Rural Credit Agency',
        explanation:
          'Established in 1982, NABARD coordinates all institutional rural financing bodies—Cooperative Banks, Regional Rural Banks (RRBs), and Commercial Banks—to replace exploitative village moneylenders.',
      },
      {
        heading: '2. Self-Help Groups (SHGs) & Micro-Credit',
        explanation:
          'SHGs pool small thrift savings of rural women (15–20 members) and extend timely low-interest loans without demanding land collateral, empowering marginal families and building repayment discipline.',
      },
      {
        heading: '3. Agricultural Diversification into Allied Sectors',
        explanation:
          'Shifting partly from foodgrains into Animal Husbandry (Operation Flood / White Revolution), Fisheries ("blue sector"), and Horticulture (Golden Revolution 1991–2003 in fruits, vegetables, spices, honey) provides year-round cash flow and reduces monsoon risk.',
      },
      {
        heading: '4. Organic Farming for Sustainable Village Incomes',
        explanation:
          'Replacing costly synthetic fertilisers and pesticides with compost, bio-manures, and neem bio-pesticides protects soil fertility, lowers cash debt, and captures premium export markets—though initial yields may dip and shelf life is shorter.',
      },
    ],
    economicReasoning:
      'Diversifying into dairy, poultry, horticulture, and organic produce breaks the seasonal income trap of monoculture farming while institutional/SHG credit keeps surplus inside rural households rather than flowing to moneylenders.',
    example:
      'Gujarat’s Amul dairy cooperative network and Kerala’s Kudumbashree SHG movement show how institutional credit + cooperative marketing transform rural incomes.',
    conclusion:
      'Combining easy SHG/NABARD credit, alternative direct mandis (Apni Mandi, Rythu Bazaar), allied diversification, and organic support creates resilient rural development.',
    keywords: ['NABARD 1982', 'SHGs', 'No Collateral', 'Operation Flood', 'Golden Revolution', 'Organic Farming'],
  },
  {
    id: 'i6-6',
    book: 'ied',
    chapterNum: 6,
    chapterTitle: 'Employment: Growth, Informalisation and Other Issues',
    topic: 'Informalisation, Jobless Growth & Unemployment Solutions',
    question:
      'What is meant by Informalisation of the Indian workforce? Explain three major types of unemployment in India and suggest measures to generate sustainable employment.',
    directIntro:
      'Although India achieved impressive GDP growth rates after 1991, over 90% of its workers remain in the informal sector—exposing families to wage insecurity and highlighting the urgent need for quality job creation.',
    definition:
      'Informalisation is a developmental situation where the proportion of workforce employed in the informal sector (private establishments with fewer than 10 hired workers, lacking social security) rises relative to the formal sector.',
    numberedPoints: [
      {
        heading: '1. Formal vs Informal Sector (10-Worker Rule)',
        explanation:
          'All public sector firms and private enterprises employing 10 or more hired workers belong to the Formal Sector (offering PF, pension, paid leave). Over 90% of Indians work in informal small shops, farms, construction, and gig roles without social security.',
      },
      {
        heading: '2. Disguised Unemployment (Rural Agriculture)',
        explanation:
          'More family members work on a small farm than actually needed, so marginal productivity of surplus workers is zero—output does not fall if extra workers shift to non-farm jobs.',
      },
      {
        heading: '3. Seasonal & Open Unemployment',
        explanation:
          'Seasonal unemployment hits farm workers between sowing and harvesting off-seasons; Open unemployment occurs when willing, able job-seekers cannot find any work at prevailing wages (common among educated urban youth).',
      },
      {
        heading: '4. Policy Measures to Generate Quality Employment',
        explanation:
          'Expand labour-intensive MSMEs and rural non-farm processing industries; widen skill/vocational training; enforce basic social security in informal units; and strengthen wage-employment guarantees like MGNREGA (100 days guaranteed rural work).',
      },
    ],
    economicReasoning:
      'During "jobless growth", capital-intensive automation raises GDP without absorbing India’s large youth workforce; shifting disguised farm workers into labour-intensive manufacturing and rural services raises both productivity and wages.',
    formula: 'Worker-Population Ratio (WPR) = (Total Workers / Total Population) × 100',
    example:
      'If 6 family members farm a tiny 1-hectare plot that produces the exact same 18 quintals of wheat with 4 workers, 2 workers are disguisedly unemployed.',
    conclusion:
      'India needs not just GDP growth, but employment-elastic growth supported by vocational skills, MSME credit, and social security extension.',
    keywords: ['< 10 Hired Workers', 'Informalisation', 'Jobless Growth', 'Disguised Unemployment', 'MGNREGA', 'WPR'],
  },
  {
    id: 'i6-7',
    book: 'ied',
    chapterNum: 7,
    chapterTitle: 'Environment and Sustainable Development',
    topic: 'Environment Functions, Crisis & Sustainable Strategies',
    question:
      'Explain the four core functions of the environment and analyse why environmental crisis is a recent phenomenon. Suggest four strategies for Sustainable Development in India.',
    directIntro:
      'The environment forms the physical foundation of every economic activity, yet crossing nature’s regenerative and absorptive limits has turned historical abundance into an urgent environmental crisis.',
    definition:
      'Sustainable development is development that meets the needs of the present generation without compromising the ability of future generations to meet their own needs (Brundtland Commission Report, 1987).',
    numberedPoints: [
      {
        heading: '1. Four Functions of the Environment',
        explanation:
          '(i) Supplies renewable (forests, fish) and non-renewable (coal, iron) resources; (ii) Assimilates production/consumption waste; (iii) Sustains life via genetic and biodiversity; (iv) Provides aesthetic services like scenic mountains and rivers.',
      },
      {
        heading: '2. Why Crisis Is Recent — Supply-Demand Reversal',
        explanation:
          'Earlier, resource demand stayed well below regeneration rate and waste stayed within Absorptive Capacity. Rapid population growth and industrial consumption flipped this into extraction > regeneration (violating Carrying Capacity) and pollution > assimilation, driving global warming and ozone depletion.',
      },
      {
        heading: '3. Strategy 1 — Solar, Wind & Mini-Hydel Clean Energy',
        explanation:
          'Replacing polluting thermal coal power with solar parks, wind turbines, and stream-based mini-hydel plants in hills cuts greenhouse emissions.',
      },
      {
        heading: '4. Strategy 2 — Cleaner Rural & Urban Fuels (LPG, Gobar Gas, CNG)',
        explanation:
          'Replacing rural firewood/dung cakes with LPG and gobar gas saves forests and women’s respiratory health; CNG in urban public transport cuts vehicular smog.',
      },
      {
        heading: '5. Strategy 3 — Biocomposting, Biopest Control & Traditional Knowledge',
        explanation:
          'Earthworm-based biocompost, natural predators/neem biopesticides, and eco-friendly traditional practices (bamboo drip irrigation, Ayurveda) sustain long-term soil and human health.',
      },
    ],
    economicReasoning:
      'Treating clean air, groundwater, and forests as costless open-access sinks creates huge negative externalities; sustainable technologies internalise ecological limits for inter-generational equity.',
    diagramOrTableTitle: 'Carrying Capacity vs Absorptive Capacity',
    diagramOrTable: {
      headers: ['Threshold Concept', 'Condition for Sustainability', 'Consequence When Violated'],
      rows: [
        ['Carrying Capacity', 'Extraction ≤ Regeneration AND Waste ≤ Assimilation', 'Resource depletion & biodiversity collapse'],
        ['Absorptive Capacity', 'Pollution remains within nature’s cleaning ability', 'Air/water toxicity, Global Warming, Ozone Depletion'],
      ],
    },
    example:
      'Phasing out CFCs under the Montreal Protocol (1987) helped begin healing the stratospheric ozone layer, while Delhi’s CNG bus shift improved urban air quality.',
    conclusion:
      'Economic progress and environmental conservation are complementary: only sustainable growth protects India’s natural capital for future generations.',
    keywords: ['4 Functions', 'Carrying Capacity', 'Absorptive Capacity', 'Supply-Demand Reversal', 'Brundtland 1987', 'Solar/CNG/Biocompost'],
  },
  {
    id: 'i6-8',
    book: 'ied',
    chapterNum: 8,
    chapterTitle: 'Comparative Development Experiences of India and Its Neighbours',
    topic: 'India, China & Pakistan Strategy & Outcome Comparison',
    question:
      'Compare the development strategies and outcomes of India, China, and Pakistan across economic reforms, sectoral transformation, and human development indicators (using NCERT 2015–19 reference data).',
    directIntro:
      'India (1947), Pakistan (1947), and China (1949) started developmental journeys around the same era with similar initial conditions, yet diverging reform timing and state policies produced strikingly different outcomes.',
    definition:
      'Comparative development analysis evaluates countries not merely by GDP growth, but also by demographic transition, sectoral transformation, Human Development Index (HDI), and democratic Liberty Indicators.',
    numberedPoints: [
      {
        heading: '1. Reform Timing & Strategy Contrast',
        explanation:
          'China launched reforms earliest in 1978 (after GLF 1958 & Cultural Revolution 1966–76), dismantling rural communes, adopting Dual Pricing, and building coastal SEZs. Pakistan started reforms in 1988, while India launched comprehensive LPG reforms in 1991.',
      },
      {
        heading: '2. Sectoral Transformation (2018–19 NCERT Ref.)',
        explanation:
          'China followed the classic shift from agriculture (7% GVA) into heavy manufacturing (41% GVA) and services (52%). India jumped straight from agriculture (16% GVA, yet 43% workforce) into services (54% GVA) with weaker manufacturing (30%). Pakistan lagged in industry (19% GVA) and relied heavily on remittances.',
      },
      {
        heading: '3. Demographic Profile (2017–18 NCERT Ref.)',
        explanation:
          'China’s One-Child Policy slowed population growth to 0.46% p.a. (urbanisation 59%), though later causing ageing concerns. India grew at 1.03% p.a. (high density 455/sq km). Pakistan recorded the fastest population growth (2.05% p.a.; fertility 3.6).',
      },
      {
        heading: '4. Human Development vs Liberty Indicators (2017–19 NCERT Ref.)',
        explanation:
          'China led HDI at 0.758 (Rank 85; poverty 1.7%, IMR 7.4) due to strong pre-1978 rural education, health, and land reforms. India scored HDI 0.647 (Rank 129; IMR 29.9), clearly ahead of Pakistan’s HDI 0.560 (Rank 152; IMR 57.2)—and India leads significantly in democratic Liberty Indicators.',
      },
    ],
    economicReasoning:
      'China’s pre-reform investments in mass literacy, basic rural health, and land equality prepared its workforce for post-1978 manufacturing exports, whereas Pakistan’s political instability and remittance dependence slowed industrial accumulation.',
    diagramOrTableTitle: 'Three-Country Snapshot (NCERT 2015–19 Reference Data)',
    diagramOrTable: {
      headers: ['Indicator (Ref. Year)', 'India', 'China', 'Pakistan'],
      rows: [
        ['Economic Reforms Year', '1991', '1978', '1988'],
        ['GDP Growth (2015–17)', '~7.3%', '~6.8%', '~5.3%'],
        ['Pop. Growth (2017–18)', '1.03%', '0.46%', '2.05%'],
        ['GVA: Agri / Ind / Serv (2018–19)', '16% / 30% / 54%', '7% / 41% / 52%', '24% / 19% / 57%'],
        ['HDI & Rank (2017–19)', '0.647 (Rank 129)', '0.758 (Rank 85)', '0.560 (Rank 152)'],
      ],
    },
    example:
      'Shenzhen SEZ transformed China’s export manufacturing, while India’s IT-service boom in Bengaluru and Hyderabad drove service-led growth.',
    conclusion:
      'India’s democratic resilience and high recent GDP growth offer major strengths, while China’s experience highlights the urgency of manufacturing job creation, mass healthcare, and schooling quality.',
    keywords: ['1978 vs 1988 vs 1991', 'Dual Pricing & SEZs', 'One-Child Policy', 'HDI vs Liberty Indicators', '2015–19 Ref. Data'],
  },
];

export const IED_EXTRA_CASE_STUDIES: UnifiedCaseStudy[] = [
  {
    id: 'ics-1',
    book: 'ied',
    chapterNum: 1,
    chapterTitle: 'Indian Economy on the Eve of Independence',
    topicTag: 'Drain of Wealth & Railways',
    title: 'Case Study (IED Ch 1): Export Surplus Without Domestic Prosperity',
    authenticityNote: 'Original CBSE-style practice case study (not an official past CBSE paper).',
    passage:
      'Between 1870 and 1940, India’s ports exported huge volumes of raw cotton, jute, tea, and wheat to Britain, generating a consistent surplus of merchandise exports over imports. Yet ordinary villagers faced repeated famines and virtually no rise in real per capita income (~0.5% p.a.). Meanwhile, newly laid railway tracks connected inland cotton belts to coastal ports.',
    subQuestions: [
      { label: 'Q1', marks: 1, q: 'Why did India’s large export surplus fail to bring gold and silver inflows into the country?', answer: 'Because the surplus was drained away to pay British "Home Charges", salaries of colonial officials, and war expenses.', explanation: 'Dadabhai Naoroji termed this the Drain of Wealth.' },
      { label: 'Q2', marks: 1, q: 'Mention one positive economic side-effect of British railways in India.', answer: 'Railways enabled long-distance travel and broke regional market isolation, fostering commercial integration.', explanation: 'Balanced NCERT assessment.' },
      { label: 'Q3', marks: 2, q: 'Why did commercialisation of agriculture increase rural vulnerability during famines?', answer: 'Land shifted from foodgrains to cash crops (indigo, cotton, jute) while landlords offered no irrigation or price insurance.', explanation: 'Food availability fell during crop failures.' },
    ],
  },
  {
    id: 'ics-2',
    book: 'ied',
    chapterNum: 2,
    chapterTitle: 'Indian Economy 1950–1990',
    topicTag: 'Green Revolution & IPR 1956',
    title: 'Case Study (IED Ch 2): From PL-480 Grain Imports to Protected Factories',
    authenticityNote: 'Original CBSE-style practice case study.',
    passage:
      'In the early 1960s, severe droughts forced India to import foodgrains under the US PL-480 programme. Within a decade, adopting HYV wheat seeds, chemical fertilisers, and tubewell irrigation in Punjab and Haryana lifted output dramatically. Simultaneously, under IPR 1956, basic steel and defence stayed with the public sector while high tariffs shielded domestic car and appliance makers from foreign imports.',
    subQuestions: [
      { label: 'Q1', marks: 1, q: 'Which trade strategy is illustrated by using high tariffs to shield local car makers?', answer: 'Inward-looking Import Substitution strategy.', explanation: 'Aimed to replace imports with domestic output.' },
      { label: 'Q2', marks: 1, q: 'Under IPR 1956, which schedule held 17 industries reserved exclusively for the state?', answer: 'Schedule A.', explanation: 'Schedule A = 17 exclusive state industries; Schedule B = 12 state-led mixed.' },
      { label: 'Q3', marks: 2, q: 'State one achievement and one drawback of protecting domestic industries with tariffs & quotas.', answer: 'Achievement: Built a diversified industrial base (avoiding dependence). Drawback: Lack of foreign competition bred poor quality and inefficiency.', explanation: 'Standard 1950–90 appraisal.' },
    ],
  },
  {
    id: 'ics-3',
    book: 'ied',
    chapterNum: 4,
    chapterTitle: 'Human Capital Formation in India',
    topicTag: 'Sources of HCF & Government Regulation',
    title: 'Case Study (IED Ch 4): Skill Training, Clean Water & Migration Gains',
    authenticityNote: 'Original CBSE-style practice case study.',
    passage:
      'A district polytechnic regulated under AICTE norms partnered with local textile factories to offer paid six-month machine maintenance apprenticeships alongside free vaccination camps and clean drinking water stations. Soon, trained rural graduates secured urban technician jobs paying nearly triple their earlier farm wages.',
    subQuestions: [
      { label: 'Q1', marks: 1, q: 'Identify two sources of Human Capital Formation directly seen in this case.', answer: 'On-the-job training (apprenticeships) and Expenditure on Health (vaccination & clean water) — also Education & Migration.', explanation: 'All 5 HCF sources reinforce productivity.' },
      { label: 'Q2', marks: 1, q: 'Which apex body regulates engineering and technical education in India?', answer: 'All India Council for Technical Education (AICTE).', explanation: 'NCERT regulates school curriculum; UGC covers universities; ICMR covers medical research.' },
      { label: 'Q3', marks: 2, q: 'Explain why Migration is treated as an investment in Human Capital.', answer: 'Workers incur upfront transport and higher urban living costs because increased lifetime earnings at the destination exceed those migration costs.', explanation: 'Rational investment decision.' },
    ],
  },
  {
    id: 'ics-4',
    book: 'ied',
    chapterNum: 7,
    chapterTitle: 'Environment and Sustainable Development',
    topicTag: 'Carrying Capacity & Eco-Strategies',
    title: 'Case Study (IED Ch 7): Solar Pumps, Gobar Gas & Biopest Control in Villages',
    authenticityNote: 'Original CBSE-style practice case study.',
    passage:
      'For decades, a cluster of semi-arid villages over-pumped groundwater using diesel generators while burning firewood indoors, shrinking water tables and worsening coughs. After adopting subsidised solar water pumps, community gobar-gas plants, and neem-based biopesticides, diesel smoke dropped and groundwater extraction slowed.',
    subQuestions: [
      { label: 'Q1', marks: 1, q: 'Which environmental limit was violated when diesel pumps extracted groundwater faster than monsoon recharge?', answer: 'Carrying capacity of the environment.', explanation: 'Extraction exceeded rate of regeneration.' },
      { label: 'Q2', marks: 1, q: 'Name two sustainable development strategies adopted in the village.', answer: 'Use of non-conventional solar energy, gobar gas/cleaner fuel, and biopest control.', explanation: 'Matches NCERT Ch. 7 strategies.' },
      { label: 'Q3', marks: 2, q: 'How does replacing firewood with gobar gas / LPG benefit both environment and households?', answer: 'It reduces deforestation and greenhouse emissions while eliminating toxic indoor kitchen smoke.', explanation: 'Health + ecological win.' },
    ],
  },
];

export const IED_EXTRA_QUESTION_BANK: UnifiedQuestionItem[] = [
  {
    id: 'iq-1',
    book: 'ied',
    chapterNum: 1,
    chapterTitle: 'Indian Economy on the Eve of Independence',
    topic: 'Demographic Profile',
    marks: '1 Mark',
    difficulty: 'Easy',
    questionType: 'CBSE PYQ-Aligned',
    commandWord: 'Identify',
    sourceNote: 'CBSE Board Pattern — Historical Fact',
    question: 'Why is 1921 known as the "Year of Great Divide" in India’s demographic history?',
    answerPoints: [
      'Before 1921, India was in the first stage of demographic transition with high birth and death rates and fluctuating population.',
      'From 1921 onwards, death rates began declining while birth rates stayed high, marking the second stage of steady population growth.',
    ],
    keywords: ['1921', 'Stage 1 to Stage 2', 'demographic transition'],
  },
  {
    id: 'iq-2',
    book: 'ied',
    chapterNum: 2,
    chapterTitle: 'Indian Economy 1950–1990',
    topic: 'Industrial Policy & SSIs',
    marks: '3 Marks',
    difficulty: 'Medium',
    questionType: 'Short Answer',
    commandWord: 'Explain',
    question: 'Why did Indian planners promote Small-Scale Industries (SSIs) following the Karve Committee (1955) recommendations?',
    answerPoints: [
      'Labour-Intensive Employment: SSIs use more labour per unit of capital than large factories, absorbing India’s large workforce.',
      'Rural & Regional Balance: SSIs can be set up in small towns and villages, preventing excessive urban migration.',
      'Policy Protection: Certain products were reserved exclusively for SSIs and supported with lower excise duties and bank loans.',
    ],
    keywords: ['Karve Committee 1955', 'labour-intensive', 'product reservation'],
  },
  {
    id: 'iq-3',
    book: 'ied',
    chapterNum: 3,
    chapterTitle: 'Liberalisation, Privatisation and Globalisation',
    topic: 'Financial & Tax Reforms',
    marks: '4 Marks',
    difficulty: 'Medium',
    questionType: 'CBSE PYQ-Aligned',
    commandWord: 'Explain',
    sourceNote: 'CBSE Sample Paper Pattern — NEP 1991',
    question: 'Explain the major Financial Sector Reforms and Tax Reforms introduced under Liberalisation in 1991.',
    answerPoints: [
      'Financial Sector Reforms: RBI’s role shifted from strict regulator to facilitator; private Indian and foreign banks were permitted; FII limits were opened up.',
      'Tax Reforms: Direct income and corporate tax rates were progressively lowered to improve voluntary compliance and curb evasion; indirect taxes were simplified toward a common national market.',
    ],
    keywords: ['regulator to facilitator', 'private banks', 'FII', 'tax compliance'],
  },
  {
    id: 'iq-4',
    book: 'ied',
    chapterNum: 4,
    chapterTitle: 'Human Capital Formation in India',
    topic: 'Human Capital vs Human Development',
    marks: '3 Marks',
    difficulty: 'Medium',
    questionType: 'CBSE PYQ-Aligned',
    commandWord: 'Distinguish',
    sourceNote: 'CBSE Board Pattern — Conceptual Distinction',
    question: 'Distinguish between Human Capital and Human Development.',
    answerPoints: ['Presented in structured basis table below.'],
    comparisonTable: {
      headers: ['Basis', 'Human Capital', 'Human Development'],
      rows: [
        ['Core View', 'Treats education and health as a means to increase labour productivity.', 'Treats education and health as integral to human well-being (ends in themselves).'],
        ['Test of Investment', 'Judges spending worthwhile mainly if it raises output/income.', 'Values basic literacy and health even if productivity does not immediately rise.'],
        ['Scope', 'Narrower, income- and production-centric.', 'Broader, human capability- and dignity-centric.'],
      ],
    },
    keywords: ['means to an end', 'ends in themselves', 'productivity vs well-being'],
  },
  {
    id: 'iq-5',
    book: 'ied',
    chapterNum: 5,
    chapterTitle: 'Rural Development',
    topic: 'Agricultural Marketing Reforms',
    marks: '4 Marks',
    difficulty: 'Medium',
    questionType: 'Short Answer',
    commandWord: 'Discuss',
    question: 'Discuss four measures initiated by the government to improve Agricultural Marketing in India.',
    answerPoints: [
      '1. Regulated Markets: Prevent faulty weighing and middlemen manipulation via transparent open auctions.',
      '2. Physical Infrastructure: Building rural roads, warehouses, godowns, and cold storages to prevent distress sales.',
      '3. Cooperative Marketing: Farmer collectives (such as Amul) strengthen small farmers’ bargaining power.',
      '4. Policy Instruments: Assurance of Minimum Support Price (MSP), Buffer Stocks, and Public Distribution System (PDS).',
    ],
    keywords: ['Regulated Markets', 'Cold Storage', 'Amul Cooperative', 'MSP & PDS'],
  },
  {
    id: 'iq-6',
    book: 'ied',
    chapterNum: 6,
    chapterTitle: 'Employment: Growth, Informalisation and Other Issues',
    topic: 'Worker-Population Ratio & Gender Gap',
    marks: '3 Marks',
    difficulty: 'Medium',
    questionType: 'Application',
    commandWord: 'Analyse',
    question: 'Why is the Worker-Population Ratio (WPR) generally higher in rural areas than in urban areas, yet lower for women than for men in official statistics?',
    answerPoints: [
      'Rural > Urban: Widespread rural poverty forces people to accept low-paying survival work early rather than staying longer in higher education as urban youth do.',
      'Women Lower in Official Counts: Many rural and urban women perform vital unpaid household care and family farm support that standard GNP accounting omits, alongside lower formal wage access.',
    ],
    keywords: ['rural poverty', 'longer urban schooling', 'unpaid care work'],
  },
  {
    id: 'iq-7',
    book: 'ied',
    chapterNum: 7,
    chapterTitle: 'Environment and Sustainable Development',
    topic: 'Global Warming vs Ozone Depletion',
    marks: '3 Marks',
    difficulty: 'Easy',
    questionType: 'Short Answer',
    commandWord: 'Distinguish',
    question: 'Distinguish between Global Warming and Ozone Depletion.',
    answerPoints: ['Presented in structured basis table below.'],
    comparisonTable: {
      headers: ['Basis', 'Global Warming', 'Ozone Depletion'],
      rows: [
        ['Meaning', 'Gradual rise in average temperature of Earth’s lower atmosphere.', 'Thinning of protective stratospheric ozone layer around Earth.'],
        ['Primary Cause', 'Greenhouse gases like CO₂ and methane from fossil fuels & deforestation.', 'Chlorofluorocarbons (CFCs) from refrigerants and aerosols.'],
        ['Impact / Treaty', 'Melting glaciers, rising sea levels, erratic monsoons (Kyoto/Paris).', 'Harmful UV radiation causing skin cancer & crop damage (Montreal Protocol 1987).'],
      ],
    },
    keywords: ['greenhouse gases', 'CFCs', 'Montreal Protocol 1987'],
  },
  {
    id: 'iq-8',
    book: 'ied',
    chapterNum: 8,
    chapterTitle: 'Comparative Development Experiences of India and Its Neighbours',
    topic: 'China Pre-Reform Foundations & Liberty Indicators',
    marks: '4 Marks',
    difficulty: 'Hard',
    questionType: 'Application',
    commandWord: 'Analyse',
    question: 'Why did China’s 1978 economic reforms deliver faster industrial growth than Pakistan’s 1988 reforms, and why must HDI be paired with Liberty Indicators?',
    answerPoints: [
      'China’s Pre-1978 Foundations: Decentralised rural schooling, universal basic health, and land reforms created a healthy, literate workforce before market reforms and coastal SEZs opened.',
      'Pakistan’s Constraints: Political instability, over-reliance on volatile agriculture, external debt, and inward remittances rather than domestic manufacturing hampered growth.',
      'Need for Liberty Indicators: HDI ignores democratic voting, free speech, and judicial independence—areas where democratic India excels beyond raw HDI rankings.',
    ],
    keywords: ['pre-reform health/education', 'SEZs', 'remittance dependence', 'Liberty Indicators'],
  },
];

export const IED_CHAPTER_QUICK_REVISION: ChapterQuickRevisionPack[] = [
  {
    book: 'ied',
    chapterNum: 1,
    chapterTitle: 'Indian Economy on the Eve of Independence',
    onePageSummary: [
      'British rule reduced India to a raw material exporter and finished-goods market; real per capita output grew ~0.5% p.a.',
      'Agriculture (70–75% workforce) suffered under Zamindari exploitation and forced cash-crop commercialisation.',
      'Two-fold tariff policy destroyed traditional Indian handicrafts; TISCO (1907) was a rare modern enterprise; capital goods remained absent.',
      '1921 = Year of Great Divide; Literacy ~16% (female ~7%); IMR ~218/1,000; Railways (1850) brought unintended market integration.',
    ],
    definitions: [
      { term: 'Drain of Wealth', meaning: 'Unrequited transfer of India’s export surplus to Britain without return (Dadabhai Naoroji).' },
      { term: 'Year of Great Divide (1921)', meaning: 'Transition from Stage 1 (fluctuating pop.) to Stage 2 (steady pop. growth).' },
    ],
    keywords: ['Zamindari', 'Commercialisation', 'De-industrialisation', 'TISCO 1907', 'Suez Canal 1869', 'Home Charges'],
    comparisonHighlights: ['Pre-1921 vs Post-1921 Demographics', 'Positive vs Exploitative Railway Impacts'],
    diagramNames: ['Timeline of Major Indian Economic Developments (1947–2017)'],
    sixMarkOutlines: ['Agricultural & Industrial stagnation + Positive side-effects of British rule'],
    importantFacts: ['First official Census: 1881 | Railways: 1850 (First train 1853) | TISCO: 1907 | Great Divide: 1921.'],
    frequentlyTested: ['Why export surplus did not bring gold into India', 'V.K.R.V. Rao’s significant income estimates'],
    checklist: ['Memorise 5 key colonial dates', 'Explain Drain of Wealth clearly', 'List 3 positive railway side-effects'],
  },
  {
    book: 'ied',
    chapterNum: 2,
    chapterTitle: 'Indian Economy 1950–1990',
    onePageSummary: [
      'Mixed economy chosen; Planning Commission (1950); 4 Plan Goals: Growth, Modernisation, Self-Reliance, Equity.',
      'Agriculture: Land Reforms (Zamindari abolition, Land ceiling in Kerala/WB) + Green Revolution (mid-1960s HYV wheat/rice, marketable surplus).',
      'Industry: IPR 1956 (Schedule A: 17 public, B: 12 mixed, C: licensed private) + Karve Committee (1955) for rural SSIs.',
      'Trade: Inward-looking Import Substitution protected by Tariffs (import taxes) and Quotas (volume limits).',
    ],
    definitions: [
      { term: 'Marketable Surplus', meaning: 'Produce sold in the market after keeping enough for family self-consumption.' },
      { term: 'Import Substitution', meaning: 'Replacing foreign imports with domestic production behind tariffs and quotas.' },
    ],
    keywords: ['P.C. Mahalanobis', 'Perspective Plan', 'HYV Seeds', 'IPR 1956 Schedules', 'Karve Committee', 'Licence Raj'],
    comparisonHighlights: ['Tariffs vs Quotas', 'Public vs Private Sector (IPR 1956)', 'Land Reforms vs Green Revolution'],
    diagramNames: ['Four Common Goals of Five Year Plans', 'Agricultural Transformation Flowchart', 'IPR 1956 & SSI Architecture'],
    sixMarkOutlines: ['4 Goals of Plans + Critical evaluation of Green Revolution'],
    importantFacts: ['SSI asset limit in 1950: ₹5 lakh | Schedule A: 17 | Schedule B: 12 | Subsidies debate (equity vs fiscal burden).'],
    frequentlyTested: ['Modernisation ≠ Westernisation', 'Why public sector got commanding heights in 1956'],
    checklist: ['List all 4 plan goals with meanings', 'Memorise IPR 1956 Schedules', 'Prepare balanced Subsidies debate'],
  },
  {
    book: 'ied',
    chapterNum: 3,
    chapterTitle: 'Liberalisation, Privatisation and Globalisation: An Appraisal',
    onePageSummary: [
      '1991 Crisis: <2 weeks forex, inflation, fiscal deficits, Gulf War oil shock → $7B IMF/IBRD loan.',
      'Stabilisation (short term) + Structural LPG Reforms: Liberalisation (delicensing, RBI facilitator, tax cuts, rupee devaluation), Privatisation (disinvestment, Navratnas), Globalisation (outsourcing, WTO 1995).',
      'Appraisal: GDP & IT/BPO services & forex boomed, but agriculture slowed (public investment fell) and jobless growth persisted.',
      'Syllabus Policy Context: Demonetisation (8 Nov 2016) & GST (1 July 2017 — "One Nation, One Tax").',
    ],
    definitions: [
      { term: 'Disinvestment', meaning: 'Selling part of the government’s equity share in PSUs to private/public investors.' },
      { term: 'Outsourcing', meaning: 'Hiring regular IT/BPO services from overseas agencies at lower cost.' },
    ],
    keywords: ['Stabilisation vs Structural', 'Delicensing', 'RBI Facilitator', 'WTO 1995', '8 Nov 2016', '1 July 2017'],
    comparisonHighlights: ['Liberalisation vs Privatisation', 'Privatisation vs Globalisation', 'Pre-1991 vs Post-1991 Economy'],
    diagramNames: ['NEP 1991 Crisis → Stabilisation & LPG Flowchart'],
    sixMarkOutlines: ['Critical Appraisal of 1991 LPG Reforms across Growth, Jobs, Agri & Industry'],
    importantFacts: ['GATT (1948) → WTO (1995). Do not confuse historical Demonetisation/GST textbook purpose with current tax slabs.'],
    frequentlyTested: ['Why India is a top outsourcing destination', 'Why farm growth slowed post-1991'],
    checklist: ['Distinguish Stabilisation vs Structural', 'Recall exact dates for NEP, WTO, DeMon & GST', 'Prepare balanced LPG appraisal'],
  },
  {
    book: 'ied',
    chapterNum: 4,
    chapterTitle: 'Human Capital Formation in India',
    onePageSummary: [
      '5 HCF Sources: Education, Health, On-the-Job Training, Migration, Information.',
      'Human Capital (means to productivity) vs Human Development (ends in well-being); Physical Capital (tangible/separable) vs Human Capital (intangible/inseparable).',
      'Regulators: NCERT, UGC, AICTE, ICMR; RTE Act (2009, ages 6–14); Education Commission (1964–66) 6% of GDP goal.',
      'Challenges: Funding shortfall (<6% GDP), educated unemployment, gender/rural gaps, brain drain.',
    ],
    definitions: [
      { term: 'Human Capital Formation', meaning: 'Process of adding to the stock of skills, health, and expertise over time.' },
      { term: 'Human Development', meaning: 'Treating education and health as integral to human dignity and capability.' },
    ],
    keywords: ['5 HCF Sources', 'NCERT / UGC / AICTE / ICMR', 'RTE Act 2009', '6% GDP Target', 'Positive Externalities'],
    comparisonHighlights: ['Human Capital vs Human Development', 'Physical Capital vs Human Capital'],
    diagramNames: ['Human Capital Formation: 5 Core Sources & Growth Cycle'],
    sixMarkOutlines: ['5 Sources of HCF + 4 Persistent Challenges in India'],
    importantFacts: ['Preventive, Curative & Social medicine + clean drinking water are all counted as Health inputs.'],
    frequentlyTested: ['Why Migration is a source of HCF', 'Human Capital vs Human Development distinction'],
    checklist: ['List all 5 sources with examples', 'Match NCERT/UGC/AICTE/ICMR roles', 'Master both comparison tables'],
  },
  {
    book: 'ied',
    chapterNum: 5,
    chapterTitle: 'Rural Development',
    onePageSummary: [
      'Credit: Non-institutional (moneylenders, debt traps) vs Institutional (NABARD 1982 apex, RRBs, Co-ops, SHGs with no collateral).',
      'Agri Marketing: 4 Govt measures (Regulated markets, Storage infra, Co-ops like Amul, MSP/Buffer/PDS) + Alternative channels (Apni Mandi, Rythu Bazaar, Uzhavar Sandies).',
      'Diversification: Animal husbandry (Operation Flood), Fisheries, Horticulture (Golden Revolution 1991–2003), IT.',
      'Organic Farming: Restores soil with compost/neem, avoids synthetic chemicals; initial yield dip & short shelf life.',
    ],
    definitions: [
      { term: 'NABARD (1982)', meaning: 'Apex coordinating agency for all rural credit institutions in India.' },
      { term: 'Golden Revolution', meaning: 'Rapid growth in horticulture and honey production during 1991–2003.' },
    ],
    keywords: ['NABARD 1982', 'SHGs', 'Distress Sale', 'Operation Flood', 'Rythu Bazaar', 'Organic Farming'],
    comparisonHighlights: ['Institutional vs Non-Institutional Credit', 'Organic vs Conventional Farming'],
    diagramNames: ['Rural Credit Structure', 'Agricultural Marketing Reforms'],
    sixMarkOutlines: ['Role of NABARD & SHGs + Agricultural Diversification & Organic Farming'],
    importantFacts: ['Sikkim became India’s first fully organic state; SHGs bypass collateral barriers.'],
    frequentlyTested: ['How SHGs empower rural women', 'Balanced evaluation of organic farming'],
    checklist: ['Memorise 4 marketing measures + 3 direct mandis', 'Contrast Operation Flood vs Golden Revolution'],
  },
  {
    book: 'ied',
    chapterNum: 6,
    chapterTitle: 'Employment: Growth, Informalisation and Other Issues',
    onePageSummary: [
      'Worker contributes to GNP; WPR = (Total Workers / Total Population) × 100. Rural WPR > Urban; Male > Female.',
      'Employment Status: Self-employed (~52%) > Casual Wage (~25%) > Regular Salaried (~23%).',
      'Formal Sector (Public + Private ≥10 hired workers) vs Informal Sector (<10 hired workers, >90% workforce, no social security).',
      'Key Challenges: Jobless growth, Casualisation, Disguised (marginal productivity = 0), Seasonal, and Open unemployment; MGNREGA.',
    ],
    definitions: [
      { term: 'Labour Force vs Workforce', meaning: 'Labour Force = Employed + Job seekers; Workforce = Employed persons only.' },
      { term: 'Disguised Unemployment', meaning: 'Surplus workers whose removal leaves total output unchanged.' },
    ],
    formulas: [{ name: 'WPR', formula: '(Total Workers / Total Population) × 100' }],
    keywords: ['WPR Formula', '10-Worker Rule', 'Casualisation', 'Informalisation', 'Jobless Growth', 'MGNREGA'],
    comparisonHighlights: ['Formal vs Informal Sector', 'Regular Salaried vs Casual Labourers', 'Labour Force vs Workforce'],
    diagramNames: ['Workforce Classification, WPR & Informalisation Structure'],
    sixMarkOutlines: ['Informalisation + 3 Types of Unemployment + Sustainable Job Measures'],
    importantFacts: ['Temporarily ill/absent regular employees ARE still counted as workers.'],
    frequentlyTested: ['WPR numerical calculation', 'Why Rural WPR exceeds Urban WPR'],
    checklist: ['Practice WPR numericals', 'Quote the ≥10 hired workers rule', 'Give rural farm example for Disguised Unemployment'],
  },
  {
    book: 'ied',
    chapterNum: 7,
    chapterTitle: 'Environment and Sustainable Development',
    onePageSummary: [
      '4 Functions: Supplies resources, Assimilates waste, Sustains biodiversity/life, Aesthetic services.',
      'Crisis when Extraction > Regeneration (Carrying Capacity) & Pollution > Assimilation (Absorptive Capacity) → Supply-Demand reversal.',
      'Global Threats: Global Warming (greenhouse CO₂/methane) & Ozone Depletion (CFCs, Montreal Protocol 1987); CPCB monitors norms.',
      '6 Strategies: Solar/Wind, LPG/Gobar Gas, CNG, Mini-Hydel, Traditional Knowledge, Biocompost & Biopest Control.',
    ],
    definitions: [
      { term: 'Carrying Capacity', meaning: 'Resource extraction ≤ regeneration AND waste ≤ nature’s assimilating capacity.' },
      { term: 'Sustainable Development', meaning: 'Meeting present needs without compromising future generations’ ability to meet theirs (Brundtland 1987).' },
    ],
    keywords: ['4 Functions', 'Carrying vs Absorptive Capacity', 'CPCB 1974', 'Montreal Protocol 1987', '6 Eco-Strategies'],
    comparisonHighlights: ['Economic Growth vs Sustainable Development', 'Global Warming vs Ozone Depletion'],
    diagramNames: ['Environment Functions, Crisis Thresholds & Sustainable Strategies'],
    sixMarkOutlines: ['4 Environment Functions + Crisis Reversal + 4 Sustainable Strategies'],
    importantFacts: ['Brundtland Commission Report: "Our Common Future" (1987).'],
    frequentlyTested: ['Distinguish Carrying vs Absorptive Capacity', 'List 4–6 practical Indian eco-strategies'],
    checklist: ['Memorise 4 functions + 6 strategies', 'Quote Brundtland definition accurately'],
  },
  {
    book: 'ied',
    chapterNum: 8,
    chapterTitle: 'Comparative Development Experiences of India and Its Neighbours',
    onePageSummary: [
      'Reforms Timeline: China 1978 (after GLF 1958 & Cultural Revolution 1966–76), Pakistan 1988, India 1991.',
      'China 1978: Dismantled rural communes, introduced Dual Pricing & coastal SEZs; One-Child Policy (1979) slowed growth to 0.46% p.a.',
      '2018–19 GVA Shift: China led in Manufacturing (41%), India in Services (54%, 43% workers still in agri), Pakistan lagged in Industry (19%).',
      '2017–19 HDI: China 0.758 (Rank 85) > India 0.647 (Rank 129) > Pakistan 0.560 (Rank 152); India leads in democratic Liberty Indicators.',
    ],
    definitions: [
      { term: 'Dual Pricing (China 1978)', meaning: 'Quotas traded at state-fixed prices while surplus output sold at market prices.' },
      { term: 'Liberty Indicators', meaning: 'Measures of democratic participation, citizen rights, and judicial independence.' },
    ],
    keywords: ['GLF 1958', 'Communes', 'SEZs', 'One-Child Policy', 'Liberty Indicators', '2015–19 Ref. Data'],
    comparisonHighlights: ['India vs China', 'India vs Pakistan', 'China vs Pakistan', 'All 3 Countries Combined Table'],
    diagramNames: ['India, China & Pakistan Comparative Metrics Visual (2015–19 Ref.)'],
    sixMarkOutlines: ['Strategy, Sectoral Shift, Demographics & HDI Comparison of India, China & Pakistan'],
    importantFacts: ['ALWAYS cite NCERT reference years (2015–17, 2017–18, 2018–19) when quoting country statistics.'],
    frequentlyTested: ['Why China succeeded faster after 1978', 'Why HDI must be supplemented with Liberty Indicators'],
    checklist: ['Compare 1978 vs 1988 vs 1991 reforms', 'Memorise 2017–19 HDI scores & ranks', 'Include reference years on every stat'],
  },
];
