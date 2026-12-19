// Picture cards for early-class chapters (emoji pictures - no image files needed).
// Key: "Subject|Class|Chapter name"  →  [[emoji, name], ...]  (name in the chapter's language)

// "svg:..." = our own drawing (components/Pic.js) where no emoji exists.

// the whole alphabet, one picture for every letter (no everyday word starts with ङ, ञ, ण or अः)
const SWAR = [
  ['svg:anar', 'अ - अनार'], ['🥭', 'आ - आम'], ['svg:imli', 'इ - इमली'], ['🎋', 'ई - ईख (गन्ना)'], ['🦉', 'उ - उल्लू'], ['🧶', 'ऊ - ऊन'], ['🧘', 'ऋ - ऋषि'], ['🦶', 'ए - एड़ी'],
  ['👓', 'ऐ - ऐनक'], ['svg:okhli', 'ओ - ओखली'], ['👩', 'औ - औरत'], ['🍇', 'अं - अंगूर'],
];
const VYANJAN = [
  ['🕊️', 'क - कबूतर'], ['🐇', 'ख - खरगोश'], ['🪴', 'ग - गमला'], ['⏰', 'घ - घड़ी'], ['🥄', 'च - चम्मच'], ['☂️', 'छ - छाता'], ['🚢', 'ज - जहाज़'], ['🚩', 'झ - झंडा'],
  ['🍅', 'ट - टमाटर'], ['🛒', 'ठ - ठेला'], ['📦', 'ड - डिब्बा'], ['🥁', 'ढ - ढोल'], ['🍉', 'त - तरबूज'], ['🎒', 'थ - थैला'], ['🚪', 'द - दरवाज़ा'], ['🏹', 'ध - धनुष'], ['🚰', 'न - नल'],
  ['🪁', 'प - पतंग'], ['🌸', 'फ - फूल'], ['🚌', 'ब - बस'], ['🐻', 'भ - भालू'], ['🐟', 'म - मछली'], ['🔥', 'य - यज्ञ'], ['🚆', 'र - रेल'], ['🦊', 'ल - लोमड़ी'], ['🌧️', 'व - वर्षा'],
  ['🦁', 'श - शेर'], ['svg:hexagon', 'ष - षट्कोण'], ['🍎', 'स - सेब'], ['🐘', 'ह - हाथी'], ['🙏', 'क्ष - क्षमा'], ['🔱', 'त्र - त्रिशूल'], ['📚', 'ज्ञ - ज्ञान'],
];
const A_TO_Z = [
  ['🍎', 'A - Apple'], ['⚽', 'B - Ball'], ['🐈', 'C - Cat'], ['🐕', 'D - Dog'], ['🥚', 'E - Egg'], ['🐟', 'F - Fish'], ['🐐', 'G - Goat'], ['🎩', 'H - Hat'], ['🍦', 'I - Ice cream'],
  ['🧃', 'J - Juice'], ['🪁', 'K - Kite'], ['🦁', 'L - Lion'], ['🥭', 'M - Mango'], ['🪺', 'N - Nest'], ['🍊', 'O - Orange'], ['🦜', 'P - Parrot'], ['👸', 'Q - Queen'], ['🌹', 'R - Rose'],
  ['☀️', 'S - Sun'], ['🐅', 'T - Tiger'], ['☂️', 'U - Umbrella'], ['🚐', 'V - Van'], ['⌚', 'W - Watch'], ['🩻', 'X - X-ray'], ['🪀', 'Y - Yo-yo'], ['🦓', 'Z - Zebra'],
];

import { RAS_CARDS } from './topics/ras8.mjs';

