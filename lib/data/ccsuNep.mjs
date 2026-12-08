// CCSU Meerut - NEP-2020 (2026) semester-wise syllabus for B.Sc (PCM / PCB), B.A. (any 3 Major subjects) and B.Com (Sem 1 to Sem 6).
// Shown on /college-study/subjects as its own section; the site's year-wise notes stay as they are and are linked where they match.
export const CCSU_NEP_LABEL = 'CCSU Meerut · NEP-2020 · Semester 1 to 6';

export const CCSU_RULES = {
  'B.A.': [
    '3 Major subjects: 2 Major subjects from the Arts / Humanities / Languages faculty, and the 3rd Major from your own or any other faculty (like Science or Commerce) - if the college offers it. For some practical subjects you may need to have studied that subject in Class 12.',
    'Minor subject: in the 1st and 2nd year you take one Minor paper of another subject (as per the odd / even semester rule).',
    'Vocational and Co-Curricular: every semester has one Skill / Vocational course and one compulsory Co-Curricular paper.',
  ],
  common: [
    'Minor subject: in the 1st and 2nd year you take one Minor paper of another subject (as per the odd / even semester rule).',
    'Vocational and Co-Curricular: every semester has one Skill / Vocational course and one compulsory Co-Curricular paper - common for B.A., B.Sc and B.Com.',
  ],
};

const PCM_CHEMISTRY = {
  "Sem 1": [
    { label: "PAPER 1 • THEORY", title: "Fundamentals of Chemistry" },
    { label: "PRACTICAL", title: "Quantitative Analysis Lab" }
  ],
  "Sem 2": [
    { label: "PAPER 1 • THEORY", title: "Bioorganic and Medicinal Chemistry" },
    { label: "PRACTICAL", title: "Biochemical Analysis Lab" }
  ],
  "Sem 3": [
    { label: "PAPER 1 • THEORY", title: "Chemical Dynamics & Coordination Chemistry" },
    { label: "PRACTICAL", title: "Physical Analysis Lab" }
  ],
  "Sem 4": [
    { label: "PAPER 1 • THEORY", title: "Quantum Mechanics and Analytical Techniques" },
    { label: "PRACTICAL", title: "Instrumental Analysis Lab" }
  ],
  "Sem 5": [
    { label: "PAPER 1 • THEORY", title: "Organic Synthesis - A" },
    { label: "PAPER 2 • THEORY", title: "Rearrangements and Chemistry of Group Elements" },
    { label: "PRACTICAL", title: "Qualitative Analysis Lab" }
  ],
  "Sem 6": [
    { label: "PAPER 1 • THEORY", title: "Organic Synthesis - B" },
    { label: "PAPER 2 • THEORY", title: "Chemical Energetics and Radiochemistry" },
    { label: "PRACTICAL", title: "Analytical and Physical Lab" }
  ]
};

