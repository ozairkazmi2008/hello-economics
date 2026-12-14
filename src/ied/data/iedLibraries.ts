import {
  IedComparisonTable,
  IedDefinitionItem,
  IedFlashcard,
  IedUnitId,
} from '../types';

export const IED_DEFINITIONS: IedDefinitionItem[] = [
  // Lesson 1
  {
    id: 'def-1',
    lessonId: 1,
    unit: 6,
    term: 'Colonial Economy / Stagnant Economy',
    ncertDefinition:
      'An economy under foreign rule whose policies are designed primarily to serve the economic interests of the ruling country rather than domestic growth, resulting in near-zero or very slow growth of per capita output.',
    easyMeaning:
      'When British rule used India only to supply cheap raw materials and buy British factory goods, leaving India poor and stagnant.',
    example:
      'Between 1900 and 1950, India’s real GDP grew at less than 2% per year and per capita output grew at just around 0.5% per year.',
    keywords: ['British colonial rule', 'low per capita growth', 'drain of wealth'],
  },
  {
    id: 'def-2',
    lessonId: 1,
    unit: 6,
    term: 'Commercialisation of Agriculture',
    ncertDefinition:
      'A shift from cultivation for self-consumption to cultivation of cash crops for sale in the market, promoted under colonial policy to supply raw materials to British industries.',
    easyMeaning:
      'Farmers were encouraged or forced to grow crops like cotton, jute, and indigo to sell instead of growing rice or wheat for food.',
    example:
      'Farmers in Bengal grew indigo and jute for British mills instead of foodgrains, worsening food insecurity.',
    keywords: ['cash crops', 'self-consumption to market', 'British raw materials'],
  },
  {
    id: 'def-3',
    lessonId: 1,
    unit: 6,
    term: 'Year of Great Divide (1921)',
    ncertDefinition:
      'The census year 1921, which marks the transition from the first stage of demographic transition (high birth and high death rates with fluctuating population) to the second stage (high birth rate and falling death rate, leading to steady population growth).',
    easyMeaning:
      'Before 1921 India’s population sometimes went up and sometimes fell due to famines; after 1921 it began rising continuously.',
    example:
      'After 1921, better famine control and basic medical aid lowered death rates while birth rates stayed high.',
    keywords: ['1921', 'demographic transition', 'second stage', 'Census'],
  },
  {
    id: 'def-4',
    lessonId: 1,
    unit: 6,
    term: 'Drain of Wealth',
    ncertDefinition:
      'The unrequited transfer of India’s economic surplus to Britain without any equivalent economic return, highlighted by Dadabhai Naoroji.',
    easyMeaning:
      'India’s export earnings and taxes were used to pay British salaries, war costs, and administrative expenses in London instead of developing India.',
    example:
      'Even though India had an export surplus of goods, gold and silver did not flow into India—the surplus paid for "Home Charges".',
    keywords: ['export surplus', 'no equivalent return', 'Dadabhai Naoroji'],
  },
  // Lesson 2
  {
    id: 'def-5',
    lessonId: 2,
    unit: 6,
    term: 'Mixed Economy',
    ncertDefinition:
      'An economic system in which both the public sector (government) and the private sector coexist and participate in production and distribution, with the state guiding the economy towards social welfare.',
    easyMeaning:
      'Both government companies and private businesses operate together, while the government leads key strategic industries and protects fairness.',
    example:
      'India chose a mixed economy after 1947: the state built steel plants like Bhilai while private firms ran textiles and consumer goods.',
    keywords: ['coexistence', 'public and private sector', 'socialist pattern'],
  },
  {
    id: 'def-6',
    lessonId: 2,
    unit: 6,
    term: 'Economic Planning (Five Year Plans)',
    ncertDefinition:
      'A conscious, coordinated strategy by a central authority (Planning Commission, 1950) to allocate scarce resources over a five-year horizon to achieve national goals like growth, modernisation, self-reliance, and equity.',
    easyMeaning:
      'A five-year national roadmap made by the government to decide what to produce, how to produce, and how to share benefits fairly.',
    example:
      'First Five Year Plan (1951–56) focused on agriculture; Second Plan (1956–61, Mahalanobis model) prioritised heavy industry.',
    keywords: ['Planning Commission', '1950', 'P.C. Mahalanobis', 'resource allocation'],
  },
  {
    id: 'def-7',
    lessonId: 2,
    unit: 6,
    term: 'Perspective Plan',
    ncertDefinition:
      'A long-term strategic plan covering 15–20 years that lays down the broad direction and goals within which successive Five Year Plans are framed.',
    easyMeaning:
      'The big 20-year vision document that guides all shorter 5-year plans.',
    example:
      'Goals of Growth, Modernisation, Self-Reliance, and Equity formed the 20-year perspective framework of Indian planning.',
    keywords: ['long-term plan', '20 years', 'broad objectives'],
  },
  // Lesson 3
  {
    id: 'def-8',
    lessonId: 3,
    unit: 6,
    term: 'Land Reforms',
    ncertDefinition:
      'Institutional changes in agrarian structure aimed at equity in land distribution and agricultural efficiency, primarily through abolition of intermediaries (zamindars) and land ceiling.',
    easyMeaning:
      'Laws made after Independence to take surplus land away from big landlords and give ownership security to real cultivators.',
    example:
      'Abolition of the Zamindari system brought around 200 lakh tenants into direct contact with the government.',
    keywords: ['abolition of intermediaries', 'land ceiling', 'tillers'],
  },
  {
    id: 'def-9',
    lessonId: 3,
    unit: 6,
    term: 'Green Revolution',
    ncertDefinition:
      'The large increase in production of food grains resulting from the use of High Yielding Variety (HYV) seeds, especially for wheat and rice, along with assured irrigation, chemical fertilisers, and pesticides starting in the mid-1960s.',
    easyMeaning:
      'A rapid jump in India’s wheat and rice output in the late 1960s using miracle HYV seeds, tube wells, and fertilisers.',
    example:
      'Punjab, Haryana, and western Uttar Pradesh transformed India from PL-480 food import dependence to self-sufficiency in foodgrains.',
    keywords: ['HYV seeds', 'wheat and rice', 'assured irrigation', 'marketable surplus'],
  },
  {
    id: 'def-10',
    lessonId: 3,
    unit: 6,
    term: 'Marketable Surplus',
    ncertDefinition:
      'The portion of agricultural produce which is sold in the market by the farmers after keeping enough for their own family consumption.',
    easyMeaning:
      'Extra grain left after a farming family keeps what it needs to eat for the year, which they sell for income.',
    example:
      'Green Revolution allowed small and big farmers to sell larger marketable surplus of wheat, bringing food prices down.',
    keywords: ['sold in market', 'after self-consumption', 'food supply'],
  },
  // Lesson 4
  {
    id: 'def-11',
    lessonId: 4,
    unit: 6,
    term: 'Industrial Policy Resolution (IPR) 1956',
    ncertDefinition:
      'The landmark policy framework that formed the basis of the Second Five Year Plan, classifying industries into three schedules (A, B, and C) and giving the state the commanding heights of the economy.',
    easyMeaning:
      'The 1956 rulebook that divided all industries into government-only (17), mixed (12), and licensed private sector.',
    example:
      'Under Schedule A, atomic energy, railways, and steel were reserved exclusively for the public sector.',
    keywords: ['three schedules', 'commanding heights', 'industrial licensing'],
  },
  {
    id: 'def-12',
    lessonId: 4,
    unit: 6,
    term: 'Small-Scale Industry (SSI)',
    ncertDefinition:
      'An industrial unit defined with reference to the maximum investment allowed on the assets of a unit (Rs. 5 lakh in 1950, revised over time; Karve Committee 1955 promoted SSIs for rural development).',
    easyMeaning:
      'Smaller factories that use more workers per rupee invested and create jobs in small towns and villages.',
    example:
      'In 1955, the Village and Small-Scale Industries Committee (Karve Committee) recommended promoting SSIs to generate rural employment.',
    keywords: ['investment limit', 'labour-intensive', 'Karve Committee 1955'],
  },
  // Lesson 5
  {
    id: 'def-13',
    lessonId: 5,
    unit: 6,
    term: 'Import Substitution (Inward-Looking Trade Strategy)',
    ncertDefinition:
      'A trade policy aimed at replacing or substituting foreign imports with domestic production, protected through high tariffs and quantitative quotas.',
    easyMeaning:
      'Instead of buying goods from abroad, India made them at home and used import taxes and limits to protect Indian factories.',
    example:
      'Heavy import duties and strict import quotas protected Indian car and consumer appliance makers between 1950 and 1990.',
    keywords: ['replace imports', 'tariffs and quotas', 'infant industry protection'],
  },
  // Lesson 6
  {
    id: 'def-14',
    lessonId: 6,
    unit: 6,
    term: 'Liberalisation',
    ncertDefinition:
      'Removal of unnecessary government controls, licensing requirements, and restrictions on economic activities to open up sectors for competition and efficiency.',
    easyMeaning:
      'Ending the "Licence Raj" so businesses could expand, set prices, and trade freely without endless government permissions.',
    example:
      'Under NEP 1991, industrial licensing was abolished for almost all products except a small negative list (liquor, cigarettes, defence, etc.).',
    keywords: ['deregulation', 'abolition of licensing', 'financial & tax reforms'],
  },
  {
    id: 'def-15',
    lessonId: 6,
    unit: 6,
    term: 'Privatisation (and Disinvestment)',
    ncertDefinition:
      'Shedding of the ownership or management of a government-owned enterprise either by outright sale or by selling part of the equity of Public Sector Undertakings (PSUs) to the private sector (disinvestment).',
    easyMeaning:
      'Handing over government companies—or selling part of their shares—to private owners so they run more efficiently.',
    example:
      'Selling minority government equity in PSUs to mutual funds and the public is called disinvestment.',
    keywords: ['ownership transfer', 'disinvestment', 'PSU equity sale'],
  },
  {
    id: 'def-16',
    lessonId: 6,
    unit: 6,
    term: 'Globalisation & Outsourcing',
    ncertDefinition:
      'Integration of the domestic economy with the world economy through free flows of goods, services, capital, and technology. Outsourcing is hiring regular services from external/overseas agencies at lower cost.',
    easyMeaning:
      'Connecting India closely with world markets; Indian IT, BPO, and call centres serving global companies is outsourcing.',
    example:
      'Multinational firms in the US and Europe outsource software development and customer support to Bengaluru and Gurugram.',
    keywords: ['world integration', 'MNCs', 'WTO', 'BPO / IT services'],
  },
  {
    id: 'def-17',
    lessonId: 6,
    unit: 6,
    term: 'Stabilisation vs Structural Reform Measures',
    ncertDefinition:
      'Stabilisation measures are short-term policies to correct Balance of Payments deficits and control inflation; structural reform measures are long-term policies to improve efficiency and international competitiveness.',
    easyMeaning:
      'Stabilisation = emergency medicine for inflation and forex crisis (short term); Structural = permanent fitness training (long term).',
    example:
      'Rupee devaluation in July 1991 was a stabilisation step; delicensing industry and lowering import tariffs were structural reforms.',
    keywords: ['short-term vs long-term', 'BOP & inflation', 'efficiency'],
  },
  // Lesson 8
  {
    id: 'def-18',
    lessonId: 8,
    unit: 6,
    term: 'Demonetisation (2016) & GST (2017)',
    ncertDefinition:
      'Demonetisation (8 November 2016) withdrew legal tender status of existing Rs. 500 and Rs. 1,000 currency notes. Goods and Services Tax (GST, 1 July 2017) is a unified, destination-based indirect tax replacing multiple central and state indirect taxes.',
    easyMeaning:
      'Demonetisation cancelled old high-value notes to push digital payments and curb black money; GST combined dozens of indirect taxes into "One Nation, One Tax".',
    example:
      'Before GST, goods faced excise duty, VAT, octroi, and service tax separately; GST merged them into one common national market system.',
    keywords: ['8 Nov 2016', '1 July 2017', 'destination-based indirect tax', 'One Nation One Tax'],
  },
  // Lesson 9
  {
    id: 'def-19',
    lessonId: 9,
    unit: 7,
    term: 'Human Capital & Human Capital Formation',
    ncertDefinition:
      'Human capital refers to the stock of skill, ability, expertise, education, and knowledge in a nation at a point of time. Human capital formation is the process of adding to this stock of capable and productive people over time.',
    easyMeaning:
      'Trained, healthy, educated people are "human capital"; investing in education, healthcare, and training to grow that talent is human capital formation.',
    example:
      'When an ordinary worker completes vocational training and gains better health, their productivity and earning power rise permanently.',
    keywords: ['stock of skill', 'process of adding', 'productivity'],
  },
  {
    id: 'def-20',
    lessonId: 9,
    unit: 7,
    term: 'Human Development',
    ncertDefinition:
      'The concept that treats education and health as integral to human well-being because only when people are educated and healthy do they have the capability to lead valued, dignified lives—treating humans as ends in themselves.',
    easyMeaning:
      'Education and healthcare matter not just to earn more money, but because every human being deserves dignity, health, and knowledge.',
    example:
      'Even if basic literacy does not instantly raise GDP, it empowers a citizen to read, stay healthy, and make informed choices.',
    keywords: ['ends in themselves', 'capability', 'human well-being'],
  },
  // Lesson 10
  {
    id: 'def-21',
    lessonId: 10,
    unit: 7,
    term: 'Rural Development',
    ncertDefinition:
      'A comprehensive term focusing on action for the development of areas lagging behind in the overall development of the village economy—covering human resources, land reforms, infrastructure, credit, marketing, and diversification.',
    easyMeaning:
      'Improving rural roads, schools, clinics, fair crop markets, cheap farm loans, and non-farm jobs so villages prosper.',
    example:
      'Building rural cold storages and expanding SHGs alongside road connectivity boosts village incomes.',
    keywords: ['lagging areas', 'village economy', 'comprehensive action'],
  },
  {
    id: 'def-22',
    lessonId: 10,
    unit: 7,
    term: 'NABARD & Self-Help Groups (SHGs)',
    ncertDefinition:
      'NABARD (National Bank for Agriculture and Rural Development, set up in 1982) is the apex institution coordinating all rural financing agencies. SHGs are small voluntary associations (mostly women) pooling thrift savings to offer micro-credit without collateral.',
    easyMeaning:
      'NABARD is the top supervisor of rural banks in India; SHGs help rural women save together and take small, low-interest loans without mortgaging land.',
    example:
      'Kudumbashree in Kerala is a celebrated women-led SHG network providing affordable micro-credit.',
    keywords: ['1982', 'apex rural bank', 'micro-credit', 'no collateral'],
  },
  {
    id: 'def-23',
    lessonId: 10,
    unit: 7,
    term: 'Agricultural Diversification & Golden Revolution',
    ncertDefinition:
      'Agricultural diversification involves shifting cropping patterns towards higher-value crops and shifting workforce from crops to allied activities (livestock, fisheries, horticulture) and non-farm sectors. Golden Revolution (1991–2003) marks rapid growth in horticulture and honey production.',
    easyMeaning:
      'Farmers earning from dairy, poultry, fisheries, fruits, and vegetables instead of depending only on wheat or rice.',
    example:
      'Operation Flood (White Revolution) turned India into the world’s largest milk producer via cooperative dairies like Amul.',
    keywords: ['allied activities', 'risk reduction', 'Golden Revolution 1991–2003', 'Operation Flood'],
  },
  {
    id: 'def-24',
    lessonId: 10,
    unit: 7,
    term: 'Organic Farming',
    ncertDefinition:
      'A whole system of farming that restores, maintains, and enhances ecological balance by avoiding synthetic chemical fertilisers and pesticides and using organic manures and bio-pesticides.',
    easyMeaning:
      'Growing crops naturally with compost, cow dung, and neem pesticides instead of factory chemicals.',
    example:
      'Sikkim became India’s first fully organic state, producing chemical-free spices and vegetables for domestic and export markets.',
    keywords: ['ecological balance', 'no synthetic chemicals', 'sustainable agriculture'],
  },
  // Lesson 11
  {
    id: 'def-25',
    lessonId: 11,
    unit: 7,
    term: 'Worker & Worker-Population Ratio (WPR)',
    ncertDefinition:
      'A worker is any individual engaged in an economic activity contributing to GNP (including those temporarily absent due to illness or festivals). Worker-Population Ratio = (Total Workers / Total Population) × 100.',
    easyMeaning:
      'Anyone producing goods or services for pay or profit is a worker; WPR shows what percentage of India’s total population is actually working.',
    example:
      'If a city has 120 lakh workers out of 300 lakh people, its WPR = (120 / 300) × 100 = 40%.',
    keywords: ['GNP contribution', 'WPR formula', 'employment indicator'],
  },
  {
    id: 'def-26',
    lessonId: 11,
    unit: 7,
    term: 'Casualisation & Informalisation of Workforce',
    ncertDefinition:
      'Casualisation is the movement of workforce from self-employment and regular salaried jobs towards casual daily-wage work. Informalisation is the shift where the share of workers in the unorganised/informal sector (enterprises with fewer than 10 hired workers, lacking social security) rises relative to the formal sector.',
    easyMeaning:
      'More people ending up in temporary daily-wage or informal jobs without written contracts, PF, or paid leave.',
    example:
      'Over 90% of India’s workforce is in the informal sector—such as street vendors, gig delivery workers, and small shop helpers.',
    keywords: ['less than 10 workers', 'no social security', 'daily wage shift'],
  },
  {
    id: 'def-27',
    lessonId: 11,
    unit: 7,
    term: 'Jobless Growth & Disguised Unemployment',
    ncertDefinition:
      'Jobless growth occurs when GDP expands through technology and capital intensity without proportionate growth in employment. Disguised unemployment is a situation where more workers are engaged on a task than actually required, so marginal productivity of extra workers is zero.',
    easyMeaning:
      'Jobless growth = economy grows but new jobs stay scarce. Disguised unemployment = 6 family members working on a small farm that only needs 3.',
    example:
      'If 2 extra workers leave a tiny family farm and rice output stays exactly 20 quintals, those 2 workers were disguisedly unemployed.',
    keywords: ['GDP without jobs', 'marginal productivity zero', 'rural agriculture'],
  },
  // Lesson 12
  {
    id: 'def-28',
    lessonId: 12,
    unit: 7,
    term: 'Carrying Capacity & Absorptive Capacity',
    ncertDefinition:
      'Carrying capacity means resource extraction stays below the rate of regeneration and waste generated stays within the environment’s assimilating capacity. Absorptive capacity is the ability of the environment to absorb degradation without collapsing.',
    easyMeaning:
      'Carrying capacity = using nature slowly enough that forests and water refill themselves; Absorptive capacity = how much pollution nature can safely clean up.',
    example:
      'Cutting trees faster than new saplings grow violates carrying capacity; dumping toxic chemicals into rivers beyond natural breakdown exceeds absorptive capacity.',
    keywords: ['regeneration rate', 'waste assimilation', 'environmental crisis'],
  },
  {
    id: 'def-29',
    lessonId: 12,
    unit: 7,
    term: 'Sustainable Development',
    ncertDefinition:
      'Development that meets the needs of the present generation without compromising the ability of future generations to meet their own needs (Brundtland Commission Report, 1987).',
    easyMeaning:
      'Progress today that keeps clean air, fertile soil, forests, and energy safe for our children and grandchildren.',
    example:
      'Replacing coal power plants with solar parks and using CNG/EV buses reduces pollution while supporting economic growth.',
    keywords: ['Brundtland Commission', 'present vs future needs', 'inter-generational equity'],
  },
  {
    id: 'def-30',
    lessonId: 12,
    unit: 7,
    term: 'Global Warming & Ozone Depletion',
    ncertDefinition:
      'Global warming is a gradual rise in the average temperature of Earth’s lower atmosphere due to rising greenhouse gases (CO₂, methane). Ozone depletion is the thinning of the stratospheric ozone layer caused mainly by CFCs, allowing harmful UV rays to reach Earth.',
    easyMeaning:
      'Global warming traps extra heat around Earth like a thick blanket; ozone depletion punches a hole in Earth’s sunscreen shield.',
    example:
      'Montreal Protocol (1987) banned CFCs to protect the ozone layer, while Kyoto/Paris agreements target greenhouse gas cuts.',
    keywords: ['greenhouse gases', 'CFCs', 'Montreal Protocol', 'UV radiation'],
  },
  // Lesson 13
  {
    id: 'def-31',
    lessonId: 13,
    unit: 8,
    term: 'Great Leap Forward (GLF) & Commune System (1958)',
    ncertDefinition:
      'A campaign initiated by Mao Zedong in China in 1958 aiming at massive industrialisation by encouraging people to set up backyard steel furnaces and organising rural agriculture into collective Communes.',
    easyMeaning:
      'China’s 1958 push to rapidly industrialise villages and pool farmland into huge collective farms called Communes.',
    example:
      'Nearly 26,000 communes covered almost the entire farm population of China by 1958, though severe drought and disruption hurt output initially.',
    keywords: ['1958', 'China', 'backyard industries', 'Communes'],
  },
  {
    id: 'def-32',
    lessonId: 13,
    unit: 8,
    term: 'Dual Pricing & Special Economic Zones (SEZs) in China',
    ncertDefinition:
      'Dual pricing (1978 Chinese reforms) required farmers and industrial units to buy and sell fixed quantities at government-fixed prices while allowing surplus output to be traded at market prices. SEZs are designated zones with tax concessions and infrastructure to attract foreign investors.',
    easyMeaning:
      'China kept price stability for basic quotas while letting factories and farms sell extra production for market profit, and built investor-friendly coastal SEZs.',
    example:
      'Shenzhen grew from a fishing village into a global electronics hub after being declared a Special Economic Zone.',
    keywords: ['1978 China reforms', 'quota vs market price', 'FDI attraction'],
  },
  {
    id: 'def-33',
    lessonId: 13,
    unit: 8,
    term: 'Liberty Indicators',
    ncertDefinition:
      'Measures of the extent of democratic participation in social and political decision-making, constitutional protection of citizen rights, and independence of the judiciary—used alongside HDI for fuller development comparison.',
    easyMeaning:
      'Yardsticks showing whether citizens enjoy free speech, voting rights, and fair courts—beyond just income, literacy, and life expectancy.',
    example:
      'Without liberty indicators, HDI ignores differences between democratic freedoms in India and one-party political governance in China.',
    keywords: ['democratic participation', 'constitutional rights', 'beyond HDI'],
  },
];

