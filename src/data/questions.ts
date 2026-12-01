export type Category =
  | 'Islands & Peninsulas'
  | 'Lakes, Seas, Oceans & Canals'
  | 'Rivers & Straits'
  | 'Mountains & Deserts'
  | 'Countries, Territories & Regions'
  | 'Cities'
  | 'Landmarks, Natural Wonders & Parks';

export const CATEGORIES: Category[] = [
  'Islands & Peninsulas',
  'Lakes, Seas, Oceans & Canals',
  'Rivers & Straits',
  'Mountains & Deserts',
  'Countries, Territories & Regions',
  'Cities',
  'Landmarks, Natural Wonders & Parks',
];

export interface AnswerField {
  id: string;
  label: string;
  accepted: string[];
  keywordSets?: string[][];
  unorderedGroup?: string;
}

export interface GeographyQuestion {
  id: number;
  category: Category;
  prompt: string;
  answerKey: string;
  fields: AnswerField[];
}

export const QUESTIONS: GeographyQuestion[] = [
  // Islands & Peninsulas (1–18)
  {
    id: 1,
    category: 'Islands & Peninsulas',
    prompt: 'What is the largest island on Earth, and what is its capital?',
    answerKey: 'Greenland (Kalaallit Nunaat); Nuuk',
    fields: [
      {
        id: 'island',
        label: 'Largest island',
        accepted: ['Greenland', 'Kalaallit Nunaat', 'Greenland (Kalaallit Nunaat)'],
      },
      {
        id: 'capital',
        label: 'Capital',
        accepted: ['Nuuk'],
      },
    ],
  },
  {
    id: 2,
    category: 'Islands & Peninsulas',
    prompt: 'Which three countries make up the Iberian Peninsula?',
    answerKey: 'Portugal, Spain, and southern France',
    fields: [
      {
        id: 'c1',
        label: 'Country 1',
        accepted: ['Portugal'],
        unorderedGroup: 'iberian',
      },
      {
        id: 'c2',
        label: 'Country 2',
        accepted: ['Spain'],
        unorderedGroup: 'iberian',
      },
      {
        id: 'c3',
        label: 'Country 3',
        accepted: ['Southern France', 'France'],
        unorderedGroup: 'iberian',
      },
    ],
  },
  {
    id: 3,
    category: 'Islands & Peninsulas',
    prompt: 'What strait separates the two main islands of New Zealand (Aotearoa), and what are two of its major cities?',
    answerKey: 'Cook Strait; Auckland and Christchurch',
    fields: [
      {
        id: 'strait',
        label: 'Separating strait',
        accepted: ['Cook Strait', 'Cook'],
      },
      {
        id: 'city1',
        label: 'Major city 1',
        accepted: ['Auckland'],
        unorderedGroup: 'nz-cities',
      },
      {
        id: 'city2',
        label: 'Major city 2',
        accepted: ['Christchurch'],
        unorderedGroup: 'nz-cities',
      },
    ],
  },
  {
    id: 4,
    category: 'Islands & Peninsulas',
    prompt: 'What is the largest African island, what channel separates it from the mainland, and what is its capital?',
    answerKey: 'Madagascar; Mozambique Channel; Antananarivo',
    fields: [
      {
        id: 'island',
        label: 'Largest island',
        accepted: ['Madagascar'],
      },
      {
        id: 'channel',
        label: 'Separating channel',
        accepted: ['Mozambique Channel', 'Mozambique'],
      },
      {
        id: 'capital',
        label: 'Capital',
        accepted: ['Antananarivo'],
      },
    ],
  },
  {
    id: 5,
    category: 'Islands & Peninsulas',
    prompt: 'Where is the Sinai Peninsula located, and what biblical event occurred there according to the guide?',
    answerKey: 'Eastern Egypt; God gave Moses the Ten Commandments',
    fields: [
      {
        id: 'location',
        label: 'Location',
        accepted: ['Eastern Egypt', 'Egypt'],
      },
      {
        id: 'event',
        label: 'Biblical event',
        accepted: [
          'God gave Moses the Ten Commandments',
          'Ten Commandments',
          'Moses received the Ten Commandments',
        ],
        keywordSets: [
          ['ten', 'commandment'],
          ['moses', 'commandment'],
        ],
      },
    ],
  },
  {
    id: 6,
    category: 'Islands & Peninsulas',
    prompt: 'Which island is the largest and most populous in Japan?',
    answerKey: 'Honshu',
    fields: [{ id: 'answer', label: 'Island', accepted: ['Honshu'] }],
  },
  {
    id: 7,
    category: 'Islands & Peninsulas',
    prompt: 'What is the northernmost main island of Japan, and what is its capital and largest city?',
    answerKey: 'Hokkaido; Sapporo',
    fields: [
      { id: 'island', label: 'Northernmost island', accepted: ['Hokkaido'] },
      { id: 'city', label: 'Capital & largest city', accepted: ['Sapporo'] },
    ],
  },
  {
    id: 8,
    category: 'Islands & Peninsulas',
    prompt: 'Where are the Galápagos Islands located, which country controls them, and which scientist famously observed finches there?',
    answerKey: 'Pacific Ocean; Ecuador; Charles Darwin',
    fields: [
      {
        id: 'location',
        label: 'Ocean / Location',
        accepted: ['Pacific Ocean', 'Pacific'],
      },
      { id: 'country', label: 'Country', accepted: ['Ecuador'] },
      {
        id: 'scientist',
        label: 'Scientist',
        accepted: ['Charles Darwin', 'Darwin'],
      },
    ],
  },
  {
    id: 9,
    category: 'Islands & Peninsulas',
    prompt: 'Which Chilean island, home to the Rapa Nui people, is famous for its Moai stone head statues?',
    answerKey: 'Easter Island (spelled "Eastern Island" in the guide)',
    fields: [
      {
        id: 'answer',
        label: 'Chilean island',
        accepted: ['Easter Island', 'Eastern Island', 'Rapa Nui'],
      },
    ],
  },
  {
    id: 10,
    category: 'Islands & Peninsulas',
    prompt: 'What island nation off the coast of India was once known as Ceylon?',
    answerKey: 'Sri Lanka',
    fields: [{ id: 'answer', label: 'Island nation', accepted: ['Sri Lanka'] }],
  },
  {
    id: 11,
    category: 'Islands & Peninsulas',
    prompt: 'Which island is divided between the Republic of Ireland and Northern Ireland and includes Belfast and Dublin?',
    answerKey: 'Ireland',
    fields: [{ id: 'answer', label: 'Island', accepted: ['Ireland'] }],
  },
  {
    id: 12,
    category: 'Islands & Peninsulas',
    prompt: 'What is the largest Greek island, home to the Minoan palace of Knossos?',
    answerKey: 'Crete',
    fields: [{ id: 'answer', label: 'Greek island', accepted: ['Crete'] }],
  },
  {
    id: 13,
    category: 'Islands & Peninsulas',
    prompt: 'Which Indonesian island is the most populous island in the world and famous for its coffee?',
    answerKey: 'Java',
    fields: [{ id: 'answer', label: 'Indonesian island', accepted: ['Java'] }],
  },
  {
    id: 14,
    category: 'Islands & Peninsulas',
    prompt: 'Which Caribbean island contains both Haiti and the Dominican Republic?',
    answerKey: 'Hispaniola',
    fields: [{ id: 'answer', label: 'Caribbean island', accepted: ['Hispaniola'] }],
  },
  {
    id: 15,
    category: 'Islands & Peninsulas',
    prompt: 'Which island is divided between the Indonesian province of West Papua and Papua New Guinea?',
    answerKey: 'New Guinea',
    fields: [{ id: 'answer', label: 'Island', accepted: ['New Guinea'] }],
  },
  {
    id: 16,
    category: 'Islands & Peninsulas',
    prompt: 'Which Southeast Asian country consists of over 7,600 islands and has its capital at Manila?',
    answerKey: 'The Philippines',
    fields: [
      {
        id: 'answer',
        label: 'Country',
        accepted: ['The Philippines', 'Philippines'],
      },
    ],
  },
  {
    id: 17,
    category: 'Islands & Peninsulas',
    prompt: 'Which autonomous region of Spain is located off the coast of Morocco?',
    answerKey: 'Canary Islands',
    fields: [
      {
        id: 'answer',
        label: 'Autonomous region',
        accepted: ['Canary Islands', 'The Canary Islands', 'Canaries'],
      },
    ],
  },
  {
    id: 18,
    category: 'Islands & Peninsulas',
    prompt: 'What is the second-largest Hawaiian island, named after a Polynesian trickster and demigod?',
    answerKey: 'Maui',
    fields: [{ id: 'answer', label: 'Hawaiian island', accepted: ['Maui'] }],
  },

  // Lakes, Seas, Oceans & Canals (19–29)
  {
    id: 19,
    category: 'Lakes, Seas, Oceans & Canals',
    prompt: 'What is the deepest and oldest lake in the world?',
    answerKey: 'Lake Baikal',
    fields: [
      { id: 'answer', label: 'Lake', accepted: ['Lake Baikal', 'Baikal'] },
    ],
  },
  {
    id: 20,
    category: 'Lakes, Seas, Oceans & Canals',
    prompt: 'Which lake near St. Petersburg, Russia, is the largest freshwater lake in Europe?',
    answerKey: 'Lake Ladoga',
    fields: [
      { id: 'answer', label: 'Lake', accepted: ['Lake Ladoga', 'Ladoga'] },
    ],
  },
  {
    id: 21,
    category: 'Lakes, Seas, Oceans & Canals',
    prompt: 'Which body of water separates the Arabian Peninsula from Africa and connects to the Mediterranean Sea via the Suez Canal?',
    answerKey: 'Red Sea',
    fields: [
      { id: 'answer', label: 'Body of water', accepted: ['Red Sea', 'The Red Sea'] },
    ],
  },
  {
    id: 22,
    category: 'Lakes, Seas, Oceans & Canals',
    prompt: 'What is the largest lake in Africa and the primary source of the White Nile?',
    answerKey: 'Lake Victoria',
    fields: [
      { id: 'answer', label: 'Lake', accepted: ['Lake Victoria', 'Victoria'] },
    ],
  },
  {
    id: 23,
    category: 'Lakes, Seas, Oceans & Canals',
    prompt: 'Which lake in the Andes Mountains on the border of Bolivia and Peru is the highest navigable lake in the world?',
    answerKey: 'Lake Titicaca',
    fields: [
      { id: 'answer', label: 'Lake', accepted: ['Lake Titicaca', 'Titicaca'] },
    ],
  },
  {
    id: 24,
    category: 'Lakes, Seas, Oceans & Canals',
    prompt: 'Which hypersaline lake between Jordan and Israel has the lowest land elevation on Earth?',
    answerKey: 'Dead Sea',
    fields: [
      { id: 'answer', label: 'Lake', accepted: ['Dead Sea', 'The Dead Sea'] },
    ],
  },
  {
    id: 25,
    category: 'Lakes, Seas, Oceans & Canals',
    prompt: 'Which body of water separates Iran from the Arabian Peninsula and links to the Indian Ocean via the Strait of Hormuz?',
    answerKey: 'Persian Gulf',
    fields: [
      {
        id: 'answer',
        label: 'Body of water',
        accepted: ['Persian Gulf', 'The Persian Gulf'],
      },
    ],
  },
  {
    id: 26,
    category: 'Lakes, Seas, Oceans & Canals',
    prompt: 'Which ocean is the smallest, shallowest, and mostly covered by ice sheets?',
    answerKey: 'Arctic Ocean',
    fields: [
      {
        id: 'answer',
        label: 'Ocean',
        accepted: ['Arctic Ocean', 'Arctic', 'The Arctic Ocean'],
      },
    ],
  },
  {
    id: 27,
    category: 'Lakes, Seas, Oceans & Canals',
    prompt: 'Which sea is surrounded by Scandinavia, Poland, and the Baltic States (Estonia, Latvia, and Lithuania)?',
    answerKey: 'Baltic Sea',
    fields: [
      { id: 'answer', label: 'Sea', accepted: ['Baltic Sea', 'Baltic', 'The Baltic Sea'] },
    ],
  },
  {
    id: 28,
    category: 'Lakes, Seas, Oceans & Canals',
    prompt: 'Which sea lies between Europe and Asia, flows through the Bosporus and Dardanelles into the Aegean Sea, and borders Odessa, Sochi, and Sevastopol?',
    answerKey: 'Black Sea',
    fields: [
      { id: 'answer', label: 'Sea', accepted: ['Black Sea', 'The Black Sea'] },
    ],
  },
  {
    id: 29,
    category: 'Lakes, Seas, Oceans & Canals',
    prompt: 'Which Great Lake connects to Lake Huron via the Straits of Mackinac and borders Chicago, Milwaukee, and Green Bay?',
    answerKey: 'Lake Michigan',
    fields: [
      { id: 'answer', label: 'Great Lake', accepted: ['Lake Michigan', 'Michigan'] },
    ],
  },

  // Rivers & Straits (30–43)
  {
    id: 30,
    category: 'Rivers & Straits',
    prompt: 'What is the longest river in Africa, and what are its two major tributaries?',
    answerKey: 'Nile River; White Nile and Blue Nile',
    fields: [
      {
        id: 'river',
        label: 'Longest river',
        accepted: ['Nile River', 'Nile', 'The Nile', 'River Nile'],
      },
      {
        id: 'trib1',
        label: 'Tributary 1',
        accepted: ['White Nile'],
        unorderedGroup: 'nile-tribs',
      },
      {
        id: 'trib2',
        label: 'Tributary 2',
        accepted: ['Blue Nile'],
        unorderedGroup: 'nile-tribs',
      },
    ],
  },
  {
    id: 31,
    category: 'Rivers & Straits',
    prompt: 'Which river is the longest in Europe and empties into the Caspian Sea?',
    answerKey: 'Volga River',
    fields: [
      { id: 'answer', label: 'River', accepted: ['Volga River', 'Volga', 'The Volga'] },
    ],
  },
  {
    id: 32,
    category: 'Rivers & Straits',
    prompt: 'Which river is the second-longest in Europe, flows through Vienna, Budapest, and Belgrade, and empties into the Black Sea?',
    answerKey: 'Danube River',
    fields: [
      { id: 'answer', label: 'River', accepted: ['Danube River', 'Danube', 'The Danube'] },
    ],
  },
  {
    id: 33,
    category: 'Rivers & Straits',
    prompt: 'Which canal connects the Atlantic and Pacific Oceans?',
    answerKey: 'Panama Canal',
    fields: [
      { id: 'answer', label: 'Canal', accepted: ['Panama Canal', 'The Panama Canal'] },
    ],
  },
  {
    id: 34,
    category: 'Rivers & Straits',
    prompt: 'Which canal links the Red Sea to the Mediterranean Sea?',
    answerKey: 'Suez Canal',
    fields: [
      { id: 'answer', label: 'Canal', accepted: ['Suez Canal', 'The Suez Canal'] },
    ],
  },
  {
    id: 35,
    category: 'Rivers & Straits',
    prompt: 'What is the second-largest river in Africa, once known as the Zaire?',
    answerKey: 'Congo River',
    fields: [
      { id: 'answer', label: 'River', accepted: ['Congo River', 'Congo', 'The Congo'] },
    ],
  },
  {
    id: 36,
    category: 'Rivers & Straits',
    prompt: 'Which northern Indian river is held sacred by Hindus and flows from the Himalayas into the Bay of Bengal?',
    answerKey: 'Ganges River',
    fields: [
      {
        id: 'answer',
        label: 'River',
        accepted: ['Ganges River', 'Ganges', 'The Ganges', 'Ganga'],
      },
    ],
  },
  {
    id: 37,
    category: 'Rivers & Straits',
    prompt: 'Which river forms the boundary between Thailand and Laos and flows through Vientiane and Phnom Penh?',
    answerKey: 'Mekong River',
    fields: [
      { id: 'answer', label: 'River', accepted: ['Mekong River', 'Mekong', 'The Mekong'] },
    ],
  },
  {
    id: 38,
    category: 'Rivers & Straits',
    prompt: 'What is the longest river in South America, and what is the name of its major blackwater tributary?',
    answerKey: 'Amazon River; Rio Negro',
    fields: [
      {
        id: 'river',
        label: 'Longest river',
        accepted: ['Amazon River', 'Amazon', 'The Amazon'],
      },
      {
        id: 'tributary',
        label: 'Blackwater tributary',
        accepted: ['Rio Negro', 'Negro'],
      },
    ],
  },
  {
    id: 39,
    category: 'Rivers & Straits',
    prompt: 'Which river forms the border between Germany and France and flows into the North Sea?',
    answerKey: 'Rhine River',
    fields: [
      { id: 'answer', label: 'River', accepted: ['Rhine River', 'Rhine', 'The Rhine'] },
    ],
  },
  {
    id: 40,
    category: 'Rivers & Straits',
    prompt: 'What is the second-longest river in China, originating in Qinghai and discharging into the Bohai Sea?',
    answerKey: 'Yellow River',
    fields: [
      {
        id: 'answer',
        label: 'River',
        accepted: ['Yellow River', 'The Yellow River', 'Huang He'],
      },
    ],
  },
  {
    id: 41,
    category: 'Rivers & Straits',
    prompt: 'What is the longest river in China, flowing past Lake Poyang and the Three Gorges Dam?',
    answerKey: 'Yangtze River',
    fields: [
      {
        id: 'answer',
        label: 'River',
        accepted: ['Yangtze River', 'Yangtze', 'The Yangtze', 'Chang Jiang'],
      },
    ],
  },
  {
    id: 42,
    category: 'Rivers & Straits',
    prompt: 'Which strait connects the Mediterranean Sea to the Atlantic Ocean?',
    answerKey: 'Strait of Gibraltar',
    fields: [
      {
        id: 'answer',
        label: 'Strait',
        accepted: ['Strait of Gibraltar', 'Gibraltar', 'Gibraltar Strait'],
      },
    ],
  },
  {
    id: 43,
    category: 'Rivers & Straits',
    prompt: 'Which famous cape is located near the southern tip of Africa?',
    answerKey: 'Cape of Good Hope',
    fields: [
      { id: 'answer', label: 'Cape', accepted: ['Cape of Good Hope'] },
    ],
  },

  // Mountains & Deserts (44–54)
  {
    id: 44,
    category: 'Mountains & Deserts',
    prompt: 'Which mountain range spans seven South American countries from Venezuela to Argentina?',
    answerKey: 'Andes Mountain Range',
    fields: [
      {
        id: 'answer',
        label: 'Mountain range',
        accepted: ['Andes Mountain Range', 'Andes Mountains', 'Andes', 'The Andes'],
      },
    ],
  },
  {
    id: 45,
    category: 'Mountains & Deserts',
    prompt: 'What is the largest mountain range in Europe, featuring peaks like Mont Blanc and the Matterhorn?',
    answerKey: 'The Alps',
    fields: [
      { id: 'answer', label: 'Mountain range', accepted: ['The Alps', 'Alps'] },
    ],
  },
  {
    id: 46,
    category: 'Mountains & Deserts',
    prompt: 'What is the highest point in Africa, located in Tanzania and known as Uhuru in Swahili?',
    answerKey: 'Mt. Kilimanjaro',
    fields: [
      {
        id: 'answer',
        label: 'Peak',
        accepted: ['Mt. Kilimanjaro', 'Mount Kilimanjaro', 'Mt Kilimanjaro', 'Kilimanjaro'],
      },
    ],
  },
  {
    id: 47,
    category: 'Mountains & Deserts',
    prompt: 'What is the highest point on Earth, located in the Himalayas on the Nepal–China border?',
    answerKey: 'Mount Everest',
    fields: [
      {
        id: 'answer',
        label: 'Peak',
        accepted: ['Mount Everest', 'Mt. Everest', 'Mt Everest', 'Everest'],
      },
    ],
  },
  {
    id: 48,
    category: 'Mountains & Deserts',
    prompt: 'What is the tallest peak in Japan?',
    answerKey: 'Mt. Fuji',
    fields: [
      {
        id: 'answer',
        label: 'Peak',
        accepted: ['Mt. Fuji', 'Mount Fuji', 'Mt Fuji', 'Fuji'],
      },
    ],
  },
  {
    id: 49,
    category: 'Mountains & Deserts',
    prompt: 'Which peak in the Andes Mountains is the tallest in South America?',
    answerKey: 'Aconcagua',
    fields: [
      {
        id: 'answer',
        label: 'Peak',
        accepted: ['Aconcagua', 'Mount Aconcagua', 'Mt. Aconcagua'],
      },
    ],
  },
  {
    id: 50,
    category: 'Mountains & Deserts',
    prompt: 'Which mountain range forms part of the boundary between Europe and Asia?',
    answerKey: 'Ural Mountains',
    fields: [
      {
        id: 'answer',
        label: 'Mountain range',
        accepted: ['Ural Mountains', 'Urals', 'The Urals', 'Ural'],
      },
    ],
  },
  {
    id: 51,
    category: 'Mountains & Deserts',
    prompt: "Which mountain range spans from the Caspian Sea to the Black Sea and contains Mount Elbrus, Europe's highest peak?",
    answerKey: 'Caucasus Mountains',
    fields: [
      {
        id: 'answer',
        label: 'Mountain range',
        accepted: ['Caucasus Mountains', 'Caucasus', 'The Caucasus'],
      },
    ],
  },
  {
    id: 52,
    category: 'Mountains & Deserts',
    prompt: 'Which desert covers most of Mongolia and parts of northern China?',
    answerKey: 'Gobi Desert',
    fields: [
      { id: 'answer', label: 'Desert', accepted: ['Gobi Desert', 'Gobi', 'The Gobi'] },
    ],
  },
  {
    id: 53,
    category: 'Mountains & Deserts',
    prompt: 'Which desert in Southern Africa covers parts of Botswana, Namibia, and South Africa?',
    answerKey: 'Kalahari Desert',
    fields: [
      {
        id: 'answer',
        label: 'Desert',
        accepted: ['Kalahari Desert', 'Kalahari', 'The Kalahari'],
      },
    ],
  },
  {
    id: 54,
    category: 'Mountains & Deserts',
    prompt: 'Which desert is located in South America, west of the Andes Mountains?',
    answerKey: 'Atacama Desert',
    fields: [
      {
        id: 'answer',
        label: 'Desert',
        accepted: ['Atacama Desert', 'Atacama', 'The Atacama'],
      },
    ],
  },

  // Countries, Territories & Regions (55–78)
  {
    id: 55,
    category: 'Countries, Territories & Regions',
    prompt: 'Which mountainous country in the Horn of Africa has its capital at Addis Ababa?',
    answerKey: 'Ethiopia',
    fields: [{ id: 'answer', label: 'Country', accepted: ['Ethiopia'] }],
  },
  {
    id: 56,
    category: 'Countries, Territories & Regions',
    prompt: 'Which archipelago at the southern tip of South America means "land of fire" and is shared by Argentina and Chile?',
    answerKey: 'Tierra del Fuego',
    fields: [
      { id: 'answer', label: 'Archipelago', accepted: ['Tierra del Fuego'] },
    ],
  },
  {
    id: 57,
    category: 'Countries, Territories & Regions',
    prompt: 'Which country is home to the Giza Pyramids and the Valley of the Kings, with its capital at Cairo?',
    answerKey: 'Egypt',
    fields: [{ id: 'answer', label: 'Country', accepted: ['Egypt'] }],
  },
  {
    id: 58,
    category: 'Countries, Territories & Regions',
    prompt: 'Which large region of Russia stretches from the Ural Mountains in the west to the port of Vladivostok in the east?',
    answerKey: 'Siberia',
    fields: [{ id: 'answer', label: 'Region', accepted: ['Siberia'] }],
  },
  {
    id: 59,
    category: 'Countries, Territories & Regions',
    prompt: 'Which South American country with its capital at Caracas contains Angel Falls, Lake Maracaibo, the Catatumbo River, and the Orinoco River?',
    answerKey: 'Venezuela',
    fields: [{ id: 'answer', label: 'Country', accepted: ['Venezuela'] }],
  },
  {
    id: 60,
    category: 'Countries, Territories & Regions',
    prompt: 'Which African nation has its capital at Rabat, includes Marrakesh and Casablanca, and marks the western terminus of the Atlas Mountains?',
    answerKey: 'Morocco',
    fields: [{ id: 'answer', label: 'Country', accepted: ['Morocco'] }],
  },
  {
    id: 61,
    category: 'Countries, Territories & Regions',
    prompt: "Which European country—commonly called Holland—has its capital at Amsterdam and hosts Europe's largest container port?",
    answerKey: 'The Netherlands',
    fields: [
      {
        id: 'answer',
        label: 'Country',
        accepted: ['The Netherlands', 'Netherlands', 'Holland'],
      },
    ],
  },
  {
    id: 62,
    category: 'Countries, Territories & Regions',
    prompt: 'What cold, windy region is located in southern Chile and Argentina?',
    answerKey: 'Patagonia',
    fields: [{ id: 'answer', label: 'Region', accepted: ['Patagonia'] }],
  },
  {
    id: 63,
    category: 'Countries, Territories & Regions',
    prompt: 'Which Asian nation contains most of the Gobi Desert and has its capital at Ulaanbaatar?',
    answerKey: 'Mongolia',
    fields: [{ id: 'answer', label: 'Country', accepted: ['Mongolia'] }],
  },
  {
    id: 64,
    category: 'Countries, Territories & Regions',
    prompt: 'Which South Asian nation gained independence from Pakistan and has its capital at Dhaka?',
    answerKey: 'Bangladesh',
    fields: [{ id: 'answer', label: 'Country', accepted: ['Bangladesh'] }],
  },
  {
    id: 65,
    category: 'Countries, Territories & Regions',
    prompt: 'Which South American country has its capital at Santiago and is home to the Atacama Desert?',
    answerKey: 'Chile',
    fields: [{ id: 'answer', label: 'Country', accepted: ['Chile'] }],
  },
  {
    id: 66,
    category: 'Countries, Territories & Regions',
    prompt: 'Which European nation is divided into 26 cantons and has its capital at Bern?',
    answerKey: 'Switzerland',
    fields: [{ id: 'answer', label: 'Country', accepted: ['Switzerland'] }],
  },
  {
    id: 67,
    category: 'Countries, Territories & Regions',
    prompt: 'What is the most populous country in Africa, and what is its largest city?',
    answerKey: 'Nigeria; Lagos',
    fields: [
      { id: 'country', label: 'Most populous country', accepted: ['Nigeria'] },
      { id: 'city', label: 'Largest city', accepted: ['Lagos'] },
    ],
  },
  {
    id: 68,
    category: 'Countries, Territories & Regions',
    prompt: 'Which Southeast Asian city-state was once part of Malaysia?',
    answerKey: 'Singapore',
    fields: [{ id: 'answer', label: 'City-state', accepted: ['Singapore'] }],
  },
  {
    id: 69,
    category: 'Countries, Territories & Regions',
    prompt: 'Which Western European country on the Iberian Peninsula has its capital at Lisbon?',
    answerKey: 'Portugal',
    fields: [{ id: 'answer', label: 'Country', accepted: ['Portugal'] }],
  },
  {
    id: 70,
    category: 'Countries, Territories & Regions',
    prompt: 'Which East Asian country has its capital at Seoul and shares a northern border formed by the DMZ at the 38th parallel?',
    answerKey: 'South Korea',
    fields: [
      {
        id: 'answer',
        label: 'Country',
        accepted: ['South Korea', 'Republic of Korea'],
      },
    ],
  },
  {
    id: 71,
    category: 'Countries, Territories & Regions',
    prompt: 'Which Caribbean island nation has its capital at Kingston?',
    answerKey: 'Jamaica',
    fields: [{ id: 'answer', label: 'Country', accepted: ['Jamaica'] }],
  },
  {
    id: 72,
    category: 'Countries, Territories & Regions',
    prompt: 'Which Caribbean island nation has its capital at Havana?',
    answerKey: 'Cuba',
    fields: [{ id: 'answer', label: 'Country', accepted: ['Cuba'] }],
  },
  {
    id: 73,
    category: 'Countries, Territories & Regions',
    prompt: 'Which country on the Arabian Peninsula has its capital at Riyadh?',
    answerKey: 'Saudi Arabia',
    fields: [{ id: 'answer', label: 'Country', accepted: ['Saudi Arabia'] }],
  },
  {
    id: 74,
    category: 'Countries, Territories & Regions',
    prompt: 'Which Northern European nation has its capital at Oslo and controls the island of Svalbard north of the Barents Sea?',
    answerKey: 'Norway',
    fields: [{ id: 'answer', label: 'Country', accepted: ['Norway'] }],
  },
  {
    id: 75,
    category: 'Countries, Territories & Regions',
    prompt: 'Which Canadian province includes the cities of Victoria and Vancouver?',
    answerKey: 'British Columbia',
    fields: [
      {
        id: 'answer',
        label: 'Province',
        accepted: ['British Columbia', 'BC'],
      },
    ],
  },
  {
    id: 76,
    category: 'Countries, Territories & Regions',
    prompt: 'Which Eastern European nation has its capital at Zagreb?',
    answerKey: 'Croatia',
    fields: [{ id: 'answer', label: 'Country', accepted: ['Croatia'] }],
  },
  {
    id: 77,
    category: 'Countries, Territories & Regions',
    prompt: 'What is the southernmost nation in Africa, with its legislative capital at Cape Town and largest city at Johannesburg?',
    answerKey: 'South Africa',
    fields: [{ id: 'answer', label: 'Country', accepted: ['South Africa'] }],
  },
  {
    id: 78,
    category: 'Countries, Territories & Regions',
    prompt: 'Which Northern European region typically refers to Denmark, Norway, and Sweden (with its peninsula also including parts of Finland and Russia)?',
    answerKey: 'Scandinavia',
    fields: [{ id: 'answer', label: 'Region', accepted: ['Scandinavia'] }],
  },

  // Cities (79–90)
  {
    id: 79,
    category: 'Cities',
    prompt: 'Which city is the most populous in the United Arab Emirates and home to the Burj Khalifa and artificial islands?',
    answerKey: 'Dubai',
    fields: [{ id: 'answer', label: 'City', accepted: ['Dubai'] }],
  },
  {
    id: 80,
    category: 'Cities',
    prompt: 'Which city is the most populous in Australia, capital of New South Wales, and famous for its Opera House?',
    answerKey: 'Sydney',
    fields: [{ id: 'answer', label: 'City', accepted: ['Sydney'] }],
  },
  {
    id: 81,
    category: 'Cities',
    prompt: 'Which city in Saudi Arabia is the holiest city in Islam and contains the Kaaba and Masjid al-Haram?',
    answerKey: 'Mecca',
    fields: [{ id: 'answer', label: 'City', accepted: ['Mecca', 'Makkah'] }],
  },
  {
    id: 82,
    category: 'Cities',
    prompt: 'Which Special Administrative Region of China was handed back by the British in 1997?',
    answerKey: 'Hong Kong',
    fields: [{ id: 'answer', label: 'Region / City', accepted: ['Hong Kong'] }],
  },
  {
    id: 83,
    category: 'Cities',
    prompt: 'Which capital city was built atop the former Aztec capital of Tenochtitlan along the shore of Lake Texcoco?',
    answerKey: 'Mexico City',
    fields: [{ id: 'answer', label: 'Capital city', accepted: ['Mexico City'] }],
  },
  {
    id: 84,
    category: 'Cities',
    prompt: 'Which largest city in Turkey lies along the Bosporus strait and was formerly known as Constantinople and Byzantium?',
    answerKey: 'Istanbul',
    fields: [{ id: 'answer', label: 'City', accepted: ['Istanbul'] }],
  },
  {
    id: 85,
    category: 'Cities',
    prompt: 'Which California city is famous for the Golden Gate Bridge and cable cars?',
    answerKey: 'San Francisco',
    fields: [{ id: 'answer', label: 'City', accepted: ['San Francisco'] }],
  },
  {
    id: 86,
    category: 'Cities',
    prompt: 'Which most populous city in Louisiana is famous for its French Quarter?',
    answerKey: 'New Orleans',
    fields: [{ id: 'answer', label: 'City', accepted: ['New Orleans'] }],
  },
  {
    id: 87,
    category: 'Cities',
    prompt: 'Which European capital is home to the Louvre and the Eiffel Tower?',
    answerKey: 'Paris',
    fields: [{ id: 'answer', label: 'Capital city', accepted: ['Paris'] }],
  },
  {
    id: 88,
    category: 'Cities',
    prompt: 'Which European capital is home to the Belvedere, Hofburg, and Schönbrunn Palaces?',
    answerKey: 'Vienna',
    fields: [{ id: 'answer', label: 'Capital city', accepted: ['Vienna'] }],
  },
  {
    id: 89,
    category: 'Cities',
    prompt: 'Which Italian city is famous for its canals?',
    answerKey: 'Venice',
    fields: [{ id: 'answer', label: 'City', accepted: ['Venice'] }],
  },
  {
    id: 90,
    category: 'Cities',
    prompt: 'What is the capital city of North Korea?',
    answerKey: 'Pyongyang',
    fields: [{ id: 'answer', label: 'Capital city', accepted: ['Pyongyang'] }],
  },

  // Landmarks, Natural Wonders & Parks (91–100)
  {
    id: 91,
    category: 'Landmarks, Natural Wonders & Parks',
    prompt: 'Which British Overseas Territory is located at the southern tip of the Iberian Peninsula?',
    answerKey: 'Gibraltar',
    fields: [{ id: 'answer', label: 'Territory', accepted: ['Gibraltar'] }],
  },
  {
    id: 92,
    category: 'Landmarks, Natural Wonders & Parks',
    prompt: "What large rock formation in Australia's Northern Territory is also known as Ayers Rock?",
    answerKey: 'Uluru',
    fields: [{ id: 'answer', label: 'Rock formation', accepted: ['Uluru', 'Ayers Rock'] }],
  },
  {
    id: 93,
    category: 'Landmarks, Natural Wonders & Parks',
    prompt: 'Which region in northern Tanzania is famous for its biodiversity and hosts an annual migration of over a million wildebeests?',
    answerKey: 'The Serengeti',
    fields: [
      { id: 'answer', label: 'Region', accepted: ['The Serengeti', 'Serengeti'] },
    ],
  },
  {
    id: 94,
    category: 'Landmarks, Natural Wonders & Parks',
    prompt: 'Which Incan ruin in Peru, discovered by Hiram Bingham in 1911, is often called the "lost city of the Incas"?',
    answerKey: 'Machu Picchu',
    fields: [{ id: 'answer', label: 'Site', accepted: ['Machu Picchu'] }],
  },
  {
    id: 95,
    category: 'Landmarks, Natural Wonders & Parks',
    prompt: "Which large Buddhist temple complex in Cambodia was built during the Khmer Empire and appears on Cambodia's flag?",
    answerKey: 'Angkor Wat',
    fields: [{ id: 'answer', label: 'Temple complex', accepted: ['Angkor Wat'] }],
  },
  {
    id: 96,
    category: 'Landmarks, Natural Wonders & Parks',
    prompt: "What is the world's longest fortification, first built during the Warring States Period and rebuilt in the 14th century?",
    answerKey: 'The Great Wall of China',
    fields: [
      {
        id: 'answer',
        label: 'Fortification',
        accepted: ['The Great Wall of China', 'Great Wall of China', 'Great Wall'],
      },
    ],
  },
  {
    id: 97,
    category: 'Landmarks, Natural Wonders & Parks',
    prompt: 'Which U.S. national park spans Montana, Idaho, and Wyoming and features the Old Faithful geyser?',
    answerKey: 'Yellowstone National Park',
    fields: [
      {
        id: 'answer',
        label: 'National park',
        accepted: ['Yellowstone National Park', 'Yellowstone'],
      },
    ],
  },
  {
    id: 98,
    category: 'Landmarks, Natural Wonders & Parks',
    prompt: 'Which national park is located in the Sierra Nevada Mountains of California?',
    answerKey: 'Yosemite National Park',
    fields: [
      {
        id: 'answer',
        label: 'National park',
        accepted: ['Yosemite National Park', 'Yosemite'],
      },
    ],
  },
  {
    id: 99,
    category: 'Landmarks, Natural Wonders & Parks',
    prompt: 'What is the largest canyon in the United States, carved by the Colorado River between northern Arizona and southern Utah?',
    answerKey: 'Grand Canyon',
    fields: [
      {
        id: 'answer',
        label: 'Canyon',
        accepted: ['Grand Canyon', 'The Grand Canyon'],
      },
    ],
  },
  {
    id: 100,
    category: 'Landmarks, Natural Wonders & Parks',
    prompt: 'Which prehistoric site in England consists of a large circle of stacked megaliths?',
    answerKey: 'Stonehenge',
    fields: [{ id: 'answer', label: 'Prehistoric site', accepted: ['Stonehenge'] }],
  },
];
