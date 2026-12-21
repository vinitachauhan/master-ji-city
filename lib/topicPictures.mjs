// Words → emoji pictures, used to draw a picture strip for any topic (English and Hindi words).
// [picture, English word(s), Hindi word(s), rule]. Extra words are other forms or names of the same thing
// ("बकरियाँ", "mice"). Whole words only. rule: { need } / { not } = text that must / must not be there.
// "svg:..." is our own drawing (components/Pic.js) for things that have no emoji, such as अनार.
export const WORD_PICTURES = [
  // animals and birds
  ['🐄', 'cow', ['गाय', 'गाएँ', 'गायों', 'धेनुः']], ['🐃', 'buffalo', 'भैंस'], ['🐐', 'goat', ['बकरी', 'बकरियाँ', 'बकरियों']], ['🐕', 'dog', ['कुत्ता', 'कुत्ते', 'कुक्कुरः']], ['🐈', 'cat', 'बिल्ली'], ['🐘', 'elephant', ['हाथी', 'हाथियों', 'गजः']],
  ['🦁', 'lion', ['शेर', 'सिंहः']], ['🐅', 'tiger', 'बाघ'], ['🐒', 'monkey', ['बंदर', 'बंदरों', 'वानरः']], ['🐇', 'rabbit', 'खरगोश'], ['🐢', 'tortoise', ['कछुआ', 'कछुए', 'कच्छपः']], ['🐊', 'crocodile', 'मगरमच्छ'],
  ['🐍', 'snake', 'साँप'], ['🐟', 'fish', ['मछली', 'मछलियाँ', 'मछलियों', 'मत्स्यः']], ['🐸', 'frog', 'मेंढक'], ['🐜', 'ant', 'चींटी'], ['🐝', 'bee', 'मधुमक्खी'], ['🦋', ['butterfly', 'butterflies'], ['तितली', 'तितलियाँ']],
  ['🦟', 'mosquito', 'मच्छर'], ['🐛', 'caterpillar', 'इल्ली'], ['🪱', 'earthworm', 'केंचुआ'], ['🐦', ['bird', 'sparrow'], ['चिड़िया', 'चिड़ियाँ', 'पक्षी', 'पक्षियों']], ['🦜', 'parrot', ['तोता', 'तोते', 'शुकः']], ['🕊️', ['pigeon', 'dove'], ['कबूतर', 'कबूतरों', 'कपोतः']],
  ['🐦‍⬛', 'crow', ['कौआ', 'कौए', 'कौवा', 'कौवी', 'काकः']], ['🦚', 'peacock', ['मोर', 'मयूरः']], ['🐔', 'hen', 'मुर्गी'], ['🦉', 'owl', 'उल्लू'], ['🦌', 'deer', 'हिरण'], ['🐪', 'camel', 'ऊँट'],
  ['🐎', 'horse', ['घोड़ा', 'घोड़े', 'घोड़ी', 'अश्वः']], ['🐑', ['sheep', 'lamb'], ['भेड़', 'भेड़ें', 'भेड़ों']], ['🐻‍❄️', 'polar bear', 'ध्रुवीय भालू'], ['🦇', 'bat', 'चमगादड़', { not: /cricket|bat and ball|wicket/i }], ['🐌', 'snail', 'घोंघा'], ['🦠', 'bacteria', 'जीवाणु'],
  // plants and food
  ['🌳', 'tree', ['पेड़', 'पेड़ों', 'वृक्ष', 'वृक्षः', 'वृक्षों']], ['🌱', 'seed', 'बीज'], ['🌿', ['leaf', 'leaves'], ['पत्ता', 'पत्ते', 'पत्तों', 'पत्ती', 'पत्तियाँ']], ['🌸', 'flower', ['फूल', 'फूलों', 'पुष्पम्']], ['🌾', 'wheat', 'गेहूँ'], ['🍚', 'rice', 'चावल'],
  ['🌽', 'maize', 'मक्का'], ['🥕', 'carrot', ['गाजर', 'गृञ्जनम्']], ['🥔', ['potato', 'potatoes'], ['आलू', 'आलुकम्']], ['🧅', 'onion', ['प्याज़', 'पलाण्डुः']], ['🍅', ['tomato', 'tomatoes'], 'टमाटर'], ['🥭', ['mango', 'mangoes'], ['आम', 'आमों', 'आम्रम्'], { not: /आम (आदमी|लोग|बात|तौर|जनता|जन|बोल|भाषा|चुनाव|बजट|सभा|सहमति|नागरिक)/ }],
  ['🍎', 'apple', ['सेब', 'सेवफलम्']], ['🍌', 'banana', ['केला', 'केले', 'कदलीफलम्']], ['🍇', 'grapes', 'अंगूर'], ['🥛', 'milk', 'दूध'], ['🥚', 'egg', ['अंडा', 'अंडे']], ['🍯', 'honey', 'शहद'],
  ['🫓', 'roti', ['रोटी', 'रोटियाँ']], ['🍞', 'bread', 'ब्रेड'], ['🥗', 'vegetable', 'सब्ज़ी'], ['🍬', 'toffee', 'टॉफी'], ['🍋', 'lemon', 'नींबू'], ['🥜', 'peanut', 'मूँगफली'],
  ['🌶️', 'chilli', 'मिर्च'], ['🧂', 'salt', 'नमक'], ['🍬', 'sugar', 'चीनी'], ['🫘', 'pulses', 'दाल'], ['🌵', 'cactus', 'कैक्टस'], ['🍄', 'fungi', 'कवक'],
  ['🎋', 'sugarcane', ['गन्ना', 'गन्ने', 'ईख']], ['🌻', 'sunflower', 'सूरजमुखी'],
  // nature, earth, sky
  ['☀️', 'sun', ['सूरज', 'सूर्य', 'सूर्यः']], ['🌙', 'moon', ['चाँद', 'चंदा', 'चंद्रमा', 'चन्द्रः']], ['⭐', 'star', ['तारा', 'तारे', 'तारों']], ['🌍', 'earth', 'पृथ्वी'], ['🪐', 'planet', 'ग्रह'], ['☁️', 'cloud', 'बादल'],
  ['🌧️', ['rain', 'rainy'], ['बारिश', 'वर्षा']], ['🌈', 'rainbow', 'इंद्रधनुष'], ['❄️', 'snow', 'बर्फ'], ['🌬️', 'wind', 'हवा'], ['🌪️', 'cyclone', 'चक्रवात'], ['⚡', 'lightning', 'बिजली'],
  ['💧', 'water', ['पानी', 'जल', 'जलम्']], ['🌊', 'ocean', 'समुद्र'], ['🏞️', 'river', ['नदी', 'नदियाँ', 'नदियों']], ['🏔️', 'mountain', ['पहाड़', 'पहाड़ों', 'पर्वत']], ['🏜️', 'desert', 'रेगिस्तान'], ['🌋', 'volcano', 'ज्वालामुखी'],
  ['🌲', 'forest', 'जंगल'], ['🪨', 'rock', 'चट्टान'], ['🟤', 'soil', 'मिट्टी'], ['🔥', 'fire', 'आग'], ['💨', 'air', 'वायु'], ['🫧', 'oxygen', 'ऑक्सीजन'],
  ['🌡️', 'temperature', 'तापमान'], ['🌏', 'globe', 'ग्लोब'], ['🗺️', 'map', 'नक्शा'], ['🧭', 'compass', 'दिशा'], ['🏝️', 'island', 'द्वीप'], ['🌐', 'continent', 'महाद्वीप'],
  // places, people, things
  ['🏙️', 'city', 'शहर'], ['🏡', 'village', 'गाँव'], ['🏠', ['house', 'home', 'hut'], ['घर', 'गृहम्']], ['🏫', 'school', ['स्कूल', 'विद्यालय', 'विद्यालयः', 'पाठशाला']], ['🏥', 'hospital', 'अस्पताल'], ['🏪', 'shop', 'दुकान'],
  ['🛕', 'temple', 'मंदिर'], ['🕌', 'mosque', 'मस्जिद'], ['⛪', 'church', 'चर्च'], ['🏛️', 'parliament', 'संसद'], ['⚖️', 'court', 'न्यायालय'], ['🇮🇳', 'india', 'भारत'],
  ['🚌', 'bus', 'बस'], ['🚗', 'car', 'कार'], ['🚆', 'train', ['रेल', 'रेलगाड़ी']], ['✈️', 'aeroplane', 'हवाई जहाज़'], ['🚢', 'ship', 'जहाज़'], ['🚲', 'bicycle', ['साइकिल', 'द्विचक्रिका']],
  ['🛺', 'auto', 'ऑटो'], ['🚦', 'traffic', 'ट्रैफ़िक'], ['👨‍🌾', 'farmer', ['किसान', 'कृषकः']], ['👩‍⚕️', 'doctor', 'डॉक्टर'], ['👩‍🏫', 'teacher', ['शिक्षक', 'अध्यापक', 'गुरु', 'गुरुः']], ['👮', 'police', 'पुलिस'],
  ['👨‍👩‍👧', 'family', 'परिवार'], ['👶', ['baby', 'babies'], 'बच्चा'], ['🧒', ['children', 'child'], ['बच्चे', 'बच्चों']], ['📮', 'post', 'डाक'], ['📱', 'mobile', 'मोबाइल'], ['📺', 'tv', 'टीवी'],
  ['📻', 'radio', 'रेडियो'], ['📰', 'newspaper', 'अख़बार'], ['💻', 'computer', 'कंप्यूटर'], ['⌨️', 'keyboard', 'कीबोर्ड'], ['🖱️', 'mouse', 'माउस', { need: /click|computer|keyboard|cursor|monitor|pointer|printer|drag|scroll|windows|desktop|माउस/i }], ['🖨️', 'printer', 'प्रिंटर'],
  ['🌐', 'internet', 'इंटरनेट'], ['📧', 'email', 'ईमेल'], ['📚', ['book', 'notebook'], ['किताब', 'किताबें', 'पुस्तक', 'पुस्तकें', 'पुस्तकम्']], ['✏️', 'pencil', 'पेंसिल'], ['🖍️', 'crayon', 'क्रेयॉन'], ['🎨', 'colour', 'रंग'],
  ['💰', 'money', 'पैसा'], ['🪙', 'coin', 'सिक्का'], ['💵', 'note', 'नोट'], ['⏰', 'clock', 'घड़ी'], ['📅', 'calendar', 'कैलेंडर'], ['🎁', 'gift', 'उपहार'],
  ['🪔', 'diwali', 'दीवाली'], ['🎆', 'festival', 'त्योहार'], ['👕', 'clothes', ['कपड़े', 'कपड़ा']], ['🧥', 'woollen', 'ऊनी'], ['☂️', 'umbrella', ['छाता', 'छाते']], ['🧼', 'soap', 'साबुन'],
  ['🪥', 'brush', 'ब्रश'], ['🦷', ['teeth', 'tooth'], ['दाँत', 'दाँतों']], ['🗑️', 'dustbin', 'कूड़ेदान'], ['♻️', 'recycle', 'रीसायकल'], ['🏭', 'factory', 'कारख़ाना'], ['⛽', 'petrol', 'पेट्रोल'],
  ['🔋', 'battery', 'बैटरी'], ['💡', 'bulb', 'बल्ब'], ['🔌', 'electricity', 'विद्युत'], ['🧲', 'magnet', 'चुंबक'], ['🔦', 'torch', 'टॉर्च'], ['🕯️', 'candle', 'मोमबत्ती'],
  ['🪞', 'mirror', 'दर्पण'], ['🔍', 'lens', 'लेंस'], ['🔬', 'microscope', 'सूक्ष्मदर्शी'], ['🧪', 'acid', 'अम्ल'], ['⚗️', 'chemical', 'रासायनिक'], ['⚛️', 'atom', 'परमाणु'],
  ['🧬', 'dna', 'डीएनए'], ['🫀', 'heart', 'हृदय'], ['🫁', 'lungs', 'फेफड़े'], ['🧠', 'brain', 'मस्तिष्क'], ['🦴', 'bone', 'हड्डी'], ['👁️', 'eye', ['आँख', 'आँखें', 'आँखों', 'नेत्रम्']],
  ['👂', 'ear', ['कान', 'कर्णः']], ['👃', 'nose', ['नाक', 'नासिका']], ['👅', 'tongue', 'जीभ'], ['✋', 'hand', ['हाथ', 'हाथों', 'हस्तः']], ['🦶', ['leg', 'foot', 'feet'], ['पैर', 'पैरों', 'पादः', 'एड़ी']], ['🩸', 'blood', 'रक्त'],
  ['💊', 'medicine', 'दवा'], ['💉', 'vaccine', 'टीका'], ['🩹', 'first aid', 'प्राथमिक चिकित्सा'], ['🔊', 'sound', 'ध्वनि'], ['🎵', 'song', 'गीत'], ['🥁', 'drum', 'ढोल'],
  // maths
  ['➕', 'addition', 'जोड़'], ['➖', 'subtraction', 'घटाना'], ['✖️', 'multiplication', 'गुणा'], ['➗', 'division', 'भाग देना'], ['🔢', 'number', 'संख्या'], ['🟰', 'equation', 'समीकरण'],
  ['🔺', 'triangle', 'त्रिभुज'], ['⬛', 'square', 'वर्गाकार'], ['▭', 'rectangle', 'आयत'], ['⚪', 'circle', 'वृत्त'], ['🎲', 'dice', 'पासा'], ['🧊', 'cube', 'घन'],
  ['📏', 'ruler', 'पैमाना'], ['📐', 'angle', 'कोण'], ['⚖️', 'weight', 'वज़न'], ['🍕', 'fraction', 'भिन्न'], ['📊', 'bar graph', 'दंड आलेख'], ['🥧', 'pie chart', 'पाई चार्ट'],
  ['📈', 'graph', 'ग्राफ'], ['🧮', 'abacus', 'गिनती'], ['%', 'percentage', 'प्रतिशत'], ['🏷️', 'discount', 'छूट'],
];