export const IED_COMPARISONS: IedComparisonTable[] = [
  {
    id: 'cmp-1',
    title: '1. Economic Growth vs Economic Development',
    unit: 7,
    lessonIds: [2, 12],
    headers: ['Basis', 'Economic Growth', 'Economic Development'],
    rows: [
      ['Meaning', 'Quantitative increase in real GDP / real per capita income over time.', 'Economic growth plus improvement in quality of life, health, education, and equity.'],
      ['Nature', 'Narrow, purely quantitative concept.', 'Broader, both quantitative and qualitative concept.'],
      ['Indicators', 'Real GDP growth rate, Per Capita Income.', 'HDI (Life expectancy, literacy/schooling, GNI per capita), poverty & inequality reduction.'],
      ['Distribution Check', 'Does not show how income is distributed across rich and poor.', 'Directly considers reduction of poverty, unemployment, and inequality.'],
    ],
    examTip: 'Always state that Economic Growth is a necessary means, while Economic Development is the wider qualitative goal.',
  },
  {
    id: 'cmp-2',
    title: '2. Economic Growth vs Sustainable Development',
    unit: 7,
    lessonIds: [12],
    headers: ['Basis', 'Conventional Economic Growth', 'Sustainable Development'],
    rows: [
      ['Focus', 'Maximising current output and GDP regardless of resource depletion.', 'Meeting present needs without compromising future generations’ ability to meet theirs.'],
      ['Resource View', 'Treats nature as an unlimited free resource and waste sink.', 'Respects carrying capacity and absorptive capacity of the environment.'],
      ['Time Horizon', 'Short- to medium-term income expansion.', 'Long-term inter-generational equity and ecological balance.'],
      ['Energy Mix', 'Relies heavily on fossil fuels (coal, petroleum).', 'Promotes solar, wind, LPG, CNG, mini-hydel, and clean technologies.'],
    ],
    examTip: 'Quote the Brundtland Commission (1987) definition when writing 4- or 6-mark answers on sustainable development.',
  },
  {
    id: 'cmp-3',
    title: '3. Human Capital vs Human Development',
    unit: 7,
    lessonIds: [9],
    headers: ['Basis', 'Human Capital', 'Human Development'],
    rows: [
      ['Core View', 'Treats education and health as a means to raise labour productivity.', 'Treats education and health as integral to human well-being (ends in themselves).'],
      ['Perspective', 'Narrower, productivity- and income-centric.', 'Broader, capability- and dignity-centric.'],
      ['Test of Value', 'Investment is judged worthwhile mainly if it increases output/income.', 'Investment in basic literacy & health is valuable even if labour productivity does not immediately rise.'],
      ['Focus', 'Skill & expertise stored in people for economic production.', 'Expanding people’s freedoms and choices to live healthy, educated lives.'],
    ],
    examTip: 'CBSE frequently asks this 3-mark NCERT distinction—highlight "means to an end" vs "ends in themselves".',
  },
  {
    id: 'cmp-4',
    title: '4. Physical Capital vs Human Capital',
    unit: 7,
    lessonIds: [9],
    headers: ['Basis', 'Physical Capital', 'Human Capital'],
    rows: [
      ['Tangibility', 'Tangible — can be seen, touched, and traded in markets (machines, tools).', 'Intangible — embodied in the mind and body of the person (skills, health).'],
      ['Separability', 'Separable from its owner; can be sold separately.', 'Inseparable from its owner; cannot be sold separately from the worker.'],
      ['Mobility', 'More mobile across borders (only limited by trade restrictions).', 'Less mobile globally due to nationality, immigration, and cultural barriers.'],
      ['Depreciation', 'Depreciates continuously with use and passage of time.', 'Ageing reduces it, but continuous education and healthcare can rebuild/sustain it.'],
      ['Nature of Benefit', 'Creates mainly private benefits for the owner.', 'Creates both private benefits (higher wage) and social benefits (externalities).'],
    ],
    examTip: 'Memorise Tangibility, Separability, Mobility, and External Benefits—these 4 bases score full marks.',
  },
  {
    id: 'cmp-5',
    title: '5. Liberalisation vs Privatisation',
    unit: 6,
    lessonIds: [6],
    headers: ['Basis', 'Liberalisation', 'Privatisation'],
    rows: [
      ['Meaning', 'Removal of excessive government controls, licences, and restrictions.', 'Transfer of ownership or management of public sector enterprises to private hands.'],
      ['Objective', 'Create a competitive market free from Licence Raj bottlenecks.', 'Improve operational efficiency, reduce fiscal burden of loss-making PSUs.'],
      ['Key Tools', 'Abolishing industrial licensing, lowering taxes, financial & forex deregulation.', 'Outright sale of PSUs or disinvestment (selling government equity shares).'],
      ['Sector Ownership', 'Private firms gain freedom to enter without necessarily selling PSUs.', 'Ownership/control explicitly shifts from state to private investors.'],
    ],
    examTip: 'Clearly mention "disinvestment" as a tool under Privatisation and "delicensing" under Liberalisation.',
  },
  {
    id: 'cmp-6',
    title: '6. Privatisation vs Globalisation',
    unit: 6,
    lessonIds: [6],
    headers: ['Basis', 'Privatisation', 'Globalisation'],
    rows: [
      ['Meaning', 'Shift of ownership/management from government to private sector.', 'Integration of the domestic economy with the world economy.'],
      ['Scope', 'Primarily domestic ownership and PSU restructuring.', 'Cross-border flows of goods, services, capital (FDI/FPI), and technology.'],
      ['Key Mechanisms', 'Disinvestment, strategic sale, contracting out.', 'Lowering import tariffs, allowing MNCs, outsourcing, WTO alignment.'],
      ['Outcome', 'Greater private-sector participation within the economy.', 'Greater interdependence across nations (e.g., BPO/IT exports).'],
    ],
    examTip: 'Remember that Globalisation is an outcome of liberalisation and privatisation policies, not just a single policy law.',
  },
  {
    id: 'cmp-7',
    title: '7. Formal Sector vs Informal Sector Employment',
    unit: 7,
    lessonIds: [11],
    headers: ['Basis', 'Formal (Organised) Sector', 'Informal (Unorganised) Sector'],
    rows: [
      ['NCERT Definition', 'All public sector firms and private firms employing 10 or more hired workers.', 'Private enterprises employing fewer than 10 hired workers, plus casual/self-employed farm & street workers.'],
      ['Social Security', 'Entitled to PF, pension, gratuity, maternity leave, medical insurance.', 'No formal social security, no paid leave, or job security.'],
      ['Trade Unions & Laws', 'Protected by labour laws and often represented by trade unions.', 'Weak legal protection; earnings tend to be irregular and low.'],
      ['Share in India', 'Small share (~6%–8% of total workforce in standard NCERT reference data).', 'Overwhelming majority (~92%–94% of total Indian workforce).'],
    ],
    examTip: 'State the "10 or more hired workers" rule right in the first point!',
  },
  {
    id: 'cmp-8',
    title: '8. Regular Salaried Employees vs Casual Wage Labourers',
    unit: 7,
    lessonIds: [11],
    headers: ['Basis', 'Regular Salaried Employees', 'Casual Wage Labourers'],
    rows: [
      ['Nature of Engagement', 'Hired on a regular, continuous payroll basis by an employer.', 'Casually engaged on a daily or short-term task basis without continuous contract.'],
      ['Remuneration', 'Fixed monthly salary plus possible allowances/benefits.', 'Daily wages paid only for days worked.'],
      ['Job & Income Stability', 'High income predictability and lower risk of sudden unemployment.', 'High income uncertainty; no wages during illness or off-season.'],
      ['Skill & Urban Bias', 'More common in urban areas and skilled/clerical/professional roles.', 'Common in rural construction/farm labour and urban unorganised labour.'],
    ],
    examTip: 'In NCERT data, self-employment is the largest category (~52%), followed by casual wage labourers (~25%) and regular salaried (~23%).',
  },
  {
    id: 'cmp-9',
    title: '9. Organic Farming vs Conventional Farming',
    unit: 7,
    lessonIds: [10],
    headers: ['Basis', 'Organic Farming', 'Conventional (Chemical) Farming'],
    rows: [
      ['Inputs Used', 'Local organic manures, compost, bio-pesticides (neem), crop rotation.', 'Synthetic chemical fertilisers, chemical pesticides, HYV seeds.'],
      ['Soil & Ecological Impact', 'Restores soil fertility, preserves biodiversity and groundwater.', 'Long-term overuse degrades soil health and pollutes groundwater.'],
      ['Input Cost & Yield', 'Lower reliance on expensive factory inputs; yields may initially be lower.', 'Higher expenditure on bought inputs; higher short-term output.'],
      ['Health & Export Value', 'Pesticide-free nutritious food with rising export demand.', 'Risk of chemical residue in food chain if misused.'],
    ],
    examTip: 'For a balanced CBSE answer, mention two advantages of organic farming AND two constraints (low initial yield, shorter shelf life, limited awareness).',
  },
  {
    id: 'cmp-10',
    title: '10. Public Sector vs Private Sector (1950–1990 Framework)',
    unit: 6,
    lessonIds: [2, 4],
    headers: ['Basis', 'Public Sector', 'Private Sector'],
    rows: [
      ['Ownership', 'Owned, managed, and controlled by the Government.', 'Owned and managed by private individuals or corporate shareholders.'],
      ['Primary Motive', 'Social welfare, regional balance, and strategic self-reliance.', 'Profit maximisation and commercial efficiency.'],
      ['Role in IPR 1956', 'Commanding heights — Schedule A (17 strategic industries) & lead in Schedule B.', 'Restricted to Schedule C and consumer goods under strict licensing.'],
      ['Post-1991 Shift', 'Opened to competition; number of reserved industries narrowed to strategic areas.', 'Became primary driver of industrial and service-sector expansion.'],
    ],
    examTip: 'Tie 1950–90 public sector dominance to low private capital availability and equity goals.',
  },
  {
    id: 'cmp-11',
    title: '11. Tariffs vs Quotas (Trade Barriers)',
    unit: 6,
    lessonIds: [5],
    headers: ['Basis', 'Tariffs', 'Quotas'],
    rows: [
      ['Meaning', 'Taxes (customs duties) imposed on imported goods.', 'Physical limits (maximum quantity) fixed on imports allowed into a country.'],
      ['Mechanism', 'Makes imported goods costlier in the domestic market.', 'Directly caps the physical volume of imports irrespective of price.'],
      ['Govt Revenue', 'Generates customs duty revenue for the government.', 'Does not directly generate tax revenue unless import licences are auctioned.'],
      ['Role in 1950–90', 'Used to discourage non-essential imports and protect infant industries.', 'Strictly restricted consumer and luxury imports to conserve foreign exchange.'],
    ],
    examTip: 'Both tariffs and quotas formed the twin pillars of India’s Import Substitution (inward-looking) trade strategy.',
  },
  {
    id: 'cmp-12',
    title: '12. India vs China (Comparative Development)',
    unit: 8,
    lessonIds: [13],
    headers: ['Indicator / Dimension', 'India', 'China'],
    rows: [
      ['Reform Timeline & Path', '1991 reforms; democratic multi-party system; gradual coalition consensus.', '1978 reforms (rural first: commune dismantling, dual pricing, SEZs); one-party command structure.'],
      ['GDP Growth (2015–17 NCERT Ref.)', '~7.3% p.a. (caught up strongly in 2010s as China moderated).', 'Sustained double-digit (~10.3% during 1980–90), moderating to ~6.8% in 2015–17.'],
      ['Population Growth & Density (2017–18)', '1.03% p.a.; very high density (~455/sq km); skewed sex ratio (924).', '0.46% p.a. (One-Child Policy effect); low density (~148/sq km); skewed sex ratio (949).'],
      ['Structural Shift (2018–19)', 'Jumped directly from agriculture to services (~54% of GVA) with weaker manufacturing share.', 'Classic shift from agriculture to heavy manufacturing (~41% of GVA) plus rising services (~52%).'],
      ['HDI & Poverty (2017–19 Ref.)', 'HDI 0.647 (Rank 129); higher extreme poverty (~21.9%) & infant mortality (~29.9).', 'HDI 0.758 (Rank 85); very low extreme poverty (~1.7%) & infant mortality (~7.4).'],
    ],
    examTip: 'Always state the NCERT reference years (2015–19) when citing comparative statistics!',
  },
  {
    id: 'cmp-13',
    title: '13. India vs Pakistan (Comparative Development)',
    unit: 8,
    lessonIds: [13],
    headers: ['Indicator / Dimension', 'India', 'Pakistan'],
    rows: [
      ['Economic System & Reforms', 'Mixed economy; systematic reforms launched in 1991.', 'Mixed economy; reforms initiated in 1988, later faced political/macro instability.'],
      ['Population Growth & Density (2017–18)', '1.03% p.a.; 455 persons/sq km; fertility rate ~2.2.', '2.05% p.a. (highest among the three); 275/sq km; fertility rate ~3.6.'],
      ['GDP Growth (2015–17 Ref.)', '~7.3% p.a. — stronger industrial & IT-service growth momentum.', '~5.3% p.a. — slow growth due to dependence on remittances, farm volatility & debt.'],
      ['Sectoral Employment & GVA (2018–19)', 'Agri 16% GVA (43% workforce); Services 54% GVA (32% workforce).', 'Agri 24% GVA (41% workforce); Services 57% GVA (35% workforce).'],
      ['HDI & Sanitation (2017–19 Ref.)', 'HDI 0.647 (Rank 129); infant mortality ~29.9; improved sanitation ~60%.', 'HDI 0.560 (Rank 152); high infant mortality ~57.2; improved sanitation ~60%.'],
    ],
    examTip: 'Highlight India’s lead over Pakistan in HDI, lower infant mortality, lower fertility rate, and steadier GDP growth.',
  },
  {
    id: 'cmp-14',
    title: '14. China vs Pakistan (Comparative Development)',
    unit: 8,
    lessonIds: [13],
    headers: ['Indicator / Dimension', 'China', 'Pakistan'],
    rows: [
      ['State & Policy Continuity', 'Centralised one-party planning; consistent infrastructure & export-led push.', 'Mixed economy with frequent political shifts and foreign-aid dependence.'],
      ['Industrial Base', 'Global manufacturing powerhouse (~41% GVA from industry in 2018–19).', 'Weak manufacturing base (~19% GVA in 2018–19); heavy reliance on remittances.'],
      ['Population & Urbanisation (2017–18)', 'Slowest growth (0.46% p.a.); highest urbanisation (~59%).', 'Fastest growth (2.05% p.a.); lower urbanisation (~37%).'],
      ['Human Development (2017–19 Ref.)', 'HDI 0.758 (Rank 85); near-universal literacy & life expectancy ~76.9 yrs.', 'HDI 0.560 (Rank 152); life expectancy ~67.3 yrs; high infant & maternal mortality.'],
    ],
    examTip: 'Contrast China’s pre-reform foundation in basic health, education, and land reforms with Pakistan’s weaker social infrastructure.',
  },
  {
    id: 'cmp-15',
    title: '15. All Three Countries Together: India vs China vs Pakistan (NCERT 2015–19 Ref. Data)',
    unit: 8,
    lessonIds: [13],
    headers: ['Indicator (NCERT Ref. Year)', 'India', 'China', 'Pakistan'],
    rows: [
      ['Year of Reforms', '1991 (LPG Reforms)', '1978 (Open Door, Dual Pricing)', '1988 (Reforms)'],
      ['GDP Growth Rate (2015–17)', '~7.3%', '~6.8% (down from 10.3% in 1980–90)', '~5.3%'],
      ['Annual Pop. Growth (2017–18)', '1.03%', '0.46%', '2.05%'],
      ['Fertility Rate (2017–18)', '2.2', '1.7', '3.6'],
      ['Urbanisation % (2017–18)', '34%', '59%', '37%'],
      ['GVA Share: Agri / Ind / Serv (2018–19)', '16% / 30% / 54%', '7% / 41% / 52%', '24% / 19% / 57%'],
      ['Workforce: Agri / Ind / Serv (2018–19)', '43% / 25% / 32%', '26% / 28% / 46%', '41% / 24% / 35%'],
      ['HDI Value & Global Rank (2017–19)', '0.647 (Rank 129)', '0.758 (Rank 85)', '0.560 (Rank 152)'],
      ['Life Expectancy at Birth (2017–19)', '69.7 years', '76.9 years', '67.3 years'],
      ['Infant Mortality Rate / 1,000 live births', '29.9', '7.4', '57.2'],
      ['People Below Poverty Line (Nat. Est.)', '21.9%', '1.7%', '24.3%'],
      ['Liberty / Democratic Space', 'High constitutional & electoral democracy', 'Low political liberty (one-party state)', 'Partial / fluctuating civilian-military cycles'],
    ],
    examTip: 'In 6-mark data-interpretation questions, compare across three dimensions: (1) Growth & Sectoral Shift, (2) Demographic Profile, and (3) Human Development & Liberty Indicators.',
  },
];

