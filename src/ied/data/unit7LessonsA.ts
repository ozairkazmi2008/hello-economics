import { IedLesson } from '../types';

export const UNIT7_LESSONS_A: IedLesson[] = [
  // =========================================================================
  // LESSON 9: HUMAN CAPITAL FORMATION IN INDIA
  // =========================================================================
  {
    id: 9,
    unit: 7,
    unitTitle: 'Unit 7: Current Challenges Facing Indian Economy',
    title: 'Human Capital Formation in India',
    subtitle: 'Human vs Physical Capital, Human Capital vs Human Development, 5 Sources of HCF, Education Sector Growth & Challenges, Health Role',
    readTime: '13 mins',
    overview:
      'Discover how investments in schooling, healthcare, job training, migration, and information transform ordinary citizens into productive human capital that drives innovation and economic growth.',
    topics: [
      {
        id: 'l9-t1',
        topicName: 'Meaning of Human Capital, Human Capital Formation & Comparisons',
        simpleMeaning:
          'Just as factories invest in machines (Physical Capital), a country invests in people’s brains, skills, and health—turning a huge population into productive "Human Capital"!',
        ncertDefinition:
          'Human capital refers to the stock of skill, ability, expertise, education, and knowledge embodied in the people of a country at a point of time. Human Capital Formation (HCF) is the process of adding to this stock of skilled and healthy human resources over time.',
        easyEnglish:
          'Think of a young girl studying coding and staying healthy: her knowledge cannot be separated from her body, and it helps her earn higher income and invent useful software. Unlike a tractor (Physical Capital) which can be bought and sold separately in a market, Human Capital is inseparable from its owner! Also distinguish two close NCERT terms: "Human Capital" treats education & health as a MEANS to boost productivity and output; "Human Development" treats education & health as ENDS IN THEMSELVES—basic rights so every person lives a dignified, healthy life even if they don’t raise GDP directly.',
        detailedExplanation: [
          'How People Become a Resource: Investments in education, nutrition, healthcare, and job skills convert raw population from a burden into an asset creating higher output and innovation.',
          'Physical Capital vs Human Capital: (1) Tangible vs Intangible; (2) Separable from owner vs Inseparable from owner; (3) Sold in markets vs Only its services are sold; (4) Complete mobility across borders vs Restricted by nationality/culture; (5) Depreciation reduced only by maintenance vs Human capital ageing can be offset through continuous education/health.',
          'Human Capital vs Human Development: Human Capital views education and health as means to raise labour productivity; Human Development considers education and health integral to human well-being because only educated, healthy people can make life choices.',
        ],
        whyImportant:
          'Both comparison tables (Physical vs Human Capital, Human Capital vs Human Development) are among the top 3-mark and 4-mark board questions in Unit 7.',
        indianExample:
          'India’s IT engineering talent in Bengaluru/Hyderabad turned India’s young demographic into a global knowledge hub.',
        features: [
          'Intangible and inseparable from the individual.',
          'Generates both private income returns and social external benefits.',
          'Human Capital treats people as means to productivity; Human Development treats well-being as the end.',
        ],
        comparisonTable: {
          title: 'Physical Capital vs. Human Capital (NCERT)',
          headers: ['Basis', 'Physical Capital', 'Human Capital'],
          rows: [
            ['Tangibility', 'Tangible (machines, buildings, tools)', 'Intangible (skills, knowledge, health)'],
            ['Separability', 'Separable from its owner', 'Inseparable from its owner'],
            ['Marketability', 'Sold directly in the market', 'Only services are sold, not the person'],
            ['Mobility', 'Easily mobile across countries', 'Restricted by culture, family & immigration'],
            ['Depreciation', 'Depreciates continuously with use/age', 'Ageing can be partly offset via ongoing upskilling'],
          ],
        },
        examPoints: [
          'Keep Human Capital vs Human Development crystal sharp: "Means to productivity" vs "Integral end of human well-being".',
        ],
        commonMistakes: [
          'Writing that Human Capital can be sold in a market—NO, only the SERVICES of human capital are sold.',
        ],
        quickSummary:
          'Human capital embodies skills and health inside people; unlike physical machines, it is intangible, inseparable, and drives both productivity and human well-being.',
        practiceQuestions: [
          {
            q: 'Distinguish between Human Capital and Human Development.',
            marks: '3 Marks',
            answer:
              'Human Capital considers education and health as a means to increase labour productivity, viewing investment as unproductive if it fails to raise output. Human Development considers education and health integral to human well-being in themselves—valuable regardless of labour productivity contribution.',
          },
        ],
      },
      {
        id: 'l9-t2',
        topicName: 'Five Sources of Human Capital Formation & Role in Economic Growth',
        simpleMeaning:
          'Where does Human Capital come from? Five sources create it: Education, Health, On-the-Job Training, Migration, and Information!',
        ncertDefinition:
          'The five recognized sources of Human Capital Formation in NCERT are expenditure on: (1) Education, (2) Health, (3) On-the-Job Training, (4) Migration, and (5) Information.',
        easyEnglish:
          'Let’s understand all 5 sources easily: (1) Education — schools and colleges raise skills and future earnings; (2) Health — preventive vaccination, curative medicine, social clean drinking water & sanitation ensure a healthy worker misses fewer workdays; (3) On-the-Job Training — firms train fresh workers inside factories or send them off-campus so efficiency rises faster than training cost; (4) Migration — people move from villages to cities (or abroad) for higher salaries; the extra salary outweighs transport & living cost; (5) Information — spending time/money finding which college gives good placement or which job pays best ensures optimal use of talent.',
        detailedExplanation: [
          '1. Expenditure on Education: Raises earning capacity, innovation, scientific temper, and social participation.',
          '2. Expenditure on Health: Includes Preventive medicine (vaccination), Curative medicine (medical intervention during illness), Social medicine (health literacy), and clean drinking water & sanitation.',
          '3. On-the-Job Training: Conducted inside the firm under a skilled supervisor OR off-campus training; firms require workers to serve for a minimum period afterwards so training benefits exceed cost.',
          '4. Expenditure on Migration: Rural-to-urban or international migration for better-paying jobs; net gain arises when higher earnings outweigh transport and higher urban living costs.',
          '5. Expenditure on Information: Gathering data on labour markets, wages, and educational institutions enables efficient matching of skills and jobs.',
          'Role in Economic Development: Raises labour productivity (educated healthy workers produce more per hour), stimulates technological innovation & adaptation, increases life expectancy, and creates positive externalities (social benefits beyond private income).',
        ],
        whyImportant:
          'Every CBSE paper tests at least one source of HCF (especially Health categories or Migration/Information justification).',
        indianExample:
          'IT companies like Infosys run 3–6 month intensive campus training (On-the-Job Training) in Mysuru for engineering graduates before deploying them on projects.',
        features: [
          '5 Sources: Education, Health, On-the-Job Training, Migration, Information.',
          'Health spans Preventive, Curative, Social medicine + clean water/sanitation.',
          'Boosts productivity, innovation, and equality of opportunity.',
        ],
        examPoints: [
          'Mention all 3 types of health expenditure (Preventive, Curative, Social medicine) for full 3-mark answers on Health.',
          'Explain WHY Migration is treated as an investment in HCF (higher future earnings exceed migration costs).',
        ],
        commonMistakes: [
          'Forgetting "Migration" and "Information" when listing the 5 sources of HCF.',
        ],
        quickSummary:
          'Education, Health, On-the-Job Training, Migration, and Information are the 5 pillars creating productive, innovative human capital.',
        practiceQuestions: [
          {
            q: 'Why is expenditure on Migration considered a source of Human Capital Formation?',
            marks: '2 Marks',
            answer:
              'People migrate in search of higher-paying jobs than available locally. Though migration involves transport and higher living costs, the enhanced earnings in the new place outweigh these costs, yielding net human capital returns.',
          },
        ],
      },
      {
        id: 'l9-t3',
        topicName: 'Education Sector in India: Government Role, Growth & Challenges',
        simpleMeaning:
          'Education and health cannot be left solely to private profit shops because poor families could never afford them; hence the Indian Government regulates and funds education heavily—yet major gaps remain.',
        ncertDefinition:
          'Government intervention in education and health is necessary because private providers often charge monopolistic fees and consumers lack complete information about quality; key regulatory bodies include NCERT, UGC, AICTE, and ICMR.',
        easyEnglish:
          'Since 1952, India has expanded primary schools, literacy rates, and colleges dramatically. The Constitution guarantees Right to Education (RTE Act 2009: free and compulsory education for children aged 6–14), and a 2% Education Cess funds elementary schooling. Regulatory bodies maintain quality: NCERT (school curriculum), UGC (universities), AICTE (technical/engineering colleges), and ICMR (medical research). Yet challenges remain: education spending stayed below the recommended 6% of GDP (Tapas Majumdar Committee, 1998), millions remain illiterate, gender bias persists, higher education seats lag, and vocational/job skills are weak.',
        detailedExplanation: [
          'Why Government Role is Essential: (1) Long gestation period & huge private cost; (2) Private sector may exploit uninformed consumers; (3) Poor families cannot afford fees, requiring free/subsidised public schools & hospitals.',
          'Key Institutions: NCERT (National Council of Educational Research and Training), UGC (University Grants Commission), AICTE (All India Council for Technical Education), ICMR (Indian Council of Medical Research).',
          'Milestones: Right to Education (RTE) Act 2009 for ages 6–14; Tapas Majumdar Committee (1998) & Education Commission (1964–66) recommended spending at least 6% of GDP on education; 2% Education Cess on Union taxes.',
          'Challenges in Education: (1) Continuing illiteracy among adult population; (2) Gender gap in literacy and schooling; (3) Low public expenditure (< 6% of GDP); (4) Skewed focus—weak primary/vocational skills vs over-subsidised higher degrees; (5) Educated unemployment among graduates.',
        ],
        whyImportant:
          'NCERT/UGC/AICTE/ICMR full forms, 6% GDP recommendation, RTE Act 2009, and Education Challenges are core Unit 7 exam questions.',
        indianExample:
          'Samagra Shiksha Abhiyan, Mid-Day Meal (PM POSHAN), and Kendriya Vidyalayas expand affordable elementary schooling across India.',
        features: [
          'Regulatory agencies: NCERT, UGC, AICTE, ICMR.',
          'RTE Act (2009): Free & compulsory schooling for 6–14 years.',
          'Recommended benchmark: 6% of GDP spending on education.',
        ],
        examPoints: [
          'Know exact full forms of NCERT, UGC, AICTE, ICMR and cite the 6% of GDP benchmark.',
        ],
        commonMistakes: [
          'Thinking high elementary enrolment automatically means high quality or zero dropouts—highlight quality and dropout/gender gaps.',
        ],
        quickSummary:
          'Government regulates and funds Indian education (NCERT, UGC, AICTE, RTE 2009) to overcome private market failure, though funding (<6% GDP), gender equity, and skill gaps persist.',
        practiceQuestions: [
          {
            q: 'Why is government intervention essential in education and health sectors in India?',
            marks: '3 Marks',
            answer:
              '(1) Education and health require massive investments with long gestation periods; (2) Individual consumers lack complete information to judge service quality, risking private exploitation; (3) Poor citizens cannot afford market fees, requiring equitable access.',
          },
        ],
      },
    ],
    caseStudy: {
      title: 'District Primary School, Vaccination Camp & ITI Training',
      contextTag: 'Rural Human Capital Transformation',
      story:
        'In a village in Odisha, a clean drinking-water pipeline and child immunisation drive cut sick days in half. Meanwhile, the local government school adopted NCERT activity kits under RTE, and older teenagers completed 1-year electrician training at an ITI before migrating to Pune for factory jobs paying triple village wages.',
      memorizeVsContextNote:
        'Memorize for CBSE: 5 Sources of HCF (Education, Health, On-the-Job Training, Migration, Information), Preventive vs Curative medicine, NCERT/UGC/AICTE/ICMR.',
      questions: [
        {
          q: 'Which two sources of Human Capital Formation are shown by vaccination and ITI/migration?',
          answer: 'Health (preventive medicine & clean water) and Education/Training + Migration.',
        },
        {
          q: 'Which national body designs school-level curriculum guidelines mentioned in the story?',
          answer: 'NCERT (National Council of Educational Research and Training).',
        },
      ],
    },
    subjectiveBank: [
      {
        id: 'l9-q1',
        lessonId: 9,
        unit: 7,
        marks: '1 Mark',
        category: 'Very Short',
        q: 'Name the body that regulates technical education in India.',
        answerPoints: ['AICTE (All India Council for Technical Education).'],
        keywords: ['AICTE'],
        checklist: 'Write full form cleanly.',
      },
      {
        id: 'l9-q2',
        lessonId: 9,
        unit: 7,
        marks: '6 Marks',
        category: 'Long Answer',
        q: 'Explain the five sources of Human Capital Formation and discuss three major challenges facing India’s education sector.',
        answerPoints: [
          'Five Sources: (1) Expenditure on Education; (2) Expenditure on Health (preventive, curative, social medicine, sanitation); (3) On-the-Job Training; (4) Migration for better earnings; (5) Information on jobs & education.',
          'Three Education Challenges: (1) Persistent illiteracy and high dropout rates; (2) Gender gap in schooling; (3) Public spending remaining below the recommended 6% of GDP alongside mismatch between degrees and employable skills.',
        ],
        keywords: ['5 sources', 'Preventive/Curative', '6% GDP', 'gender equity', 'skill gap'],
        checklist: '5 sources (3M) + 3 challenges (3M).',
      },
    ],
  },

  // =========================================================================
  // LESSON 10: RURAL DEVELOPMENT (CREDIT, MARKETING, DIVERSIFICATION, ORGANIC)
  // =========================================================================
  {
    id: 10,
    unit: 7,
    unitTitle: 'Unit 7: Current Challenges Facing Indian Economy',
    title: 'Rural Development: Credit, Marketing, Diversification & Organic Farming',
    subtitle: 'Rural challenges, Institutional vs Non-Institutional credit (NABARD, SHGs), Agricultural Marketing reforms, Animal Husbandry/Fisheries/Horticulture & Organic Farming',
    readTime: '15 mins',
    overview:
      'Explore the four core action pillars of Rural Development prescribed in NCERT: Rural Credit, Agricultural Marketing, Productive Diversification, and Organic Farming.',
    topics: [
      {
        id: 'l10-t1',
        topicName: 'Rural Development Meaning & Rural Credit (Sources, NABARD & SHGs)',
        simpleMeaning:
          'Over half of India still lives in villages. Developing rural India requires fair, affordable bank loans (Rural Credit) instead of greedy village moneylenders.',
        ncertDefinition:
          'Rural development is a comprehensive action plan focusing on areas lagging behind in the overall development of the village economy—covering human resources, land reforms, infrastructure, poverty alleviation, credit, and marketing.',
        easyEnglish:
          'Why do farmers need loans? Because sowing happens today, but harvest comes 4–6 months later! Farmers need Short-term loans (<15 months for seeds/fertiliser), Medium-term loans (15 months–5 years for tools/cattle), and Long-term loans (>5 years for tractors/tubewells). Before 1969, village moneylenders charged sky-high interest and cheated farmers (Non-Institutional Credit). After Bank Nationalisation (1969) and creating NABARD (1982 — apex rural credit bank), Institutional Credit spread via Commercial Banks, Cooperatives, and Regional Rural Banks (RRBs). Still, poor farmers lacked collateral! So Self-Help Groups (SHGs) emerged: 15–20 rural women pool tiny savings together and lend internally or to members via banks without physical collateral ("micro-credit")!',
        detailedExplanation: [
          'Two Categories of Rural Credit Sources: (1) Non-Institutional — Moneylenders, traders, landlords, relatives (quick, no collateral, but exploitative high interest & debt traps); (2) Institutional — Cooperative Credit Societies, Commercial Banks (post-1969 nationalisation), Regional Rural Banks (RRBs, 1975), Land Development Banks, and NABARD (National Bank for Agriculture and Rural Development, established in July 1982 as the apex coordinating body).',
          'Self-Help Groups (SHGs) & Micro-Credit: Voluntary groups (mostly rural women) pooling small regular savings, lending to needy members at modest interest, and linking with banks without formal collateral (Kudumbashree in Kerala is a celebrated example).',
          'Critical Appraisal of Rural Banking: Vastly expanded rural credit reach and curbed moneylenders, yet faces challenges of rising loan overdues/defaults (wilful defaulters vs crop distress), inadequate deposit mobilization, and unequal access for tiny marginal farmers.',
        ],
        whyImportant:
          'NABARD (1982), Institutional vs Non-Institutional credit, SHGs, and Rural Banking appraisal are among the highest-weightage Unit 7 questions.',
        indianExample:
          'Kudumbashree in Kerala and JEEViKA in Bihar empowered lakhs of rural women through SHG micro-credit to start tailoring, dairy, and spice businesses.',
        features: [
          'Time-horizon needs: Short (<15m), Medium (15m–5y), Long (>5y).',
          'NABARD set up in 1982 as apex rural credit agency.',
          'SHGs deliver collateral-free micro-credit especially to rural women.',
        ],
        comparisonTable: {
          title: 'Institutional vs. Non-Institutional Rural Credit',
          headers: ['Basis', 'Non-Institutional Credit', 'Institutional Credit'],
          rows: [
            ['Examples', 'Moneylenders, traders, landlords, relatives', 'NABARD, Commercial Banks, RRBs, Cooperatives, SHGs'],
            ['Interest Rate', 'Exorbitantly high & exploitative', 'Moderate & regulated by RBI/NABARD'],
            ['Purpose Check', 'Given even for unproductive consumption', 'Mainly productive farming/allied activities'],
            ['Documentation', 'Informal, often manipulating accounts', 'Transparent formal banking records'],
          ],
        },
        examPoints: [
          'Always mention 1982 (NABARD), 1969 (Social Banking / Nationalisation shift), and SHGs (collateral-free micro-credit).',
        ],
        commonMistakes: [
          'Thinking NABARD lends directly to individual farmers—NABARD is an APEX refinancing/coordinating institution supporting rural banks and cooperatives.',
        ],
        quickSummary:
          'Institutional credit (Cooperatives, RRBs, Commercial Banks, NABARD 1982, and SHGs) rescued farmers from moneylenders, though loan overdues remain a concern.',
        practiceQuestions: [
          {
            q: 'Explain the role of Self-Help Groups (SHGs) in rural credit and women’s empowerment.',
            marks: '3 Marks',
            answer:
              'SHGs promote thrift among rural households by pooling small savings into a common fund. They provide timely micro-credit at reasonable interest rates without collateral and empower rural women socially and financially.',
          },
        ],
      },
      {
        id: 'l10-t2',
        topicName: 'Agricultural Marketing: Problems, 4 Govt Measures & Alternative Channels',
        simpleMeaning:
          'Growing a great crop isn’t enough if middlemen buy it dirt-cheap at the farm gate! Agricultural marketing ensures farmers get fair, transparent prices.',
        ncertDefinition:
          'Agricultural marketing is a process involving assembling, storage, processing, transportation, packaging, grading, and distribution of different agricultural commodities across the country.',
        easyEnglish:
          'Why did farmers get cheated? Four problems: faulty weighing/manipulation in mandis, lack of market price information, distress sales right after harvest because farmers lacked warehouses (no storage!), and long chains of greedy middlemen. Government stepped in with 4 smart measures: (1) Regulated Markets (transparent weighing & fair bidding); (2) Physical Infrastructure (cold storages, warehouses, rural roads, railways); (3) Cooperative Marketing (like Amul Milk Cooperatives in Gujarat — farmers sell together for high bargaining power!); (4) Policy Instruments — Minimum Support Price (MSP) guarantee, Buffer Stocks (FCI), and Public Distribution System (PDS). Emerging channels also let farmers sell straight to buyers: Apni Mandi (Punjab/Haryana), Hadapsar Mandi (Pune), Rythu Bazars (Andhra/Telangana), and Uzhavar Sandies (Tamil Nadu)!',
        detailedExplanation: [
          '4 Major Problems Before Independence/Reforms: Faulty weighing & account manipulation; lack of price information; distress sale due to absence of proper storage facilities (>10% post-harvest loss); excessive middlemen.',
          '4 Government Measures to Improve Agricultural Marketing: (1) Regulation of Markets for orderly, transparent transactions; (2) Provision of Physical Infrastructure (roads, railways, warehouses, godowns, cold storages, processing units); (3) Cooperative Marketing (e.g., Milk Cooperatives in Gujarat — Anand/Amul model); (4) Policy Instruments — Minimum Support Price (MSP), Maintenance of Buffer Stocks of wheat & rice, and Distribution via Public Distribution System (PDS).',
          'Emerging Alternative Marketing Channels: Direct farmer-to-consumer markets (Apni Mandi in Punjab/Haryana/Rajasthan, Hadapsar Mandi in Pune, Rythu Bazars in Andhra Pradesh & Telangana, Uzhavar Sandies in Tamil Nadu) and Contract Farming with food-processing companies.',
        ],
        whyImportant:
          'The 4 marketing measures + examples of Alternative Marketing Channels (Apni Mandi, Rythu Bazars, Amul) are prime CBSE 3–4 mark questions.',
        indianExample:
          'Gujarat’s Anand Milk Union Limited (AMUL) Cooperative transformed lakhs of small dairy farmers by eliminating middlemen and assuring fair daily milk prices.',
        features: [
          '4 pillars: Regulated Markets, Infrastructure, Cooperative Marketing, Policy Instruments (MSP/Buffer Stock/PDS).',
          'Direct channels: Apni Mandi, Hadapsar Mandi, Rythu Bazars, Uzhavar Sandies.',
          'Cold storage & warehousing still fall far short of India’s output.',
        ],
        examPoints: [
          'State all 4 government marketing measures cleanly and cite at least 2 direct-to-consumer mandis from NCERT.',
        ],
        commonMistakes: [
          'Equating "Agricultural Marketing" only with selling at a shop—NCERT defines it as assembling, grading, storage, transport, processing, and distribution.',
        ],
        quickSummary:
          'Regulated markets, godowns/roads, cooperatives (Amul), MSP/PDS, and direct farmer markets (Apni Mandi/Rythu Bazars) protect farmers from distress sales.',
        practiceQuestions: [
          {
            q: 'Explain any four measures initiated by the government to improve agricultural marketing in India.',
            marks: '4 Marks',
            answer:
              '(1) Regulated Markets ensuring fair weighing and pricing; (2) Physical Infrastructure (cold storages, warehouses, rural roads); (3) Cooperative Marketing (e.g., Amul dairy cooperatives); (4) Policy Instruments (MSP, Buffer Stocks, and PDS).',
          },
        ],
      },
      {
        id: 'l10-t3',
        topicName: 'Agricultural Diversification & Alternative / Organic Farming',
        simpleMeaning:
          'Putting all eggs in one basket (only wheat/rice) is risky! Diversification means growing fruits/flowers, raising cows/fish, and switching to chemical-free Organic Farming.',
        ncertDefinition:
          'Agricultural diversification includes two aspects: change in cropping pattern, and shift of workforce from agriculture to other allied activities (livestock, poultry, fisheries, horticulture) and non-farm sectors. Organic farming is a whole system of farming that restores, maintains, and enhances ecological balance without synthetic chemicals.',
        easyEnglish:
          'Why diversify? First, monsoon crops only give work for 4–5 months (Rabi/Kharif)—diversifying gives year-round income! Second, it reduces risk if one crop fails. Key allied sectors in NCERT: (1) Animal Husbandry (Livestock/Operation Flood dairy boom — huge employment for rural women); (2) Fisheries (Blue/coastal & inland fish farming in Kerala, West Bengal, Andhra, Gujarat); (3) Horticulture (fruits, vegetables, flowers, medicinal herbs — "Golden Revolution" 1991–2003 made India a world leader in mangoes, bananas, spices!). Also, **Organic Farming** replaces synthetic fertilisers/pesticides with cow-dung compost and neem sprays: it keeps soil alive, produces pesticide-free healthy food, and earns higher export prices—though yields can be lower initially and organic food spoils faster!',
        detailedExplanation: [
          'Need for Diversification: Reduces over-dependence on monsoon crops, generates gainful off-season employment, and lifts rural incomes.',
          'Key Productive Diversification Sectors: (a) Animal Husbandry / Livestock (poultry, cattle, Operation Flood / White Revolution); (b) Fisheries (inland & marine fishing — inland accounts for >65% of India’s fish production per NCERT); (c) Horticulture (fruits, vegetables, tuber crops, flowers — Golden Revolution; >1/3rd of agricultural output value); (d) Other Non-farm Activities (handicrafts, pottery, agro-processing, rural IT kiosks).',
          'Organic Farming Meaning & Features: Relies on organic manure, crop rotation, biological pest control instead of chemical inputs.',
          'Advantages of Organic Farming: (1) Economical substitute for costly chemical inputs; (2) Generates high export earnings; (3) Produces chemical-free nutritious food; (4) Sustains soil fertility & protects environment; (5) Requires more labour → creates rural jobs.',
          'Limitations of Organic Farming: (1) Initial yields are often lower than modern chemical farming; (2) Shorter shelf life and appearance blemishes; (3) Limited awareness, infrastructure, and marketing facilities for small farmers; (4) Limited crop choice in off-season.',
        ],
        whyImportant:
          'Operation Flood, Golden Revolution (Horticulture), and Advantages/Limitations of Organic Farming are very high-probability 3–6 mark CBSE topics.',
        indianExample:
          'Sikkim became India’s first 100% organic farming state; Anand’s White Revolution (Operation Flood) made India a top milk producer.',
        features: [
          'Two aspects: Cropping shift + Shift to allied/non-farm work.',
          'Allied sectors: Livestock (Operation Flood), Fisheries, Horticulture (Golden Revolution).',
          'Organic farming: Eco-friendly, labour-intensive, export-friendly, but lower initial yields & shorter shelf life.',
        ],
        prosAndCons: {
          advantages: [
            'Substitutes expensive chemical inputs with locally available organic manure.',
            'Enhances soil health, water safety, and pesticide-free nutrition.',
            'Creates extra rural employment and lucrative export demand.',
          ],
          disadvantages: [
            'Lower yields during initial transition years.',
            'Shorter shelf life and limited cold-chain/marketing support.',
            'Small farmers lack certification awareness and risk cover.',
          ],
        },
        examPoints: [
          'State BOTH dimensions of Agricultural Diversification (cropping pattern + shift to allied/non-farm jobs).',
          'Link Horticulture to "Golden Revolution" and Dairy to "Operation Flood".',
        ],
        commonMistakes: [
          'Confusing Golden Revolution (Horticulture/Honey, 1991–2003) with Green Revolution (Food grains) or White Revolution (Milk).',
        ],
        quickSummary:
          'Diversification into dairy (Operation Flood), fisheries, and horticulture (Golden Revolution) alongside Organic Farming secures sustainable, year-round rural incomes.',
        practiceQuestions: [
          {
            q: 'State two advantages and two limitations of Organic Farming in India.',
            marks: '4 Marks',
            answer:
              'Advantages: (1) Protects environment and soil fertility while yielding pesticide-free food; (2) Generates high export income and rural employment.\nLimitations: (1) Initial crop yields tend to be lower than modern farming; (2) Organic produce has shorter shelf life and limited marketing/storage infrastructure.',
          },
        ],
      },
    ],
    caseStudy: {
      title: 'Women’s Dairy Cooperative & Organic Spice Cluster in Kerala',
      contextTag: 'Rural Credit & Diversification Case',
      story:
        'Twenty women in Palakkad formed a Self-Help Group pooling ₹100 each every week. Using an SHG bank loan linked through NABARD’s micro-credit programme, they bought milch cattle, sold milk daily through their village cooperative, and grew organic black pepper and cardamom—doubling family income year-round without visiting a moneylender.',
      memorizeVsContextNote:
        'Memorize for CBSE: SHG micro-credit role, NABARD (1982), Livestock/Horticulture diversification, and Organic Farming pros/cons.',
      questions: [
        {
          q: 'How did the SHG overcome the absence of land collateral for bank loans?',
          answer: 'Through group savings solidarity and micro-credit linkage supported by NABARD/banks.',
        },
        {
          q: 'Which two diversification strategies did the women combine?',
          answer: 'Animal husbandry (dairy) and Horticulture / Organic spice farming.',
        },
      ],
    },
    subjectiveBank: [
      {
        id: 'l10-q1',
        lessonId: 10,
        unit: 7,
        marks: '1 Mark',
        category: 'Very Short',
        q: 'Name the apex institution set up in 1982 to coordinate rural financing activities in India.',
        answerPoints: ['NABARD (National Bank for Agriculture and Rural Development).'],
        keywords: ['NABARD', '1982'],
        checklist: 'Mention NABARD full form.',
      },
      {
        id: 'l10-q2',
        lessonId: 10,
        unit: 7,
        marks: '6 Marks',
        category: 'Long Answer',
        q: 'Why is agricultural diversification essential for sustainable rural livelihoods? Briefly explain the role of Animal Husbandry, Fisheries, and Horticulture.',
        answerPoints: [
          'Need: Reduces dependence on monsoon crops, prevents distress during off-season, and offers gainful non-farm/allied jobs.',
          'Animal Husbandry: Mixed crop-livestock systems provide stable alternate income, nutrition, and huge employment for rural women (Operation Flood).',
          'Fisheries: Water bodies provide "mother" livelihood to coastal & inland fishing communities (>65% from inland sources).',
          'Horticulture: Fruits, vegetables, flowers, and spices (Golden Revolution) contribute >1/3rd of agricultural output value and empower small farmers.',
        ],
        keywords: ['monsoon risk', 'Operation Flood', 'inland fisheries', 'Golden Revolution'],
        checklist: 'Explain need + all 3 allied sectors.',
      },
    ],
  },
];