// more words, only for Play School to Class 8 (letters, rhymes, stories); in higher classes "bridge",
// "stream" or "cycle" mean something else
export const KID_PICTURES = [
  ['🚲', 'cycle', [], { not: /(water|life|carbon|nitrogen|rock|nutrient|oxygen|moth|growth) cycle|cycle of/i }], ['⛰️', 'hill', []],
  ['📅', ['monday', 'sunday'], ['सोमवार', 'रविवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार', 'रविवासरः', 'सोमवासरः', 'वासरः']],
  ['svg:anar', 'pomegranate', 'अनार'], ['svg:imli', 'tamarind', 'इमली'], ['svg:okhli', 'mortar and pestle', 'ओखली'], ['svg:gud', 'jaggery', 'गुड़'], ['svg:laddoo', 'laddoo', ['लड्डू', 'लड्डुओं']],
  ['svg:hexagon', 'hexagon', 'षट्कोण'], ['svg:oval', 'oval', 'अंडाकार'], ['svg:swing', 'swings', ['झूला', 'झूले']], ['🧶', ['wool', 'yarn'], 'ऊन'], ['🧘', 'sage', ['ऋषि', 'ऋषिः', 'मुनि']],
  ['👓', 'spectacles', 'ऐनक'], ['👩', ['mother', 'woman'], ['माँ', 'माता', 'औरत', 'स्त्री']], ['👨', ['father', 'papa'], ['पिता', 'पापा']], ['👴', 'grandfather', ['दादा', 'नाना', 'पितामहः']],
  ['👵', ['grandmother', 'old woman'], ['दादी', 'नानी', 'पितामही']], ['👦', ['boy', 'brother'], ['लड़का', 'लड़के', 'भाई', 'भैया', 'बालक', 'बालकः', 'भ्राता']], ['👧', ['girl', 'sister'], ['लड़की', 'लड़कियाँ', 'बहन', 'बालिका', 'भगिनी']],
  ['🪴', ['flower pot', 'sapling'], ['गमला', 'गमले', 'पौधा', 'पौधे']], ['🥄', 'spoon', 'चम्मच'], ['🚩', [], ['झंडा', 'झंडे']], ['🎌', 'flag', [], { not: /red flag/i }], ['🛒', [], 'ठेला'], ['📦', 'box', ['डिब्बा', 'डिब्बे']],
  ['🍉', 'watermelon', ['तरबूज', 'तरबूज़']], ['🎒', 'bag', ['थैला', 'थैली', 'बस्ता']], ['🚪', 'door', ['दरवाज़ा', 'दरवाज़े']], ['🏹', ['bow and arrow', 'hunter'], ['धनुष', 'तीर', 'शिकारी']], ['🚰', ['tap', 'handpump'], 'नल'],
  ['🪁', 'kite', ['पतंग', 'पतंगें']], ['🧺', 'basket', ['टोकरी', 'फल', 'फलों', 'फलम्']], ['🐻', 'bear', 'भालू', { not: /polar bear|bear (the|with|on|in|fruit|a|it|all|witness)|ध्रुवीय/i }], ['🦊', 'fox', 'लोमड़ी'], ['🔱', 'trident', 'त्रिशूल'],
  ['👷', 'worker', ['मज़दूर', 'श्रमिक']], ['🪷', 'lotus', ['कमल', 'कमलम्']], ['🐭', ['mouse', 'mice', 'rat'], ['चूहा', 'चूहे', 'चूहों', 'मूषकः'], { not: /click|keyboard|cursor|monitor|pointer|printer|drag|scroll/i }],
  ['🦆', ['duck', 'duckling'], ['बतख', 'बत्तख']], ['🦢', ['swan', 'goose', 'geese'], ['हंस', 'हंसः']], ['🐂', ['bullock', 'ox', 'oxen'], ['बैल', 'बैलों']], ['🐺', ['wolf', 'jackal'], ['भेड़िया', 'सियार']],
  ['🕷️', 'spider', ['मकड़ी', 'मकड़े']], ['🦓', 'zebra', 'ज़ेबरा', { not: /zebra crossing/i }], ['🚸', 'zebra crossing', 'ज़ेबरा क्रॉसिंग'], ['🦒', 'giraffe', 'जिराफ़'], ['🐷', 'pig', 'सूअर'], ['🫏', 'donkey', 'गधा'],
  ['🐥', 'chick', 'चूज़ा'], ['🐓', 'rooster', ['मुर्गा', 'मुर्गे']], ['🪺', 'nest', ['घोंसला', 'घोंसले']], ['🫛', 'peas', 'मटर'], ['🍆', 'brinjal', 'बैंगन'], ['🍊', 'orange', ['संतरा', 'संतरे', 'नारङ्गम्']], ['🥬', 'spinach', 'पालक'],
  ['🍈', 'guava', 'अमरूद'], ['🍽️', 'food', ['खाना', 'भोजन'], { not: /food (chain|web)/i }], ['🍮', 'kheer', ['खीर', 'मलाई']], ['🍭', 'sweets', 'मिठाई'], ['🥟', 'samosa', 'समोसा'], ['🥯', 'buns', 'बन'], ['🍦', 'ice cream', 'आइसक्रीम'],
  ['🧃', 'juice', []], ['⚽', ['ball', 'football'], 'गेंद'], ['🏏', 'cricket', 'क्रिकेट'], ['🪆', 'doll', 'गुड़िया'], ['🧸', 'toy', ['खिलौना', 'खिलौने']], ['🎩', 'hat', 'टोपी'], ['🖊️', 'pen', ['कलम', 'पेन']], ['🪑', 'chair', 'कुर्सी'],
  ['🛏️', 'bed', ['चारपाई', 'पलंग', 'बिस्तर'], { not: /(river|sea|ocean) bed|bed of/i }], ['🔔', 'bell', 'घंटी'], ['🧱', ['wall', 'brick'], ['दीवार', 'ईंट'], { not: /cell wall|alveol|stomach/i }], ['⛵', 'boat', ['नाव', 'नौका']],
  ['🚜', 'tractor', 'ट्रैक्टर'], ['🚇', 'metro', 'मेट्रो'], ['🛣️', 'road', ['सड़क', 'सड़कें']], ['🌉', 'bridge', 'पुल'], ['🏺', ['matka', 'pitcher'], ['घड़ा', 'घड़े', 'मटका', 'घटः', 'घटे']], ['🪣', ['bucket', 'pail'], 'बाल्टी'],
  ['🪡', ['needle', 'tailor'], ['सुई', 'दर्ज़ी']], ['🕸️', [], 'जाल'], ['🪵', ['wood', 'woodcutter'], ['लकड़ी', 'लकड़ियाँ', 'लकड़हारा']], ['🪓', 'axe', 'कुल्हाड़ी'], ['📿', 'beads', ['माला', 'मोती']], ['🪈', 'flute', 'बाँसुरी'],
  ['👗', 'saree', 'साड़ी'], ['👞', 'shoe', 'जूते'], ['💎', 'diamond', 'हीरा'], ['🤴', ['king', 'prince'], ['राजा', 'राजकुमार', 'महाराज']], ['👸', ['queen', 'princess'], ['रानी', 'राजकुमारी'], { not: /जल की रानी/ }],
  ['🌌', 'sky', ['आकाश', 'आसमान', 'गगन']], ['🌃', 'night', 'रात'], ['🌅', ['morning', 'sunrise'], ['सुबह', 'सवेरे', 'प्रातः']], ['🍃', 'grass', 'घास'], ['🌾', 'crop', ['फ़सल', 'खेत', 'खेतों']], ['🌹', 'roses', ['गुलाब', 'पाटलम्']],
  ['🏞️', ['pond', 'lake', 'stream'], 'तालाब'], ['🤝', 'friends', ['दोस्त', 'मित्र', 'मित्रम्', 'दोस्ती']], ['👏', 'clap', ['ताली', 'तालियाँ']], ['🙏', ['thank you', 'namaste'], ['धन्यवाद', 'नमस्ते', 'प्रार्थना', 'माफ़ी', 'क्षमा']],
  ['🎤', 'sing', ['गाओ', 'गाना']], ['😀', 'happy', ['ख़ुश', 'ख़ुशी']], ['😢', 'sad', 'दुखी'], ['🥵', 'hot', [], { need: /\bcold\b/i }], ['🥶', 'cold', [], { need: /\bhot\b/i }], ['👄', 'mouth', 'मुँह'], ['☝️', 'fingers', ['उँगली', 'उँगलियों']],
  ['🎈', 'balloon', 'गुब्बारा'], ['🍕', 'pizza', 'पिज़्ज़ा'], ['🎡', 'mela', ['मेला', 'मेले']], ['🪜', ['stairs', 'ladder'], ['सीढ़ी', 'सीढ़ियाँ']], ['🧹', 'broom', 'झाड़ू'], ['🪟', [], 'खिड़की'], ['🖥️', 'monitor', 'मॉनिटर'],
  ['😎', 'summer', 'गर्मी'], ['⛄', 'winter', 'सर्दी'], ['🐤', 'ugly duckling', []], ['🛞', 'wheel', 'पहिया'], ['🧑‍🍳', 'cook', 'रसोइया'], ['🏰', 'fort', 'किला'], ['🪨', [], ['कंकड़', 'पत्थर']], ['🤒', 'sick', 'बीमार'],
];