export const IED_FLASHCARDS: IedFlashcard[] = [
  {
    id: 'fc-1',
    unit: 6,
    category: 'Fact & Year',
    front: 'What is the "Year of Great Divide" in Indian demographic history and why?',
    back: '1921 — Before 1921, India was in Stage 1 of demographic transition (fluctuating population). After 1921, falling death rates with high birth rates moved India into Stage 2 of steady population growth.',
    hint: 'Census year separating Stage 1 and Stage 2.',
  },
  {
    id: 'fc-2',
    unit: 6,
    category: 'Fact & Year',
    front: 'When was the Tata Iron and Steel Company (TISCO) incorporated, and when were railways introduced in India?',
    back: 'Railways introduced in 1850 (first passenger train Bombay to Thane in 1853); TISCO incorporated in 1907.',
    hint: 'Mid-19th century & early-20th century.',
  },
  {
    id: 'fc-3',
    unit: 6,
    category: 'Key Term',
    front: 'What were the four long-term goals of India’s Five Year Plans?',
    back: '1. Growth, 2. Modernisation, 3. Self-Reliance, 4. Equity.',
    hint: 'Remember GMSE.',
  },
  {
    id: 'fc-4',
    unit: 6,
    category: 'Fact & Year',
    front: 'Who is known as the architect of Indian economic planning (Second Five Year Plan)?',
    back: 'Prasanta Chandra (P.C.) Mahalanobis — founder of the Indian Statistical Institute (ISI), Calcutta.',
    hint: 'Heavy industry model in 1956.',
  },
  {
    id: 'fc-5',
    unit: 6,
    category: 'Key Term',
    front: 'How did IPR 1956 classify industries into three schedules?',
    back: 'Schedule A: 17 industries exclusively for Public Sector; Schedule B: 12 industries where state takes the lead & private supplements; Schedule C: remaining industries for private sector under licensing.',
    hint: '17 + 12 + rest.',
  },
  {
    id: 'fc-6',
    unit: 6,
    category: 'Fact & Year',
    front: 'What did the Karve Committee (1955) recommend?',
    back: 'Use of Small-Scale Industries (SSIs) for promoting rural development and generating labour-intensive employment.',
    hint: 'Official name: Village and Small-Scale Industries Committee.',
  },
  {
    id: 'fc-7',
    unit: 6,
    category: 'Comparison',
    front: 'Stabilisation Measures vs Structural Reform Measures (NEP 1991)',
    back: 'Stabilisation = Short-term steps to fix BOP deficit & inflation (e.g., rupee devaluation). Structural = Long-term steps to boost efficiency & competitiveness (e.g., LPG deregulation).',
    hint: 'Short-term emergency vs long-term efficiency.',
  },
  {
    id: 'fc-8',
    unit: 6,
    category: 'Fact & Year',
    front: 'Exact dates of Demonetisation and GST rollout in India (NCERT context)',
    back: 'Demonetisation: 8 November 2016 (Rs. 500 and Rs. 1,000 old notes withdrawn). GST: 1 July 2017 ("One Nation, One Tax").',
    hint: 'Nov 2016 and July 2017.',
  },
  {
    id: 'fc-9',
    unit: 6,
    category: 'Key Term',
    front: 'What are "Navratnas" (or Maharatnas/Miniratnas) in PSU policy?',
    back: 'Select profit-making Public Sector Undertakings granted greater managerial and operational autonomy to compete globally (examples: ONGC, IOCL, NTPC, BHEL, SAIL).',
    hint: 'Nine jewels policy to boost PSU efficiency without full privatisation.',
  },
  {
    id: 'fc-10',
    unit: 7,
    category: 'Key Term',
    front: 'List the 5 major sources of Human Capital Formation.',
    back: '1. Expenditure on Education, 2. Expenditure on Health, 3. On-the-job Training, 4. Migration, 5. Information.',
    hint: 'E-H-T-M-I.',
  },
  {
    id: 'fc-11',
    unit: 7,
    category: 'Fact & Year',
    front: 'Which committee recommended investing 6% of GDP in education, and when was RTE Act passed?',
    back: 'Education Commission (1964–66) recommended at least 6% of GDP; Right of Children to Free and Compulsory Education (RTE) Act was enacted in 2009 (making education a fundamental right for ages 6–14).',
    hint: '1964–66 Commission & 2009 Act.',
  },
  {
    id: 'fc-12',
    unit: 7,
    category: 'Quick Recall',
    front: 'Name the four regulatory/research bodies in Education & Health in India.',
    back: 'NCERT (school curriculum), UGC (university higher education), AICTE (technical/engineering education), and ICMR (medical research & health standards).',
    hint: 'N-U-A-I.',
  },
  {
    id: 'fc-13',
    unit: 7,
    category: 'Fact & Year',
    front: 'When was NABARD established and what is its role?',
    back: '1982 (12 July 1982) — Apex institution coordinating all institutional rural credit agencies (RRBs, cooperative banks, land development banks).',
    hint: 'Replaced ARDC in the early 1980s.',
  },
  {
    id: 'fc-14',
    unit: 7,
    category: 'Key Term',
    front: 'List the 4 Government measures to improve Agricultural Marketing.',
    back: '1. Regulated Markets, 2. Physical Infrastructure (roads, godowns, cold storage), 3. Cooperative Marketing (e.g., Amul), 4. Policy Instruments (MSP, Buffer Stocks, PDS).',
    hint: 'R-I-C-P.',
  },
  {
    id: 'fc-15',
    unit: 7,
    category: 'Fact & Year',
    front: 'What are Operation Flood and the Golden Revolution?',
    back: 'Operation Flood (1970, Verghese Kurien) boosted milk production via dairy cooperatives; Golden Revolution (1991–2003) rapidly increased horticulture (fruits, vegetables, spices) and honey output.',
    hint: 'White vs Golden.',
  },
  {
    id: 'fc-16',
    unit: 7,
    category: 'Key Term',
    front: 'Formula for Worker-Population Ratio (WPR) and why WPR is useful.',
    back: 'WPR = (Total Workers / Total Population) × 100. It shows the proportion of population actively contributing to GNP; higher WPR means lower dependency ratio.',
    hint: 'Workers divided by Population times 100.',
  },
  {
    id: 'fc-17',
    unit: 7,
    category: 'Definition',
    front: 'What is the difference between Labour Force and Workforce?',
    back: 'Labour Force = Employed + Unemployed (actively seeking work). Workforce = Only currently Employed persons. Unemployed = Labour Force − Workforce.',
    hint: 'Labour force includes job seekers too.',
  },
  {
    id: 'fc-18',
    unit: 7,
    category: 'Key Term',
    front: 'What is the "10 or more hired workers" rule in Employment?',
    back: 'All public sector establishments and private enterprises employing 10 or more hired workers belong to the Formal Sector; private firms with fewer than 10 hired workers are Informal Sector.',
    hint: 'Threshold distinguishing formal vs informal.',
  },
  {
    id: 'fc-19',
    unit: 7,
    category: 'Definition',
    front: 'What are the 4 core functions of the Environment?',
    back: '1. Supplies resources (renewable & non-renewable), 2. Assimilates waste, 3. Sustains life (genetic & biodiversity), 4. Provides aesthetic services (scenic beauty).',
    hint: 'Resources, Waste, Life, Beauty.',
  },
  {
    id: 'fc-20',
    unit: 7,
    category: 'Quick Recall',
    front: 'Name 6 strategies for Sustainable Development in India.',
    back: '1. Non-conventional energy (Solar, Wind), 2. LPG & Gobar Gas in rural areas, 3. CNG in urban transport, 4. Mini-hydel plants in mountains, 5. Traditional knowledge & practices (Ayurveda, bamboo drip), 6. Biocomposting & Biopest control.',
    hint: 'Energy + Clean fuels + Traditional eco-wisdom.',
  },
  {
    id: 'fc-21',
    unit: 8,
    category: 'Fact & Year',
    front: 'Compare independence & reform years of India, Pakistan, and China.',
    back: 'India: Independent 1947, Reforms 1991. Pakistan: Independent 1947, Reforms 1988. China: People’s Republic 1949, Reforms 1978.',
    hint: '1978, 1988, 1991.',
  },
  {
    id: 'fc-22',
    unit: 8,
    category: 'Key Term',
    front: 'What were China’s Great Leap Forward (1958) and Cultural Revolution (1966–76)?',
    back: 'GLF (1958): Industrialisation via backyard steel & rural Communes. Cultural Revolution (1966–76): Mao sent students and professionals to work and learn in the countryside.',
    hint: 'Two major pre-1978 campaigns by Mao Zedong.',
  },
  {
    id: 'fc-23',
    unit: 8,
    category: 'Quick Recall',
    front: 'Why did Pakistan’s growth slow down after the late 1980s?',
    back: 'Over-dependence on agricultural crops vulnerable to weather, heavy reliance on foreign remittances and external borrowing rather than strong domestic manufacturing, plus political instability.',
    hint: 'Remittances + volatile agriculture + weak industry.',
  },
  {
    id: 'fc-24',
    unit: 8,
    category: 'Comparison',
    front: 'Which country among India, China, and Pakistan has the highest urbanisation, highest population growth, and highest HDI (NCERT 2017–19 Ref.)?',
    back: 'Highest Urbanisation: China (59%); Highest Population Growth: Pakistan (2.05% p.a.); Highest HDI: China (0.758, Rank 85), followed by India (0.647, Rank 129), then Pakistan (0.560, Rank 152).',
    hint: 'China leads HDI & urbanisation; Pakistan leads population growth.',
  },
];

