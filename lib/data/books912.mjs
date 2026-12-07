// Real NCERT books of Class 9-12 and which of our chapters are in each book.
// BOOKS_912[class][subject] = [[book name, [chapter names]], ...]. A chapter not listed goes into a "more" group
// (grammar, writing, foundation or extra chapters). A single entry with no chapter list means "all chapters".
const ALL = null;

export const BOOKS_912 = {
  '9': {
    Maths: [
      ['Ganita Manjari - Part 1 (New NCERT 2026-27)', ['The use of Coordinates', 'Introduction to Linear Polynomials', 'The World of Numbers', 'Exploring Algebraic Identities', "I'm Up and Down, and Round and Round", 'Mensuration: Area and Perimeter', 'Introduction to Probability', 'Exploring Sequences and Progressions']],
      ['Ganita Manjari - Part 2 (New NCERT 2026-27)', ['Propositions and their Converses', 'How Quantities Combine: Understanding Data', 'The World of Algorithms', 'Quadrilaterals (Ganita Manjari)', 'Two Variables, One Line', 'Surface Area and Volume']],
      ['Mathematics (Older NCERT Book)', ALL],
    ],
    Science: [['Science (NCERT)', ALL]], Physics: [['Science (NCERT) - Physics chapters', ALL]], Chemistry: [['Science (NCERT) - Chemistry chapters', ALL]], Biology: [['Science (NCERT) - Biology chapters', ALL]],
    History: [['India and the Contemporary World - I', ALL]],
    Geography: [['Contemporary India - I', ALL]],
    'Pol Science': [['Democratic Politics - I', ALL]],
    Economics: [['Economics (NCERT)', ['The Story of Village Palampur', 'People as Resource', 'Poverty as a Challenge', 'Food Security in India']]],
    English: [['Beehive', ['The Fun They Had', 'The Sound of Music', 'The Little Girl (Katherine Mansfield)', 'A Truly Beautiful Mind', 'The Snake and the Mirror (Vaikom Muhammad Basheer)', 'My Childhood (A. P. J. Abdul Kalam)', 'Kathmandu (Vikram Seth)', 'Poem - The Road Not Taken', 'Poem - Rain on the Roof (Coates Kinney)']], ['Moments', ['The Lost Child (Mulk Raj Anand)']]],
    Hindi: [['गंगा (नई NCERT 2026-27)', ['दो बैलों की कथा', 'क्या लिखूं?', 'संवादहीन', 'ऐसी भी बातें होती हैं (लता मंगेशकर से साक्षात्कार)', 'आखिरी चट्टान तक', 'रीढ़ की हड्डी (जगदीश चंद्र माथुर)', 'मैं और मेरा देश', 'रैदास के पद', 'राम-लक्ष्मण-परशुराम संवाद', 'भारति, जय, विजयकरे!', 'झाँसी की रानी', 'घर की याद']], ['अपठित, लेखन और व्याकरण (R1, R2)', ['अपठित काव्यांश (R1)', 'अपठित गद्यांश (R1, R2)', 'लेखन - अनुच्छेद (R1, R2)', 'लेखन - अनौपचारिक पत्र (R1, R2)', 'लेखन - संवाद (R1, R2)', 'लेखन - सूचना (R1)', 'लेखन - चित्र वर्णन (R2)', 'व्याकरण - उपसर्ग और प्रत्यय', 'व्याकरण - संज्ञा, सर्वनाम, विशेषण, क्रिया (R1)', 'व्याकरण - अर्थ की दृष्टि से वाक्य भेद (R1)', 'व्याकरण - अलंकार (अनुप्रास, यमक, श्लेष) (R1)', 'व्याकरण - समानार्थी शब्द (R2)', 'व्याकरण - मुहावरे (R2)', 'व्याकरण - विराम चिह्न (R2)', 'व्याकरण - संज्ञा, सर्वनाम, निपात (R2)']], ['क्षितिज भाग 1 (पुरानी NCERT)', ['दो बैलों की कथा', 'ल्हासा की ओर', 'उपभोक्तावाद की संस्कृति (श्यामाचरण दुबे)', 'प्रेमचंद के फटे जूते (हरिशंकर परसाई)', 'मेरे बचपन के दिन (महादेवी वर्मा)', 'साखियाँ एवं सबद (कबीर)', 'वाख (ललद्यद)', 'सवैये (रसखान)', 'ग्राम श्री (सुमित्रानंदन पंत)', 'मेघ आए (सर्वेश्वर दयाल सक्सेना)']], ['कृतिका भाग 1 (पुरानी NCERT)', ['रीढ़ की हड्डी (जगदीश चंद्र माथुर)']]],
    Computer: [['Information Technology (CBSE Code 402)', ALL]],
  },
  '10': {
    Maths: [['Mathematics (NCERT)', ALL]],
    Science: [['Science (NCERT)', ALL]], Physics: [['Science (NCERT) - Physics chapters', ALL]], Chemistry: [['Science (NCERT) - Chemistry chapters', ALL]], Biology: [['Science (NCERT) - Biology chapters', ALL]],
    History: [['India and the Contemporary World - II', ALL]],
    Geography: [['Contemporary India - II', ALL]],
    'Pol Science': [['Democratic Politics - II', ALL]],
    Economics: [['Understanding Economic Development', ALL]],
    English: [['First Flight', ['A Letter to God', 'Nelson Mandela: Long Walk to Freedom', 'Two Stories about Flying', 'From the Diary of Anne Frank', 'Glimpses of India', 'Mijbil the Otter (Gavin Maxwell)', 'The Sermon at Benares', 'Poem - Dust of Snow', 'Poem - Fire and Ice (Robert Frost)']], ['Footprints without Feet', ['The Necklace (Guy de Maupassant)']]],
    Hindi: [['क्षितिज भाग 2', ['सूरदास के पद', 'राम-लक्ष्मण-परशुराम संवाद (तुलसीदास)', 'आत्मकथ्य (जयशंकर प्रसाद)', 'उत्साह और अट नहीं रही है (निराला)', 'संगतकार (मंगलेश डबराल)', 'नेताजी का चश्मा', 'बालगोबिन भगत', 'लखनवी अंदाज़ (यशपाल)', 'नौबतखाने में इबादत (यतींद्र मिश्र)']], ['कृतिका भाग 2', ['माता का अँचल (शिवपूजन सहाय)']]],
    Computer: [['Information Technology (CBSE Code 402)', ALL]],
  },
  '11': {
    Maths: [['Mathematics (NCERT)', ALL]],
    Physics: [['Physics Part I', ['Units and Measurements', 'Motion in a Straight Line', 'Motion in a Plane', 'Laws of Motion', 'Work, Energy and Power', 'System of Particles and Rotational Motion', 'Gravitation']], ['Physics Part II', ['Mechanical Properties of Solids', 'Mechanical Properties of Fluids', 'Thermal Properties of Matter', 'Thermodynamics', 'Kinetic Theory', 'Oscillations', 'Waves']]],
    Chemistry: [['Chemistry Part I', ['Some Basic Concepts of Chemistry', 'Structure of Atom', 'Classification of Elements and Periodicity', 'Chemical Bonding', 'Thermodynamics (Chemical)', 'Equilibrium']], ['Chemistry Part II', ['Redox Reactions', 'Organic Chemistry - Basic Principles', 'Hydrocarbons']]],
    Biology: [['Biology (NCERT)', ALL]],
    History: [['Themes in World History', ALL]],
    Geography: [['Fundamentals of Physical Geography', ['Geography as a Discipline', 'The Interior of the Earth', 'Distribution of Oceans and Continents', 'Geomorphic Processes', 'Landforms and their Evolution', 'Composition and Structure of the Atmosphere', 'Solar Radiation, Heat Balance and Temperature', 'Atmospheric Circulation and Weather Systems', 'World Climate and Climate Change', 'Movements of Ocean Water']], ['India - Physical Environment', ['India - Location', 'India - Physiography', 'India - Drainage System', 'India - Climate', 'Natural Hazards and Disasters']]],
    'Pol Science': [['Indian Constitution at Work', ['Constitution: Why and How?', 'Rights in the Indian Constitution', 'Election and Representation', 'Executive', 'Legislature', 'Judiciary', 'Federalism', 'Local Governments', 'Constitution as a Living Document']], ['Political Theory', ['Political Theory - An Introduction', 'Freedom', 'Equality', 'Social Justice', 'Citizenship', 'Secularism']]],
    Economics: [['Statistics for Economics', ['Introduction to Economics and Statistics', 'Collection and Organisation of Data', 'Presentation of Data', 'Measures of Central Tendency', 'Correlation', 'Index Numbers']], ['Indian Economic Development', ['Indian Economy on the Eve of Independence', 'Indian Economy 1950-1990', 'Liberalisation, Privatisation and Globalisation', 'Human Capital Formation', 'Rural Development', 'Employment', 'Environment and Sustainable Development', 'Comparative Development Experiences (India and Neighbours)']], ['Introductory Microeconomics', ['Theory of Consumer Behaviour']]],
    Accounts: [['Financial Accounting - Part I', ['Introduction to Accounting', 'Theory Base of Accounting', 'Accounting Equation', 'Source Documents and Vouchers', 'Journal Entries', 'Ledger and Trial Balance', 'Special Purpose Books (Cash Book)', 'Bank Reconciliation Statement', 'Depreciation', 'Provisions and Reserves']], ['Financial Accounting - Part II', ['Financial Statements (Trading, P&L, Balance Sheet)', 'Adjustments in Financial Statements']]],
    'Business Studies': [['Business Studies (NCERT)', ALL]],
    English: [['Hornbill', ['The Portrait of a Lady', 'We’re Not Afraid to Die...', 'Discovering Tut', 'Poem - A Photograph', 'The Ailing Planet: the Green Movement’s Role', 'The Adventure (Jayant Narlikar)', 'Silk Road (Nick Middleton)', 'Poem - The Voice of the Rain (Walt Whitman)', 'Poem - Childhood (Markus Natten)']], ['Snapshots', ['The Summer of the Beautiful White Horse (William Saroyan)', 'The Address (Marga Minco)']]],
    Hindi: [['आरोह भाग 1', ['नमक का दारोगा', 'मियाँ नसीरुद्दीन (कृष्णा सोबती)', 'अपू के साथ ढाई साल (सत्यजित राय)', 'गलता लोहा (शेखर जोशी)', 'रजनी (मन्नू भंडारी)', 'कबीर के पद', 'मीरा के पद', 'घर की याद (भवानीप्रसाद मिश्र)']], ['वितान भाग 1', ['राजस्थान की रजत बूँदें (अनुपम मिश्र)', 'भारत माता (जवाहरलाल नेहरू)']], ['अभिव्यक्ति और माध्यम', ['जनसंचार माध्यम', 'पत्रकारीय लेखन']]],
    Computer: [['Computer Science (NCERT)', ALL]],
  },
  '12': {
    Maths: [['Mathematics Part I', ['Relations and Functions (Types)', 'Inverse Trigonometric Functions', 'Matrices', 'Determinants', 'Continuity and Differentiability', 'Application of Derivatives']], ['Mathematics Part II', ['Integrals', 'Application of Integrals', 'Differential Equations', 'Vector Algebra', 'Three Dimensional Geometry', 'Linear Programming', 'Probability']]],
    Physics: [['Physics Part I', ['Electric Charges and Fields', 'Electrostatic Potential and Capacitance', 'Current Electricity', 'Moving Charges and Magnetism', 'Magnetism and Matter', 'Electromagnetic Induction', 'Alternating Current', 'Electromagnetic Waves']], ['Physics Part II', ['Ray Optics', 'Wave Optics', 'Dual Nature of Radiation and Matter', 'Atoms', 'Nuclei', 'Semiconductor Electronics']]],
    Chemistry: [['Chemistry Part I', ['Solutions', 'Electrochemistry', 'Chemical Kinetics', 'The d- and f-Block Elements', 'Coordination Compounds']], ['Chemistry Part II', ['Haloalkanes and Haloarenes', 'Alcohols, Phenols and Ethers', 'Aldehydes, Ketones and Carboxylic Acids', 'Amines', 'Biomolecules']]],
    Biology: [['Biology (NCERT)', ALL]],
    History: [['Themes in Indian History - Part I', ['Bricks, Beads and Bones (The Harappan Civilisation)', 'Kings, Farmers and Towns', 'Kinship, Caste and Class', 'Thinkers, Beliefs and Buildings']], ['Themes in Indian History - Part II', ['Through the Eyes of Travellers', 'Bhakti-Sufi Traditions', 'An Imperial Capital - Vijayanagara', 'Peasants, Zamindars and the State', 'Kings and Chronicles (The Mughal Courts)']], ['Themes in Indian History - Part III', ['Colonialism and the Countryside', 'Rebels and the Raj (1857)', 'Mahatma Gandhi and the Nationalist Movement', 'Framing the Constitution']]],
    Geography: [['Fundamentals of Human Geography', ['Human Geography', 'Population', 'Human Development', 'Primary Activities', 'Secondary Activities', 'Tertiary and Quaternary Activities', 'Transport and Communication', 'International Trade']], ['India - People and Economy', ['Human Settlements', 'Land Resources and Agriculture (India)', 'Water Resources (India)', 'Mineral and Energy Resources (India)', 'Planning and Sustainable Development', 'Geographical Perspective on Selected Issues']]],
    'Pol Science': [['Contemporary World Politics', ['The Cold War Era', 'The End of Bipolarity', 'Contemporary Centres of Power', 'Contemporary South Asia', 'International Organisations', 'Security in the Contemporary World', 'Environment and Natural Resources', 'Globalisation']], ['Politics in India since Independence', ['Challenges of Nation Building', 'Era of One-Party Dominance', 'Planned Development', 'India’s External Relations', 'Crisis of the Democratic Order (Emergency)', 'Regional Aspirations', 'Recent Developments in Indian Politics']]],
    Economics: [['Introductory Macroeconomics', ['Introduction to Macroeconomics', 'National Income Accounting', 'Money and Banking', 'Determination of Income and Employment', 'Government Budget', 'Balance of Payments']], ['Introductory Microeconomics', ['Introduction to Microeconomics', 'Consumer Equilibrium and Demand', 'Production and Costs', 'The Theory of the Firm under Perfect Competition', 'Market Equilibrium']]],
    Accounts: [['Accountancy - Part I (Partnership)', ['Partnership Fundamentals', 'Goodwill', 'Change in Profit Sharing Ratio', 'Admission of a Partner', 'Retirement and Death of a Partner', 'Dissolution of Partnership Firm']], ['Accountancy - Part II (Company Accounts and Analysis)', ['Accounting for Share Capital', 'Issue and Redemption of Debentures', 'Financial Statements of a Company', 'Analysis of Financial Statements', 'Accounting Ratios', 'Cash Flow Statement']]],
    'Business Studies': [['Business Studies - Part I (Principles and Functions of Management)', ['Nature and Significance of Management', 'Principles of Management', 'Business Environment', 'Planning', 'Organising', 'Staffing', 'Directing', 'Controlling']], ['Business Studies - Part II (Business Finance and Marketing)', ['Financial Management', 'Financial Markets', 'Marketing Management', 'Consumer Protection']]],
    English: [['Flamingo', ['The Last Lesson', 'Lost Spring', 'Deep Water', 'The Rattrap (Selma Lagerlöf)', 'Indigo (Louis Fischer)', 'Going Places (A. R. Barton)', 'Poem - My Mother at Sixty-Six', 'Poem - Keeping Quiet (Pablo Neruda)', 'Poem - A Thing of Beauty (John Keats)']], ['Vistas', ['The Third Level (Jack Finney)', 'The Tiger King (Kalki)', 'Memories of Childhood']]],
    Hindi: [['आरोह भाग 2', ['आत्मपरिचय (हरिवंशराय बच्चन)', 'पतंग (आलोक धन्वा)', 'कवितावली (तुलसीदास)', 'कैमरे में बंद अपाहिज (रघुवीर सहाय)', 'बादल राग (सूर्यकांत त्रिपाठी "निराला")', 'भक्तिन', 'बाज़ार दर्शन', 'काले मेघा पानी दे (धर्मवीर भारती)', 'पहलवान की ढोलक (फणीश्वरनाथ रेणु)', 'शिरीष के फूल (हजारी प्रसाद द्विवेदी)', 'श्रम-विभाजन और जाति-प्रथा (डॉ. भीमराव आंबेडकर)']], ['वितान भाग 2', ['सिल्वर वैडिंग']], ['अभिव्यक्ति और माध्यम', ['फ़ीचर लेखन']]],
    Computer: [['Computer Science (NCERT)', ALL]],
  },
};