// Groups shown only when the text really lists them ("red, blue, green", "one, two, three, four").
const GROUPS = [
  [2, [['🔴', 'red', ['लाल', 'रक्तः']], ['🔵', 'blue', ['नीला', 'नीलः']], ['🟢', 'green', ['हरा', 'हरी', 'हरितः']], ['🟡', 'yellow', ['पीला', 'पीतः']], ['⚫', 'black', ['काला', 'कृष्णः']], ['⚪', 'white', ['सफ़ेद', 'श्वेतः']],
    ['🩷', 'pink', 'गुलाबी'], ['🟠', 'orange', 'नारंगी'], ['🟣', ['purple', 'violet'], 'बैंगनी'], ['🟫', 'brown', 'भूरा']]],
  [4, [['1️⃣', 'one', ['एक', 'एकम्']], ['2️⃣', 'two', ['दो', 'द्वे']], ['3️⃣', 'three', ['तीन', 'त्रीणि']], ['4️⃣', 'four', ['चार', 'चत्वारि']], ['5️⃣', 'five', ['पाँच', 'पञ्च']], ['6️⃣', 'six', ['छह', 'षट्']],
    ['7️⃣', 'seven', ['सात', 'सप्त']], ['8️⃣', 'eight', ['आठ', 'अष्ट']], ['9️⃣', 'nine', ['नौ', 'नव']], ['🔟', 'ten', ['दस', 'दश']]]],
];

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const list = (x) => (Array.isArray(x) ? x : [x]);
const nfc = (s) => String(s || '').normalize('NFC');
// Hindi letters and matras only: the full stop "।" and digits end a word
const HI = '\\u0900-\\u0963\\u0970-\\u097F';
const never = /(?!)/;
const enRe = (w) => (w.length ? new RegExp(`\\b(${w.map(esc).join('|')})(?:s|es)?\\b`, 'i') : never);
const hiRe = (w) => (w.length ? new RegExp(`(?:^|[^${HI}])(${w.map((x) => esc(nfc(x))).join('|')})(?![${HI}])`) : never);
const compile = ([e, en, hi, rule = {}]) => ({ e, en: list(en)[0], hi: nfc(list(hi)[0]), enRe: enRe(list(en)), hiRe: hiRe(list(hi)), rule });
const WORDS = WORD_PICTURES.map(compile);
const KID_WORDS = [...WORDS, ...KID_PICTURES.map(compile)];
const GROUP_WORDS = GROUPS.map(([min, words]) => [min, words.map(compile)]);