export interface IedUnitRevisionPack {
  unit: IedUnitId;
  title: string;
  marksNote: string;
  bulletSummary: string[];
  confusedPairs: { pair: string; distinction: string }[];
  ncertHighlights: string[];
}

export const IED_UNIT_REVISION: IedUnitRevisionPack[] = [
  {
    unit: 6,
    title: 'Unit 6: Development Experience (1947–90) & Economic Reforms since 1991',
    marksNote: 'Official CBSE Weightage: 12 Marks (Unit total; chapter-wise split is not fixed)',
    bulletSummary: [
      'Eve of Independence (1947): Colonial rule turned India into a supplier of raw materials and buyer of finished British goods. Per capita output grew ~0.5% p.a.; 70–75% workforce in agriculture; low literacy (~16%); high infant mortality (~218/1,000); 1921 = Year of Great Divide.',
      '1950–1990 Planning: Mixed economy adopted; Planning Commission (1950); 4 goals: Growth, Modernisation, Self-Reliance, Equity. P.C. Mahalanobis shaped the Second Plan (heavy industry).',
      'Agriculture (1950–90): Land reforms (abolition of zamindars, land ceiling — successful mainly in Kerala & West Bengal) + Green Revolution (mid-1960s HYV wheat/rice, Punjab/Haryana/W.UP, marketable surplus, buffer stocks).',
      'Industry & Trade (1950–90): IPR 1956 (Schedules A: 17 public, B: 12 mixed, C: private licensed); Karve Committee (1955) for SSIs; Inward-looking Import Substitution protected by tariffs & quotas.',
      'NEP 1991 Reforms: Triggered by BOP/forex crisis (< 2 weeks of imports), high fiscal deficit, inflation, Gulf War. Stabilisation (short term) + Structural (long term) via Liberalisation, Privatisation (disinvestment), Globalisation (WTO, outsourcing).',
      'Appraisal & Post-1991 Policy Tools: GDP growth & IT/service exports rose, forex reserves recovered; but agriculture slowed, jobless growth & inequality persisted. Historical CBSE context: Demonetisation (8 Nov 2016) & GST (1 July 2017).',
    ],
    confusedPairs: [
      {
        pair: 'Modernisation vs Westernisation',
        distinction: 'Modernisation means adopting new technology AND progressive social outlook (gender equality), NOT blindly imitating Western lifestyles.',
      },
      {
        pair: 'Import Substitution vs Export Promotion',
        distinction: 'Import Substitution replaces imports with domestic goods behind tariffs/quotas (1950–90); Export Promotion competes globally via efficiency (post-1991).',
      },
      {
        pair: 'Devaluation vs Depreciation',
        distinction: 'Devaluation is deliberate lowering of currency value by government/central bank (July 1991 step); Depreciation happens via market forces under flexible exchange rate.',
      },
      {
        pair: 'Bilateral vs Multilateral Trade',
        distinction: 'Bilateral trade is between two countries directly; Multilateral trade involves many countries under common WTO rules.',
      },
    ],
    ncertHighlights: [
      'First Census: 1881; Year of Great Divide: 1921; Railways introduced: 1850; TISCO: 1907.',
      'Planning Commission: 1950 (replaced by NITI Aayog in 2015); IPR: 1956; Karve Committee: 1955.',
      'GATT (1948) was succeeded by WTO in 1995 (India is a founding member).',
      'July 1991 crisis: Forex reserves barely sufficient for ~2 weeks of imports; $7 billion loan from IMF & World Bank.',
    ],
  },
  {
    unit: 7,
    title: 'Unit 7: Current Challenges Facing Indian Economy',
    marksNote: 'Official CBSE Weightage: 20 Marks (Highest-weightage unit in IED)',
    bulletSummary: [
      'Human Capital Formation: Stock of skill & knowledge. 5 Sources: Education, Health, On-the-job Training, Migration, Information. Distinguish Human Capital (means) vs Human Development (ends). Regulatory bodies: NCERT, UGC, AICTE, ICMR; RTE Act 2009; 6% GDP benchmark.',
      'Rural Development: Institutional credit (Co-ops, RRBs, Commercial Banks, NABARD 1982, SHGs) vs exploitative moneylenders. Agricultural Marketing: Regulated markets, Infrastructure, Co-ops, Policy tools (MSP/Buffer/PDS) + alternative channels (Apni Mandi, Rythu Bazaar, Uzhavar Sandies). Diversification: Livestock, Fisheries, Horticulture (Golden Revolution 1991–2003), Organic Farming.',
      'Employment & Informalisation: Worker contributes to GNP. WPR = (Workers/Pop) × 100. Self-employed (~52%) > Casual (~25%) > Regular (~23%). Formal (≥10 hired workers) vs Informal (<10 workers, >90% workforce). Challenges: Jobless growth, Casualisation, Disguised/Seasonal/Open unemployment; MGNREGA.',
      'Sustainable Economic Development: Environment functions (resources, waste, life, aesthetics). Crisis when extraction > regeneration (Carrying capacity) & pollution > absorption (Absorptive capacity). Global warming, Ozone depletion (CFCs / Montreal Protocol). Strategies: Solar/wind, LPG/Gobar gas, CNG, Mini-hydel, Biocomposting, Biopest control.',
    ],
    confusedPairs: [
      {
        pair: 'Human Capital vs Human Development',
        distinction: 'Human Capital sees education/health as tools to boost productivity; Human Development treats them as basic human well-being ends in themselves.',
      },
      {
        pair: 'Labour Force vs Workforce',
        distinction: 'Labour Force includes both employed and unemployed job-seekers; Workforce counts only currently employed workers.',
      },
      {
        pair: 'Casualisation vs Informalisation',
        distinction: 'Casualisation = shift towards daily-wage casual work; Informalisation = rising share of workers in <10 worker units without social security.',
      },
      {
        pair: 'Carrying Capacity vs Absorptive Capacity',
        distinction: 'Carrying capacity covers resource extraction ≤ regeneration AND waste ≤ assimilation; Absorptive capacity specifically measures nature’s pollution-absorption limit.',
      },
    ],
    ncertHighlights: [
      'Education Commission (1964–66) recommended 6% of GDP on education; Education Cess: 2% on union taxes.',
      'Operation Flood (1970) made India #1 in milk production; Golden Revolution period: 1991–2003.',
      'Informal sector threshold: Private enterprises with fewer than 10 hired workers.',
      'Brundtland Commission (1987) gave the standard Sustainable Development definition.',
    ],
  },
  {
    unit: 8,
    title: 'Unit 8: Development Experience of India — A Comparison with Neighbours',
    marksNote: 'Official CBSE Weightage: 8 Marks',
    bulletSummary: [
      'Common Start, Different Reforms: India & Pakistan (1947, mixed economy), China (1949, command economy). Reform years: China 1978, Pakistan 1988, India 1991.',
      'China’s Strategy: GLF (1958, backyard industries & communes), Cultural Revolution (1966–76), 1978 Two-Phase Reforms (rural Commune dismantling + Dual Pricing + coastal SEZs), One-Child Policy (1979, relaxed later).',
      'Sectoral Shift Contrast (2018–19 Ref.): China shifted smoothly from agriculture to manufacturing (41% GVA) and services (52%). India jumped from agriculture (16% GVA, 43% workers) straight to services (54% GVA). Pakistan stalled on remittances & weak industry (19% GVA).',
      'Human Development & Liberty (2017–19 Ref.): China leads HDI (0.758, Rank 85), life expectancy (76.9 yrs), lowest IMR (7.4) & poverty (1.7%). India (HDI 0.647, Rank 129) outperforms Pakistan (HDI 0.560, Rank 152) on growth, health, fertility & democratic Liberty Indicators.',
    ],
    confusedPairs: [
      {
        pair: 'Communes vs Dual Pricing',
        distinction: 'Communes (1958) were collective farms under state control; Dual Pricing (1978) dismantled communes and let farmers/firms sell surplus output at market prices after meeting state quotas.',
      },
      {
        pair: 'HDI vs Liberty Indicators',
        distinction: 'HDI tracks income, education, and longevity; Liberty Indicators measure democratic participation, constitutional rights, and press/judicial freedom.',
      },
    ],
    ncertHighlights: [
      'Always mention reference years (2015–17, 2017–18, 2018–19) when quoting NCERT comparative tables.',
      'China’s rapid growth after 1978 succeeded largely because pre-1978 policies had already built rural literacy, basic health, and land reforms.',
      'Regional economic groupings for shared development: SAARC, ASEAN, EU, G-8, G-20, BRICS.',
    ],
  },
];