export const ccsuUgNep2026 = {
  "CoCurricular": {
    "Sem 1": [{ label: "COMPULSORY • QUALIFYING", title: "Food, Nutrition and Hygiene" }],
    "Sem 2": [{ label: "COMPULSORY • QUALIFYING", title: "First Aid and Health" }],
    "Sem 3": [{ label: "COMPULSORY • QUALIFYING", title: "Human Values and Environment Studies" }],
    "Sem 4": [{ label: "COMPULSORY • QUALIFYING", title: "Physical Education and Yoga" }],
    "Sem 5": [{ label: "COMPULSORY • QUALIFYING", title: "Analytic Ability and Digital Awareness" }],
    "Sem 6": [{ label: "COMPULSORY • QUALIFYING", title: "Communication Skills and Personality Development" }]
  },

  "BSc_PCM": {
    "Mathematics": {
      "Sem 1": [{ label: "PAPER 1 • THEORY", title: "Differential Calculus & Integral Calculus" }],
      "Sem 2": [{ label: "PAPER 1 • THEORY", title: "Matrices, Differential Equations & Geometry" }],
      "Sem 3": [{ label: "PAPER 1 • THEORY", title: "Algebra & Mathematical Methods" }],
      "Sem 4": [{ label: "PAPER 1 • THEORY", title: "Differential Equations & Mechanics" }],
      "Sem 5": [
        { label: "PAPER 1 • THEORY", title: "Group & Ring Theory and Linear Algebra" },
        { label: "PAPER 2 • THEORY", title: "Number Theory & Game Theory / Graph Theory" }
      ],
      "Sem 6": [
        { label: "PAPER 1 • THEORY", title: "Metric Spaces & Complex Analysis" },
        { label: "PAPER 2 • THEORY", title: "Numerical Analysis & Operations Research" }
      ]
    },
    "Physics": {
      "Sem 1": [
        { label: "PAPER 1 • THEORY", title: "Mathematical Physics & Newtonian Mechanics" },
        { label: "PRACTICAL", title: "Mechanical Properties of Matter Lab" }
      ],
      "Sem 2": [
        { label: "PAPER 1 • THEORY", title: "Thermal Physics & Semiconductor Devices" },
        { label: "PRACTICAL", title: "Thermal Physics & Electronic Circuits Lab" }
      ],
      "Sem 3": [
        { label: "PAPER 1 • THEORY", title: "Electromagnetic Theory & Modern Optics" },
        { label: "PRACTICAL", title: "Demonstrative Aspects of Optics & Lasers Lab" }
      ],
      "Sem 4": [
        { label: "PAPER 1 • THEORY", title: "Perspectives of Modern Physics & Basic Electronics" },
        { label: "PRACTICAL", title: "Basic Electronics Instrumentation Lab" }
      ],
      "Sem 5": [
        { label: "PAPER 1 • THEORY", title: "Classical & Statistical Mechanics" },
        { label: "PAPER 2 • THEORY", title: "Quantum Mechanics & Spectroscopy" },
        { label: "PRACTICAL", title: "Demonstrative Aspects of Optics & Spectroscopy Lab" }
      ],
      "Sem 6": [
        { label: "PAPER 1 • THEORY", title: "Solid State & Nuclear Physics" },
        { label: "PAPER 2 • THEORY", title: "Analog & Digital Principles & Applications" },
        { label: "PRACTICAL", title: "Analog & Digital Circuits Lab" }
      ]
    },
    "Chemistry": PCM_CHEMISTRY
  },

  "BSc_PCB": {
    "Zoology": {
      "Sem 1": [
        { label: "PAPER 1 • THEORY", title: "Cytology, Genetics and Infectious Diseases" },
        { label: "PRACTICAL", title: "Cell Biology & Cytogenetics Lab" }
      ],
      "Sem 2": [
        { label: "PAPER 1 • THEORY", title: "Biochemistry and Physiology" },
        { label: "PRACTICAL", title: "Physiological, Biochemical & Hematology Lab" }
      ],
      "Sem 3": [
        { label: "PAPER 1 • THEORY", title: "Molecular Biology, Bioinstrumentation & Biotechniques" },
        { label: "PRACTICAL", title: "Bioinstrumentation & Molecular Biology Lab" }
      ],
      "Sem 4": [
        { label: "PAPER 1 • THEORY", title: "Gene Technology, Immunology and Computational Biology" },
        { label: "PRACTICAL", title: "Genetic Engineering & Coupling Lab" }
      ],
      "Sem 5": [
        { label: "PAPER 1 • THEORY", title: "Diversity of Non-Chordates & Economic Zoology" },
        { label: "PAPER 2 • THEORY", title: "Diversity of Chordates & Comparative Anatomy" },
        { label: "PRACTICAL", title: "Lab on Virtual Dissection, Anatomy & Economic Zoology" }
      ],
      "Sem 6": [
        { label: "PAPER 1 • THEORY", title: "Evolutionary and Developmental Biology" },
        { label: "PAPER 2 • THEORY", title: "Ecology, Microbiology, Animal Behaviour & Wildlife" },
        { label: "PRACTICAL", title: "Lab on Developmental Biology, Ecology & Field Study" }
      ]
    },
    "Botany": {
      "Sem 1": [
        { label: "PAPER 1 • THEORY", title: "Microbiology & Plant Pathology" },
        { label: "PRACTICAL", title: "Techniques in Microbiology & Plant Pathology" }
      ],
      "Sem 2": [
        { label: "PAPER 1 • THEORY", title: "Archegoniates & Plant Architecture" },
        { label: "PRACTICAL", title: "Land Plants Architecture Lab" }
      ],
      "Sem 3": [
        { label: "PAPER 1 • THEORY", title: "Flowering Plants Identification & Aesthetic Characteristics" },
        { label: "PRACTICAL", title: "Plant Identification, Herbarium & Gardening" }
      ],
      "Sem 4": [
        { label: "PAPER 1 • THEORY", title: "Economic Botany, Ethnomedicine & Phytochemistry" },
        { label: "PRACTICAL", title: "Commercial Botany & Phytochemical Analysis" }
      ],
      "Sem 5": [
        { label: "PAPER 1 • THEORY", title: "Plant Physiology, Metabolism & Biochemistry" },
        { label: "PAPER 2 • THEORY", title: "Molecular Biology & Bioinformatics" },
        { label: "PRACTICAL", title: "Experiments in Physiology, Biochemistry & Molecular Biology" }
      ],
      "Sem 6": [
        { label: "PAPER 1 • THEORY", title: "Cytogenetics, Plant Breeding & Nanotechnology" },
        { label: "PAPER 2 • THEORY", title: "Ecology & Environment" },
        { label: "PRACTICAL", title: "Cytogenetics, Conservation & Environment Lab" }
      ]
    },
    "Chemistry": PCM_CHEMISTRY // same as B.Sc PCM Chemistry
  },

  "BA_Subjects": {
    "History": {
      "Sem 1": [{ label: "PAPER 1 • THEORY", title: "Ancient and Early Medieval India (Till 1206 A.D.)" }],
      "Sem 2": [{ label: "PAPER 1 • THEORY", title: "History of Medieval India (1206 A.D – 1757 A.D)" }],
      "Sem 3": [{ label: "PAPER 1 • THEORY", title: "History of Modern India (1757 A.D – 1950 A.D)" }],
      "Sem 4": [{ label: "PAPER 1 • THEORY", title: "History of Modern World (1453 A.D – 1950 A.D)" }],
      "Sem 5": [
        { label: "PAPER 1 • THEORY", title: "Nationalism in India" },
        { label: "PAPER 2 • THEORY", title: "History of Modern World (1919–1945) / Socio-Cultural History" }
      ],
      "Sem 6": [
        { label: "PAPER 1 • THEORY", title: "Era of Gandhi and Mass Movement" },
        { label: "PAPER 2 • THEORY", title: "History of Indian Culture / Historiography" }
      ]
    },
    "Political Science": {
      "Sem 1": [{ label: "PAPER 1 • THEORY", title: "Indian National Movement & Constitution of India" }],
      "Sem 2": [{ label: "PAPER 1 • THEORY", title: "Political Theory & Concepts" }],
      "Sem 3": [{ label: "PAPER 1 • THEORY", title: "Political Process in India" }],
      "Sem 4": [{ label: "PAPER 1 • THEORY", title: "Western Political Thought" }],
      "Sem 5": [
        { label: "PAPER 1 • THEORY", title: "Comparative Government and Politics" },
        { label: "PAPER 2 • THEORY", title: "Principles of Public Administration" }
      ],
      "Sem 6": [
        { label: "PAPER 1 • THEORY", title: "Indian Political Thought" },
        { label: "PAPER 2 • THEORY", title: "International Relations and Politics" }
      ]
    },
    "Sociology": {
      "Sem 1": [{ label: "PAPER 1 • THEORY", title: "Introduction to Basic Concepts of Sociology" }],
      "Sem 2": [{ label: "PAPER 1 • THEORY", title: "Society in India: Structure, Organization & Change" }],
      "Sem 3": [{ label: "PAPER 1 • THEORY", title: "Social Change and Social Movements in India" }],
      "Sem 4": [{ label: "PAPER 1 • THEORY", title: "Social Problems & Issues of Development in India" }],
      "Sem 5": [
        { label: "PAPER 1 • THEORY", title: "Classical Sociological Thought" },
        { label: "PAPER 2 • THEORY", title: "Research Methodology in Social Sciences" }
      ],
      "Sem 6": [
        { label: "PAPER 1 • THEORY", title: "Pioneers of Indian Sociology" },
        { label: "PAPER 2 • THEORY", title: "Gender and Society" }
      ]
    },
    "Economics": {
      "Sem 1": [{ label: "PAPER 1 • THEORY", title: "Principle of Micro Economics" }],
      "Sem 2": [{ label: "PAPER 1 • THEORY", title: "Principle of Macro Economics" }],
      "Sem 3": [{ label: "PAPER 1 • THEORY", title: "History of Economic Thought" }],
      "Sem 4": [{ label: "PAPER 1 • THEORY", title: "Money, Banking and Public Finance" }],
      "Sem 5": [
        { label: "PAPER 1 • THEORY", title: "Economic Growth and Development" },
        { label: "PAPER 2 • THEORY", title: "Environmental Economics / International Economics" }
      ],
      "Sem 6": [
        { label: "PAPER 1 • THEORY", title: "Indian Economy & Economy of Uttar Pradesh" },
        { label: "PAPER 2 • THEORY", title: "Agriculture Economics / Elementary Statistics" }
      ]
    },
    "Hindi": {
      "Sem 1": [{ label: "PAPER 1 • THEORY", title: "Hindi Kavya (Hindi Poetry)" }],
      "Sem 2": [{ label: "PAPER 1 • THEORY", title: "Karyalayi Hindi aur Computer" }],
      "Sem 3": [{ label: "PAPER 1 • THEORY", title: "Hindi Gadya (Hindi Prose)" }],
      "Sem 4": [{ label: "PAPER 1 • THEORY", title: "Hindi Anuvad (Translation)" }],
      "Sem 5": [
        { label: "PAPER 1 • THEORY", title: "Sahityashastra aur Hindi Alochana" },
        { label: "PAPER 2 • THEORY", title: "Hindi ka Rashtriya Kavya" }
      ],
      "Sem 6": [
        { label: "PAPER 1 • THEORY", title: "Bhasha Vigyan, Hindi Bhasha tatha Devnagari Lipi" },
        { label: "PAPER 2 • THEORY", title: "Lok Sahitya evam Lok Sanskriti" }
      ]
    },
    "English": {
      "Sem 1": [{ label: "PAPER 1 • THEORY", title: "English Prose and Writing Skills" }],
      "Sem 2": [{ label: "PAPER 1 • THEORY", title: "English Poetry" }],
      "Sem 3": [{ label: "PAPER 1 • THEORY", title: "British and American Drama" }],
      "Sem 4": [{ label: "PAPER 1 • THEORY", title: "Indian Literature in Translation" }],
      "Sem 5": [
        { label: "PAPER 1 • THEORY", title: "Classical Literature & History of English Literature" },
        { label: "PAPER 2 • THEORY", title: "Fiction (British & American)" }
      ],
      "Sem 6": [
        { label: "PAPER 1 • THEORY", title: "Indian & New Literatures in English" },
        { label: "PAPER 2 • THEORY", title: "Literature in Films & Media Studies" }
      ]
    },
    "Geography": {
      "Sem 1": [
        { label: "PAPER 1 • THEORY", title: "Physical Geography" },
        { label: "PRACTICAL", title: "Elements of Map and Surveying" }
      ],
      "Sem 2": [
        { label: "PAPER 1 • THEORY", title: "Human Geography" },
        { label: "PRACTICAL", title: "Thematic Mapping and Surveying" }
      ],
      "Sem 3": [
        { label: "PAPER 1 • THEORY", title: "Environment, Disaster Management and Climate Change" },
        { label: "PRACTICAL", title: "Statistical Techniques and Surveying" }
      ],
      "Sem 4": [
        { label: "PAPER 1 • THEORY", title: "Economic Geography" },
        { label: "PRACTICAL", title: "Weather Maps, Geological Maps and Surveying" }
      ],
      "Sem 5": [
        { label: "PAPER 1 • THEORY", title: "Regional Geography" },
        { label: "PAPER 2 • THEORY", title: "Basics of Remote Sensing and GIS" },
        { label: "PRACTICAL", title: "Tour and Tour Report / Field Study" }
      ],
      "Sem 6": [
        { label: "PAPER 1 • THEORY", title: "Geography of India" },
        { label: "PAPER 2 • THEORY", title: "Evolution of Geographical Thought" },
        { label: "PRACTICAL", title: "Remote Sensing and GIS Practical" }
      ]
    },
    "Psychology": {
      "Sem 1": [
        { label: "PAPER 1 • THEORY", title: "Basic Psychological Processes" },
        { label: "PRACTICAL", title: "Lab Work / Psychological Experiments" }
      ],
      "Sem 2": [
        { label: "PAPER 1 • THEORY", title: "Basic Research Methodology and Statistics" },
        { label: "PRACTICAL", title: "Lab Work / Psychological Testing" }
      ],
      "Sem 3": [
        { label: "PAPER 1 • THEORY", title: "Psychology of Social Behavior" },
        { label: "PRACTICAL", title: "Lab Work and Measurement of Social Behavior" }
      ],
      "Sem 4": [
        { label: "PAPER 1 • THEORY", title: "Abnormal Psychology" },
        { label: "PRACTICAL", title: "Psychological Assessment and Testing" }
      ],
      "Sem 5": [
        { label: "PAPER 1 • THEORY", title: "Life Span Human Development" },
        { label: "PAPER 2 • THEORY", title: "Positive Psychology" },
        { label: "PRACTICAL", title: "Case Study and Survey" }
      ],
      "Sem 6": [
        { label: "PAPER 1 • THEORY", title: "Community and Health Psychology" },
        { label: "PAPER 2 • THEORY", title: "Counseling Psychology" },
        { label: "PRACTICAL", title: "Counseling & Field Project" }
      ]
    },
    "Education": {
      "Sem 1": [
        { label: "PAPER 1 • THEORY", title: "Conceptual Framework of Education" },
        { label: "PRACTICAL", title: "Reading and Reflecting on Texts" }
      ],
      "Sem 2": [
        { label: "PAPER 1 • THEORY", title: "Development and Challenges of Indian Education System" },
        { label: "PRACTICAL", title: "Field Visit / Educational Survey" }
      ],
      "Sem 3": [
        { label: "PAPER 1 • THEORY", title: "Philosophical-Sociological-Political-Economic Perspectives" },
        { label: "PRACTICAL", title: "Community Work / Awareness Project" }
      ],
      "Sem 4": [
        { label: "PAPER 1 • THEORY", title: "Psychological Perspectives of Education" },
        { label: "PRACTICAL", title: "Administration of Psychological Tests" }
      ],
      "Sem 5": [
        { label: "PAPER 1 • THEORY", title: "Educational Assessment" },
        { label: "PAPER 2 • THEORY", title: "Educational Administration and Management" },
        { label: "PRACTICAL", title: "Achievement Test Construction" }
      ],
      "Sem 6": [
        { label: "PAPER 1 • THEORY", title: "Educational Technology" },
        { label: "PAPER 2 • THEORY", title: "Comparative Education / Guidance & Counseling" },
        { label: "PRACTICAL", title: "ICT Lesson Planning & Project" }
      ]
    },
    "Home Science": {
      "Sem 1": [
        { label: "PAPER 1 • THEORY", title: "Fundamentals of Nutrition and Human Development" },
        { label: "PRACTICAL", title: "Cooking Skills and Healthy Recipe Development" }
      ],
      "Sem 2": [
        { label: "PAPER 1 • THEORY", title: "Introduction to Clothing & Textiles and Family Resource Management" },
        { label: "PRACTICAL", title: "Clothing & Textiles Practical" }
      ],
      "Sem 3": [
        { label: "PAPER 1 • THEORY", title: "Advance Nutrition and Human Development" },
        { label: "PRACTICAL", title: "Human Development Practical" }
      ],
      "Sem 4": [
        { label: "PAPER 1 • THEORY", title: "Housing and Extension Education" },
        { label: "PRACTICAL", title: "Resource Management & Extension Practical" }
      ],
      "Sem 5": [
        { label: "PAPER 1 • THEORY", title: "Surface Ornamentation of Fabrics" },
        { label: "PAPER 2 • THEORY", title: "Community Development and Programme Planning" },
        { label: "PRACTICAL", title: "Fabric Ornamentation Practical" }
      ],
      "Sem 6": [
        { label: "PAPER 1 • THEORY", title: "Dietetics and Therapeutic Nutrition" },
        { label: "PAPER 2 • THEORY", title: "Research Methodology and Gender Development" },
        { label: "PRACTICAL", title: "Therapeutic Diet Planning Practical" }
      ]
    }
  },

  "BCom": {
    "Sem 1": [
      { label: "CORE • THEORY", title: "Business Organisation" },
      { label: "CORE • THEORY", title: "Business Statistics" },
      { label: "ELECTIVE • THEORY", title: "Business Communication" },
      { label: "ELECTIVE • THEORY", title: "Introduction to Computer Application" }
    ],
    "Sem 2": [
      { label: "CORE • THEORY", title: "Business Management" },
      { label: "CORE • THEORY", title: "Financial Accounting" },
      { label: "CORE • PRACTICAL", title: "Computerised Accounting" },
      { label: "ELECTIVE • THEORY", title: "Business Economics / Essentials of E-Commerce" }
    ],
    "Sem 3": [
      { label: "CORE • THEORY", title: "Company Law" },
      { label: "CORE • THEORY", title: "Cost Accounting" },
      { label: "ELECTIVE • THEORY", title: "Business Regulatory Framework" },
      { label: "ELECTIVE • THEORY", title: "Inventory Management" }
    ],
    "Sem 4": [
      { label: "CORE • THEORY", title: "Income Tax Law and Accounts" },
      { label: "CORE • THEORY", title: "Fundamentals of Marketing" },
      { label: "CORE • PRACTICAL", title: "Digital Marketing" },
      { label: "ELECTIVE • THEORY", title: "Fundamentals of Entrepreneurship / Tourism & Travel Management" }
    ],
    "Sem 5": [
      { label: "CORE • THEORY", title: "Corporate Accounting" },
      { label: "CORE • THEORY", title: "Goods and Services Tax (GST)" },
      { label: "ELECTIVE • THEORY", title: "Business Finance / Principles and Practices of Insurance" },
      { label: "ELECTIVE • THEORY", title: "Monetary Theory and Banking in India" }
    ],
    "Sem 6": [
      { label: "CORE • THEORY", title: "Accounting for Managers" },
      { label: "CORE • THEORY", title: "Auditing" },
      { label: "ELECTIVE • THEORY", title: "Financial Institutions and Market" },
      { label: "ELECTIVE • THEORY", title: "Human Resource Management / Business Ethics & Corporate Governance" }
    ]
  }
};