const GROUP_EMOJI = new Set(GROUPS.flatMap(([, words]) => words.map(([e]) => e)));

// is this word in the text as a whole word?
export const hasWord = (text, word) => (/[\u0900-\u097F]/.test(word) ? hiRe([word]) : enRe([word])).test(nfc(text));

function find(words, t, hindi) {
  const hits = [];
  for (const w of words) {
    if ((w.rule.need && !w.rule.need.test(t)) || w.rule.not?.test(t)) continue;
    const m = (hindi ? w.hiRe : w.enRe).exec(t);
    if (!m) continue;
    // another form of the word ("बकरियों") shows the plain name; another name ("नाना") shows itself
    const main = hindi ? w.hi : w.en;
    const name = m[1].slice(0, 2).toLowerCase() === main.slice(0, 2).toLowerCase() ? main : m[1];
    hits.push({ at: m.index, emoji: w.e, name: name.replace(/^[a-z]/, (c) => c.toUpperCase()) });
  }
  return hits;
}

// up to `max` pictures for a piece of text, in the order the words appear; Hindi text shows Hindi labels
// (kid = Play School to Class 8: more words, and colours / numbers when the text lists them)
export function picturesFor(text, max = 8, kid = false) {
  const t = nfc(text);
  const hindi = /[\u0900-\u097F]/.test(t);
  let hits = find(kid ? KID_WORDS : WORDS, t, hindi);
  for (const [min, words] of kid ? GROUP_WORDS : []) {
    const g = find(words, t, hindi);
    if (g.length >= min) hits = [...hits.filter((h) => !g.some((x) => x.name === h.name)), ...g];
  }
  const seen = new Set();
  return hits.sort((a, b) => a.at - b.at).filter((h) => !seen.has(h.emoji) && seen.add(h.emoji)).slice(0, max).map(({ emoji, name }) => ({ emoji, name }));
}