export interface LessonOnePageSheet {
  lessonId: number;
  title: string;
  unit: IedUnitId;
  keyTakeaways: string[];
  mustKnowTerms: string[];
}

export const LESSON_QUICK_SHEETS: LessonOnePageSheet[] = [
  {
    lessonId: 1,
    unit: 6,
    title: 'L1: Indian Economy on the Eve of Independence',
    keyTakeaways: [
      'Per capita real output grew only ~0.5% p.a. (GDP < 2%); Dadabhai Naoroji estimated national income & highlighted Drain of Wealth; V.K.R.V. Rao’s estimates were most significant.',
      'Agriculture: ~70–75% workforce; Zamindari system (Bengal Presidency) hurt productivity; commercialisation shifted land to cash crops (indigo, jute, cotton).',
      'De-industrialisation destroyed traditional handicrafts; TISCO (1907) was a rare modern milestone; weak capital goods base.',
      '1921 = Year of Great Divide; Literacy ~16% (female ~7%); IMR ~218/1,000; Life expectancy ~32 years (NCERT ref. ~44 in some tables — quote ~32 years per NCERT Ch. 1 text).',
    ],
    mustKnowTerms: ['Zamindari System', 'Drain of Wealth', 'Year of Great Divide (1921)', 'Occupational Structure'],
  },
  {
    lessonId: 2,
    unit: 6,
    title: 'L2: Indian Economy 1950–1990 (Planning & Goals)',
    keyTakeaways: [
      'Mixed Economy chosen so public sector leads strategic growth while private sector operates with regulation.',
      'Planning Commission set up in 1950 (PM as Chairperson); P.C. Mahalanobis shaped the Second Plan (heavy industry).',
      'Four common goals of Five Year Plans: Growth, Modernisation (tech + social outlook), Self-Reliance (reducing import/foreign aid vulnerability), Equity (fair distribution).',
    ],
    mustKnowTerms: ['Mixed Economy', 'Perspective Plan', 'Growth / Modernisation / Self-Reliance / Equity'],
  },
  {
    lessonId: 3,
    unit: 6,
    title: 'L3: Agriculture During 1950–1990',
    keyTakeaways: [
      'Land Reforms: Abolition of intermediaries (~200 lakh tenants gained direct link) + Land Ceiling (succeeded best in Kerala & West Bengal).',
      'Green Revolution (mid-1960s): HYV seeds (wheat & rice), assured irrigation, fertilisers; Phase 1 (Punjab, Haryana, TN, AP), Phase 2 (wider states).',
      'Benefits: Self-sufficiency, marketable surplus, buffer stocks, lower food prices. Subsidies debate: essential for poor farmers vs fiscal burden & richer-farmer capture.',
    ],
    mustKnowTerms: ['Land Ceiling', 'HYV Seeds', 'Marketable Surplus', 'Fertiliser Subsidy Debate'],
  },
  {
    lessonId: 4,
    unit: 6,
    title: 'L4: Industry and Industrial Policy (1950–1990)',
    keyTakeaways: [
      'State given commanding heights due to lack of private capital, small market size, and socialist equity objective.',
      'IPR 1956: Schedule A (17 public-only), Schedule B (12 state-led mixed), Schedule C (private under Licence Raj).',
      'Karve Committee (1955) promoted SSIs (labour-intensive, rural jobs) via reserved products and concessions; Licence Raj later bred inefficiency and monopolies.',
    ],
    mustKnowTerms: ['IPR 1956 Schedules A/B/C', 'Licence Raj', 'Karve Committee (1955)', 'SSI Reservation'],
  },
  {
    lessonId: 5,
    unit: 6,
    title: 'L5: Foreign Trade During 1950–1990',
    keyTakeaways: [
      'Inward-looking Import Substitution policy aimed at domestic self-reliance and protecting infant domestic industries.',
      'Protected using twin barriers: high Tariffs (import taxes) and Quotas (quantity limits).',
      'Protected Indian industry initially, but bred poor quality, high costs, and missed export booms until 1991.',
    ],
    mustKnowTerms: ['Import Substitution', 'Inward-Looking Policy', 'Tariffs', 'Quotas'],
  },
  {
    lessonId: 6,
    unit: 6,
    title: 'L6: Economic Reforms Since 1991 (LPG)',
    keyTakeaways: [
      'Trigger: 1991 BOP crisis (<2 weeks forex), inflation, fiscal deficit, Gulf crisis; IMF/World Bank $7B loan with reform conditions.',
      'Stabilisation (short term) vs Structural (long term).',
      'Liberalisation (delicensing, RBI facilitator role, tax cuts, rupee devaluation + market exchange), Privatisation (disinvestment, Navratnas), Globalisation (outsourcing, WTO).',
    ],
    mustKnowTerms: ['Stabilisation vs Structural', 'Delicensing', 'Disinvestment', 'Outsourcing & WTO'],
  },
  {
    lessonId: 7,
    unit: 6,
    title: 'L7: Appraisal of Economic Reforms',
    keyTakeaways: [
      'Successes: Faster GDP growth, massive forex reserves (~$400B+ later), surge in FDI/FPI, rise of IT/BPO services, inflation control.',
      'Shortfalls: Jobless growth, deceleration in agriculture (cut in public irrigation investment & subsidy cuts), uneven industrial competition, rural-urban gap.',
    ],
    mustKnowTerms: ['Jobless Growth', 'Public Investment in Agri', 'Forex Reserves', 'Service-Led Growth'],
  },
  {
    lessonId: 8,
    unit: 6,
    title: 'L8: Demonetisation (2016) & GST (2017) [Syllabus Context]',
    keyTakeaways: [
      'Demonetisation (8 Nov 2016): Withdrew old Rs. 500 & Rs. 1,000 notes; objectives: curb black money/counterfeit notes, push tax compliance & digital payments; caused short-term cash crunch.',
      'GST (1 July 2017): Unified, destination-based indirect tax ("One Nation, One Tax") removing cascading tax-on-tax and creating a single national market.',
      'Exam rule: Focus on historical purpose, merits, and challenges—avoid quoting temporary rate slabs.',
    ],
    mustKnowTerms: ['Legal Tender Withdrawal', 'Digital Formalisation', 'Destination-Based Tax', 'Cascading Effect'],
  },
  {
    lessonId: 9,
    unit: 7,
    title: 'L9: Human Capital Formation in India',
    keyTakeaways: [
      '5 Sources: Education, Health, On-the-job Training, Migration, Information.',
      'Distinguish Physical vs Human Capital (tangible/separable/mobile vs intangible/inseparable) and Human Capital (means) vs Human Development (ends).',
      'Government role: NCERT, UGC, AICTE, ICMR; RTE Act (2009); 6% of GDP goal (Education Commission 1964–66); challenges of quality & female literacy.',
    ],
    mustKnowTerms: ['5 Sources of HCF', 'NCERT / UGC / AICTE / ICMR', 'RTE Act 2009', '6% GDP Benchmark'],
  },
  {
    lessonId: 10,
    unit: 7,
    title: 'L10: Rural Development',
    keyTakeaways: [
      'Rural Credit: Non-institutional (high interest, debt trap) vs Institutional (NABARD 1982 apex, RRBs, Cooperatives, Commercial Banks, SHGs).',
      'Agri Marketing: Regulated markets, infrastructure, co-ops, MSP/Buffer/PDS + alternative channels (Apni Mandi, Rythu Bazaar, Uzhavar Sandies).',
      'Diversification: Livestock, Fisheries, Horticulture (Golden Revolution 1991–2003), IT in villages, and Organic Farming (Sikkim example; low input cost vs low initial yield).',
    ],
    mustKnowTerms: ['NABARD 1982', 'Self-Help Groups', 'Golden Revolution', 'Organic Farming'],
  },
  {
    lessonId: 11,
    unit: 7,
    title: 'L11: Employment — Growth & Informalisation',
    keyTakeaways: [
      'Worker contributes to GNP; WPR = (Total Workers / Total Population) × 100. Rural WPR > Urban WPR; Male WPR > Female WPR.',
      'Distribution: Self-employed (~52%), Casual wage (~25%), Regular salaried (~23%).',
      'Informalisation: >90% in <10 worker units without social security. Jobless growth & Disguised/Seasonal/Open unemployment; MGNREGA (100 days guaranteed rural wage work).',
    ],
    mustKnowTerms: ['WPR Formula', '10-Worker Rule', 'Casualisation & Informalisation', 'Disguised Unemployment'],
  },
  {
    lessonId: 12,
    unit: 7,
    title: 'L12: Sustainable Economic Development',
    keyTakeaways: [
      '4 Environment Functions: Resource supply, Waste assimilation, Sustaining life, Aesthetic services.',
      'Crisis arises when Extraction > Regeneration (Carrying capacity) & Pollution > Assimilation (Absorptive capacity). Global warming & Ozone depletion (CFCs, Montreal Protocol).',
      '6 Strategies: Solar/Wind, LPG/Gobar gas, CNG, Mini-hydel, Traditional knowledge, Biocomposting & Biopest control.',
    ],
    mustKnowTerms: ['Carrying & Absorptive Capacity', 'Brundtland Commission 1987', 'Montreal Protocol', '6 Eco-Strategies'],
  },
  {
    lessonId: 13,
    unit: 8,
    title: 'L13: India, Pakistan & China Comparison',
    keyTakeaways: [
      'Reform years: China 1978 (rural communes dismantled, Dual Pricing, SEZs), Pakistan 1988, India 1991.',
      'Sectoral pattern (2018–19): China led by industry (41% GVA); India by services (54% GVA); Pakistan hampered by weak manufacturing (19%) & remittance reliance.',
      'HDI (2017–19): China 0.758 (85) > India 0.647 (129) > Pakistan 0.560 (152); India leads in democratic Liberty Indicators.',
    ],
    mustKnowTerms: ['GLF 1958 & Dual Pricing 1978', 'One-Child Policy', 'HDI vs Liberty Indicators', 'Reference Years 2015–19'],
  },
];

