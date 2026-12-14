import { IedLesson } from '../types';

export const UNIT8_LESSONS: IedLesson[] = [
  // =========================================================================
  // LESSON 13: INDIA, PAKISTAN AND CHINA — COMPARATIVE DEVELOPMENT EXPERIENCE
  // =========================================================================
  {
    id: 13,
    unit: 8,
    unitTitle: 'Unit 8: Development Experience of India — A Comparison with Neighbours',
    title: 'India, Pakistan and China: Comparative Development Experience',
    subtitle: 'Development strategies (GLF, Cultural Revolution, 1978 Reforms, 1991 NEP, 1988 Pakistan Reforms), Growth, Demographics, Sectoral Share & HDI Tables',
    readTime: '16 mins',
    syllabusNote:
      'Data Accuracy Note: Statistical indicators below follow NCERT Indian Economic Development comparative tables with explicit reference years (2015–2017 / 2017–2019 UNDP & World Bank data) as prescribed for Class 12 board study—these historical textbook benchmarks should not be treated as live present-day statistics.',
    overview:
      'Compare how three Asian neighbours—India, China, and Pakistan—began modern development around 1947–49 with similar poverty, took very different policy paths, and achieved starkly different economic and human development outcomes.',
    topics: [
      {
        id: 'l13-t1',
        topicName: 'Development Paths & Major Policy Milestones (India, China & Pakistan)',
        simpleMeaning:
          'All three neighbours started around the same time: India & Pakistan became independent in August 1947, and the People’s Republic of China was established in 1949. All three began with Five Year Plans—yet China reformed 13 years earlier (1978) than India (1991)!',
        ncertDefinition:
          'Comparative development experience studies the institutional strategies, structural transformation, demographic trends, economic growth, and human development indicators of India, China, and Pakistan since the late 1940s.',
        easyEnglish:
          'Let’s trace each country’s story cleanly! (1) INDIA: Democratic Mixed Economy; First Five Year Plan in 1951; Import Substitution until 1991; launched major LPG Economic Reforms in 1991. (2) CHINA: Established People’s Republic of China in 1949 under single-party rule; First Plan in 1953; launched "Great Leap Forward" (1958) to industrialise villages rapidly via backyard steel furnaces & "Commune" collective farms (30 million died in famine when Russia withdrew engineers & drought struck); launched "Great Proletarian Cultural Revolution" (1966–76, students/professionals sent to countryside); finally in **1978** launched bold Economic Reforms in phases (first agriculture/communes broken into household plots & dual pricing, then industry & Special Economic Zones [SEZs] inviting FDI!)—plus introduced the One-Child Policy (1979) slowing population growth. (3) PAKISTAN: Mixed economy; First Plan in 1956 (Medium Term Plan); Green Revolution raised farm mechanisation in the 1960s; nationalised capital goods industries in the 1970s; reversed to denationalisation & private incentives in the late 1970s/1980s and introduced major reforms in **1988**, funded heavily by foreign aid and overseas worker remittances.',
        detailedExplanation: [
          'Key Starting & Reform Dates: India (Independence 1947; 1st FYP 1951; Reforms 1991) | China (PRC 1949; 1st FYP 1953; Reforms 1978) | Pakistan (Independence 1947; 1st FYP 1956; Reforms 1988).',
          'China’s Great Leap Forward (1958): Campaign by Mao Zedong to rapidly industrialise agriculture-heavy China by encouraging people to set up steel furnaces in backyards and forming Communes (26,000+ collective farms). Faced setbacks due to severe drought and Soviet Union withdrawing experts.',
          'China’s Cultural Revolution (1966–76): Mao sent students and professionals to work and learn from the countryside, disrupting education and industry temporarily.',
          'China’s 1978 Two-Phase Reforms: Phase 1 (Agriculture, Foreign Trade, Investment) dismantled Communes into individual household land plots (keeping part output, selling excess in markets) & Dual Pricing (fixed quota price + free market price). Phase 2 (Industrial Sector) allowed private/Township & Village Enterprises (TVEs) to compete with State-Owned Enterprises (SOEs) and opened Special Economic Zones (SEZs) to attract massive FDI.',
          'Pakistan’s Trajectory: Followed mixed economy with heavy state protection in 1950s–60s, nationalisation of capital industries in early 1970s, denationalisation in late 1970s, and 1988 economic reforms—supported by Middle East worker remittances and Western financial aid, though slowed later by political instability and weak tax/export manufacturing.',
        ],
        whyImportant:
          'Years (1951/1953/1956 plans; 1978/1988/1991 reforms), Great Leap Forward (1958), Communes, Dual Pricing, and SEZs are top CBSE board questions.',
        indianExample:
          'Just as China’s Shenzhen SEZ drew global electronics factories after 1978, India’s post-1991 reforms sparked IT hubs in Bengaluru and Hyderabad.',
        features: [
          'Plan launch years: India (1951), China (1953), Pakistan (1956).',
          'Reform years: China (1978), Pakistan (1988), India (1991).',
          'China’s unique tools: GLF (1958), Communes, Cultural Revolution (1966–76), Dual Pricing & SEZs (1978), One-Child Policy (1979).',
        ],
        comparisonTable: {
          title: 'Table 1: India vs. China — Strategy & Economic Comparison (NCERT Reference Period 2015–19)',
          headers: ['Parameter', 'India', 'China'],
          rows: [
            ['Political & Economic Model', 'Democratic Mixed Economy', 'Single-party Socialist Market Economy (since 1978)'],
            ['First Five Year Plan & Reforms', 'FYP: 1951 | Reforms: 1991', 'FYP: 1953 | Reforms: 1978 (13 years earlier)'],
            ['Population Growth & Fertility', 'Faster growth; higher fertility (~2.2 in 2017–19)', 'Slowest growth due to One-Child Policy (~1.7 fertility)'],
            ['Primary Driver of GDP Growth', 'Service Sector (>50% of GVA)', 'Manufacturing / Industrial Sector (~41% of GVA)'],
            ['Human Development (HDI 2019)', 'HDI ~0.645 (Rank ~130); Life Exp ~69.7 yrs', 'HDI ~0.761 (Rank ~85); Life Exp ~76.9 yrs'],
          ],
        },
        examPoints: [
          'Always mention Dual Pricing & SEZs when explaining China’s 1978 reform success.',
          'Explain why China’s 1958–1978 pre-reform rural health, land reform, and literacy campaigns laid a strong base for its post-1978 boom (Amartya Sen / NCERT point).',
        ],
        commonMistakes: [
          'Mixing up Plan years (India 1951, China 1953, Pakistan 1956) and Reform years (China 1978, Pakistan 1988, India 1991).',
        ],
        quickSummary:
          'China launched market reforms in 1978 via Dual Pricing & SEZs after GLF/Cultural Revolution; Pakistan reformed in 1988; India launched LPG reforms in 1991.',
        practiceQuestions: [
          {
            q: 'Explain the "Dual Pricing" policy adopted during China’s 1978 economic reforms.',
            marks: '3 Marks',
            answer:
              'Under Dual Pricing, farmers and industrial units were required to buy and sell fixed quantities of inputs and outputs at prices fixed by the government, while quantities above the quota could be bought and sold at free market prices.',
          },
        ],
      },
      {
        id: 'l13-t2',
        topicName: 'Explaining Every Indicator & Comparing India, Pakistan and China',
        simpleMeaning:
          'Before reading comparison tables, let’s make sure you understand what every number means: GDP growth, Population Density, Sex Ratio, Fertility Rate, Sectoral Share, and HDI!',
        ncertDefinition:
          'Comparative indicators cover Demographic Indicators (population, annual growth rate, density, sex ratio, fertility rate, urbanisation), Growth & Sectoral Indicators (GDP growth, GVA & workforce share in Agriculture/Industry/Services), and Human Development Indicators (HDI, Life Expectancy, Mean Years of Schooling, IMR, MMR, Access to Sanitation).',
        easyEnglish:
          'Simple guide to every indicator before you compare: (1) Population Density = people living per sq km (India is MOST densely populated ~455/sq km; China has huge land area so density is low ~148/sq km!). (2) Sex Ratio = females per 1,000 males (all three show son-preference bias below 1,000: ~924 India, ~949 China, ~943 Pakistan in 2017–19 NCERT data). (3) Fertility Rate = average children born per woman (China lowest ~1.7 due to One-Child Policy; Pakistan highest ~3.6; India ~2.2). (4) Urbanisation = % living in cities (China highest ~60%; India ~34%; Pakistan ~37%). (5) Sectoral Development = China moved smoothly from farms to FACTORIES (Industry), whereas India jumped from farms straight to SERVICES (IT/BPO), while nearly 43–45% of Indian workers remained in agriculture! (6) Human Development Index (HDI) = UNDP composite score combining Health (Life Expectancy), Education (Years of Schooling), and Income (GNI per capita PPP): China leads clearly on HDI, Life Expectancy, lower IMR/MMR, and poverty reduction, India ranks middle, and Pakistan lags behind (except slightly better sanitation/early urbanization metrics in some periods).',
        detailedExplanation: [
          'India vs Pakistan (Table 2): Both started with mixed economies in 1947. Pakistan grew faster initially in the 1960s–80s (aided by Green Revolution & Gulf remittances), but slowed later due to political instability, heavy dependence on foreign loans/remittances, and weak manufacturing/tax base. India pulled clearly ahead in GDP growth, IT/service exports, HDI (~0.645 vs ~0.557 in 2019 NCERT table), Life Expectancy, Literacy, and lower fertility (~2.2 vs ~3.6).',
          'China vs Pakistan (Table 3): China leads Pakistan decisively across GDP growth, manufacturing scale (~41% vs ~19% GVA share), poverty elimination, HDI (~0.761 vs ~0.557), Life Expectancy (~76.9 vs ~67.3 yrs), IMR (~7 vs ~57 per 1,000), and population control (~0.46% growth vs ~2.05% in 2017–19).',
          'Liberty Indicator (Important NCERT Note): Standard HDI measures income, health, and education—it misses "Liberty Indicators" (political democracy, constitutional rights, independent judiciary, freedom of press), where democratic India enjoys an important qualitative advantage over China.',
          'All statistical data below explicitly carry NCERT reference years (2015–17 / 2017–19 UNDP & World Bank data).',
        ],
        whyImportant:
          'CBSE frequently gives one comparative data table from Lesson 13 and asks 3–4 mark analytical questions comparing growth, sectoral shift, density, fertility, or HDI!',
        indianExample:
          'India’s democratic institutions and independent media reflect high Liberty Indicators, while China’s Shenzhen/Shanghai manufacturing belt shows rapid secondary-sector employment shift.',
        features: [
          'China leads in GDP scale, Manufacturing, HDI, Life Expectancy & low IMR/MMR.',
          'India leads in Service-led growth, Democracy/Liberty Indicators & outpaces Pakistan in HDI/Education.',
          'Pakistan faces high population growth (~2.05%) and remittance/loan dependence.',
        ],
        comparisonTable: {
          title: 'Table 2: India vs. Pakistan — Key Development Indicators (NCERT Data: 2017–19)',
          headers: ['Indicator (Reference Year)', 'India', 'Pakistan'],
          rows: [
            ['Economic Reform Year', '1991 (LPG Policy)', '1988 (Reforms amid aid dependence)'],
            ['Annual Population Growth (2017–19)', '~1.03%', '~2.05% (Very High)'],
            ['Fertility Rate (2017–19)', '~2.2 births/woman', '~3.6 births/woman'],
            ['GDP Growth (2015–17)', '~7.3%', '~5.3%'],
            ['HDI Value & Rank (2019)', '0.645 (Rank 130)', '0.557 (Rank 154)'],
            ['Infant Mortality Rate (2019)', '29.9 per 1,000 live births', '57.2 per 1,000 live births'],
          ],
        },
        examPoints: [
          'Always write the reference year (e.g., 2017–19) when citing NCERT table numbers.',
          'Remember "Liberty Indicator" as the qualitative gap in HDI comparisons.',
        ],
        commonMistakes: [
          'Saying China has higher Population Density than India—India’s density (~455/sq km) is >3× China’s (~148/sq km) because China’s land area is much larger!',
        ],
        quickSummary:
          'China leads on growth, manufacturing, urbanisation, and HDI; India leads Pakistan in growth, services, HDI, and democracy/liberty indicators.',
        practiceQuestions: [
          {
            q: 'Despite having the largest population among the three countries, China has the lowest population density. Why?',
            marks: '2 Marks',
            answer:
              'Population density equals population divided by geographical area. Because China has a vastly larger geographical land area than India and Pakistan, its population per square kilometre (~148 in 2017–19) is the lowest (~455 in India, ~275 in Pakistan).',
          },
        ],
      },
      {
        id: 'l13-t3',
        topicName: 'China vs. Pakistan & Combined Three-Country Comparison Tables',
        simpleMeaning:
          'Let’s review two dedicated side-by-side reference tables: China vs Pakistan, and All Three Countries Together (India, China, Pakistan) across Demography, Sectors, and HDI!',
        ncertDefinition:
          'Sectoral transformation compares how Agriculture, Industry, and Services contribute to Gross Value Added (GVA) and absorb the workforce across India, China, and Pakistan.',
        easyEnglish:
          'Study both tables below carefully: notice how China’s workforce dropped from farming into manufacturing & services smoothly (only ~26% left in agriculture by 2018–19), whereas India still had ~43% of its workforce in agriculture even though agriculture gave only ~16% of GVA! Also notice how China’s One-Child Policy lowered population growth (~0.46%), but is now causing China’s population to age fast (fewer young workers for elderly dependents)—a key NCERT critical insight!',
        detailedExplanation: [
          'Sectoral Lesson: Normal historical development shifts workers from Agriculture → Manufacturing → Services. China followed this classic manufacturing-led path; India and Pakistan bypassed heavy manufacturing growth to jump straight into Services.',
          'Demographic Fallout of China’s One-Child Policy (1979): Successfully halved population growth and boosted per capita income, yet created an ageing society with rising elderly dependency ratio—prompting China to relax the policy later (2016 onwards).',
          'Causes of Pakistan’s Slowdown: Over-reliance on foreign loans and overseas worker remittances rather than domestic manufacturing exports, political instability, and sluggish agricultural productivity after the 1980s.',
        ],
        whyImportant:
          'Having all 4 comparison tables (India–China, India–Pakistan, China–Pakistan, and All Three Together) ensures you can answer ANY 3, 4, or 6-mark comparison in seconds.',
        indianExample:
          'India’s young working-age demographic ("demographic dividend") contrasts with China’s rapidly ageing workforce resulting from its 1979 One-Child Policy.',
        features: [
          'Table 3 compares China vs Pakistan directly.',
          'Table 4 summarizes India, China & Pakistan together (Demography, Sectors, HDI — NCERT 2015–19 reference data).',
          'Includes China’s ageing demographic challenge & Pakistan’s remittance dependence.',
        ],
        comparisonTable: {
          title: 'Table 3: China vs. Pakistan (NCERT Reference Period 2015–19)',
          headers: ['Parameter (Reference Year)', 'China', 'Pakistan'],
          rows: [
            ['Population Growth & Fertility (2017–19)', '0.46% growth | 1.7 fertility', '2.05% growth | 3.6 fertility'],
            ['Urbanisation (2017–19)', '~60%', '~37%'],
            ['GDP Growth (2015–17)', '~6.8% (after ~10.3% boom in 1980–90)', '~5.3%'],
            ['Dominant GVA Sector (2018–19)', 'Services (~52%) & Industry (~41%)', 'Services (~57%) & Agriculture (~24%)'],
            ['HDI & Life Expectancy (2019)', 'HDI 0.761 | Life Exp 76.9 yrs', 'HDI 0.557 | Life Exp 67.3 yrs'],
            ['Maternal Mortality Rate (2019)', '~29 per 1 lakh live births', '~140 per 1 lakh live births'],
          ],
        },
        examPoints: [
          'Memorize the exact sectoral difference: China grew via Manufacturing + Services; India grew mainly via Services without sufficient manufacturing jobs.',
        ],
        commonMistakes: [
          'Presenting 2017–19 NCERT data as if it were 2026 live data—always mention the reference year (e.g., "As per NCERT 2017–19 data").',
        ],
        quickSummary:
          'China leads both India and Pakistan on HDI, life expectancy, poverty reduction, and manufacturing share, while facing rapid population ageing.',
        practiceQuestions: [
          {
            q: 'Explain the major demographic implication of China’s One-Child Policy highlighted in NCERT.',
            marks: '3 Marks',
            answer:
              'While the One-Child Policy (1979) arrested population growth sharply, after a few decades it led to a steep rise in the proportion of elderly people relative to young working-age citizens, forcing China to later allow two children.',
          },
        ],
      },
    ],
    caseStudy: {
      title: 'Why China’s 1978 Rural Reforms Outpaced Pakistan’s Aid-Led Growth',
      contextTag: 'Comparative Policy Case (NCERT 2015–19 Context)',
      story:
        'Before 1978, China had already built universal village schools, basic clinics, and egalitarian land communes. Once Deng Xiaoping allowed households to sell surplus crops in free markets (Dual Pricing) and welcomed factories into Special Economic Zones, healthy educated rural workers staffed booming export factories. Meanwhile, Pakistan depended heavily on volatile foreign loans and overseas worker remittances without building strong domestic manufacturing.',
      memorizeVsContextNote:
        'Memorize for CBSE: China’s pre-reform human capital foundation (1949–78), Dual Pricing, SEZs, and causes of Pakistan’s slowdown.',
      questions: [
        {
          q: 'Identify two pre-1978 foundations that helped China’s post-1978 reforms succeed rapidly.',
          answer: 'Widespread basic education/health infrastructure and decentralised land reforms.',
        },
        {
          q: 'Why did Pakistan’s growth slow down after the 1980s?',
          answer: 'Over-dependence on foreign loans and overseas remittances rather than domestic manufacturing exports, coupled with political instability.',
        },
      ],
    },
    subjectiveBank: [
      {
        id: 'l13-q1',
        lessonId: 13,
        unit: 8,
        marks: '1 Mark',
        category: 'Very Short',
        q: 'In which year did China introduce its path-breaking economic reforms?',
        answerPoints: ['1978.'],
        keywords: ['1978'],
        checklist: 'Mention 1978.',
      },
      {
        id: 'l13-q2',
        lessonId: 13,
        unit: 8,
        marks: '4 Marks',
        category: 'Competency / Analyse',
        q: 'What are "Liberty Indicators"? Explain why economists argue HDI is incomplete without them when comparing India and China.',
        answerPoints: [
          'Meaning: Liberty indicators measure democratic participation in social/political decision-making, constitutional protection of rights, freedom of speech, and judicial independence.',
          'Significance: While China scores higher than India on standard HDI (income, life expectancy, schooling), India performs significantly better on democratic freedoms and constitutional rights, making standard HDI alone an incomplete measure of true human development.',
        ],
        keywords: ['democratic participation', 'constitutional rights', 'freedom', 'incomplete HDI'],
        checklist: 'Define Liberty Indicator + contrast India vs China.',
      },
      {
        id: 'l13-q3',
        lessonId: 13,
        unit: 8,
        marks: '6 Marks',
        category: 'Long Answer',
        q: 'Compare the sectoral contribution to GDP (GVA) and workforce distribution among India, China, and Pakistan (NCERT reference data 2018–19), and highlight one key takeaway.',
        answerPoints: [
          '1. Agriculture Share: Contributes ~16% of GVA in India, ~7% in China, and ~24% in Pakistan—yet absorbs ~43% of India’s workforce and ~41% of Pakistan’s, compared to only ~26% in China.',
          '2. Industry Share: China has the strongest industrial sector (~41% of GVA, ~28% of workforce), whereas India (~30% GVA, ~25% workforce) and Pakistan (~19% GVA, ~24% workforce) lagged in manufacturing.',
          '3. Service Share: India (~54% GVA) and Pakistan (~57% GVA) became service-dominated before manufacturing matured, whereas China (~52% GVA) transitioned smoothly via manufacturing.',
          'Key Takeaway: Unlike China, India skipped large-scale manufacturing job creation, leaving over 40% of workers trapped in low-productivity agriculture.',
        ],
        keywords: ['GVA share', 'workforce share', 'China manufacturing 41%', 'India services 54%'],
        checklist: 'Include all 3 sectors + GVA vs workforce mismatch takeaway.',
      },
    ],
  },
];