// "अ से अनार, आ से आम" / "A for Apple, B for Ball" → [['अ', 'अनार'], ['आ', 'आम']]
export function letterWords(text) {
  const t = nfc(text);
  const hi = [...t.matchAll(new RegExp(`(?:^|[^${HI}])([अ-ह](?:्[क-ह])?) से ([${HI}]{2,})`, 'g'))].filter((m) => m[2].startsWith(m[1]) && !/^.[ंः]$/.test(m[2]));
  const en = [...t.matchAll(/\b([A-Z]) (?:is )?for ([A-Za-z]{2,})/g)].filter((m) => m[2][0].toUpperCase() === m[1]);
  return [...hi, ...en].map((m) => [m[1], m[2]]);
}

// All pictures for one topic: every "letter - word" pair, the chapter's picture cards named in the topic,
// then every other thing the topic talks about. A topic that lists letters gets the cards of those letters.
export function topicPictures({ topic, topics = [], chapterName = '', cards = [], kid = false }) {
  const text = `${topic.title}. ${topic.text}`;
  const cardWord = (p) => p.name.split(/\s+-\s+/).pop().replace(/\s*\(.*\)$/, '');
  const letterOf = (p) => /^(\S{1,3})\s+-\s+/.exec(p.name)?.[1];
  const pics = [];
  const add = (p) => { if (p && !pics.some((x) => x.emoji === p.emoji || x.name === p.name)) pics.push(p); };
  for (const [letter, word] of letterWords(topic.text)) {
    const p = picturesFor(word, 1, true)[0];
    if (p) add({ emoji: p.emoji, name: `${letter} - ${word.replace(/^[a-z]/, (c) => c.toUpperCase())}` });
  }
  cards.filter((p) => cardWord(p).split(' / ').some((w) => hasWord(text, w))).forEach(add);
  // cards of the letters in the topic: "क, ख, ग, घ, ङ" or "N to Z" / "क से ज्ञ"
  const lettered = cards.filter(letterOf);
  let most = 10;
  if (lettered.length >= 4) {
    const range = /\b([A-Z]) to ([A-Z])\b/.exec(text) || /(?:^|[\s"(])([अ-ह]) से ((?:[क-ह]्)?[अ-ह][ंः]?)(?=[\s।"),]|$)/.exec(text);
    const from = range ? lettered.findIndex((p) => letterOf(p) === range[1]) : -1;
    let to = range ? lettered.findIndex((p) => letterOf(p) === range[2]) : -1;
    if (from >= 0 && to < 0) to = lettered.length - 1;
    const single = new Set(nfc(topic.text).split(/[^A-Za-z\u0900-\u0963]+/));
    const chosen = from >= 0 && to > from ? lettered.slice(from, to + 1) : lettered.filter((p) => single.has(letterOf(p)));
    if (chosen.length > 1) { chosen.forEach(add); most = Math.max(most, pics.length); }
  }
  picturesFor(topic.text, 10, kid).forEach(add);
  if (pics.length) return pics.slice(0, most);
  if (cards.length) return cards.slice(0, 12);
  // nothing in this topic's words: use pictures from the whole chapter
  return picturesFor(`${chapterName}. ${topics.map((x) => `${x.title}. ${x.text}`).join(' ')}`, 12, kid).filter((p) => !/^(City|Village|शहर|गाँव)$/.test(p.name) && !GROUP_EMOJI.has(p.emoji)).slice(0, 8);
}

