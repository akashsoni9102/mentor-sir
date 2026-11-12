// Starter UPSC syllabus map and reference-book list. Each student gets their own copy the first time
// they open the planner; after that, progress is stored with their planner data.

export const SEED_SYLLABUS = [
  {
    id: 'syl_pol_01',
    category: 'prelims_gs',
    categoryLabel: 'Prelims GS Paper I',
    paperName: 'General Studies I',
    subject: 'Indian Polity & Constitution',
    title: 'Preamble, Fundamental Rights & DPSP',
    subtopics: [
      'Salient features of Constitution & Preamble philosophy',
      'Fundamental Rights (Articles 12-35) & judicial interpretations',
      'Directive Principles of State Policy & Fundamental Duties',
      'Basic Structure Doctrine (Kesavananda Bharati to Minerva Mills)'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'critical',
    resourceIds: ['res_laxmikanth_01']
  },
  {
    id: 'syl_pol_02',
    category: 'prelims_gs',
    categoryLabel: 'Prelims GS Paper I',
    paperName: 'General Studies I',
    subject: 'Indian Polity & Constitution',
    title: 'Union & State Executive & Parliament',
    subtopics: [
      'President, Governor & ordinance making powers',
      'Parliamentary procedures, motions, bills & committee system',
      'Supreme Court & High Court jurisdiction, judicial review',
      'Emergency provisions (Arts 352, 356, 360)'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'critical',
    resourceIds: ['res_laxmikanth_01']
  },
  {
    id: 'syl_hist_01',
    category: 'prelims_gs',
    categoryLabel: 'Prelims GS Paper I',
    paperName: 'General Studies I',
    subject: 'Modern Indian History',
    title: 'Freedom Struggle (1857 to 1919)',
    subtopics: [
      'Revolt of 1857 causes, character and consequences',
      'Socio-Religious Reform Movements (Brahmo, Arya, Ramakrishna)',
      'Early Nationalists vs Assertive Militants',
      'Swadeshi Movement, Surat Split & Morley-Minto Reforms 1909'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'high',
    resourceIds: ['res_spectrum_02']
  },
  {
    id: 'syl_hist_02',
    category: 'prelims_gs',
    categoryLabel: 'Prelims GS Paper I',
    paperName: 'General Studies I',
    subject: 'Modern Indian History',
    title: 'Gandhian Era & Road to Independence (1919-1947)',
    subtopics: [
      'Non-Cooperation, Khilafat & Civil Disobedience Movement',
      'Round Table Conferences & Government of India Act 1935',
      'Quit India Movement & INA Trials',
      'Cabinet Mission, Mountbatten Plan & Partition'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'critical',
    resourceIds: ['res_spectrum_02']
  },
  {
    id: 'syl_eco_01',
    category: 'mains_gs3',
    categoryLabel: 'Mains GS Paper III',
    paperName: 'General Studies III',
    subject: 'Indian Economy & Macroeconomics',
    title: 'Monetary Policy, Inflation & Fiscal Policy',
    subtopics: [
      'RBI Monetary Policy Framework & repo/reverse repo transmission',
      'Headline vs Core Inflation (CPI vs WPI dynamics)',
      'Fiscal Deficit, FRBM Act & Capital Expenditure quality',
      'Banking NPAs, Insolvency and Bankruptcy Code (IBC)'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'critical',
    resourceIds: ['res_ramesh_03']
  },
  {
    id: 'syl_eco_02',
    category: 'mains_gs3',
    categoryLabel: 'Mains GS Paper III',
    paperName: 'General Studies III',
    subject: 'Indian Economy & Agriculture',
    title: 'Agricultural Subsidies, MSP & Supply Chains',
    subtopics: [
      'Minimum Support Price (MSP) calculation (A2+FL vs C2)',
      'Direct Benefit Transfers in fertilizer and power subsidies',
      'Food processing industries & post-harvest management',
      'Public Distribution System (PDS) reforms'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'high',
    resourceIds: ['res_ramesh_03']
  },
  {
    id: 'syl_env_01',
    category: 'prelims_gs',
    categoryLabel: 'Prelims GS Paper I',
    paperName: 'General Studies I',
    subject: 'Environment & Ecology',
    title: 'Biodiversity, Protected Areas & Climate Treaties',
    subtopics: [
      'IUCN Red List categories & key scheduled fauna of India',
      'National Parks, Wildlife Sanctuaries & Biosphere Reserves map',
      'UNFCCC COP resolutions, Paris Agreement NDC targets',
      'Renewable energy integration & carbon credit trading'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'critical',
    resourceIds: ['res_shankar_04']
  },
  {
    id: 'syl_eth_01',
    category: 'mains_gs4',
    categoryLabel: 'Mains GS Paper IV',
    paperName: 'General Studies IV (Ethics)',
    subject: 'Ethics, Integrity & Aptitude',
    title: 'Human Values, Attitude & Civil Service Values',
    subtopics: [
      'Role of family, society and educational institutions in values',
      'Foundational values for Civil Service (integrity, impartiality, empathy)',
      'Emotional intelligence: concepts and administrative application',
      'Case study approaches: identifying stakeholders and moral dilemmas'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'high',
    resourceIds: ['res_subba_rao_05']
  },
  {
    id: 'syl_psir_01',
    category: 'optional_subject',
    categoryLabel: 'Optional (PSIR)',
    paperName: 'PSIR Paper I',
    subject: 'Western Political Thought',
    title: 'Plato, Aristotle, Machiavelli & Hobbes',
    subtopics: [
      'Plato: Theory of Ideas, Justice, Philosopher King & Communism',
      'Aristotle: Theory of State, Citizenship, Justice & Revolution',
      'Machiavelli: Secularization of politics & Prince statecraft',
      'Hobbes: Leviathan, Social Contract, Sovereignty & Individualism'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'critical',
    resourceIds: ['res_gauba_06']
  },
  {
    id: 'syl_csat_01',
    category: 'csat',
    categoryLabel: 'CSAT Paper II',
    paperName: 'Civil Services Aptitude Test',
    subject: 'CSAT Comprehension & Reasoning',
    title: 'Logical Deduction & Critical Comprehension',
    subtopics: [
      'Implicit assumptions & central theme identification',
      'Syllogisms, seating arrangements & blood relations',
      'Data interpretation & basic numeracy benchmarks'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'medium',
    resourceIds: []
  },
  {
    id: 'syl_csat_02',
    category: 'csat',
    categoryLabel: 'CSAT Paper II',
    paperName: 'Civil Services Aptitude Test',
    subject: 'Quantitative Aptitude',
    title: 'Number Systems, Percentages & Permutations',
    subtopics: [
      'Divisibility rules, unit digit patterns & remainders',
      'Ratios, mixtures, work and time efficiency',
      'Permutations, combinations & basic probability'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'high',
    resourceIds: []
  },
  {
    id: 'syl_gs1_art_01',
    category: 'mains_gs1',
    categoryLabel: 'Mains GS Paper I',
    paperName: 'General Studies I',
    subject: 'Indian Heritage & Culture',
    title: 'Visual Arts, Temple Architecture & Performing Traditions',
    subtopics: [
      'Nagara, Dravida & Vesara temple architecture styles',
      'Mauryan & post-Mauryan sculptural traditions',
      'Classical dances, musical gharanas & UNESCO intangible heritage',
      'Bhakti & Sufi literature socio-cultural impact'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'high',
    resourceIds: []
  },
  {
    id: 'syl_gs1_soc_01',
    category: 'mains_gs1',
    categoryLabel: 'Mains GS Paper I',
    paperName: 'General Studies I',
    subject: 'Indian Society & Demographics',
    title: 'Diversity, Communalism, Regionalism & Secularism',
    subtopics: [
      'Salient features of Indian society & caste-class transitions',
      'Women’s organizations & patriarchal structures',
      'Poverty, developmental issues & urbanization challenges',
      'Effects of globalization on social fabric and culture'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'medium',
    resourceIds: []
  },
  {
    id: 'syl_gs1_geo_01',
    category: 'mains_gs1',
    categoryLabel: 'Mains GS Paper I',
    paperName: 'General Studies I',
    subject: 'Physical & Human Geography',
    title: 'Geomorphology, Monsoon Dynamics & Natural Resources',
    subtopics: [
      'Plate tectonics, earthquakes, volcanism & tsunami genesis',
      'Indian Monsoon mechanism, El Niño/La Niña & IOD cycles',
      'Distribution of primary mineral & energy resources globally',
      'Locational factors of iron-steel and agro-based industries'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'critical',
    resourceIds: []
  },
  {
    id: 'syl_gs2_gov_01',
    category: 'mains_gs2',
    categoryLabel: 'Mains GS Paper II',
    paperName: 'General Studies II',
    subject: 'Governance & Federal Architecture',
    title: 'Constitutional Comparison, Federal Friction & Statutory Bodies',
    subtopics: [
      'Comparison of Indian constitutional scheme with UK, US & France',
      'Fiscal federalism & 15th Finance Commission recommendations',
      'Role of Election Commission, CAG, UPSC & NHRC statutory powers',
      'Citizen’s Charter, RTI implementation & e-Governance initiatives'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'critical',
    resourceIds: []
  },
  {
    id: 'syl_gs2_ir_01',
    category: 'mains_gs2',
    categoryLabel: 'Mains GS Paper II',
    paperName: 'General Studies II',
    subject: 'International Relations',
    title: 'Neighborhood First, Indo-Pacific & Multilateral Groupings',
    subtopics: [
      'India-China border disputes & trade deficit containment',
      'Quad, I2U2, BRICS & G20 presidency outcomes',
      'UNSC reform advocacy & Global South leadership strategy',
      'Indian diaspora influence on bilateral engagements'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'high',
    resourceIds: []
  },
  {
    id: 'syl_gs2_soc_01',
    category: 'mains_gs2',
    categoryLabel: 'Mains GS Paper II',
    paperName: 'General Studies II',
    subject: 'Social Justice & Welfare',
    title: 'Vulnerable Sections, Health, Education & Hunger Indices',
    subtopics: [
      'Welfare schemes for SC/ST/OBC and minorities performance audit',
      'National Health Mission & Out-of-pocket health expenditure',
      'National Education Policy 2020 rollout & foundational literacy',
      'Global Hunger Index methodology & food security interventions'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'medium',
    resourceIds: []
  },
  {
    id: 'syl_gs3_sec_01',
    category: 'mains_gs3',
    categoryLabel: 'Mains GS Paper III',
    paperName: 'General Studies III',
    subject: 'Internal Security & Cyber Defense',
    title: 'Border Management, Cyber Warfare & Counter-Terrorism',
    subtopics: [
      'Cross-border infiltration & coastal security grid architecture',
      'Cyber warfare threats, critical infrastructure & CERT-In mandate',
      'Left Wing Extremism (LWE) surrender policies & development push',
      'Money laundering prevention & FATF grey-listing compliance'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'high',
    resourceIds: []
  },
  {
    id: 'syl_gs3_agri_01',
    category: 'mains_gs3',
    categoryLabel: 'Mains GS Paper III',
    paperName: 'General Studies III',
    subject: 'Agriculture & Food Processing',
    title: 'Cropping Patterns, MSP Economics & Supply Chain Logistics',
    subtopics: [
      'Minimum Support Price (MSP) formula & Swaminathan Commission recommendations',
      'Micro-irrigation & PM Krishi Sinchayee Yojana benchmarks',
      'Post-harvest losses, cold storage chain & Mega Food Parks',
      'Direct Benefit Transfer (DBT) vs fertilizer subsidy rationalization'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'critical',
    resourceIds: []
  },
  {
    id: 'syl_gs4_case_01',
    category: 'mains_gs4',
    categoryLabel: 'Mains GS Paper IV',
    paperName: 'General Studies IV (Ethics)',
    subject: 'Applied Ethics & Case Studies',
    title: 'Administrative Dilemmas, Probity & Conflict of Interest',
    subtopics: [
      'Whistleblower protection & loyalty to constitution vs seniors',
      'Bribery vs facilitation payments ethical boundary',
      'Disaster relief resource allocation moral frameworks',
      'Civil service neutrality in political transition scenarios'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'critical',
    resourceIds: []
  },
  {
    id: 'syl_ca_01',
    category: 'current_affairs',
    categoryLabel: 'Current Affairs & Editorials',
    paperName: 'Contemporary National Issues',
    subject: 'Current Affairs',
    title: 'Supreme Court Landmarks & National Governance Bills',
    subtopics: [
      'Recent Constitution Bench judgments & basic structure reviews',
      'New Criminal Laws (BNS, BNSS, BSA) transition analysis',
      'One Nation One Election committee recommendations',
      'Data Protection Act (DPDP) compliance rules'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'critical',
    resourceIds: []
  },
  {
    id: 'syl_ca_02',
    category: 'current_affairs',
    categoryLabel: 'Current Affairs & Editorials',
    paperName: 'Contemporary National Issues',
    subject: 'Economic Surveys & Reports',
    title: 'Union Budget Priorities, Economic Survey & NITI Aayog',
    subtopics: [
      'Fiscal consolidation trajectory & tax devolution indices',
      'PLI schemes evaluation across key manufacturing sectors',
      'Clean energy transition targets & Green Hydrogen Mission',
      'Multidimensional Poverty Index (MPI) state-wise trends'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'high',
    resourceIds: []
  },
  {
    id: 'syl_essay_01',
    category: 'essay',
    categoryLabel: 'Essay Paper',
    paperName: 'UPSC Essay (250 Marks)',
    subject: 'Essay Strategies & Philosophical Themes',
    title: 'Philosophical Quotes, Multi-dimensional Brainstorming & Structure',
    subtopics: [
      'PESTLE approach (Political, Economic, Social, Tech, Legal, Environmental)',
      'Handling abstract philosophical themes with concrete illustrations',
      'Introductions: Anecdote, historical analogy, or provocative question',
      'Balanced conclusion synthesis with optimistic visionary tone'
    ],
    status: 'not_started',
    revisionCount: 0,
    importanceWeight: 'high',
    resourceIds: []
  }
];

export const SEED_RESOURCES = [
  {
    id: 'res_laxmikanth_01',
    title: 'Indian Polity (7th Edition)',
    type: 'standard_book',
    subject: 'Polity & Constitution',
    authorOrSource: 'M. Laxmikanth (McGraw Hill)',
    editionOrYear: '2024 / 7th Edition',
    status: 'unread',
    totalChapters: 80,
    completedChapters: 0,
    topicsCovered: ['Preamble', 'Fundamental Rights', 'DPSP', 'Parliament', 'Judiciary', 'Constitutional Bodies'],
    notes: 'Reference manual for Prelims and Mains Polity foundations.'
  },
  {
    id: 'res_spectrum_02',
    title: 'A Brief History of Modern India',
    type: 'standard_book',
    subject: 'Modern Indian History',
    authorOrSource: 'Rajiv Ahir (Spectrum Publications)',
    editionOrYear: '2023 Revised',
    status: 'unread',
    totalChapters: 39,
    completedChapters: 0,
    topicsCovered: [
      'British Expansion',
      '1857 Revolt',
      'INC Sessions',
      'Gandhian Movements',
      'Governor Generals summary'
    ]
  },
  {
    id: 'res_ramesh_03',
    title: 'Indian Economy for Civil Services',
    type: 'standard_book',
    subject: 'Indian Economy',
    authorOrSource: 'Ramesh Singh (McGraw Hill)',
    editionOrYear: '16th Edition',
    status: 'unread',
    totalChapters: 22,
    completedChapters: 0,
    topicsCovered: ['National Income', 'Monetary Policy', 'Inflation', 'Agriculture', 'External Sector']
  },
  {
    id: 'res_shankar_04',
    title: 'Environment & Ecology Standard Manual',
    type: 'study_notes',
    subject: 'Environment & Ecology',
    authorOrSource: 'Standard CSE Curriculum',
    editionOrYear: 'Latest Edition',
    status: 'unread',
    totalChapters: 28,
    completedChapters: 0,
    topicsCovered: ['Ecosystem Functions', 'Biodiversity', 'Climate Change', 'Environmental Legislation']
  },
  {
    id: 'res_subba_rao_05',
    title: 'Ethics, Integrity and Aptitude',
    type: 'standard_book',
    subject: 'GS4 Ethics',
    authorOrSource: 'P.N. Roy Chowdhury & G. Subba Rao',
    editionOrYear: 'Access Publishing',
    status: 'unread',
    totalChapters: 14,
    completedChapters: 0,
    topicsCovered: ['Moral Thinkers', 'Civil Service Values', 'Corporate Governance', '100+ Case Studies']
  },
  {
    id: 'res_gauba_06',
    title: 'Western Political Thought',
    type: 'standard_book',
    subject: 'PSIR Optional',
    authorOrSource: 'O.P. Gauba',
    editionOrYear: 'National Publishing House',
    status: 'unread',
    totalChapters: 18,
    completedChapters: 0,
    topicsCovered: ['Plato', 'Aristotle', 'Machiavelli', 'Hobbes', 'Locke', 'Rousseau', 'Mill', 'Marx']
  },
  {
    id: 'res_hindu_current_07',
    title: 'National Current Affairs & Editorial Compendium',
    type: 'current_affairs',
    subject: 'Current Affairs',
    authorOrSource: 'National Daily & Analytical Digest',
    editionOrYear: '2026 Edition',
    status: 'unread',
    totalChapters: 12,
    completedChapters: 0,
    topicsCovered: [
      'International Relations',
      'Science & Tech breakthroughs',
      'Judicial verdicts',
      'Government schemes'
    ]
  }
];
