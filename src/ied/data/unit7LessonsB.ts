import { IedLesson } from '../types';

export const UNIT7_LESSONS_B: IedLesson[] = [
  // =========================================================================
  // LESSON 11: EMPLOYMENT — GROWTH, INFORMALISATION AND OTHER ISSUES
  // =========================================================================
  {
    id: 11,
    unit: 7,
    unitTitle: 'Unit 7: Current Challenges Facing Indian Economy',
    title: 'Employment: Growth, Informalisation and Other Issues',
    subtitle: 'Worker & Workforce, Labour Force, Worker-Population Ratio (WPR) numericals, Types of Workers, Formal vs Informal, Jobless Growth & Unemployment',
    readTime: '15 mins',
    overview:
      'Master employment concepts in the Indian economy: how we define a worker, calculate Worker-Population Ratio step by step, classify Self-Employed/Regular/Casual workers, and understand Informalisation and Unemployment.',
    topics: [
      {
        id: 'l11-t1',
        topicName: 'Worker, Workforce, Labour Force & Worker-Population Ratio (WPR)',
        simpleMeaning:
          'Anyone doing an economic activity that earns money or adds to GDP is a Worker. The percentage of total population actually working is the Worker-Population Ratio (WPR)!',
        ncertDefinition:
          'A Worker is an individual engaged in any economic activity contributing to Gross National Product. Worker-Population Ratio (WPR) is defined as the total number of workers divided by total population, multiplied by 100.',
        easyEnglish:
          'Let’s clear three close words right away: (1) Population = everybody living in the country (babies, students, retired, workers). (2) Labour Force = all people working PLUS those actively looking for work (Unemployed). (3) Workforce = ONLY people actually employed right now! Therefore: Unemployed = Labour Force − Workforce. Note a key NCERT exam question: Why is rural WPR (~35%–42% in NCERT surveys) HIGHER than urban WPR (~33%–34%), and why is female WPR underestimated? Because village families cannot afford to stay idle without income—even children/women work on farms/shops—whereas urban youth study longer! Also, unpaid housework and caregiving done by women are sadly not counted as economic activity in standard GDP/workforce surveys.',
        detailedExplanation: [
          'Worker: All individuals engaged in economic production (including those temporarily absent due to illness/festivals).',
          'Labour Force vs Workforce: Labour Force = Employed + Unemployed (seeking work). Workforce = Only Employed workers.',
          'Worker-Population Ratio Formula: WPR = (Total Number of Workers ÷ Total Population) × 100.',
          'Why Rural WPR > Urban WPR: Rural households have lower incomes and fewer educational opportunities, pushing people into early/low-paid work, whereas urban households prioritize higher schooling and rely on single/regular salaries.',
          'Why Female Participation Looks Lower: Many rural & urban women perform vital unpaid household and domestic work (cooking, childcare, fetching water) which falls outside conventional economic activity measurement.',
        ],
        whyImportant:
          'WPR formula, numerical calculations, and the Rural vs Urban WPR paradox are classic 3–4 mark CBSE board questions.',
        indianExample:
          'If a town has a population of 5,00,000 and 1,80,000 working residents, WPR = (1,80,000 ÷ 5,00,000) × 100 = 36%.',
        features: [
          'WPR = (Total Workers ÷ Total Population) × 100.',
          'Labour Force = Workforce + Unemployed Persons.',
          'Rural WPR exceeds Urban WPR; Male WPR exceeds recorded Female WPR.',
        ],
        comparisonTable: {
          title: 'Labour Force vs. Workforce',
          headers: ['Basis', 'Labour Force', 'Workforce'],
          rows: [
            ['Meaning', 'Persons both working AND willing/able to work (seeking jobs)', 'Persons actually engaged in productive work'],
            ['Formula', 'Workforce + Unemployed Persons', 'Labour Force − Unemployed Persons'],
            ['Size', 'Always ≥ Workforce', 'Subset of Labour Force'],
          ],
        },
        examPoints: [
          'Write exact WPR formula before substituting numbers in any numerical.',
          'Remember: Unpaid family domestic care is NOT counted in Workforce (important NCERT gender note).',
        ],
        commonMistakes: [
          'Assuming higher WPR in villages means villages are richer than cities—actually poverty compels rural residents to take up any available low-paying work.',
        ],
        quickSummary:
          'Workforce counts active workers; Labour Force adds unemployed job-seekers; WPR = (Workers/Population)×100 measures employment participation.',
        practiceQuestions: [
          {
            q: 'Compared to urban women, more rural women are found working. Why?',
            marks: '3 Marks',
            answer:
              'Rural poverty compels families to supplement meagre household income, pushing women into farm and casual work. In urban areas, higher male regular salaries and schooling/social norms often keep women out of paid employment.',
          },
        ],
      },
      {
        id: 'l11-t2',
        topicName: 'Three Types of Workers & Sectoral Distribution',
        simpleMeaning:
          'Indian workers earn their living in three ways: running their own tiny shop/farm (Self-Employed — largest group!), getting a monthly salary (Regular Salaried), or working on daily wages (Casual Labourers).',
        ncertDefinition:
          'NCERT classifies India’s workforce by employment status into Self-Employed workers (~52%), Regular Salaried Employees (~23%), and Casual Wage Labourers (~25%) (NSSO 2017–18 / NCERT distribution).',
        easyEnglish:
          'Look around any Indian street: (1) Self-Employed (~52%) — a farmer tilling own land, a kirana shopkeeper, a tailor, an auto-rickshaw owner. Over half of India’s workers fall here! (2) Regular Salaried Employees (~23%) — a schoolteacher, bank clerk, software engineer getting fixed monthly pay + paid holidays + PF/pension (concentrated in cities). (3) Casual Wage Labourers (~25%) — construction masons, farm harvesters hired day-by-day without job security or paid leave. Notice the shift: "Casualisation of Workforce" happens when self-employed farmers lose land and become daily-wage casual labourers!',
        detailedExplanation: [
          '1. Self-Employed (~52%): Own and operate an enterprise to earn livelihood (dominant in rural India, e.g., small farmers & shopkeepers).',
          '2. Regular Salaried Employees (~23%): Hired on permanent/regular basis with fixed monthly wages and social security benefits (higher share in urban areas & among men historically, though rising among educated women).',
          '3. Casual Wage Labourers (~25%): Casually engaged on daily wages in others’ farms or construction sites without job security.',
          'Sectoral Distribution (NCERT): Primary Sector employs the largest share (~45%), Tertiary/Services (~31%), Secondary/Industry (~24%). While Primary’s GDP share fell sharply, nearly half of workers remain stuck in farming!',
        ],
        whyImportant:
          'Casualisation of workforce and mismatch between Agriculture’s falling GDP share (~15–18%) and huge employment share (~45%) are crucial NCERT themes.',
        indianExample:
          'A software engineer in Noida is Regular Salaried; a small vegetable vendor is Self-Employed; a daily construction helper is a Casual Wage Labourer.',
        features: [
          'Self-Employed > 50% of Indian workforce.',
          'Regular Salaried concentrated in urban centres.',
          'Primary sector employs ~45% of workers despite lower GDP share.',
        ],
        comparisonTable: {
          title: 'Regular Salaried vs. Casual Wage Workers',
          headers: ['Basis', 'Regular Salaried Employees', 'Casual Wage Labourers'],
          rows: [
            ['Nature of Job', 'Continuous / regular payroll employment', 'Irregular, day-to-day or seasonal hiring'],
            ['Social Security', 'Usually receive PF, pension, paid leave', 'No PF, paid leave, or health insurance'],
            ['Location Pattern', 'Predominantly urban offices & factories', 'Heavy in rural farms & urban construction'],
            ['Skill Requirement', 'Generally skilled/educated roles', 'Mostly unskilled or semi-skilled manual work'],
          ],
        },
        examPoints: [
          'Define "Casualisation of Workforce": movement of workers from self-employment and regular salaried jobs into casual wage labour.',
        ],
        commonMistakes: [
          'Assuming Regular Salaried workers are the largest category in India—Self-Employed is the largest (>50%).',
        ],
        quickSummary:
          'Over half of India’s workforce is Self-Employed; Regular Salaried jobs dominate cities while Casual Labour lacks security; ~45% still rely on Primary sector.',
        practiceQuestions: [
          {
            q: 'What is meant by "Casualisation of Workforce"?',
            marks: '1 Mark',
            answer:
              'Casualisation refers to the process of moving from self-employment and regular salaried employment to casual daily-wage work.',
          },
        ],
      },
      {
        id: 'l11-t3',
        topicName: 'Formal vs. Informal Sector, Informalisation & Jobless Growth',
        simpleMeaning:
          'A Formal (Organised) job gives written contract, Provident Fund, paid leave, and legal safety (hiring 10+ workers). Sadly, over 90% of Indian workers work in the Informal (Unorganised) sector with zero security!',
        ncertDefinition:
          'The Formal (Organised) Sector comprises all public sector establishments and private sector establishments employing 10 or more hired workers. All other enterprises and workers without social security form the Informal (Unorganised) Sector. Informalisation refers to a rising proportion of the workforce shifting to informal employment without social security.',
        easyEnglish:
          'Think of the threshold number 10! Any government office or private firm with 10 or more hired workers is Formal Sector (registered under labour laws, pays PF/pension/maternity leave, forms trade unions). Tiny workshops with <10 workers, street vendors, farm hands, and domestic helpers are Informal Sector (irregular pay, zero pension, easy dismissal). Even worse, India experienced TWO troubling trends: (1) Jobless Growth — GDP grew fast in the 1990s–2000s, yet employment grew very slowly (~1–2%); (2) Informalisation — even big formal factories started hiring contract workers without benefits, pushing total informal share above 90%!',
        detailedExplanation: [
          'Formal vs Informal Threshold (NCERT): Public sector + Private firms with ≥ 10 hired workers = Formal (Organised); only ~6–10% of India’s workforce! Remaining ~90%+ = Informal (Unorganised).',
          'Jobless Growth: Situation where GDP rises faster via technology and services without creating matching new jobs.',
          'Informalisation of Workforce: Increasing share of workforce employed in unorganised/informal jobs (even inside formal companies via outsourcing/contract hiring) lacking social security benefits.',
          'Why Decent & Secure Work Matters: Without social security, a single illness or lockdown pushes informal families straight back into poverty; bodies like ILO advocate social protection for informal workers.',
        ],
        whyImportant:
          'The "10 or more hired workers" rule, Informalisation, and Jobless Growth are favourite 3–4 mark CBSE board questions.',
        indianExample:
          'A permanent nurse at AIIMS (Formal Sector, social security) vs a daily-wage helper at a 4-person roadside dhaba (Informal Sector, no PF).',
        features: [
          'Formal threshold: All public sector + private units with ≥ 10 hired workers.',
          'Roughly 90%+ of India’s workers are in the Informal sector.',
          'Jobless Growth = rapid GDP growth without proportional job creation.',
        ],
        comparisonTable: {
          title: 'Formal (Organised) vs. Informal (Unorganised) Sector',
          headers: ['Basis', 'Formal / Organised Sector', 'Informal / Unorganised Sector'],
          rows: [
            ['Definition Rule', 'Public sector + Private units with ≥ 10 workers', 'Private units with < 10 workers & self-employed'],
            ['Share in Workforce', 'Small (~6%–10% of total workforce)', 'Vast majority (~90%+ of workforce)'],
            ['Social Security', 'Provident Fund, pension, gratuity, paid leave', 'Usually no social security or written contract'],
            ['Trade Unions & Laws', 'Protected by labour laws & unions', 'Outdated or absent legal protection'],
          ],
        },
        examPoints: [
          'Quote the exact "10 or more hired workers" criterion for Formal Sector.',
        ],
        commonMistakes: [
          'Thinking every worker inside a big IT/manufacturing company is automatically Formal—contract/casual workers hired without benefits count as informal employment.',
        ],
        quickSummary:
          'Formal sector covers public units and ≥10-worker private firms (<10% of jobs), while >90% work informally amid jobless growth and contract casualisation.',
        practiceQuestions: [
          {
            q: 'What is "Jobless Growth"? Explain how informalisation affects workers’ welfare.',
            marks: '3 Marks',
            answer:
              'Jobless growth occurs when an economy generates higher GDP output without proportional growth in employment opportunities. Informalisation leaves workers without written contracts, Provident Fund, healthcare, or stable income, increasing vulnerability.',
          },
        ],
      },
      {
        id: 'l11-t4',
        topicName: 'Types of Unemployment & Government Employment Policies',
        simpleMeaning:
          'Unemployment isn’t just sitting outside a factory gate—in Indian villages, 6 people often work on a small farm that really needs only 3 people (Disguised Unemployment)!',
        ncertDefinition:
          'Unemployment refers to a situation where people who are willing and able to work at prevailing wage rates fail to find gainful employment. Key types in India include Open, Disguised, and Seasonal unemployment, plus Underemployment.',
        easyEnglish:
          'Know all four types clearly: (1) Open Unemployment — willing to work, educated/unskilled, totally without any job (common in cities among graduates); (2) Disguised Unemployment — MORE people working on a job than actually needed! If 3 out of 7 brothers leave a tiny farm, total wheat output stays ZERO unchanged (Marginal Productivity = 0); (3) Seasonal Unemployment — farm workers get busy during sowing/harvesting months and sit idle 4–5 months a year; (4) Underemployment — working fewer hours or below one’s skill (an MBA graduate driving a cab part-time). Government fights this directly (MGNREGA 2005 guaranteeing 100 days of rural unskilled wage work, Skill India, Make in India, PMEGP) and indirectly (building roads, dams, schools that boost private jobs).',
        detailedExplanation: [
          '1. Open Unemployment: Person is actively looking for work and completely idle (recorded via Labour Exchanges, NSSO/PLFS surveys).',
          '2. Disguised Unemployment: Prevalent in Indian agriculture—marginal productivity of extra family labourers is zero; removing excess workers does not lower farm output.',
          '3. Seasonal Unemployment: Occurs during off-peak agricultural months when fields lack irrigation/multi-cropping.',
          '4. Underemployment: Workers are employed part-time or below their qualification/capacity.',
          'Government Employment Generation: Direct Employment (Govt offices, PSUs, MGNREGA 2005 providing 100 days guaranteed rural wage employment, NRLM/PMEGP self-employment loans) and Indirect Employment (public spending on highways, dams, and MSMEs creating private supplier jobs).',
        ],
        whyImportant:
          'Disguised vs Seasonal unemployment and Direct vs Indirect govt employment generation are classic 3–4 mark CBSE questions.',
        indianExample:
          'Five members of a farm family tending a 2-acre wheat plot where three members could produce the exact same harvest illustrates Disguised Unemployment.',
        features: [
          'Open (total joblessness), Disguised (zero marginal product), Seasonal (off-crop months), Underemployment (below capacity).',
          'MGNREGA (2005) guarantees 100 days of rural wage employment per household.',
          'Govt creates jobs both Directly and Indirectly.',
        ],
        examPoints: [
          'Define Disguised Unemployment using "marginal productivity of extra workers is zero".',
          'Distinguish Direct vs Indirect government employment generation.',
        ],
        commonMistakes: [
          'Confusing Disguised Unemployment (excess workers year-round) with Seasonal Unemployment (idle during off-season months).',
        ],
        quickSummary:
          'India faces Open, Disguised (marginal productivity = 0), Seasonal unemployment, and Underemployment, tackled by direct (MGNREGA) and indirect public investments.',
        practiceQuestions: [
          {
            q: 'Distinguish between Disguised Unemployment and Seasonal Unemployment with rural Indian examples.',
            marks: '3 Marks',
            answer:
              'Disguised unemployment exists when more workers are engaged than required, so marginal productivity of extra workers is zero (e.g., 6 family members working on a 2-acre plot needing only 3). Seasonal unemployment occurs when workers lack work during off-crop months (e.g., farm labourers idle between harvest and next sowing).',
          },
        ],
      },
    ],
    numericalExercises: [
      {
        id: 'l11-num-1',
        title: 'Calculating Worker-Population Ratio (WPR)',
        question:
          'In Region A, total population is 80 crore and total workforce is 30 crore. In Region B, total population is 40 crore and total workforce is 13 crore. Calculate WPR for both regions and identify which region has higher work participation.',
        steps: [
          'Formula: WPR = (Total Workers ÷ Total Population) × 100',
          'Region A WPR = (30 ÷ 80) × 100 = 37.5%',
          'Region B WPR = (13 ÷ 40) × 100 = 32.5%',
        ],
        answer: 'Region A WPR = 37.5%; Region B WPR = 32.5% (Region A has higher work participation).',
      },
      {
        id: 'l11-num-2',
        title: 'Finding Rural & Urban Workforce and Unemployed Count',
        question:
          'A district has a total population of 20 lakh (14 lakh rural, 6 lakh urban). If rural WPR is 40% and urban WPR is 35%, find the total Workforce. If total Labour Force is 8.5 lakh, find the number of unemployed persons.',
        steps: [
          'Step 1: Rural Workforce = 40% of 14 lakh = 5.6 lakh',
          'Step 2: Urban Workforce = 35% of 6 lakh = 2.1 lakh',
          'Step 3: Total Workforce = 5.6 + 2.1 = 7.7 lakh',
          'Step 4: Unemployed = Labour Force − Workforce = 8.5 − 7.7 = 0.8 lakh (80,000 persons)',
        ],
        answer: 'Total Workforce = 7.7 lakh; Unemployed = 0.8 lakh (80,000).',
      },
    ],
    caseStudy: {
      title: 'Construction Site Helpers vs. Factory Engineers in Pune',
      contextTag: 'Informalisation & Employment Classification',
      story:
        'At a new industrial corridor in Pune, 40 permanent engineers on the factory payroll receive monthly salaries, Provident Fund, and medical cover. Outside the gate, 120 daily-wage construction workers hired through a contractor work without written contracts or paid sick leave—having migrated from small family farms where 5 brothers shared a 1-acre plot.',
      memorizeVsContextNote:
        'Memorize for CBSE: Regular Salaried vs Casual Wage, Formal (≥10 workers) vs Informal sector, and Disguised Unemployment.',
      questions: [
        {
          q: 'Classify the 40 factory engineers and 120 site helpers by employment status and sector.',
          answer: 'Engineers: Regular Salaried / Formal Sector. Site helpers: Casual Wage Labourers / Informal Employment.',
        },
        {
          q: 'Which type of unemployment existed back on the 5-brother 1-acre farm?',
          answer: 'Disguised Unemployment.',
        },
      ],
    },
    subjectiveBank: [
      {
        id: 'l11-q1',
        lessonId: 11,
        unit: 7,
        marks: '1 Mark',
        category: 'Very Short',
        q: 'Write the formula for calculating Worker-Population Ratio.',
        answerPoints: ['Worker-Population Ratio = (Total Number of Workers ÷ Total Population) × 100.'],
        keywords: ['Total Workers', 'Total Population', '× 100'],
        checklist: 'Exact ratio multiplied by 100.',
      },
      {
        id: 'l11-q2',
        lessonId: 11,
        unit: 7,
        marks: '4 Marks',
        category: 'Difference Between',
        q: 'Distinguish between Formal Sector and Informal Sector employment in India.',
        answerPoints: [
          '1. Definition: Formal includes all public establishments and private establishments employing ≥ 10 hired workers; Informal includes private units with < 10 workers and casual/self-employed workers without security.',
          '2. Social Security: Formal workers get PF, gratuity, pension, and paid leave; Informal workers lack social security.',
          '3. Legal Protection: Formal units follow labour laws and allow unions; Informal units often bypass labour laws.',
          '4. Share in Workforce: Formal accounts for under 10%, while Informal accounts for over 90% of Indian workers.',
        ],
        keywords: ['≥10 workers', 'social security', 'labour laws', '>90% informal'],
        checklist: '4 distinct points.',
      },
    ],
  },

  // =========================================================================
  // LESSON 12: SUSTAINABLE ECONOMIC DEVELOPMENT
  // =========================================================================
  {
    id: 12,
    unit: 7,
    unitTitle: 'Unit 7: Current Challenges Facing Indian Economy',
    title: 'Environment and Sustainable Economic Development',
    subtitle: 'Growth vs Development, 4 Functions of Environment, Carrying & Absorptive Capacity, Degradation Challenges & 6+ Sustainable Strategies',
    readTime: '13 mins',
    overview:
      'Examine the vital balance between economic progress and nature: how the environment supports life and production, why pollution and resource depletion occur, and how India can achieve Sustainable Development.',
    topics: [
      {
        id: 'l12-t1',
        topicName: 'Economic Growth vs. Development & Functions of the Environment',
        simpleMeaning:
          'Cutting down every forest to sell timber raises GDP (Economic Growth), but destroys our air, water, and future! Sustainable Development grows income today WITHOUT ruining tomorrow’s environment.',
        ncertDefinition:
          'Sustainable development is development that meets the needs of the present generation without compromising the ability of future generations to meet their own needs (Brundtland Commission / UNCED). Environment is the total planetary inheritance and totality of all resources.',
        easyEnglish:
          'First, know the difference: Economic Growth = mere rise in Real GDP / Per Capita Income. Economic Development = Economic Growth PLUS rise in literacy, health, equality, and quality of life. Now, what 4 jobs does Nature (Environment) do for us free of charge? (1) Supplies Resources (both Renewable like trees/fish/solar AND Non-Renewable like coal/oil); (2) Assimilates Waste (rivers, soil, and air naturally absorb garbage/smoke up to a limit); (3) Sustains Life (genetic diversity, oxygen, ozone layer, fertile soil); (4) Provides Aesthetic Services (mountains, beaches, greenery). Trouble starts when extraction crosses "Carrying Capacity" (taking trees/fish faster than nature regrows them) and waste crosses "Absorptive Capacity" (dumping more smoke/sewage than rivers/air can clean)!',
        detailedExplanation: [
          'Economic Growth vs Economic Development: Growth is narrow, quantitative GDP expansion; Development is broader, combining quantitative output with qualitative human welfare (health, education, equity, environment).',
          'Four Vital Functions of Environment: (1) Supplies resources (renewable & non-renewable); (2) Assimilates waste; (3) Sustains life by providing genetic & biodiversity; (4) Provides aesthetic services like scenery.',
          'Carrying Capacity & Absorptive Capacity: Carrying Capacity means resource extraction must not exceed regeneration rate AND waste must stay within Absorptive Capacity (ability of the environment to absorb degradation). Crossing these limits creates an Environmental Crisis.',
          'Renewable vs Non-Renewable Resources: Renewable (forests, fish, solar, wind) replenish naturally if not over-exploited; Non-Renewable (coal, petroleum, iron ore) exist in finite stocks and exhaust permanently with use.',
          'Supply–Demand Reversal of Environmental Resources: Historically, demand for nature was far below supply (waste easily absorbed). Rapid industrialisation & population explosion reversed this—demand for resources & waste sinks now far exceeds nature’s regeneration!',
        ],
        whyImportant:
          'The 4 functions of environment, Carrying Capacity, Absorptive Capacity, and Supply–Demand Reversal are signature 3–4 mark NCERT questions.',
        indianExample:
          'Excessive groundwater pumping in Punjab/Haryana exceeds aquifer recharge (violating Carrying Capacity), while untreated industrial effluents choke the Yamuna (violating Absorptive Capacity).',
        features: [
          '4 Functions: Resources, Waste Assimilation, Life Support, Aesthetic Services.',
          'Two Thresholds: Carrying Capacity & Absorptive Capacity.',
          'Brundtland definition of Sustainable Development.',
        ],
        comparisonTable: {
          title: 'Economic Growth vs. Sustainable Economic Development',
          headers: ['Basis', 'Economic Growth', 'Sustainable Economic Development'],
          rows: [
            ['Focus', 'Quantitative increase in Real GDP', 'Equitable welfare + environmental preservation'],
            ['Time Horizon', 'Often short-term output focus', 'Inter-generational equity (present + future)'],
            ['Resource Use', 'May ignore resource exhaustion & pollution', 'Matches extraction to Carrying & Absorptive capacity'],
          ],
        },
        examPoints: [
          'Memorize all 4 functions of environment and define Carrying Capacity vs Absorptive Capacity accurately.',
        ],
        commonMistakes: [
          'Confusing Carrying Capacity (resource regeneration & waste balance) with Absorptive Capacity (environment’s ability to absorb waste without breakdown).',
        ],
        quickSummary:
          'Environment supplies resources, absorbs waste, sustains life, and offers beauty; crossing Carrying & Absorptive Capacities causes ecological crisis.',
        practiceQuestions: [
          {
            q: 'Explain what is meant by "Supply–Demand Reversal" of environmental resources.',
            marks: '3 Marks',
            answer:
              'In the past, population and industrialisation were low, so demand for environmental resources and waste assimilation remained well below nature’s supply. Today, population explosion and industrial production have reversed this—demand far exceeds supply and regeneration.',
          },
        ],
      },
      {
        id: 'l12-t2',
        topicName: 'Environmental Degradation, Global Warming, Ozone Depletion & Challenges',
        simpleMeaning:
          'India faces a "dichotomy of environmental degradation": poverty causes tree-cutting for firewood in villages, while rich-city factories and cars cause toxic smog and waste!',
        ncertDefinition:
          'Environmental degradation refers to the deterioration of environmental quality through depletion of natural resources (soil, water, forests), air/water pollution, global warming, and ozone depletion.',
        easyEnglish:
          'Why is India’s environment stressed from BOTH sides? Poor rural families cut wood for cooking fuel and overgraze lands out of survival poverty, while affluent urban industries burn coal/diesel and dump plastics ("affluence-induced pollution"). Specific challenges highlighted in NCERT: (1) Land Degradation (loss of soil fertility due to deforestation, shifting cultivation, chemical overuse, waterlogging); (2) Biodiversity Loss & Deforestation; (3) Air Pollution (vehicular exhaust & thermal power plants); (4) Water Contamination (sewage & industrial waste); (5) Global Warming (gradual rise in Earth’s lower atmosphere temperature due to greenhouse gases like CO₂/methane melting glaciers and disrupting monsoons); (6) Ozone Depletion (thinning of stratospheric ozone layer by CFCs/refrigerants increasing skin cancer & harming crops; tackled globally by Montreal Protocol 1987).',
        detailedExplanation: [
          'Dual Threat in India: Poverty-induced degradation (deforestation for fuelwood/fodder) AND Affluence/Industrialisation degradation (vehicular emissions, toxic chemicals, e-waste).',
          'Land Degradation Causes: Loss of vegetation/deforestation, unsustainable fuelwood extraction, shifting cultivation, forest fires, over-grazing, improper crop rotation, indiscriminate agro-chemicals, and over-extraction of groundwater.',
          'Global Warming: Long-term rise in average global temperature caused by burning fossil fuels and deforestation raising CO₂/methane—causing glacier melt, sea-level rise, and extreme weather.',
          'Ozone Depletion: Reduction of ozone in the stratosphere caused by Chlorofluorocarbons (CFCs) used in cooling/aerosols, allowing harmful UV radiation to reach Earth; addressed by the Montreal Protocol.',
          'India’s Institutional Step: Central Pollution Control Board (CPCB, set up 1974) monitors water/air quality across rivers and industrial clusters.',
        ],
        whyImportant:
          'Global Warming vs Ozone Depletion, Land Degradation causes, and Chipko/Appiko movements are high-value CBSE questions.',
        indianExample:
          'The Chipko Movement (Uttarakhand Himalayas) and Appiko Movement (Karnataka) saw villagers hug trees to stop commercial logging; Delhi switched public buses to CNG to curb vehicular smog.',
        features: [
          'Two-sided challenge: Poverty-induced + Industrial/affluence degradation.',
          'Global Warming (CO₂/greenhouse gases) vs Ozone Depletion (CFCs / UV rays).',
          'CPCB (1974) regulates air and water pollution in India.',
        ],
        examPoints: [
          'Know Chipko Movement (Himalayas) & Appiko Movement (Karnataka) and CPCB (1974).',
          'Keep Global Warming (CO₂, lower atmosphere heat trap) separate from Ozone Depletion (CFCs, stratosphere UV shield).',
        ],
        commonMistakes: [
          'Blaming Ozone Depletion on CO₂ or Global Warming on CFCs alone—link CFCs specifically to Ozone Depletion and CO₂/methane to Global Warming.',
        ],
        quickSummary:
          'India faces land degradation, air/water pollution, global warming, and ozone depletion driven by both rural poverty and urban industrial growth.',
        practiceQuestions: [
          {
            q: 'Distinguish between Global Warming and Ozone Depletion.',
            marks: '3 Marks',
            answer:
              'Global Warming is the gradual rise in Earth’s average temperature caused mainly by greenhouse gases (CO₂, methane) from fossil fuels and deforestation. Ozone Depletion is the thinning of the stratospheric ozone shield caused by CFCs, letting harmful UV rays hit Earth.',
          },
        ],
      },
      {
        id: 'l12-t3',
        topicName: 'Strategies for Sustainable Development in the Indian Context',
        simpleMeaning:
          'How can India grow factories and feed 140+ crore citizens WITHOUT destroying nature? NCERT lists practical, proven strategies already working across India!',
        ncertDefinition:
          'Strategies for sustainable development aim at shifting production and consumption toward non-conventional clean energy, resource recycling, organic farming, cleaner fuels, and traditional eco-friendly knowledge.',
        easyEnglish:
          'Remember 7 concrete NCERT strategies: (1) Non-Conventional Energy — replace polluting coal with Solar Energy (photovoltaic panels), Wind Power (coastal Tamil Nadu/Gujarat), and Mini-Hydel Plants in mountain streams (no giant dam displacement!); (2) Cleaner Fuels — LPG & Gobar Gas in rural kitchens (saving women from smoke and stopping tree-cutting!) + CNG in city public transport; (3) Biocomposting & Organic Farming — using cattle-dung compost and earthworms instead of chemical urea; (4) Biopest Control — neem-based natural sprays and owls/snakes/birds controlling farm pests; (5) Recycling & Waste Management — reusing paper, plastic, and scrap metal; (6) Afforestation & Public Transport — planting trees and expanding metro rail; (7) Traditional Knowledge & Practices — Ayurveda/Unani medicine, traditional rainwater harvesting (stepwells/johads) and natural farming wisdom!',
        detailedExplanation: [
          '1. Use of Non-Conventional Sources of Energy: Solar power (India receives abundant sunlight), Wind energy (Tamil Nadu, Gujarat), and Mini-Hydel Plants (eco-friendly electricity from mountain streams without large reservoir displacement).',
          '2. Cleaner Domestic & Transport Fuels: LPG and Gobar Gas (biogas) in rural areas reduce deforestation and indoor smoke pollution; CNG (Compressed Natural Gas) cuts urban transport emissions.',
          '3. Organic Farming & Biocomposting: Chemical-free farming with organic compost keeps soil fertile and prevents groundwater nitrate contamination.',
          '4. Biopest Control: Neem extracts and natural predators (snakes, owls, lizards, peacocks) control crop pests safely without toxic pesticides.',
          '5. Recycling & Afforestation: Circular recycling of industrial/household waste + tree-planting drives.',
          '6. Traditional Knowledge & Practices: Valuing traditional Indian ecological wisdom—Ayurveda/traditional healthcare, rainwater harvesting (check dams/johads), and sustainable architecture.',
        ],
        whyImportant:
          'A guaranteed-relevance 4–6 mark theme in Unit 7 asks students to explain 4 to 6 strategies for sustainable development in India.',
        indianExample:
          'Solar parks in Bhadla (Rajasthan), Delhi Metro & CNG buses, and rural Gobar Gas / Ujjwala LPG clean-cooking initiatives.',
        features: [
          'Clean energy: Solar, Wind & Mini-Hydel.',
          'Clean fuels: LPG/Gobar Gas (rural) & CNG (urban).',
          'Eco-farming: Organic manure, Biocomposting & Neem Biopest control.',
          'Traditional knowledge & Recycling/Afforestation.',
        ],
        examPoints: [
          'Specifically mention Mini-Hydel Plants (explain WHY better than mega dams: low cost, no large-scale displacement) and Gobar Gas/LPG benefits.',
        ],
        commonMistakes: [
          'Giving vague answers like "plant trees and save water" without using NCERT terms like Mini-Hydel, Biocomposting, Biopest Control, Carrying Capacity, and Traditional Knowledge.',
        ],
        quickSummary:
          'India achieves sustainable development through solar/wind/mini-hydel energy, LPG/Gobar gas/CNG fuels, biocomposting, biopest control, recycling, afforestation, and traditional wisdom.',
        practiceQuestions: [
          {
            q: 'Explain any four strategies for achieving Sustainable Development in India.',
            marks: '4 Marks',
            answer:
              '(1) Non-conventional energy (solar, wind, mini-hydel plants); (2) Cleaner fuels like LPG/Gobar gas in villages and CNG in cities; (3) Biocomposting and organic farming replacing toxic agro-chemicals; (4) Biopest control using neem-based solutions and natural predators.',
          },
        ],
      },
    ],
    caseStudy: {
      title: 'Solar Micro-Grids, Biogas & Neem Farming in a Rajasthan Village',
      contextTag: 'Sustainable Rural Development Case',
      story:
        'Families in a semi-arid Rajasthan village earlier cut desert khejri trees for cooking smoke-filled chulhas and sprayed costly chemical pesticides on bajra. After installing community Gobar Gas units, rooftop solar panels, traditional johad rainwater ponds, and neem-cake biocomposting, indoor asthma vanished and groundwater levels recovered.',
      memorizeVsContextNote:
        'Memorize for CBSE: Brundtland definition, 4 functions of environment, Carrying/Absorptive capacity, and 6 NCERT Sustainable Strategies.',
      questions: [
        {
          q: 'Which two clean energy/fuel strategies replaced cutting khejri trees?',
          answer: 'Gobar gas (biogas) and Solar energy.',
        },
        {
          q: 'Which two agricultural strategies improved soil and pest safety without chemicals?',
          answer: 'Biocomposting and Biopest control (neem-cake).',
        },
      ],
    },
    subjectiveBank: [
      {
        id: 'l12-q1',
        lessonId: 12,
        unit: 7,
        marks: '1 Mark',
        category: 'Very Short',
        q: 'In which year was the Central Pollution Control Board (CPCB) set up in India?',
        answerPoints: ['1974.'],
        keywords: ['1974', 'CPCB'],
        checklist: 'Exact year 1974.',
      },
      {
        id: 'l12-q2',
        lessonId: 12,
        unit: 7,
        marks: '4 Marks',
        category: 'Short Answer',
        q: 'State the four vital functions performed by the Environment.',
        answerPoints: [
          '1. Supplies Resources: Both renewable (trees, fish) and non-renewable (coal, petroleum).',
          '2. Assimilates Waste: Absorbs production and consumption waste naturally up to absorptive capacity.',
          '3. Sustains Life: Supports biodiversity, clean air, water, and fertile soil.',
          '4. Provides Aesthetic Services: Offers natural scenery like mountains, forests, and oceans.',
        ],
        keywords: ['Supplies resources', 'Assimilates waste', 'Sustains life', 'Aesthetic services'],
        checklist: 'All 4 NCERT functions with 1-line explanation.',
      },
    ],
  },
];