// Ready concept diagrams (flowcharts with pictures) for common school topics.
// [words to match in the topic / chapter, diagram title, steps [emoji, label]]
export const CONCEPT_DIAGRAMS = [
  [/food (chain|web)|आहार श्रृंखला|खाद्य श्रृंखला|\bproducers?\b|\bconsumers?\b|trophic/i, 'Food Chain', [['🌿', 'Grass (producer)'], ['🦗', 'Grasshopper'], ['🐸', 'Frog'], ['🐍', 'Snake'], ['🦅', 'Eagle (top consumer)']]],
  [/water cycle|जल चक्र|evaporation|condensation|वाष्पीकरण/i, 'Water Cycle', [['☀️', 'Sun heats water'], ['💨', 'Evaporation'], ['☁️', 'Condensation - clouds'], ['🌧️', 'Rain'], ['🌊', 'Rivers and sea']]],
  [/photosynthesis|प्रकाश संश्लेषण|chlorophyll|make (their own )?food/i, 'Photosynthesis', [['☀️', 'Sunlight'], ['💧', 'Water + CO₂'], ['🌿', 'Leaf (chlorophyll)'], ['🍬', 'Glucose (food)'], ['🫧', 'Oxygen given out']]],
  [/digest|alimentary|पाचन/i, 'Digestion', [['👄', 'Mouth (chewing, saliva)'], ['⬇️', 'Food pipe'], ['🫃', 'Stomach'], ['〰️', 'Small intestine (absorption)'], ['🚽', 'Large intestine (waste out)']]],
  [/germinat|seeds? (and|tells|dispersal)|अंकुरण/i, 'Seed to Plant', [['🌰', 'Seed'], ['💧', 'Water, air, warmth'], ['🌱', 'Sprout'], ['🪴', 'Young plant'], ['🌳', 'Tree with fruits']]],
  [/silk ?(moth|worm)|sericulture|रेशम/i, 'Life Cycle of the Silk Moth', [['🥚', 'Egg'], ['🐛', 'Caterpillar (silkworm)'], ['🥥', 'Cocoon (silk)'], ['🦋', 'Moth']]],
  [/butterfly|metamorphosis|तितली/i, 'Life Cycle of a Butterfly', [['🥚', 'Egg'], ['🐛', 'Caterpillar'], ['🫘', 'Pupa'], ['🦋', 'Butterfly']]],
  [/\bfibre|fabric|spinning|weaving|रेशे/i, 'Fibre to Fabric', [['🌱', 'Fibre (cotton, wool)'], ['🧶', 'Spinning - yarn'], ['🧵', 'Weaving / knitting'], ['🟫', 'Fabric'], ['👕', 'Clothes']]],
  [/breath|respirat|lungs|श्वसन|साँस/i, 'Breathing', [['👃', 'Nose (air in)'], ['🫁', 'Windpipe → lungs'], ['🩸', 'Oxygen into blood'], ['⚡', 'Energy from food'], ['💨', 'CO₂ breathed out']]],
  [/\bheart|circulat|blood vessel|हृदय|रक्त परिसंचरण/i, 'Blood Circulation', [['🫀', 'Heart pumps'], ['➡️', 'Arteries'], ['🧍', 'Body parts get oxygen'], ['⬅️', 'Veins'], ['🫀', 'Back to heart']]],
  [/crop production|agricultural practices|kharif|rabi|फसल/i, 'Crop Production', [['🚜', 'Ploughing'], ['🌱', 'Sowing'], ['🐄', 'Manuring'], ['💧', 'Irrigation'], ['🌾', 'Harvesting'], ['🏚️', 'Storage']]],
  [/\bcircuit|electric cell|विद्युत परिपथ/i, 'Electric Circuit', [['🔋', 'Cell (+ and -)'], ['〰️', 'Wire'], ['🔘', 'Switch (closed)'], ['💡', 'Bulb glows'], ['↩️', 'Back to the cell']]],
  [/solid,? liquid|states of matter|change of state|\bmelting|अवस्था/i, 'States of Matter', [['🧊', 'Solid (ice)'], ['🔥', 'Melting'], ['💧', 'Liquid (water)'], ['♨️', 'Boiling / evaporation'], ['💨', 'Gas (vapour)']]],
  [/inside our earth|layers of the earth|\bcrust\b|\bmantle\b|पृथ्वी की परतें/i, 'Layers of the Earth', [['🟫', 'Crust (we live here)'], ['🟧', 'Mantle'], ['🟥', 'Outer core'], ['🔴', 'Inner core']]],
  [/panchayat|gram sabha|पंचायत/i, 'Panchayati Raj', [['🏡', 'Gram Sabha (villagers)'], ['🧑‍🤝‍🧑', 'Gram Panchayat'], ['🏢', 'Panchayat Samiti (block)'], ['🏛️', 'Zila Parishad (district)']]],
  [/rainwater harvesting|saving water|every drop|drop by drop/i, 'Rainwater Harvesting', [['🌧️', 'Rain on the roof'], ['🚰', 'Pipe'], ['🪣', 'Filter'], ['🛢️', 'Tank / pit'], ['🚿', 'Use later']]],
  [/\bwaste\b|garbage|recycl|compost|कचरा/i, 'Waste to Use', [['🗑️', 'Separate wet and dry waste'], ['🪱', 'Wet waste → compost'], ['♻️', 'Dry waste → recycle'], ['🌱', 'Compost for plants']]],
];