export const PICTURES = {
  // ---------- Hindi ----------
  'Hindi|Play School|चित्र देखो, बोलो': [
    ['🐄', 'गाय'], ['🐕', 'कुत्ता'], ['🐈', 'बिल्ली'], ['🏠', 'घर'], ['🌸', 'फूल'], ['🚌', 'बस'],
    ['🐦', 'चिड़िया'], ['🐟', 'मछली'], ['🌳', 'पेड़'], ['☀️', 'सूरज'], ['🐘', 'हाथी'], ['🦜', 'तोता'],
  ],
  'Hindi|Play School|स्वर पहचान (अ आ इ ई)': SWAR.filter(([, n]) => /^(अ|आ|इ|ई|उ|अं) -/.test(n)),
  'Hindi|Play School|व्यंजन पहचान (क से ङ)': VYANJAN.slice(0, 4),
  'Hindi|Nursery|स्वर अ से अः': SWAR,
  'Hindi|1|वर्णमाला': [...SWAR, ...VYANJAN],
  'Hindi|Play School|कविता - मछली जल की रानी': [['🐟', 'मछली'], ['💧', 'पानी'], ['🌊', 'नदी'], ['🪷', 'कमल']],
  'Hindi|Nursery|व्यंजन क से ज्ञ': VYANJAN,
  'Hindi|KG|कविता - चंदा मामा': [['🌙', 'चाँद'], ['⭐', 'तारा'], ['🌃', 'रात'], ['🛏️', 'चारपाई / पलंग']],
  'Hindi|8|रस परिचय': RAS_CARDS,
  'Hindi|1|कहानी - प्यासा कौआ': [['🐦‍⬛', 'कौआ'], ['🏺', 'घड़ा'], ['🪨', 'कंकड़'], ['💧', 'पानी']],

  // ---------- English ----------
  'English|Play School|Alphabet A to Z': A_TO_Z,
  'English|Nursery|Capital and Small Letters': A_TO_Z,
  'English|Play School|Colour Names': [
    ['🔴', 'Red'], ['🔵', 'Blue'], ['🟢', 'Green'], ['🟡', 'Yellow'], ['🟠', 'Orange'], ['🟣', 'Purple'], ['⚫', 'Black'], ['⚪', 'White'], ['🟤', 'Brown'],
  ],
  'English|Nursery|Animal Names': [['🐄', 'Cow'], ['🐕', 'Dog'], ['🐈', 'Cat'], ['🦁', 'Lion'], ['🐔', 'Hen'], ['🐘', 'Elephant'], ['🐒', 'Monkey'], ['🐐', 'Goat']],
  'English|KG|Three Letter Words': [['🐈', 'Cat'], ['🦇', 'Bat'], ['🐔', 'Hen'], ['🖊️', 'Pen'], ['🚌', 'Bus'], ['🐄', 'Cow'], ['☀️', 'Sun'], ['🐷', 'Pig']],
  'English|KG|My Family Words': [['👩', 'Mother'], ['👨', 'Father'], ['👦', 'Brother'], ['👧', 'Sister'], ['👴', 'Grandfather'], ['👵', 'Grandmother']],
  'English|Play School|Poem - Twinkle Twinkle Little Star': [['⭐', 'Star'], ['💎', 'Diamond'], ['🌌', 'Sky']],

  // ---------- Maths ----------
  'Maths|Play School|Shapes': [['🔵', 'Circle'], ['🟥', 'Square'], ['🔺', 'Triangle'], ['▬', 'Rectangle'], ['🫓', 'Roti - Circle'], ['📱', 'Mobile - Rectangle']],
  'Maths|Play School|Counting 1 to 10': [['🍎', '1'], ['🍎🍎', '2'], ['🍎🍎🍎', '3'], ['🍎🍎🍎🍎', '4'], ['🍎🍎🍎🍎🍎', '5']],
  'Maths|Play School|Big and Small': [['🐘', 'Big - Elephant'], ['🐭', 'Small - Mouse'], ['🚌', 'Big - Bus'], ['🚲', 'Small - Cycle']],

  // ---------- Science ----------
  'Science|Play School|My Body Parts': [['👁️', 'Eye'], ['👂', 'Ear'], ['👃', 'Nose'], ['👄', 'Mouth'], ['✋', 'Hand'], ['🦶', 'Foot']],
  'Science|Play School|Fruits and Vegetables': [['🥭', 'Mango'], ['🍌', 'Banana'], ['🍎', 'Apple'], ['🍇', 'Grapes'], ['🥔', 'Potato'], ['🍅', 'Tomato'], ['🥕', 'Carrot'], ['🧅', 'Onion']],
  'Science|Play School|Animals Around Us': [['🐄', 'Cow (pet)'], ['🐕', 'Dog (pet)'], ['🐈', 'Cat (pet)'], ['🦁', 'Lion (wild)'], ['🐘', 'Elephant (wild)'], ['🐒', 'Monkey (wild)']],
  'Science|Nursery|Day and Night': [['☀️', 'Sun - Day'], ['🌙', 'Moon - Night'], ['⭐', 'Stars - Night']],
  'Science|KG|Seasons': [['☀️', 'Summer'], ['🌧️', 'Rainy season'], ['❄️', 'Winter']],
  'Science|2|Animal Homes': [['🪺', 'Nest - Bird'], ['🐕', 'Kennel - Dog'], ['🦁', 'Den - Lion'], ['🐟', 'Water - Fish'], ['🐎', 'Stable - Horse']],
  'Science|3|Birds': [['🦚', 'Peacock'], ['🦜', 'Parrot'], ['🐦‍⬛', 'Crow'], ['🐦', 'Sparrow'], ['🕊️', 'Pigeon']],

  // ---------- SST ----------
  'SST|Play School|Helpers': [['👨‍⚕️', 'Doctor'], ['👮', 'Police'], ['👩‍🌾', 'Farmer'], ['👩‍🏫', 'Teacher'], ['📮', 'Postman (letters)']],
  'SST|Nursery|Means of Transport': [['🚌', 'Bus'], ['🚗', 'Car'], ['🚆', 'Train'], ['🛺', 'Auto'], ['🚜', 'Tractor'], ['⛵', 'Boat'], ['🚢', 'Ship'], ['✈️', 'Aeroplane']],
  'SST|KG|National Symbols': [['🇮🇳', 'Tiranga - National Flag'], ['🦚', 'Peacock - National Bird'], ['🐅', 'Tiger - National Animal'], ['🪷', 'Lotus - National Flower'], ['🥭', 'Mango - National Fruit']],
  'SST|KG|Traffic Rules': [['🔴', 'Red - Stop'], ['🟡', 'Yellow - Get ready'], ['🟢', 'Green - Go'], ['🚸', 'Zebra crossing']],

  // ---------- Computer ----------
  'Computer|Nursery|Computer Parts': [['🖥️', 'Monitor'], ['⌨️', 'Keyboard'], ['🖱️', 'Mouse'], ['🔊', 'Speaker'], ['🖨️', 'Printer']],

  // ---------- Sanskrit ----------
  'Sanskrit|1|वर्णमाला': [['🐎', 'अ - अश्वः (घोड़ा)'], ['🥭', 'आ - आम्रम् (आम)'], ['🎋', 'इ - इक्षुः (गन्ना)'], ['🦉', 'उ - उलूकः (उल्लू)'], ['🧘', 'ऋ - ऋषिः (ऋषि)'], ['🪷', 'क - कमलम् (कमल)'],
    ['🐘', 'ग - गजः (हाथी)'], ['🛞', 'च - चक्रम् (पहिया)'], ['☂️', 'छ - छत्रम् (छाता)'], ['💧', 'ज - जलम् (पानी)'], ['🐄', 'ध - धेनुः (गाय)'], ['⛵', 'न - नौका (नाव)'], ['📚', 'प - पुस्तकम् (पुस्तक)'],
    ['🍎', 'फ - फलम् (फल)'], ['🦚', 'म - मयूरः (मोर)'], ['🌳', 'व - वृक्षः (पेड़)'], ['🦜', 'श - शुकः (तोता)'], ['🦁', 'स - सिंहः (शेर)'], ['🦢', 'ह - हंसः (हंस)']],
  'Sanskrit|Play School|शरीरस्य अङ्गानि': [['👁️', 'नेत्रम् (आँख)'], ['👂', 'कर्णः (कान)'], ['👃', 'नासिका (नाक)'], ['✋', 'हस्तः (हाथ)'], ['🦶', 'पादः (पैर)']],
  'Sanskrit|Nursery|फलानां नामानि': [['🥭', 'आम्रम् (आम)'], ['🍌', 'कदलीफलम् (केला)'], ['🍊', 'नारङ्गम् (संतरा)'], ['🍎', 'सेवफलम् (सेब)']],
  'Sanskrit|KG|वर्णाः (रंगों के नाम)': [['🔴', 'रक्तः (लाल)'], ['🔵', 'नीलः (नीला)'], ['🟢', 'हरितः (हरा)'], ['🟡', 'पीतः (पीला)'], ['⚪', 'श्वेतः (सफ़ेद)']],
  'Sanskrit|KG|पशूनां नामानि': [['🐄', 'धेनुः (गाय)'], ['🐎', 'अश्वः (घोड़ा)'], ['🐘', 'गजः (हाथी)'], ['🦁', 'सिंहः (शेर)']],
  'Sanskrit|2|गृहस्य वस्तूनि': [['🏠', 'गृहम् (घर)'], ['🚪', 'कपाटम् (दरवाज़ा)'], ['🍲', 'पात्रम् (बर्तन)'], ['🪔', 'दीपः (दीया)']],
};