const norm = (s) => String(s || '').toLowerCase().replace(/[’'"?!.,()]/g, '').replace(/\s+/g, ' ').trim();
const MORE = { Hindi: 'व्याकरण, रचना और अभ्यास', English: 'Grammar, Writing and Practice', Accounts: 'Foundation Chapters (Master Ji)', 'Business Studies': 'Foundation Chapters (Master Ji)', Economics: 'More Chapters', default: 'More Chapters' };

// order of a book in the list (grammar / foundation / more groups go last)
export function bookNoOf(cls, subject, chapterName) {
  const books = BOOKS_912[cls]?.[subject] || [];
  const i = books.findIndex(([b]) => b === bookOf(cls, subject, chapterName));
  return i < 0 ? 99 : i;
}

// the book a chapter belongs to; startsWith lets "सिल्वर वैडिंग (...)" match "सिल्वर वैडिंग"
export function bookOf(cls, subject, chapterName) {
  const books = BOOKS_912[cls]?.[subject];
  if (!books) return MORE[subject] || MORE.default;
  const n = norm(chapterName);
  for (const [book, list] of books) {
    if (list === ALL) return book;
    if (list.some((c) => n === norm(c) || n.startsWith(norm(c)))) return book;
  }
  return MORE[subject] || MORE.default;
}