// the first ready diagram that matches the topic, else the chapter
// A word such as "हृदय" in a poem or "consumer" in Economics is not a science topic,
// so these ready-made diagrams are kept to the subjects they belong to.
const NO_CONCEPT = /^(Hindi|English|Sanskrit|Arts|Drawing|Elements of Design|Computer.*|C Programming|Digital Media|DCA|Tally|.*Maths|Account.*|Business.*|Economics|Principles of Management|Psychology|Sociology|Pedagogy|Childhood.*|.*Law.*|Introduction to Journalism|Front Office|Reasoning)$/;
const EARTH = ['Water Cycle', 'Crop Production', 'Layers of the Earth', 'Panchayati Raj', 'Rainwater Harvesting', 'Waste to Use'];
const ONLY = {
  SST: EARTH, 'Social Science': EARTH, Geography: [...EARTH, 'Food Chain'], 'Pol Science': ['Panchayati Raj'], History: [],
  Physics: ['Electric Circuit', 'States of Matter'], Chemistry: ['States of Matter', 'Water Cycle'],
  'Physical Education': ['Blood Circulation', 'Breathing', 'Digestion'],
};

export function conceptFor(subject, ...texts) {
  if (NO_CONCEPT.test(subject || '')) return null;
  const list = ONLY[subject] ? CONCEPT_DIAGRAMS.filter(([, title]) => ONLY[subject].includes(title)) : CONCEPT_DIAGRAMS;
  for (const text of texts) {
    const hit = list.find(([re]) => re.test(String(text || '')));
    if (hit) return { title: hit[1], steps: hit[2] };
  }
  return null;
}
