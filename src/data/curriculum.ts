export type GradeLevel = 9 | 10 | 11 | 12;

export type SubjectIconKey = 'history' | 'geography' | 'economics' | 'civics';

export interface CurriculumUnit {
  number: number;
  title: string;
  subtitle: string;
}

export interface CurriculumSubject {
  id: string;
  name: string;
  icon: SubjectIconKey;
  description: string;
  units: CurriculumUnit[];
}

export interface GradeCurriculum {
  grade: GradeLevel;
  label: string;
  summary: string;
  subjects: CurriculumSubject[];
}

export const GRADE_CURRICULA: Record<GradeLevel, GradeCurriculum> = {
  11: {
    grade: 11,
    label: 'Grade 11',
    summary: 'History, Geography, Economics',
    subjects: [
      {
        id: 'history',
        name: 'History',
        icon: 'history',
        description: 'Ethiopian Curriculum · Units 1–9',
        units: [
          {
            number: 1,
            title: 'History, Historiography, and Human Evolution',
            subtitle: 'History, Historiography & Evolution',
          },
          {
            number: 2,
            title: 'Major Spots of Ancient World Civilizations up to c. 500 A.D',
            subtitle: 'Ancient Civilizations & Classical Empires',
          },
          {
            number: 3,
            title: 'Peoples, States and Historical Processes in Ethiopia and the Horn to the End of the 13th Century',
            subtitle: 'Aksum, Zagwe & Early Horn States',
          },
          {
            number: 4,
            title: 'The Middle Ages and Early Modern World, c. 500 A.D–1789',
            subtitle: 'Medieval Europe, Islamic Golden Age & Renaissance',
          },
          {
            number: 5,
            title: 'Peoples and States of Africa to 1500',
            subtitle: 'African Kingdoms & Trans-Saharan Trade',
          },
          {
            number: 6,
            title: 'Africa and the Outside World: 1500–1880s',
            subtitle: 'Atlantic Slave Trade & Early Contacts',
          },
          {
            number: 7,
            title: 'States, Principalities, Population Movements and Interactions in Ethiopia (13th to Mid-16th Century)',
            subtitle: 'Solomonic Dynasty, Muslim Sultanates & Movements',
          },
          {
            number: 8,
            title: 'Political, Social and Economic Processes in Ethiopia, Mid-16th to Mid-19th Century',
            subtitle: 'Gondarine Period, Zemene Mesafint & Trade',
          },
          {
            number: 9,
            title: 'The Age of Revolutions, 1789 to 1815',
            subtitle: 'Industrial, American & French Revolutions',
          },
        ],
      },
      {
        id: 'geography',
        name: 'Geography',
        icon: 'geography',
        description: 'Ethiopian Curriculum · Units 1–8',
        units: [
          {
            number: 1,
            title: 'Formation of the Continents',
            subtitle: 'Continental Drift & Plate Tectonics',
          },
          {
            number: 2,
            title: 'Climate Classification and Climate Regions of Our World',
            subtitle: 'Köppen System & Global Biomes',
          },
          {
            number: 3,
            title: 'Natural Resources and Conflicts Over Resources',
            subtitle: 'Renewable Resources & Resource Governance',
          },
          {
            number: 4,
            title: 'Global Population Dynamics and Challenges',
            subtitle: 'Demographic Transition & Migration',
          },
          {
            number: 5,
            title: 'Geography and Economic Development',
            subtitle: 'Spatial Inequality & Global Trade Patterns',
          },
          {
            number: 6,
            title: 'Major Global Environmental Changes',
            subtitle: 'Climate Change, Desertification & Biodiversity',
          },
          {
            number: 7,
            title: 'Geographic Issues and Public Concerns',
            subtitle: 'Urbanization, Food Security & Hazards',
          },
          {
            number: 8,
            title: 'Geo-spatial Information and Data Processing',
            subtitle: 'GIS, Remote Sensing & Map Interpretation',
          },
        ],
      },
      {
        id: 'economics',
        name: 'Economics',
        icon: 'economics',
        description: 'Ethiopian Curriculum · Units 1–8',
        units: [
          {
            number: 1,
            title: 'Theory of Consumer Behavior and Demand',
            subtitle: 'Utility, Indifference Curves & Elasticity',
          },
          {
            number: 2,
            title: 'Market Structure and the Decision of Firms',
            subtitle: 'Perfect Competition, Monopoly & Oligopoly',
          },
          {
            number: 3,
            title: 'National Income Accounting',
            subtitle: 'GDP, GNP & Macroeconomic Circular Flow',
          },
          {
            number: 4,
            title: 'Consumption, Saving and Investment',
            subtitle: 'MPC, MPS & Multiplier Analysis',
          },
          {
            number: 5,
            title: 'Trade and Finance',
            subtitle: 'Comparative Advantage, Balance of Payments & FX',
          },
          {
            number: 6,
            title: 'Economic Development',
            subtitle: 'Growth Indicators, Poverty & Structural Change',
          },
          {
            number: 7,
            title: 'Main Sectors, Sectorial Policies and Strategies of Ethiopia',
            subtitle: 'Agriculture, Industry & Service Strategies',
          },
          {
            number: 8,
            title: 'Indigenous Knowledge and Institutions in Ethiopia',
            subtitle: 'Iddir, Equb, Debo & Community Economy',
          },
        ],
      },
    ],
  },
  9: {
    grade: 9,
    label: 'Grade 9',
    summary: 'History, Geography, Economics',
    subjects: [
      {
        id: 'history',
        name: 'History',
        icon: 'history',
        description: 'Ethiopian Curriculum · Units 1–6',
        units: [
          { number: 1, title: 'The Discipline of History and Human Evolution', subtitle: 'Sources, Dating & Early Humans' },
          { number: 2, title: 'Ancient World Civilizations up to c. 500 A.D', subtitle: 'Mesopotamia, Egypt & Mediterranean' },
          { number: 3, title: 'Peoples and States in Ethiopia and the Horn to 1270', subtitle: 'Punt, Daamat, Aksum & Zagwe' },
          { number: 4, title: 'The Middle Ages and Early Modern World', subtitle: 'Feudalism, Trade & Exploration' },
          { number: 5, title: 'Peoples and States of Africa to 1500', subtitle: 'West, East & Southern African Polities' },
          { number: 6, title: 'Ethiopia and the Horn from 1270 to Mid-16th Century', subtitle: 'Solomonic Kingdom & Regional Trade' },
        ],
      },
      {
        id: 'geography',
        name: 'Geography',
        icon: 'geography',
        description: 'Ethiopian Curriculum · Units 1–5',
        units: [
          { number: 1, title: 'Geological History and Topography of Ethiopia', subtitle: 'Landforms & Rift Valley' },
          { number: 2, title: 'Climate of Ethiopia', subtitle: 'Agro-Ecological Zones & Rainfall' },
          { number: 3, title: 'Natural Vegetation and Wildlife of Ethiopia', subtitle: 'Forests, Grasslands & Parks' },
          { number: 4, title: 'Population of Ethiopia', subtitle: 'Distribution, Growth & Settlement' },
          { number: 5, title: 'Economic Activities in Ethiopia', subtitle: 'Agriculture, Mining & Transport' },
        ],
      },
      {
        id: 'economics',
        name: 'Economics',
        icon: 'economics',
        description: 'Ethiopian Curriculum · Units 1–4',
        units: [
          { number: 1, title: 'Introducing Economics', subtitle: 'Scarcity, Choice & Opportunity Cost' },
          { number: 2, title: 'Basic Economic Problems and Systems', subtitle: 'Command, Market & Mixed Economies' },
          { number: 3, title: 'Demand, Supply and Price Determination', subtitle: 'Market Equilibrium Basics' },
          { number: 4, title: 'Money and Banking Fundamentals', subtitle: 'Functions of Money & Savings' },
        ],
      },
    ],
  },
  10: {
    grade: 10,
    label: 'Grade 10',
    summary: 'History, Geography, Economics',
    subjects: [
      {
        id: 'history',
        name: 'History',
        icon: 'history',
        description: 'Ethiopian Curriculum · Units 1–6',
        units: [
          { number: 1, title: 'Development of Capitalism and Nationalism (1815–1914)', subtitle: 'Industrialization & Unification' },
          { number: 2, title: 'Africa and the Colonial Experience (1880s–1960s)', subtitle: 'Scramble for Africa & Resistance' },
          { number: 3, title: 'Social, Economic and Political Developments in Ethiopia (Mid-19th C to 1941)', subtitle: 'Adwa, Modernization & Resistance' },
          { number: 4, title: 'Society and Politics in the Age of World Wars (1914–1945)', subtitle: 'WWI, Interwar & WWII' },
          { number: 5, title: 'Global and Regional Developments Since 1945', subtitle: 'Cold War & Decolonization' },
          { number: 6, title: 'Ethiopia: Internal Developments and External Influences (1941–1991)', subtitle: 'Post-Liberation Reforms & Revolution' },
        ],
      },
      {
        id: 'geography',
        name: 'Geography',
        icon: 'geography',
        description: 'Ethiopian Curriculum · Units 1–5',
        units: [
          { number: 1, title: 'Landforms of Africa', subtitle: 'Plateaus, Basins & Drainage' },
          { number: 2, title: 'Climate of Africa', subtitle: 'Controls & Climatic Regions' },
          { number: 3, title: 'Natural Resource Base of Africa', subtitle: 'Soils, Water & Mineral Wealth' },
          { number: 4, title: 'Population of Africa', subtitle: 'Urbanization & Demographic Trends' },
          { number: 5, title: 'Major Economic and Cultural Activities of Africa', subtitle: 'Regional Integration & Trade' },
        ],
      },
      {
        id: 'economics',
        name: 'Economics',
        icon: 'economics',
        description: 'Ethiopian Curriculum · Units 1–5',
        units: [
          { number: 1, title: 'Theory of Consumer Demand and Supply', subtitle: 'Elasticity & Market Equilibrium' },
          { number: 2, title: 'Production and Cost Analysis', subtitle: 'Short-Run & Long-Run Costs' },
          { number: 3, title: 'Introduction to Macroeconomics', subtitle: 'Inflation, Unemployment & Output' },
          { number: 4, title: 'Money, Monetary Policy and Fiscal Policy', subtitle: 'Central Banking & Taxation' },
          { number: 5, title: 'Innovation and Entrepreneurship in Ethiopia', subtitle: 'SMEs & Local Value Creation' },
        ],
      },
    ],
  },
  12: {
    grade: 12,
    label: 'Grade 12',
    summary: 'History, Geography, Economics',
    subjects: [
      {
        id: 'history',
        name: 'History',
        icon: 'history',
        description: 'Ethiopian Curriculum · Units 1–6',
        units: [
          { number: 1, title: 'Development of Capitalism and Colonialism', subtitle: 'Imperialism & Global Markets' },
          { number: 2, title: 'Modern Ethiopian History (1855–1991)', subtitle: 'State Formation & Constitutional Era' },
          { number: 3, title: 'The Cold War and Post-War World Order', subtitle: 'Superpower Rivalry & Non-Alignment' },
          { number: 4, title: 'Pan-Africanism and Independent Africa', subtitle: 'OAU, AU & Nation Building' },
          { number: 5, title: 'Contemporary Ethiopia and the Horn (1991–Present)', subtitle: 'Federalism & Regional Cooperation' },
          { number: 6, title: 'Indigenous Knowledge Systems and Heritage', subtitle: 'Ethiopian Tangible & Intangible Heritage' },
        ],
      },
      {
        id: 'geography',
        name: 'Geography',
        icon: 'geography',
        description: 'Ethiopian Curriculum · Units 1–5',
        units: [
          { number: 1, title: 'Major Geological Processes Associated with Plate Tectonics', subtitle: 'Earthquakes, Volcanism & Folding' },
          { number: 2, title: 'Climate Change and Sustainable Development', subtitle: 'Mitigation & Adaptation Strategies' },
          { number: 3, title: 'Management of Conflict Over Natural Resources', subtitle: 'Transboundary Water & Land Governance' },
          { number: 4, title: 'Population Policies and Urban Planning', subtitle: 'Sustainable Cities & Demographics' },
          { number: 5, title: 'Challenges of Economic Development & Geographical Research', subtitle: 'Fieldwork & Spatial Modeling' },
        ],
      },
      {
        id: 'economics',
        name: 'Economics',
        icon: 'economics',
        description: 'Ethiopian Curriculum · Units 1–5',
        units: [
          { number: 1, title: 'Macroeconomic Schools of Thought', subtitle: 'Classical, Keynesian & Monetarist Views' },
          { number: 2, title: 'Aggregate Demand and Aggregate Supply', subtitle: 'Macro Equilibrium & Shocks' },
          { number: 3, title: 'Market Failure and Public Goods', subtitle: 'Externalities & Government Intervention' },
          { number: 4, title: 'Macroeconomic Policy Instruments', subtitle: 'Fiscal, Monetary & Income Policies' },
          { number: 5, title: 'Tax Theory and Practice in Ethiopia', subtitle: 'Direct & Indirect Taxation' },
        ],
      },
    ],
  },
};

export function getGradeCurriculum(grade: GradeLevel): GradeCurriculum {
  return GRADE_CURRICULA[grade] ?? GRADE_CURRICULA[11];
}

export function getSubjectById(grade: GradeLevel, subjectId: string): CurriculumSubject | undefined {
  return getGradeCurriculum(grade).subjects.find((s) => s.id === subjectId);
}

export function getUnitByNumber(
  grade: GradeLevel,
  subjectId: string,
  unitNumber: number,
): CurriculumUnit | undefined {
  return getSubjectById(grade, subjectId)?.units.find((u) => u.number === unitNumber);
}
