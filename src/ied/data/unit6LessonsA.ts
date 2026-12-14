import { IedLesson } from '../types';

export const UNIT6_LESSONS_A: IedLesson[] = [
  // =========================================================================
  // LESSON 1: INDIAN ECONOMY ON THE EVE OF INDEPENDENCE
  // =========================================================================
  {
    id: 1,
    unit: 6,
    unitTitle: 'Unit 6: Development Experience (1947–90) & Economic Reforms Since 1991',
    title: 'Indian Economy on the Eve of Independence',
    subtitle: 'Colonial exploitation, agricultural stagnation, de-industrialisation, demographic profile & inherited challenges (pre-1947)',
    readTime: '14 mins',
    overview:
      'Learn how nearly two centuries of British colonial rule transformed India from a self-reliant exporter of fine textiles and handicrafts into a stagnant agrarian supplier of raw materials and captive market for British manufactured goods.',
    topics: [
      {
        id: 'l1-t1',
        topicName: 'Colonial Rule & Low Level of Economic Development',
        simpleMeaning:
          'When one country rules another politically and uses the colony’s resources for its own home economy’s benefit, that is colonial rule. Under British rule, India’s economy barely grew.',
        ncertDefinition:
          'Colonial exploitation refers to economic policies pursued by the British colonial government in India aimed at protecting and promoting the economic interests of Britain rather than developing the Indian economy.',
        easyEnglish:
          'Before the British arrived, India had prosperous agriculture and world-famous handicrafts (like Dacca Muslin). British rulers cared mainly about making Britain rich through cheap raw materials from India and selling British factory goods back to Indians. Consequently, India’s aggregate real output grew at less than 2% per year during the first half of the 20th century, and per capita output grew at a tiny 0.5% per year.',
        detailedExplanation: [
          'The British government never made any sincere official attempt to estimate India’s National Income or Per Capita Income.',
          'Individual economists—Dadabhai Naoroji, William Digby, Findlay Shirras, V.K.R.V. Rao, and R.C. Desai—made personal estimates. V.K.R.V. Rao’s estimates during the colonial period are considered very significant by NCERT.',
          'During 1900–1950, aggregate real output grew below 2% annually and per capita income grew by merely 0.5% per annum—signalling chronic stagnation and mass poverty.',
        ],
        whyImportant:
          'Understanding our colonial starting point explains why independent India desperately needed state-led Five Year Plans and protective industrialisation after 1947.',
        indianExample:
          'Dadabhai Naoroji highlighted the "Drain of Wealth" in Poverty and Un-British Rule in India, showing how India’s taxes and trade surpluses financed British administration and wars abroad.',
        features: [
          'Stagnant economy with < 2% aggregate output growth and ~0.5% per capita growth (1900–1950).',
          'Absence of official National Income estimation by the colonial state.',
          'Transformation of India into raw material supplier and finished-goods market.',
        ],
        examPoints: [
          'Name economists who estimated colonial National Income: Dadabhai Naoroji, V.K.R.V. Rao (most significant), William Digby, Findlay Shirras, R.C. Desai.',
          'Quote exact NCERT figures: < 2% aggregate real output growth; ~0.5% per capita output growth.',
        ],
        commonMistakes: [
          'Confusing who gave the most accurate colonial NI estimates (answer: Dr. V.K.R.V. Rao).',
        ],
        quickSummary:
          'Colonial policies promoted Britain’s industry at India’s expense, leaving India stagnant (<2% growth, 0.5% per capita) at independence.',
        practiceQuestions: [
          {
            q: 'Whose estimates of National Income during the colonial period were considered most significant?',
            marks: '1 Mark',
            answer: 'Dr. V.K.R.V. Rao.',
          },
        ],
      },
      {
        id: 'l1-t2',
        topicName: 'Agricultural Sector, Zamindari System & Commercialisation',
        simpleMeaning:
          'Nearly 85% of Indians lived in villages depending on farming, yet food output was painfully low because landlords (Zamindars) took away rent without investing in land.',
        ncertDefinition:
          'The Zamindari system (Permanent Settlement) was a land revenue arrangement under which land ownership rights were vested in Zamindars who extracted high rents (lagaan) from tillers regardless of crop condition.',
        easyEnglish:
          'Indian agriculture suffered from three evils under the British: (1) Exploiters on top — Zamindars collected fixed revenue for the British and squeezed farmers dry without building canals or wells; (2) Low productivity — outdated tools, rain dependence, almost no fertilisers; (3) Forced Commercialisation — British pushed farmers to grow cash crops (indigo, cotton, jute) for British mills instead of wheat/rice, leading to famines.',
        detailedExplanation: [
          'Under the Zamindari System (especially Bengal Presidency), profits from agriculture went to Zamindars, not cultivators. Zamindars risked losing rights if they failed to deposit fixed revenue sums by specified dates (Revenue Settlement terms), so they showed zero interest in improving land.',
          'Low technology, lack of irrigation facilities, and negligible fertiliser use kept agricultural productivity stagnant despite expansion of cultivated area.',
          'Commercialisation of Agriculture shifted production from food crops (for self-consumption) to cash crops (indigo, cotton, raw jute) meant for British factories—failing to improve farmers’ incomes while worsening food shortages.',
          'Partition of 1947 hurt India further: fertile jute-growing areas went to East Pakistan (now Bangladesh), crippling Indian jute mills, while fertile wheat/cotton belts of West Punjab and Sindh went to Pakistan.',
        ],
        whyImportant:
          'Explains why Land Reforms (abolition of Zamindari) and irrigation investments became the immediate priority of India’s First Five Year Plan.',
        indianExample:
          'Farmers in Champaran (Bihar) and Bengal were forced to cultivate indigo instead of rice to supply dye to British textile mills.',
        features: [
          '85% population lived in rural areas dependent directly or indirectly on agriculture.',
          'Exploitative Zamindari land revenue system.',
          'Low productivity and acute dependence on uncertain monsoons.',
          'Commercialisation towards cash crops (indigo, cotton, jute) without modernising farming.',
        ],
        examPoints: [
          'State all 4 causes of agricultural stagnation: Land settlement (Zamindari), low technology/irrigation, commercialisation of agriculture, and Partition impact.',
        ],
        commonMistakes: [
          'Writing that commercialisation made Indian farmers rich—NCERT stresses it mainly benefited British industries while exposing farmers to market risks and famines.',
        ],
        quickSummary:
          'Zamindari exploitation, lack of irrigation/fertilisers, cash-crop commercialisation, and Partition left Indian farming stagnant.',
        practiceQuestions: [
          {
            q: 'Explain two ways the Zamindari system caused stagnation in colonial Indian agriculture.',
            marks: '3 Marks',
            answer:
              '(1) Zamindars collected maximum rent regardless of farmers’ economic condition, leaving cultivators impoverished; (2) Neither Zamindars nor the British invested in irrigation or soil improvement.',
          },
        ],
      },
      {
        id: 'l1-t3',
        topicName: 'Industrial Sector: Decline of Handicrafts & Limited Modern Industry',
        simpleMeaning:
          'British policy deliberately ruined India’s world-famous handloom and craft industries without building modern Indian factories to replace them.',
        ncertDefinition:
          'De-industrialisation refers to the systematic destruction of India’s traditional handicraft industries by the British through discriminatory tariff policies, combined with lack of capital goods industry development.',
        easyEnglish:
          'Britain followed a clever two-fold trap: (1) Heavy export duties were put on Indian handmade textiles going to Britain, while machine-made British goods entered India tariff-free! Indian artisans could not compete with cheap British mill cloth. (2) India got very few modern factories—only cotton mills (Gujarat/Maharashtra), jute mills (Bengal), and TISCO (1907). Crucially, India had almost NO capital goods industries (factories that make machines).',
        detailedExplanation: [
          'Two-fold motive behind systematic de-industrialisation: (a) Turn India into a mere exporter of raw materials for Britain’s expanding modern industries; (b) Turn India into a sprawling market for finished British manufactures.',
          'Decline of handicrafts created massive unemployment in rural and urban craft centres and forced artisans back onto overcrowded agricultural land.',
          'Modern industrial base began slowly in the late 19th century: Cotton textile mills (mainly Indian-owned, Maharashtra & Gujarat), Jute mills (mainly British-owned, Bengal), and Tata Iron and Steel Company (TISCO, incorporated 1907). After WWII, small sugar, cement, and paper mills emerged.',
          'Absence of Capital Goods Industry (industries producing machine tools and heavy machinery) and tiny Public Sector contribution (confined mostly to railways, power generation, communications, and ports) severely limited growth.',
        ],
        whyImportant:
          'Explains why the Second Five Year Plan (Mahalanobis strategy) and IPR 1956 focused heavily on heavy/capital goods industries and public sector leadership.',
        indianExample:
          'Dacca Muslin (finest cotton fabric, also called Malmal Khas) lost global markets under British tariffs, while TISCO at Jamshedpur (1907) stood out as a rare modern steel venture.',
        features: [
          'Two-fold colonial motive behind de-industrialisation.',
          'Massive unemployment among displaced artisans.',
          'Lack of Capital Goods Industries.',
          'Very limited Public Sector footprint.',
        ],
        examPoints: [
          'Always mention the "two-fold motive" of British de-industrialisation and define "Capital Goods Industry" accurately.',
        ],
        commonMistakes: [
          'Forgetting the year of TISCO incorporation (1907) or confusing cotton mills (Indian-dominated, West India) with jute mills (British-dominated, Bengal).',
        ],
        quickSummary:
          'Discriminatory tariffs crushed Indian handicrafts; modern factories stayed limited to cotton, jute, and TISCO (1907) with virtually no capital goods base.',
        practiceQuestions: [
          {
            q: 'What was the two-fold motive behind systematic de-industrialisation pursued by the British in India?',
            marks: '2 Marks',
            answer:
              '(1) Reduce India to a mere exporter of raw materials for Britain’s modern industries; (2) Turn India into a captive market for finished goods produced in Britain.',
          },
        ],
      },
      {
        id: 'l1-t4',
        topicName: 'Foreign Trade & Drain of Indian Wealth',
        simpleMeaning:
          'India traded mainly with Britain—selling cheap raw goods and buying costly finished products. Even India’s export surplus was stolen to pay Britain’s bills!',
        ncertDefinition:
          'Drain of wealth refers to the unilateral transfer of India’s export surplus by the British colonial administration to meet expenses of British offices, war costs, and invisible imports without any equivalent return to India.',
        easyEnglish:
          'Before British rule, India exported fine finished crafts. Under British rule, composition flipped: India exported raw silk, cotton, wool, sugar, indigo, and jute, and imported finished cotton/silk clothes and light machinery. Over 50% of India’s trade was restricted to Britain (and Suez Canal opening in 1869 made Britain’s monopoly tighter). Surprisingly, India ran a huge export surplus—yet Indians starved because Britain used that gold/money to fund its London offices, wars, and services ("Drain of Wealth").',
        detailedExplanation: [
          'Composition of Trade: Exporter of primary raw products; importer of finished consumer goods and capital items from Britain.',
          'Direction of Trade: Britain maintained monopoly control over more than half (50%+) of India’s foreign trade; remaining restricted trade went to China, Ceylon (Sri Lanka), and Persia (Iran).',
          'Opening of the Suez Canal in 1869 cut sea distance between Britain and India, intensifying British control over India’s foreign trade.',
          'Drain of Wealth: Large export surplus came at the cost of scarcity of essential food/kerosene/cloth in domestic markets. Moreover, the surplus did NOT bring gold or silver into India; it financed (i) expenses of British colonial offices in London, (ii) British wars, and (iii) invisible services imported from Britain.',
        ],
        whyImportant:
          'Explains why India adopted strict foreign trade controls and Import Substitution during 1950–1990.',
        indianExample:
          'Opening of Suez Canal (1869) allowed British ships to reach Bombay directly through Egypt instead of sailing around Africa’s Cape of Good Hope.',
        features: [
          'More than 50% trade directed solely to Great Britain.',
          'Suez Canal opening (1869) strengthened British monopoly.',
          'Export surplus did not benefit Indians—used for British colonial expenses (Drain of Wealth).',
        ],
        examPoints: [
          'Specify the three uses of India’s export surplus under Drain of Wealth: London office expenses, war expenses, and invisible imports.',
        ],
        commonMistakes: [
          'Thinking an export surplus automatically meant India was growing prosperous—explain why it caused domestic scarcity and wealth drain.',
        ],
        quickSummary:
          'Britain monopolized >50% of India’s trade (aided by Suez Canal 1869), turning India into a raw material exporter and draining export surpluses abroad.',
        practiceQuestions: [
          {
            q: 'How was India’s export surplus during colonial rule misused, leading to the Drain of Wealth?',
            marks: '3 Marks',
            answer:
              'Instead of bringing gold/silver into India, the export surplus was used to pay for (1) administrative expenses of the British office in London, (2) war expenses fought by the British government, and (3) imports of invisible services.',
          },
        ],
      },
      {
        id: 'l1-t5',
        topicName: 'Demographic Profile, Occupational Structure & Infrastructure',
        simpleMeaning:
          'High birth and death rates, terrible literacy (below 16%), tiny life expectancy (32 years), 70–75% trapped in farming, and railways built only for British profit.',
        ncertDefinition:
          'Occupational structure refers to the distribution of working persons across different industries and sectors (primary, secondary, tertiary). Demographic transition marks the shift from high birth & high death rates to stable population growth.',
        easyEnglish:
          'First census was in 1881. Year 1921 is the "Year of Great Divide" because before 1921 India’s population fluctuated wildly due to famines/epidemics; after 1921 population grew steadily. Literacy was below 16% (female literacy ~7%!), Infant Mortality Rate (IMR) was 218 per 1,000 live births, and average Life Expectancy was only 32 years. Meanwhile, 70–75% worked in agriculture, only ~10% in manufacturing, and 15–20% in services. Railways (1850, first train 1853 Bombay–Thane), ports, and telegraphs were built ONLY to carry British soldiers and raw cotton—not to help Indian villages.',
        detailedExplanation: [
          'Demographic Indicators (1921–1947): First official Census in 1881; 1921 = Year of Great Divide (entry into Stage 2 of demographic transition). Overall literacy < 16% (female literacy ~7%); Infant Mortality Rate (IMR) ≈ 218 per 1,000; Life Expectancy ≈ 32 years; widespread water- and air-borne diseases.',
          'Occupational Structure: Primary (Agriculture) = 70–75%, Secondary (Manufacturing) = ~10%, Tertiary (Services) = 15–20%. Regional imbalance: Madras Presidency, Bombay, and Bengal saw slight shift away from agriculture to manufacturing/services, while Orissa, Rajasthan, and Punjab saw rising agricultural share.',
          'Infrastructure: Railways (introduced 1850, first train Bombay to Thane in 1853) enabled long-distance travel and broke cultural barriers, yet promoted commercialisation of agriculture and British military control. Roads were scarce all-weather links; Inland waterways (e.g., Coast Canal in Orissa) failed against rail competition; Electric Telegraph served law-and-order.',
          'Inherited Challenges at Independence: Widespread poverty, stagnant agriculture, weak industrial base, regional imbalance, illiteracy, high mortality, and urgent need for reconstruction.',
        ],
        whyImportant:
          'Gives exact CBSE 1-mark and 3-mark facts (1881 Census, 1921 Great Divide, IMR 218, Life Expectancy 32, Literacy <16%) and explains dual effects of British railways.',
        indianExample:
          'India’s first passenger railway line ran between Bombay and Thane in 1853; British cotton mills in Lancashire depended on trains carrying Vidarbha raw cotton to Bombay Port.',
        features: [
          '1881 First Census; 1921 Year of Great Divide.',
          'Literacy < 16% (Female 7%); IMR = 218/1,000; Life Expectancy = 32 years.',
          'Occupational share: Agriculture 70–75%, Industry 10%, Services 15–20%.',
          'Infrastructure built strictly for colonial administrative & commercial interests.',
        ],
        comparisonTable: {
          title: 'Occupational Structure on Eve of Independence (NCERT)',
          headers: ['Sector', 'Share in Workforce', 'Regional Variation'],
          rows: [
            ['Primary (Agriculture)', '70% – 75%', 'Increased in Orissa, Rajasthan, Punjab'],
            ['Secondary (Manufacturing)', '~10%', 'Slight growth in Bombay, Bengal, Madras'],
            ['Tertiary (Services)', '15% – 20%', 'Trade, transport & colonial administration'],
          ],
        },
        examPoints: [
          'Memorize 1921 ("Year of Great Divide"), 1850 (railways introduced), 1853 (Bombay–Thane train), 1869 (Suez Canal), 1881 (First Census), 1907 (TISCO).',
          'Mention BOTH negative colonial motive AND positive unintended benefit (breaking geographical/cultural barriers) when writing about Railways.',
        ],
        commonMistakes: [
          'Confusing 1850 (railways introduced in India) with 1853 (first railway bridge/train run). Mention both cleanly!',
        ],
        quickSummary:
          'In 1947 India inherited <16% literacy, 32-year life expectancy, 70–75% agricultural workforce, and colonial-oriented railways/ports.',
        practiceQuestions: [
          {
            q: 'Why is 1921 known as the "Year of Great Divide" in India’s demographic history?',
            marks: '1 Mark',
            answer:
              'Because prior to 1921, India was in the first stage of demographic transition with fluctuating population, whereas after 1921 population entered the second stage with consistent growth.',
          },
        ],
      },
    ],
    caseStudy: {
      title: 'Dacca Muslin & Railways — Two Sides of Colonial Rule',
      contextTag: 'Historical NCERT Context',
      story:
        'For centuries, weavers of Bengal produced Dacca Muslin, prized in European royal courts. By the 1850s, British steam-powered Lancashire cloth flooded Indian markets duty-free while Indian cloth faced steep tariffs abroad. Around 1850, British engineers laid railway tracks inland from Bombay Port so raw cotton could reach ships quickly, sparking long-distance passenger travel across regions for the first time.',
      memorizeVsContextNote:
        'Memorize for CBSE: De-industrialisation two-fold motive, 1850 railway introduction, 1853 first train, and positive/negative effects of railways. Narrative details are supporting context.',
      questions: [
        {
          q: 'Identify the policy that destroyed Indian handicrafts like Dacca Muslin.',
          answer: 'Discriminatory tariff policy leading to systematic de-industrialisation.',
        },
        {
          q: 'State one positive unintended contribution of British railways to India.',
          answer: 'Enabled long-distance travel, breaking geographical and cultural barriers and fostering national integration.',
        },
      ],
    },
    subjectiveBank: [
      {
        id: 'l1-q1',
        lessonId: 1,
        unit: 6,
        marks: '1 Mark',
        category: 'Very Short',
        q: 'Define Occupational Structure.',
        answerPoints: [
          'Occupational structure refers to the distribution of working persons across primary, secondary, and tertiary sectors of an economy.',
        ],
        keywords: ['distribution of workforce', 'primary, secondary, tertiary'],
        checklist: '1-sentence exact definition.',
      },
      {
        id: 'l1-q2',
        lessonId: 1,
        unit: 6,
        marks: '3 Marks',
        category: 'Short Answer',
        q: 'Briefly highlight any three dismal demographic indicators of India on the eve of independence.',
        answerPoints: [
          '1. Low Literacy: Overall literacy was below 16%, and female literacy was around an abysmal 7%.',
          '2. High Infant Mortality Rate (IMR): About 218 per 1,000 live births (compared to far lower modern levels).',
          '3. Low Life Expectancy: Average life expectancy was merely 32 years amid widespread poverty and poor public health.',
        ],
        keywords: ['<16% literacy', '7% female', 'IMR 218', 'life expectancy 32 years'],
        checklist: '3 points with NCERT figures.',
      },
      {
        id: 'l1-q3',
        lessonId: 1,
        unit: 6,
        marks: '4 Marks',
        category: 'Competency / Analyse',
        q: '"British rule transformed India’s foreign trade in both composition and direction." Defend or refute this statement.',
        answerPoints: [
          'The statement is defended (true):',
          '1. Composition Shift: From an exporter of fine finished handicrafts, India became an exporter of primary raw materials (cotton, jute, indigo, wool) and importer of finished British consumer goods.',
          '2. Monopoly Direction: Britain maintained control over more than 50% of India’s foreign trade, limiting other partners to China, Ceylon, and Persia.',
          '3. Suez Canal (1869): Opening of the Suez Canal further reduced transport time and strengthened British trade dominance.',
          '4. Drain of Wealth: Even India’s export surplus was used to pay British office expenses, wars, and invisible services.',
        ],
        keywords: ['primary products', 'finished goods', '>50% Britain', 'Suez Canal 1869', 'Drain of Wealth'],
        checklist: 'State defend/refute clearly + 4 concise points.',
      },
      {
        id: 'l1-q4',
        lessonId: 1,
        unit: 6,
        marks: '6 Marks',
        category: 'Long Answer',
        q: 'Explain the major economic challenges inherited by India in agriculture, industry, and infrastructure at the time of independence.',
        answerPoints: [
          '1. Stagnant Agriculture: Exploitative Zamindari system, low productivity, rain dependence, cash-crop commercialisation, and Partition losses.',
          '2. Weak Industrial Base: Destruction of traditional handicrafts, lack of capital goods industries, and limited modern mills (cotton, jute, TISCO).',
          '3. Colonial Infrastructure: Railways, ports, and telegraphs served British military and export needs rather than rural Indian welfare.',
          '4. Poor Human Capital & Poverty: Mass illiteracy (<16%), short life expectancy (32 years), high IMR (218), and heavy dependence (70–75%) on agriculture.',
        ],
        keywords: ['Zamindari', 'capital goods', 'handicrafts', 'colonial infrastructure', 'demographic distress'],
        checklist: 'Cover all 4 headings cleanly with NCERT figures.',
      },
    ],
  },

  // =========================================================================
  // LESSON 2: INDIAN ECONOMY 1950–1990 (PLANNING & MIXED ECONOMY)
  // =========================================================================
  {
    id: 2,
    unit: 6,
    unitTitle: 'Unit 6: Development Experience (1947–90) & Economic Reforms Since 1991',
    title: 'Indian Economy 1950–1990: Economic Planning & Mixed Economy',
    subtitle: 'Why India adopted planning, Mixed Economy model, Planning Commission & 4 goals of Five Year Plans (Growth, Modernisation, Self-Reliance, Equity)',
    readTime: '11 mins',
    overview:
      'Discover why independent India rejected pure capitalism and pure socialism in favour of a Mixed Economy, set up the Planning Commission (1950), and pursued four core Five Year Plan objectives.',
    topics: [
      {
        id: 'l2-t1',
        topicName: 'Mixed Economy & Why India Adopted Economic Planning',
        simpleMeaning:
          'At independence, Indian leaders had to decide who decides what to produce and who gets it: only private business (Capitalism), only government (Socialism), or both working together (Mixed Economy). India chose Mixed Economy!',
        ncertDefinition:
          'A Mixed Economy is an economic system in which both the public sector (government) and the private sector coexist and participate in production and resource allocation, with the state guiding development through planning.',
        easyEnglish:
          'Pure capitalism makes rich people richer and ignores poor citizens who cannot afford high prices. Pure socialism removes private property altogether, which clashed with India’s democratic values. So Pandit Jawaharlal Nehru and Indian leaders adopted a Mixed Economy: the government took charge of heavy industries, railways, and welfare (Public Sector), while allowing private enterprises in farming and consumer goods under regulation. In 1950, the Planning Commission was set up (with PM as Chairperson) to guide Five Year Plans starting April 1951 (inspired partly by Mahalanobis’s ideas in the Second Plan).',
        detailedExplanation: [
          'Three Central Problems of Every Economy: What to produce, How to produce, and For whom to produce.',
          'Capitalist Economy: Market forces of demand & supply decide everything for profit; ignores basic needs of the poor.',
          'Socialist Economy: Government owns all resources and distributes goods based on need, not purchasing power.',
          'Indian Mixed Economy: Public sector builds commanding heights (heavy infrastructure, defence, steel), while private sector operates alongside within a regulated planning framework.',
          'Planning Commission (1950) & Five Year Plans: First Plan launched in 1951. Architect of Indian Planning: P.C. Mahalanobis (Second Five Year Plan, 1956–61). Note: Planning Commission was later replaced by NITI Aayog in 2015 (historical context).',
        ],
        whyImportant:
          'Explains the entire institutional backbone behind public sector dominance and regulations from 1950 to 1990.',
        indianExample:
          'Indian Railways and Bharat Heavy Electricals (BHEL) operated in the Public Sector, while Tata Motors, Bajaj, and private farms operated in the Private Sector.',
        features: [
          'Coexistence of Public and Private sectors.',
          'Profit motive balanced with Social Welfare motive.',
          'Planning Commission established in 1950; First Five Year Plan in 1951.',
          'P.C. Mahalanobis recognized as Architect of Indian Planning.',
        ],
        comparisonTable: {
          title: 'Capitalist vs. Socialist vs. Mixed Economy',
          headers: ['Feature', 'Capitalist', 'Socialist', 'Mixed Economy (India)'],
          rows: [
            ['Ownership', 'Private individuals', 'State / Government', 'Both Public & Private'],
            ['Primary Motive', 'Profit maximization', 'Social welfare', 'Social welfare + Private profit'],
            ['Central Decisions', 'Market price mechanism', 'Central planning authority', 'State planning + regulated markets'],
          ],
        },
        examPoints: [
          'Mention 1950 (Planning Commission), 1951 (First Plan), P.C. Mahalanobis (Second Plan), and Perspective Plan (20-year long-term plan).',
        ],
        commonMistakes: [
          'Calling India a purely socialist country during 1950–90—India was a Mixed Economy with a strong public sector.',
        ],
        quickSummary:
          'India chose a Mixed Economy guided by Five Year Plans (Planning Commission, 1950) balancing public welfare and private enterprise.',
        practiceQuestions: [
          {
            q: 'Who is known as the Architect of Indian Economic Planning?',
            marks: '1 Mark',
            answer: 'Professor Prasanta Chandra Mahalanobis (P.C. Mahalanobis).',
          },
        ],
      },
      {
        id: 'l2-t2',
        topicName: 'Four Common Goals of Five Year Plans & Goal Conflicts',
        simpleMeaning:
          'Every Five Year Plan (from 1951 onwards) aimed at four long-term dreams: Growth, Modernisation, Self-Reliance, and Equity.',
        ncertDefinition:
          'Economic planning goals refer to the broad long-term objectives—Growth, Modernisation, Self-Reliance, and Equity—pursued across India’s Five Year Plans alongside specific 5-year targets.',
        easyEnglish:
          'Remember the acronym G-M-S-E! (1) Growth means producing more goods and services (higher GDP). (2) Modernisation means using new technology (like HYV seeds, modern machines) AND changing social outlook (equal rights for women). (3) Self-Reliance means reducing dependence on foreign countries for food, technology, and loans so foreigners cannot bully India politically. (4) Equity means ensuring the benefits of growth reach poor people too—food, shelter, schools, and smaller rich-poor gap. Sometimes these clash: e.g., buying modern automated machines (Modernisation) might reduce jobs in the short run (hurting Equity)!',
        detailedExplanation: [
          '1. Growth: Increase in the country’s capacity to produce output of goods and services (measured by steady rise in GDP across Agriculture, Industry, and Services—Structural Composition).',
          '2. Modernisation: Dual meaning in NCERT—(a) Adoption of new technology to raise output; (b) Change in social outlook such as recognizing women’s equal rights and eliminating caste/gender barriers.',
          '3. Self-Reliance: Avoiding imports of goods that can be produced domestically, especially food grains, to prevent foreign interference and preserve sovereignty.',
          '4. Equity: Ensuring economic prosperity is shared widely so every Indian can meet basic needs (food, housing, education, healthcare) and inequality declines.',
          'Potential Conflicts Among Objectives: (i) Modernisation vs Equity/Employment—capital-intensive machines boost efficiency but may displace manual workers initially; (ii) Growth vs Self-Reliance—protecting domestic firms from imports may slow down technological speed.',
        ],
        whyImportant:
          'One of the highest-frequency 4-mark and 6-mark questions in Unit 6 asks students to explain the 4 goals and show how Modernisation includes social change.',
        indianExample:
          'India relied on US food aid (PL-480) in the 1960s, motivating Self-Reliance via the Green Revolution; women entering banking and IT reflects Modernisation of social outlook.',
        features: [
          'Growth = expansion of productive capacity & GDP.',
          'Modernisation = new technology + progressive social outlook.',
          'Self-Reliance = domestic production of essentials to safeguard sovereignty.',
          'Equity = inclusive distribution reducing poverty and inequality.',
        ],
        examPoints: [
          'Always mention BOTH technological and social aspects of Modernisation.',
          'Remember PL-480 food import vulnerability as the reason India prioritized Self-Reliance.',
        ],
        commonMistakes: [
          'Writing only "new machines" for Modernisation and forgetting "change in social outlook" (gender equality).',
        ],
        quickSummary:
          'Five Year Plans targeted Growth (GDP), Modernisation (tech + social outlook), Self-Reliance (low import dependence), and Equity (inclusive welfare).',
        practiceQuestions: [
          {
            q: '"Modernisation does not refer only to use of new technology." Explain.',
            marks: '3 Marks',
            answer:
              'In addition to adopting new production technology, Modernisation also refers to changes in social outlook—such as recognizing women’s equal rights and empowering them in workplaces and society.',
          },
        ],
      },
    ],
    caseStudy: {
      title: 'Why India Chose the Mixed Economy Path in 1950',
      contextTag: 'Historical Planning Context',
      story:
        'In 1950, private Indian businessmen had neither the huge money nor the willingness to build mega steel plants, dams, and power grids that take 15 years to earn profit. Yet leaders did not want to seize farmers’ land or abolish private shops. Hence, the Industrial Policy and Planning Commission placed heavy infrastructure in the Public Sector while encouraging regulated private industry.',
      memorizeVsContextNote:
        'Memorize for CBSE: Meaning of Mixed Economy, Planning Commission (1950), Perspective Plan (20 years), and 4 Goals (GMSE).',
      questions: [
        {
          q: 'Why could the private sector alone not lead India’s heavy industrialisation in 1950?',
          answer: 'Private industrialists lacked the massive capital and long-term risk appetite needed for heavy infrastructure.',
        },
        {
          q: 'Which goal is served when dams and power projects lift rural living standards?',
          answer: 'Growth combined with Equity.',
        },
      ],
    },
    subjectiveBank: [
      {
        id: 'l2-q1',
        lessonId: 2,
        unit: 6,
        marks: '1 Mark',
        category: 'Very Short',
        q: 'What is a Perspective Plan?',
        answerPoints: [
          'A Perspective Plan is a long-term blueprint specifying the broad goals of economic planning to be achieved over a period of twenty years.',
        ],
        keywords: ['long-term', '20 years', 'Five Year Plans'],
        checklist: 'Mention 20-year horizon.',
      },
      {
        id: 'l2-q2',
        lessonId: 2,
        unit: 6,
        marks: '4 Marks',
        category: 'Short Answer',
        q: 'Explain "Self-Reliance" and "Equity" as goals of India’s Five Year Plans.',
        answerPoints: [
          'Self-Reliance: Avoiding imports of goods that India can produce itself—especially food grains—to reduce dependence on foreign nations and protect economic and political sovereignty.',
          'Equity: Ensuring that benefits of economic growth reach the poorest sections rather than concentrating in a few hands, guaranteeing basic needs (food, housing, education, health) and reducing inequality.',
        ],
        keywords: ['avoid imports', 'sovereignty', 'basic needs', 'reduce inequality'],
        checklist: '2 marks each with clear NCERT phrasing.',
      },
    ],
  },

  // =========================================================================
  // LESSON 3: AGRICULTURE DURING 1950–1990 (LAND REFORMS & GREEN REVOLUTION)
  // =========================================================================
  {
    id: 3,
    unit: 6,
    unitTitle: 'Unit 6: Development Experience (1947–90) & Economic Reforms Since 1991',
    title: 'Agriculture During 1950–1990: Land Reforms & Green Revolution',
    subtitle: 'Abolition of intermediaries, tenancy reforms, land ceiling, consolidation, HYV seeds, achievements, limitations & subsidies debate',
    readTime: '12 mins',
    overview:
      'Explore India’s twin agricultural strategies between 1950 and 1990: institutional transformation through Land Reforms and technological breakthrough via the Green Revolution.',
    topics: [
      {
        id: 'l3-t1',
        topicName: 'Importance of Agriculture & Land Reforms (1950–1990)',
        simpleMeaning:
          'To fix colonial farming stagnation, India first changed WHO owned the land (Land Reforms) so the actual tiller became the owner and felt motivated to improve the farm.',
        ncertDefinition:
          'Land reforms refer to institutional changes in the agrarian structure—primarily abolition of intermediaries and land ceilings—aimed at promoting equity in agriculture and giving ownership incentives to tillers.',
        easyEnglish:
          'Imagine working hard on someone else’s farm knowing the landlord takes most of the harvest—would you spend your savings to dig a well? No! So India passed Land Reforms: (1) Abolition of Intermediaries freed ~200 lakh tenants from Zamindars; (2) Tenancy Reforms fixed fair rents and prevented arbitrary eviction; (3) Land Ceiling set a legal maximum limit on how much land one individual could own, redistributing surplus land to landless farmers; (4) Consolidation of holdings combined scattered tiny plots into single larger farms.',
        detailedExplanation: [
          '1. Abolition of Intermediaries (Zamindars/Jagirdars): Brought ~200 lakh tenants into direct contact with the government. However, many former Zamindars retained large tracts using legal loopholes ("personal cultivation"), and actual tillers in many states remained vulnerable.',
          '2. Tenancy Reforms: Aimed at security of tenure and fair rent fixation (typically 1/4th to 1/3rd of produce).',
          '3. Land Ceiling: Fixed maximum permissible landholding size to reduce ownership concentration. Loopholes occurred as big landlords registered surplus land in relatives’ names to delay implementation.',
          '4. Consolidation of Landholdings: Merged fragmented strips of land into compact blocks for efficient irrigation and ploughing.',
          'Success varied across states: Kerala and West Bengal achieved strong land reform success due to political commitment, while other states lagged.',
        ],
        whyImportant:
          'Land Reforms represent the "Equity" pillar in Indian agriculture, distinct from the "Production" focus of the Green Revolution.',
        indianExample:
          'Kerala and West Bengal implemented land redistribution far more effectively than most other Indian states.',
        features: [
          'Abolition of intermediaries benefited ~200 lakh tenants.',
          'Land Ceiling targeted concentration of land ownership.',
          'Loopholes (benami transfers, eviction of tenants) limited uniform success.',
          'Most successful in Kerala and West Bengal.',
        ],
        examPoints: [
          'Remember: ~200 lakh tenants brought into direct contact with govt; loopholes in land ceiling; Kerala & West Bengal success stories.',
        ],
        commonMistakes: [
          'Confusing Land Reforms (institutional ownership change) with Green Revolution (technical seed-fertiliser change).',
        ],
        quickSummary:
          'Land reforms abolished Zamindari (~200 lakh tenants freed) and set land ceilings, though legal loopholes limited uniform success outside Kerala and West Bengal.',
        practiceQuestions: [
          {
            q: 'What is meant by "Land Ceiling"? Why did it face implementation hurdles?',
            marks: '3 Marks',
            answer:
              'Land Ceiling fixes the maximum size of land an individual can own, with surplus distributed to the landless. Big landlords delayed implementation through courts and registered surplus land in relatives’ names.',
          },
        ],
      },
      {
        id: 'l3-t2',
        topicName: 'Green Revolution: Strategy, Achievements, Limitations & Subsidies Debate',
        simpleMeaning:
          'In the mid-1960s, India adopted miracle High Yielding Variety (HYV) seeds along with assured water and chemical fertilisers—turning India from a food-beggar nation into a food-sufficient nation!',
        ncertDefinition:
          'The Green Revolution refers to the large-scale increase in production of food grains resulting from the use of High Yielding Variety (HYV) seeds, especially for wheat and rice, supported by regular irrigation and chemical fertilisers.',
        easyEnglish:
          'Introduced in two phases: Phase 1 (mid-1960s to mid-1970s) concentrated mainly on wheat in affluent states like Punjab, Andhra Pradesh, and Tamil Nadu; Phase 2 (mid-1970s to mid-1980s) spread to more states and crops. Result: India achieved food self-sufficiency and built buffer stocks, while prices of food grains dropped relative to other items—helping poor buyers! However, rich farmers benefited more initially because HYV seeds needed expensive water and fertiliser—until government offered cheap credit and subsidies. Risks included pest attacks and ecological soil damage.',
        detailedExplanation: [
          'Core Inputs Package: HYV seeds + assured irrigation + chemical fertilisers + pesticides.',
          'Achievements: (1) Attained Marketable Surplus (portion of produce sold in the market after self-consumption); (2) Food self-sufficiency—ended dependence on US imports; (3) Declining relative food prices benefited low-income households; (4) Creation of buffer stocks for famine prevention.',
          'Limitations: (1) Restricted initially to wheat and rice, bypassing pulses/coarse grains; (2) Regional disparity—favoured irrigated Punjab, Haryana, Western UP, Tamil Nadu, Andhra Pradesh over rain-fed regions; (3) Environmental stress from excessive chemical fertilisers and groundwater depletion; (4) Risk of widening rich-poor farmer gap without state support.',
          'Fertiliser/Input Subsidies Debate (Important NCERT point): Critics argue subsidies strain fiscal budgets and mainly benefit rich farmers/fertiliser factories once technology is proven. Defenders argue Indian small/marginal farmers remain poor and removing subsidies would raise inequality and threaten food security.',
        ],
        whyImportant:
          'Green Revolution achievements, limitations, Marketable Surplus, and the Subsidies Debate are staple 4–6 mark board questions.',
        indianExample:
          'Punjab and Haryana became India’s grain bowl, supplying wheat to the central buffer pool.',
        features: [
          'Two Phases: Mid-60s–70s (wheat in Punjab/AP/TN) & Mid-70s–80s (broader spread).',
          'Created Marketable Surplus and national food self-sufficiency.',
          'State loans & subsidies helped small farmers adopt HYV inputs.',
        ],
        prosAndCons: {
          advantages: [
            'Huge leap in wheat & rice productivity and Marketable Surplus.',
            'Food self-sufficiency & buffer stocks against famines.',
            'Lower real food prices benefiting low-income consumers.',
          ],
          disadvantages: [
            'Regional inequality (irrigated vs dryland states).',
            'Crop bias (favoured wheat/rice over pulses & oilseeds).',
            'Soil degradation, pest vulnerability, and groundwater depletion.',
          ],
        },
        comparisonTable: {
          title: 'Land Reforms vs. Green Revolution',
          headers: ['Basis', 'Land Reforms', 'Green Revolution'],
          rows: [
            ['Nature of Change', 'Institutional / Ownership reform', 'Technological / Input reform'],
            ['Primary Goal', 'Equity & tiller incentives', 'High productivity & food self-sufficiency'],
            ['Key Tools', 'Zamindari abolition, tenancy laws, land ceiling', 'HYV seeds, irrigation, chemical fertilisers'],
          ],
        },
        examPoints: [
          'Define Marketable Surplus precisely: "Portion of agricultural produce sold in the market by farmers after meeting their own family consumption."',
          'Be ready to write both sides (For & Against) of the Agricultural Subsidies Debate.',
        ],
        commonMistakes: [
          'Claiming Green Revolution happened equally across ALL crops—it centred on wheat and rice.',
        ],
        quickSummary:
          'HYV seeds + irrigation + fertilisers gave India food self-sufficiency and Marketable Surplus, though regional disparities and environmental costs emerged.',
        practiceQuestions: [
          {
            q: 'Define Marketable Surplus and state how the Green Revolution helped India achieve food security.',
            marks: '3 Marks',
            answer:
              'Marketable surplus is the portion of agricultural produce sold in the market after meeting family consumption. Green Revolution raised wheat and rice yields dramatically, generating large marketable surpluses that built government buffer stocks and ended food import dependence.',
          },
        ],
      },
    ],
    caseStudy: {
      title: 'Small Farmer Adopts HYV Wheat in Punjab',
      contextTag: 'Green Revolution & Subsidies Case',
      story:
        'In 1969, Gurpreet owned 3 acres in Punjab. High-yielding seeds promised triple wheat harvests, but required tubewell water and chemical fertilisers he could not afford. Because the government provided subsidised fertilisers and low-interest cooperative credit, Gurpreet adopted HYV wheat, fed his family, and sold surplus grain in the mandi.',
      memorizeVsContextNote:
        'Memorize for CBSE: Marketable Surplus, two phases of Green Revolution, role of state credit/subsidies in ensuring small farmers benefited.',
      questions: [
        {
          q: 'How did the government prevent Green Revolution from benefiting only rich landlords?',
          answer: 'By providing low-interest agricultural loans and subsidised fertilisers to small farmers.',
        },
        {
          q: 'What is the grain Gurpreet sold in the mandi after household consumption called?',
          answer: 'Marketable Surplus.',
        },
      ],
    },
    subjectiveBank: [
      {
        id: 'l3-q1',
        lessonId: 3,
        unit: 6,
        marks: '1 Mark',
        category: 'Very Short',
        q: 'Name the two states where Land Reforms were most successful.',
        answerPoints: ['Kerala and West Bengal.'],
        keywords: ['Kerala', 'West Bengal'],
        checklist: 'Name both states.',
      },
      {
        id: 'l3-q2',
        lessonId: 3,
        unit: 6,
        marks: '4 Marks',
        category: 'Competency / Analyse',
        q: '"While agricultural subsidies helped poor farmers adopt Green Revolution technology, economists argue they place a heavy burden on government finances." Critically evaluate both sides of the subsidy debate.',
        answerPoints: [
          'Arguments in FAVOUR of continuing subsidies: (1) Farming in India remains risky; (2) Most farmers are poor and cannot afford inputs without subsidies; (3) Removing subsidies widens inequality between rich and poor farmers and threatens food security.',
          'Arguments AGAINST continuing subsidies: (1) Once technology is widely adopted and profitable, subsidies should be phased out; (2) They impose a huge fiscal burden on government finances and often disproportionately benefit rich farmers and fertiliser companies.',
        ],
        keywords: ['fiscal burden', 'poor farmers', 'inequality', 'food security', 'fertiliser industry'],
        checklist: 'Present 2 points in favour and 2 points against.',
      },
    ],
  },

  // =========================================================================
  // LESSON 4: INDUSTRY AND INDUSTRIAL POLICY (IPR 1956 & SSI)
  // =========================================================================
  {
    id: 4,
    unit: 6,
    unitTitle: 'Unit 6: Development Experience (1947–90) & Economic Reforms Since 1991',
    title: 'Industry & Industrial Policy (1950–1990): IPR 1956 & Small-Scale Industries',
    subtitle: 'Role of industrialisation, Industrial Policy Resolution 1956, Public vs Private roles, Permit/License Raj & Small-Scale Industries (Karve Committee)',
    readTime: '10 mins',
    overview:
      'Understand why India placed the state at the "commanding heights" of industry via IPR 1956, how industries were classified into 3 schedules, and why Small-Scale Industries received special protection.',
    topics: [
      {
        id: 'l4-t1',
        topicName: 'Role of Industrialisation & Industrial Policy Resolution (IPR) 1956',
        simpleMeaning:
          'Rich countries get rich by shifting workers from farms into factories. In 1956, India passed a landmark rulebook—IPR 1956—dividing all industries into three groups so the government led core heavy industries.',
        ncertDefinition:
          'Industrial Policy Resolution 1956 (IPR 1956) formed the basis of the Second Five Year Plan, classifying industries into three schedules to establish state control over strategic sectors and regulate private enterprise through licensing.',
        easyEnglish:
          'Why did the government take the lead role? Private Indian businesses lacked huge capital, and small rural markets didn’t tempt private investors. Also, leaders wanted a "socialist pattern of society". So IPR 1956 sorted industries into three baskets: Schedule A (17 core industries exclusively owned by State, e.g., arms, atomic energy, railways), Schedule B (12 industries progressively state-owned where private sector could supplement, e.g., machine tools, fertilisers), and Schedule C (remaining consumer industries open to private sector under strict Industrial Licensing). No private factory could even expand without a government license ("Permit License Raj"), and backward regions got easier licenses and tax breaks.',
        detailedExplanation: [
          'Why Public Sector Led Industrialisation: (1) Shortage of private capital; (2) Lack of private incentive in low-demand markets; (3) Objective of Social Welfare and balanced regional development.',
          'Three-Fold Classification under IPR 1956: Schedule A (exclusively State-owned), Schedule B (State-led, private sector supplements), Schedule C (Private sector, regulated via Industries Development & Regulation Act 1951 licensing).',
          'Regional Equality via Licensing: Opening factories in backward areas received preferential licenses, cheaper electricity, and tax concessions.',
          'Industrial Performance (1950–90): Industry’s share in GDP grew commendably from ~13% (1950–51) to ~24.6% (1990–91) with ~6% annual industrial growth and wide diversification beyond cotton/jute. However, excessive licensing ("Permit License Raj") bred inefficiency, corruption, and sick public enterprises.',
        ],
        whyImportant:
          'IPR 1956 classification (Schedule A, B, C) and Permit License Raj flaws explain why 1991 Liberalisation dismantled industrial licensing.',
        indianExample:
          'Hindustan Aeronautics (HAL) and Bharat Heavy Electricals (BHEL) grew under Schedule A/B public sector leadership.',
        features: [
          'Three schedules: Schedule A (State only), Schedule B (State + Private supplement), Schedule C (Private under license).',
          'Licensing used to promote backward regional development.',
          'Industrial share in GDP rose from ~13% (1950–51) to ~24.6% (1990–91).',
        ],
        examPoints: [
          'State all 3 schedules of IPR 1956 cleanly and mention both achievements (diversification, 24.6% GDP share) and failures (Permit License Raj inefficiency, public sector monopolies).',
        ],
        commonMistakes: [
          'Saying Private sector was completely banned under IPR 1956—Schedule C remained open to private firms under government licensing.',
        ],
        quickSummary:
          'IPR 1956 put core industries under state control (Schedules A & B) and regulated private firms (Schedule C) via licensing to boost growth and regional balance.',
        practiceQuestions: [
          {
            q: 'How were industries classified under Industrial Policy Resolution (IPR) 1956?',
            marks: '3 Marks',
            answer:
              'Schedule A: Exclusively owned by the State; Schedule B: Progressively State-owned with private sector supplementing; Schedule C: Left to private sector but strictly controlled through industrial licensing.',
          },
        ],
      },
      {
        id: 'l4-t2',
        topicName: 'Small-Scale Industries (SSIs): Role, Importance & Problems',
        simpleMeaning:
          'Small factories that need modest investment and hire lots of workers (instead of giant robotic machines) were specially protected by reserving items exclusively for them.',
        ncertDefinition:
          'A Small-Scale Industry (SSI) is defined with reference to the maximum investment allowed on the assets of a unit (initially ₹5 lakh in 1950, revised over time; ₹1 crore in later planning context / MSME framework).',
        easyEnglish:
          'In 1955, the Village and Small-Scale Industries Committee (Karve Committee) saw that small rural factories could create huge jobs! Large factories use expensive machines and hire fewer people, whereas SSIs are labour-intensive, spread industry to small towns/villages (regional balance), supply inputs to big factories, and earn export money (handicrafts, leather, garments). To protect SSIs from giant companies, the government reserved certain products exclusively for SSIs and gave them cheaper bank loans and tax breaks. However, SSIs struggled with outdated machines, shortage of raw materials, tough competition, and high borrowing costs.',
        detailedExplanation: [
          'Karve Committee (1955): Recommended using Small-Scale Industries to promote rural development and employment.',
          'Importance of SSIs: (1) High employment generation (labour-intensive); (2) Balanced regional development across villages & small towns; (3) Significant share in industrial output and exports; (4) Equitable distribution of wealth across smaller entrepreneurs.',
          'Protection Measures: Product reservation exclusively for SSIs, lower excise duties, and priority bank loans at concessional interest.',
          'Problems Faced by SSIs: Shortage of timely finance/credit, irregular raw material supply, obsolete technology, poor marketing reach, and competition from large corporate brands.',
        ],
        whyImportant:
          'Frequently tested for 3–4 marks linking Karve Committee (1955), labour intensity, and SSI reservation.',
        indianExample:
          'Ludhiana hosiery/knitwear units, Tiruppur garment workshops, and Moradabad brassware units illustrate job-rich small-scale hubs.',
        features: [
          'Karve Committee (1955) championed SSIs.',
          'Labour-intensive → high employment per rupee invested.',
          'Protected via product reservation & tax/loan concessions.',
        ],
        prosAndCons: {
          advantages: [
            'Creates massive rural & semi-urban employment.',
            'Promotes regional balance and decentralizes economic power.',
            'Contributes strongly to output and merchandise exports.',
          ],
          disadvantages: [
            'Often suffers from outdated technology and lower economies of scale.',
            'Faces credit shortages, raw material bottlenecks, and marketing hurdles.',
          ],
        },
        examPoints: [
          'Always mention Karve Committee (1955) and explain WHY SSIs needed government protection (could not compete head-on with large firms).',
        ],
        commonMistakes: [
          'Mixing up the 1950 ₹5 lakh asset limit with modern MSME definitions—stick to NCERT’s historical asset-limit explanation.',
        ],
        quickSummary:
          'SSIs (Karve Committee, 1955) generated labour-intensive employment and regional growth via product reservation, though facing credit and tech gaps.',
        practiceQuestions: [
          {
            q: 'Why did the government protect Small-Scale Industries from large-scale firms during 1950–1990?',
            marks: '3 Marks',
            answer:
              'SSIs were labour-intensive and vital for employment and rural development, but could not compete with large firms’ economies of scale. Hence government reserved products exclusively for SSIs and offered tax concessions and cheap loans.',
          },
        ],
      },
    ],
    caseStudy: {
      title: 'License Delays vs. Protected Small Workshops',
      contextTag: '1950–90 Industrial Policy Context',
      story:
        'In 1978, a mid-sized steel manufacturer waited 18 months in New Delhi for government permission just to expand factory capacity by 10% (Permit License Raj). Meanwhile, small garment workshops in Tamil Nadu flourished under product reservation and subsidised power, creating thousands of rural jobs.',
      memorizeVsContextNote:
        'Memorize for CBSE: IPR 1956 three schedules, Karve Committee (1955), and why Permit License Raj became a bottleneck.',
      questions: [
        {
          q: 'Which policy tool caused long expansion delays for large private factories?',
          answer: 'Industrial Licensing under IPR 1956 (Permit License Raj).',
        },
        {
          q: 'Which committee highlighted the role of SSIs in rural development in 1955?',
          answer: 'The Karve Committee (Village and Small-Scale Industries Committee).',
        },
      ],
    },
    subjectiveBank: [
      {
        id: 'l4-q1',
        lessonId: 4,
        unit: 6,
        marks: '1 Mark',
        category: 'Very Short',
        q: 'In which year was the Karve Committee on Small-Scale Industries constituted?',
        answerPoints: ['1955.'],
        keywords: ['1955', 'Karve Committee'],
        checklist: 'Exact year.',
      },
      {
        id: 'l4-q2',
        lessonId: 4,
        unit: 6,
        marks: '4 Marks',
        category: 'Short Answer',
        q: 'Explain the importance of Small-Scale Industries (SSIs) in India’s economic development.',
        answerPoints: [
          '1. Employment Generation: SSIs are labour-intensive and create jobs for millions at low capital cost.',
          '2. Regional Development: They can be set up in semi-urban and rural areas, curbing regional disparities.',
          '3. Output & Exports: They contribute substantially to manufacturing output and export earnings.',
          '4. Equitable Ownership: Prevent concentration of wealth in a few big industrial houses.',
        ],
        keywords: ['labour-intensive', 'regional balance', 'exports', 'equitable'],
        checklist: '4 crisp points.',
      },
    ],
  },
];