// site B.Sc group (branch) → CCSU programme
export const CCSU_BSC_GROUPS = {
  'Maths Group (PCM)': { name: 'B.Sc (PCM)', key: 'BSc_PCM' },
  'Biology Group (ZBC)': { name: 'B.Sc (PCB)', key: 'BSc_PCB' },
};
export const BA_SUBJECTS = Object.keys(ccsuUgNep2026.BA_Subjects);
// site B.A. branch → CCSU subject (pre-selected when the page opens)
export const BA_BRANCH_SUBJECT = { History: 'History', Hindi: 'Hindi', English: 'English', 'Pol Science': 'Political Science', Geography: 'Geography' };

// Existing site notes that match a CCSU paper: "course|Sem N|paper title" → [course, site semester, site subject]
export const CCSU_NOTES = {
  'B.A.|Sem 1|Ancient and Early Medieval India (Till 1206 A.D.)': ['B.A.', 1, 'History'],
  'B.A.|Sem 2|Political Theory & Concepts': ['B.A.', 1, 'Pol Science'],
  'B.Com|Sem 1|Business Organisation': ['B.Com', 1, 'Business'],
  'B.Com|Sem 2|Business Management': ['B.Com', 1, 'Business'],
  'B.Com|Sem 2|Financial Accounting': ['B.Com', 1, 'Accounts'],
  'B.Com|Sem 2|Business Economics / Essentials of E-Commerce': ['B.Com', 1, 'Economics'],
};
// B.Sc: CCSU Sem 1-2 → site Year 1, Sem 3-4 → Year 2, Sem 5-6 → Year 3 (year-wise notes of the same subject)
export const BSC_SITE_SUBJECT = { Mathematics: 'Maths', Physics: 'Physics', Chemistry: 'Chemistry', Zoology: 'Zoology', Botany: 'Botany' };