export interface QuickRevisionStep {
  step: number;
  minutes: string;
  title: string;
  focus: string;
  rapidPoints: string[];
}

export const THIRTY_MIN_REVISION_PLAN: QuickRevisionStep[] = [
  {
    step: 1,
    minutes: 'Minutes 00–06',
    title: 'Unit 6 Part A: Colonial Legacy & 1950–90 Planning',
    focus: 'Dates, goals, and sectoral policies before 1991',
    rapidPoints: [
      '1921 Year of Great Divide | 1850 Railways | 1907 TISCO | 1950 Planning Commission | 1955 Karve Committee | 1956 IPR (17 / 12 / Private).',
      '4 Plan Goals: Growth, Modernisation, Self-Reliance, Equity.',
      'Agriculture: Zamindari abolition + Land ceiling + Green Revolution (HYV wheat/rice, marketable surplus).',
      'Trade: Import Substitution using Tariffs (taxes) and Quotas (volume limits).',
    ],
  },
  {
    step: 2,
    minutes: 'Minutes 06–12',
    title: 'Unit 6 Part B: NEP 1991, Appraisal, Demonetisation & GST',
    focus: 'Triggers, LPG tools, and historical policy reforms',
    rapidPoints: [
      '1991 Crisis: <2 weeks forex, inflation, fiscal deficit, IMF/IBRD $7B loan.',
      'Stabilisation (short-term BOP/inflation) vs Structural (long-term efficiency).',
      'L (delicensing, RBI facilitator, tax cuts) | P (disinvestment, Navratnas) | G (outsourcing, WTO 1995).',
      '8 Nov 2016: Demonetisation | 1 July 2017: GST ("One Nation, One Tax", destination-based indirect tax).',
    ],
  },
  {
    step: 3,
    minutes: 'Minutes 12–20',
    title: 'Unit 7 Part A: Human Capital & Rural Development (20-Mark Core)',
    focus: '5 HCF sources, NABARD/SHGs, Diversification & Organic Farming',
    rapidPoints: [
      '5 HCF Sources: Education, Health, On-the-job Training, Migration, Information.',
      'Human Capital (means to productivity) vs Human Development (ends in well-being); Physical (tangible/separable) vs Human (intangible/inseparable).',
      'Bodies: NCERT, UGC, AICTE, ICMR | RTE Act 2009 | 6% GDP target.',
      'Rural Credit: NABARD (1982) + SHGs (no-collateral micro-credit). Marketing: Regulated markets, Infra, Co-ops, MSP/Buffer/PDS + Apni Mandi/Rythu Bazaar.',
      'Diversification: Livestock, Fisheries, Horticulture (Golden Revolution 1991–2003), Organic Farming.',
    ],
  },
  {
    step: 4,
    minutes: 'Minutes 20–26',
    title: 'Unit 7 Part B: Employment & Sustainable Development',
    focus: 'WPR formula, Informalisation rule, Environment & 6 Eco-Strategies',
    rapidPoints: [
      'WPR = (Total Workers / Total Population) × 100. Self-employed (~52%) > Casual (~25%) > Regular (~23%).',
      'Formal (≥10 hired workers) vs Informal (<10 workers, >90% workforce, no social security).',
      'Unemployment types: Disguised (zero marginal productivity), Seasonal, Open; Jobless growth.',
      'Environment: 4 functions; Carrying vs Absorptive capacity; Global warming & Ozone depletion (Montreal Protocol).',
      '6 Strategies: Solar/Wind, LPG/Gobar gas, CNG, Mini-hydel, Traditional knowledge, Biocomposting & Biopests.',
    ],
  },
  {
    step: 5,
    minutes: 'Minutes 26–30',
    title: 'Unit 8: India, China & Pakistan Rapid Check',
    focus: 'Reform years, 2015–19 ref. data, HDI & Liberty Indicators',
    rapidPoints: [
      'Reforms: China 1978 (GLF 1958, Dual Pricing, SEZs, One-Child Policy) | Pakistan 1988 | India 1991.',
      '2018–19 GVA Leader: China in Manufacturing (41%), India in Services (54%), Pakistan weakest industry (19%).',
      '2017–19 HDI: China 0.758 (85) > India 0.647 (129) > Pakistan 0.560 (152).',
      'Always cite NCERT reference years (2015–19) and highlight Liberty Indicators in democratic comparison.',
    ],
  },
];

export interface MockTestQuestion {
  id: string;
  section: 'A' | 'B' | 'C' | 'D';
  marks: 1 | 3 | 4 | 6;
  unit: IedUnitId;
  type: 'MCQ' | 'AR' | 'Subjective';
  q: string;
  options?: [string, string, string, string];
  correct?: number;
  explanation?: string;
  markingPoints?: string[];
}

// Official 40-mark CBSE IED pattern:
// Section A: 10 x 1 = 10 Marks (MCQs & Assertion-Reason)
// Section B: 2 x 3 = 6 Marks
// Section C: 3 x 4 = 12 Marks
// Section D: 2 x 6 = 12 Marks
// Total = 40 Marks
export const IED_MOCK_TEST_QUESTIONS: MockTestQuestion[] = [
  // Section A: 10 x 1 Mark = 10 Marks
  {
    id: 'mock-a1',
    section: 'A',
    marks: 1,
    unit: 6,
    type: 'MCQ',
    q: 'Which census year is described as the "Year of Great Divide" in India’s demographic history?',
    options: ['1881', '1907', '1921', '1951'],
    correct: 2,
    explanation: 'Before 1921 India was in Stage 1 of demographic transition; from 1921 onwards death rates fell while birth rates stayed high, beginning Stage 2.',
  },
  {
    id: 'mock-a2',
    section: 'A',
    marks: 1,
    unit: 6,
    type: 'MCQ',
    q: 'Under the Industrial Policy Resolution 1956, how many industries were placed in Schedule A (exclusively reserved for the public sector)?',
    options: ['12 industries', '17 industries', '25 industries', '8 industries'],
    correct: 1,
    explanation: 'IPR 1956 placed 17 strategic industries in Schedule A (public only) and 12 industries in Schedule B (state-led mixed).',
  },
  {
    id: 'mock-a3',
    section: 'A',
    marks: 1,
    unit: 6,
    type: 'MCQ',
    q: 'Which of the following was a short-term "stabilisation measure" undertaken during India’s 1991 economic crisis?',
    options: [
      'Abolition of industrial licensing for most sectors',
      'Devaluation of the Indian rupee against foreign currencies',
      'Reduction of import tariffs over five years',
      'Disinvestment of shares in selected PSUs',
    ],
    correct: 1,
    explanation: 'Rupee devaluation was an immediate short-term stabilisation step to restore foreign exchange inflow and ease the 1991 BOP crisis.',
  },
  {
    id: 'mock-a4',
    section: 'A',
    marks: 1,
    unit: 6,
    type: 'AR',
    q: 'Assertion (A): Inward-looking trade policy (1950–1990) protected domestic industries using tariffs and quotas.\nReason (R): Policymakers feared that domestic industries could not compete initially against established foreign imports.\nChoose the correct option:',
    options: [
      'Both (A) and (R) are true, and (R) is the correct explanation of (A).',
      'Both (A) and (R) are true, but (R) is not the correct explanation of (A).',
      '(A) is true, but (R) is false.',
      '(A) is false, but (R) is true.',
    ],
    correct: 0,
    explanation: 'Infant industry protection was the core justification for tariffs and quotas under Import Substitution.',
  },
  {
    id: 'mock-a5',
    section: 'A',
    marks: 1,
    unit: 7,
    type: 'MCQ',
    q: 'Which institution acts as the apex coordinating body for all rural credit agencies in India since 1982?',
    options: ['SEBI', 'NABARD', 'AICTE', 'FCI'],
    correct: 1,
    explanation: 'National Bank for Agriculture and Rural Development (NABARD), set up in 1982, coordinates rural financing institutions.',
  },
  {
    id: 'mock-a6',
    section: 'A',
    marks: 1,
    unit: 7,
    type: 'MCQ',
    q: 'The "Golden Revolution" (1991–2003) in India is associated with rapid growth in:',
    options: [
      'Wheat and rice output',
      'Milk and dairy cooperatives',
      'Horticulture and honey production',
      'Marine and inland fisheries',
    ],
    correct: 2,
    explanation: 'Golden Revolution refers to the surge in horticulture (fruits, vegetables, flowers, spices) and honey output between 1991 and 2003.',
  },
  {
    id: 'mock-a7',
    section: 'A',
    marks: 1,
    unit: 7,
    type: 'MCQ',
    q: 'Under NCERT classification, a private-sector enterprise belongs to the Formal Sector only if it employs:',
    options: [
      '5 or more hired workers',
      '10 or more hired workers',
      '20 or more hired workers',
      '50 or more hired workers',
    ],
    correct: 1,
    explanation: 'All public sector enterprises and private establishments employing 10 or more hired workers constitute the formal sector.',
  },
  {
    id: 'mock-a8',
    section: 'A',
    marks: 1,
    unit: 7,
    type: 'AR',
    q: 'Assertion (A): Disguised unemployment is widely visible in urban IT offices.\nReason (R): In disguised unemployment, removing surplus workers does not reduce total output.\nChoose the correct option:',
    options: [
      'Both (A) and (R) are true, and (R) is the correct explanation of (A).',
      'Both (A) and (R) are true, but (R) is not the correct explanation of (A).',
      '(A) is true, but (R) is false.',
      '(A) is false, but (R) is true.',
    ],
    correct: 3,
    explanation: 'Assertion is false because disguised unemployment is predominantly found in rural family agriculture (not urban IT offices), whereas Reason is true.',
  },
  {
    id: 'mock-a9',
    section: 'A',
    marks: 1,
    unit: 7,
    type: 'MCQ',
    q: 'The Montreal Protocol (1987) is an international treaty specifically aimed at checking:',
    options: [
      'Acid rain from coal power plants',
      'Ozone layer depletion caused by CFCs',
      'Groundwater salinity in arid farms',
      'Marine plastic pollution',
    ],
    correct: 1,
    explanation: 'The Montreal Protocol bound signatory countries to phase out ozone-depleting substances like chlorofluorocarbons (CFCs).',
  },
  {
    id: 'mock-a10',
    section: 'A',
    marks: 1,
    unit: 8,
    type: 'MCQ',
    q: 'In China’s 1978 reforms, the system under which farmers sold fixed quotas at state prices and surplus output at market prices was called:',
    options: [
      'Great Leap Forward',
      'Dual Pricing',
      'Import Substitution',
      'Commune Collectivisation',
    ],
    correct: 1,
    explanation: 'Dual Pricing incentivised farmers and factories by letting them trade output above state quotas at free market prices.',
  },

  // Section B: 2 x 3 Marks = 6 Marks
  {
    id: 'mock-b1',
    section: 'B',
    marks: 3,
    unit: 6,
    type: 'Subjective',
    q: 'Distinguish between "Green Revolution" and "Land Reforms" in India’s post-independence agricultural development (1950–1990).',
    markingPoints: [
      'Land Reforms focused on equity & institutional structure (abolition of zamindars, land ceiling), whereas Green Revolution focused on technological productivity (HYV seeds, assured irrigation, fertilisers).',
      'Land Reforms aimed to remove exploitation of tillers and reduce land concentration; Green Revolution aimed at rapid growth in wheat & rice output and food self-sufficiency.',
      'Land Reforms succeeded strongly only in Kerala and West Bengal, while Green Revolution transformed Punjab, Haryana, and western UP first before spreading.',
    ],
  },
  {
    id: 'mock-b2',
    section: 'B',
    marks: 3,
    unit: 8,
    type: 'Subjective',
    q: 'Explain why "Liberty Indicators" are necessary alongside the Human Development Index (HDI) when comparing India and China.',
    markingPoints: [
      'HDI measures income (GNI per capita), education, and life expectancy—areas where China outranks India (0.758 vs 0.647 in 2017–19 NCERT data).',
      'However, HDI omits democratic participation in social/political decisions, constitutional rights, and judicial independence.',
      'Liberty Indicators capture these political freedoms and demonstrate India’s strength as a constitutional democracy.',
    ],
  },

  // Section C: 3 x 4 Marks = 12 Marks
  {
    id: 'mock-c1',
    section: 'C',
    marks: 4,
    unit: 7,
    type: 'Subjective',
    q: 'Explain any four sources of Human Capital Formation in India.',
    markingPoints: [
      'Expenditure on Education: Enhances technical skill, rational thinking, and future earning capacity.',
      'Expenditure on Health: Preventive/curative medicine and clean sanitation keep labour supply healthy and productive.',
      'On-the-job Training: Raises firm-specific efficiency without losing active production time.',
      'Migration & Information: Migration helps workers move to higher-paying jobs; spending on labour/education information leads to better career choices.',
    ],
  },
  {
    id: 'mock-c2',
    section: 'C',
    marks: 4,
    unit: 7,
    type: 'Subjective',
    q: 'What is meant by "Informalisation of the Workforce"? State three major drawbacks faced by informal sector workers in India.',
    markingPoints: [
      'Meaning: Rising proportion of total workforce employed in enterprises with fewer than 10 hired workers without regular social security (over 90% of Indian workers).',
      'Drawback 1: Absence of social security benefits like PF, pension, gratuity, or health insurance.',
      'Drawback 2: Lack of job security, written contracts, and paid leave during illness.',
      'Drawback 3: Low, irregular earnings and weak legal/union protection.',
    ],
  },
  {
    id: 'mock-c3',
    section: 'C',
    marks: 4,
    unit: 6,
    type: 'Subjective',
    q: 'Briefly evaluate the impact of Economic Reforms (1991) on Indian Agriculture and Industry.',
    markingPoints: [
      'Agriculture (Slowdown): Public investment in irrigation, rural roads, and power fell; removal of fertiliser subsidies raised costs for small farmers; global tariff cuts exposed farmers to price swings.',
      'Industry (Mixed Impact): Cheaper imports hurt domestic manufacturers lacking technology; infrastructural gaps remained; however, competitive Indian firms and IT/services expanded strongly.',
    ],
  },

  // Section D: 2 x 6 Marks = 12 Marks
  {
    id: 'mock-d1',
    section: 'D',
    marks: 6,
    unit: 7,
    type: 'Subjective',
    q: '(a) Explain the concepts of "Carrying Capacity" and "Absorptive Capacity" in the context of environmental crisis. (3 marks)\n(b) Suggest and explain three practical strategies for achieving Sustainable Development in India. (3 marks)',
    markingPoints: [
      'Carrying Capacity (1.5m): Resource extraction must remain below regeneration rate AND waste generation must stay within nature’s assimilating capacity; exceeding it causes environmental crisis.',
      'Absorptive Capacity (1.5m): The ability of the environment to absorb degradation without permanent ecological breakdown.',
      'Strategy 1 (1m): Use of non-conventional energy sources like solar and wind power to replace polluting thermal coal plants.',
      'Strategy 2 (1m): Cleaner fuels such as LPG/Gobar gas in rural kitchens (checking deforestation/indoor smoke) and CNG in urban public transport.',
      'Strategy 3 (1m): Biocomposting, biopest control (neem pesticides), mini-hydel plants in hills, or traditional eco-friendly knowledge.',
    ],
  },
  {
    id: 'mock-d2',
    section: 'D',
    marks: 6,
    unit: 7,
    type: 'Subjective',
    q: '(a) Explain four government measures introduced to improve Agricultural Marketing in India. (4 marks)\n(b) Give two examples of Alternative Marketing Channels developed by farmers directly. (2 marks)',
    markingPoints: [
      'Regulated Markets (1m): Fair weighing, transparent auctions, and protection from middlemen malpractices.',
      'Physical Infrastructure (1m): Rural roads, railways, warehouses, godowns, and cold storages to prevent distress sales.',
      'Cooperative Marketing (1m): Farmer collectives (like Amul in Gujarat) raising bargaining power and fair prices.',
      'Policy Instruments (1m): Minimum Support Price (MSP), FCI Buffer Stocks, and Public Distribution System (PDS).',
      'Alternative Channels (2m): Direct farmer-to-consumer markets such as Apni Mandi (Punjab/Haryana/Rajasthan), Rythu Bazaar (Andhra Pradesh/Telangana), Uzhavar Sandies (Tamil Nadu), or Hadapsar Mandi (Pune).',
    ],
  },
];
