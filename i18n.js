// All on-screen text in English, Hindi and Telugu. Order in every list: [en, hi, te]
export const LANGS = ["en", "hi", "te"];
export const VOICE = { en: "en-IN", hi: "hi-IN", te: "te-IN" };
const S = {
  tagline: ["Which of India's four bins does it go in? Your photo never leaves your phone.", "यह भारत के चार कूड़ेदानों में से किसमें जाएगा? आपकी फ़ोटो फ़ोन से बाहर नहीं जाती।", "ఇది భారతదేశంలోని నాలుగు చెత్తబుట్టల్లో దేనిలో వేయాలి? మీ ఫోటో ఫోన్ దాటి బయటకు వెళ్లదు."],
  scanTitle: ["Scan a dry item", "सूखी चीज़ स्कैन करें", "పొడి వస్తువును స్కాన్ చేయండి"],
  scanHint: ["Paper, cardboard, glass, metal or plastic. One item, plain background.", "काग़ज़, गत्ता, काँच, धातु या प्लास्टिक। एक चीज़, सादा पृष्ठभूमि।", "కాగితం, అట్ట, గాజు, లోహం లేదా ప్లాస్టిక్. ఒకే వస్తువు, సాదా నేపథ్యం."],
  loading: ["Loading model…", "मॉडल लोड हो रहा है…", "మోడల్ లోడ్ అవుతోంది…"],
  take: ["Take or choose a photo", "फ़ोटो लें या चुनें", "ఫోటో తీయండి లేదా ఎంచుకోండి"],
  modelFail: ["Model failed to load. Search by name below.", "मॉडल लोड नहीं हुआ। नीचे नाम से खोजें।", "మోడల్ లోడ్ కాలేదు. కింద పేరుతో వెతకండి."],
  searchTitle: ["Or find it by name", "या नाम से खोजें", "లేదా పేరుతో వెతకండి"],
  searchHint: ["For food, sanitary items, batteries, medicines and more.", "खाना, सैनिटरी चीज़ें, बैटरी, दवाइयाँ आदि के लिए।", "ఆహారం, శానిటరీ వస్తువులు, బ్యాటరీలు, మందులు మొదలైన వాటికి."],
  placeholder: ["Type a name, e.g. battery", "नाम लिखें, जैसे बैटरी", "పేరు టైప్ చేయండి, ఉదా. బ్యాటరీ"],
  notListed: ["Not in the list yet. Ask your local collector.", "यह सूची में नहीं है। अपने कूड़ा लेने वाले से पूछें।", "ఇది జాబితాలో లేదు. మీ చెత్త సేకరించే వారిని అడగండి."],
  looksLike: ["Looks like {x} ({n}% sure)", "यह {x} लगता है ({n}% भरोसा)", "ఇది {x} లా ఉంది ({n}% నమ్మకం)"],
  cardboard: ["cardboard", "गत्ता", "అట్ట"], glass: ["glass", "काँच", "గాజు"], metal: ["metal", "धातु", "లోహం"], paper: ["paper", "काग़ज़", "కాగితం"], plastic: ["plastic", "प्लास्टिक", "ప్లాస్టిక్"],
  trash: ["mixed, hard-to-recycle waste", "मिला-जुला, मुश्किल से रीसायकल होने वाला कचरा", "కలగలిసిన, రీసైకిల్ చేయడం కష్టమైన చెత్త"],
  trashTip: ["It goes with dry waste, but may not be recyclable. Keep it away from clean recyclables.", "यह सूखे कचरे में जाता है, पर शायद रीसायकल न हो। इसे साफ़ रीसायकल वाली चीज़ों से अलग रखें।", "ఇది పొడి చెత్తలో వేయాలి, కానీ రీసైకిల్ కాకపోవచ్చు. శుభ్రమైన రీసైకిల్ వస్తువులకు దూరంగా ఉంచండి."],
  notSure: ["Not sure", "पक्का नहीं", "ఖచ్చితంగా తెలియదు"],
  cantTell: ["The model can't tell", "मॉडल पहचान नहीं पाया", "మోడల్ గుర్తించలేకపోయింది"],
  retry: ["Try a closer photo on a plain background, or find the item by name below.", "सादी पृष्ठभूमि पर पास से फ़ोटो लें, या नीचे नाम से खोजें।", "సాదా నేపథ్యంలో దగ్గరగా ఫోటో తీయండి, లేదా కింద పేరుతో వెతకండి."],
  badImage: ["Couldn't read that image. Try a JPG or PNG photo.", "फ़ोटो पढ़ी नहीं जा सकी। JPG या PNG आज़माएँ।", "ఫోటో చదవలేకపోయాం. JPG లేదా PNG ప్రయత్నించండి."],
  wet: ["Wet waste", "गीला कचरा", "తడి చెత్త"], dry: ["Dry waste", "सूखा कचरा", "పొడి చెత్త"], sanitary: ["Sanitary waste", "सैनिटरी कचरा", "శానిటరీ చెత్త"], special: ["Special care waste", "विशेष देखभाल वाला कचरा", "ప్రత్యేక జాగ్రత్త చెత్త"],
  wetTip: ["Compost it or give it to the wet-waste collection. Keep plastic out.", "इसकी खाद बनाएँ या गीले कचरे में दें। प्लास्टिक न मिलाएँ।", "దీన్ని కంపోస్ట్ చేయండి లేదా తడి చెత్త సేకరణకు ఇవ్వండి. ప్లాస్టిక్ కలపవద్దు."],
  dryTip: ["Empty, rinse and dry it before binning so it can be recycled.", "डालने से पहले खाली करें, धोएँ और सुखाएँ ताकि रीसायकल हो सके।", "రీసైకిల్ కావాలంటే ఖాళీ చేసి, కడిగి, ఆరబెట్టి వేయండి."],
  sanitaryTip: ["Wrap securely and keep separate from all other waste.", "अच्छी तरह लपेटें और बाकी कचरे से अलग रखें।", "బాగా చుట్టి, మిగతా చెత్త నుండి వేరుగా ఉంచండి."],
  specialTip: ["Do not bin it. Give it to an authorised collector or collection centre.", "इसे कूड़ेदान में न डालें। अधिकृत संग्रहकर्ता या संग्रह केंद्र को दें।", "దీన్ని చెత్తబుట్టలో వేయకండి. అధీకృత సేకరణదారు లేదా సేకరణ కేంద్రానికి ఇవ్వండి."],
  binned: ["I binned it", "मैंने डाल दिया", "నేను వేశాను"], counted: ["Counted ✓", "गिन लिया ✓", "లెక్కించాం ✓"],
  drop: ["Where can I drop it?", "इसे कहाँ डालूँ?", "దీన్ని ఎక్కడ వేయాలి?"],
  listen: ["🔊 Read aloud", "🔊 सुनें", "🔊 చదివి వినిపించు"],
  noVoice: ["This phone has no voice for this language.", "इस फ़ोन में इस भाषा की आवाज़ नहीं है।", "ఈ ఫోన్‌లో ఈ భాషకు వాయిస్ లేదు."],
  nearTitle: ["Find a bin near you", "पास का कूड़ेदान खोजें", "దగ్గరలోని చెత్తబుట్టను కనుగొనండి"],
  nearHint: ["Your location is used to search OpenStreetMap.", "आपकी लोकेशन से OpenStreetMap पर खोज होती है।", "మీ లొకేషన్‌తో OpenStreetMap లో వెతుకుతాం."],
  nearButton: ["Show nearest bins", "पास के कूड़ेदान दिखाएँ", "దగ్గరలోని బుట్టలు చూపించు"],
  noGeo: ["This browser can't share location.", "यह ब्राउज़र लोकेशन नहीं दे सकता।", "ఈ బ్రౌజర్ లొకేషన్ ఇవ్వలేదు."],
  finding: ["Finding you…", "आपकी जगह खोज रहे हैं…", "మీ స్థానాన్ని కనుగొంటున్నాం…"],
  searching: ["Searching within 5 km…", "5 किमी के भीतर खोज रहे हैं…", "5 కి.మీ లోపు వెతుకుతున్నాం…"],
  distNote: ["Straight-line distances. Check that a point takes your item before you go.", "दूरी सीधी रेखा में है। जाने से पहले पक्का करें कि वहाँ आपकी चीज़ ली जाती है।", "దూరాలు సరళరేఖలో. వెళ్లే ముందు అక్కడ మీ వస్తువు తీసుకుంటారో లేదో చూసుకోండి."],
  noBins: ["No bins mapped within 5 km yet. Help by adding one below.", "5 किमी में कोई कूड़ेदान नक्शे पर नहीं है। नीचे से जोड़ने में मदद करें।", "5 కి.మీ లోపు మ్యాప్‌లో బుట్టలు లేవు. కింద ఒకటి చేర్చి సహాయం చేయండి."],
  mapFail: ["The map service didn't answer. Try again in a minute.", "नक्शा सेवा से जवाब नहीं आया। थोड़ी देर में फिर कोशिश करें।", "మ్యాప్ సేవ స్పందించలేదు. కాసేపటి తర్వాత ప్రయత్నించండి."],
  allowLoc: ["Allow location access and try again.", "लोकेशन की अनुमति दें और फिर कोशिश करें।", "లొకేషన్ అనుమతి ఇచ్చి మళ్లీ ప్రయత్నించండి."],
  directions: ["Directions", "रास्ता", "దారి"], away: ["{d} away", "{d} दूर", "{d} దూరంలో"],
  missing: ["Missing a bin? Report it on OpenStreetMap", "कोई कूड़ेदान छूटा है? OpenStreetMap पर बताएँ", "బుట్ట కనిపించడం లేదా? OpenStreetMap లో తెలపండి"],
  repTitle: ["Overflowing bins", "भरे हुए कूड़ेदान", "నిండిపోయిన చెత్తబుట్టలు"],
  repHint: ["Reports are public and show your location at the time you send them.", "रिपोर्ट सार्वजनिक है और भेजते समय की आपकी लोकेशन दिखाती है।", "రిపోర్టులు అందరికీ కనిపిస్తాయి, పంపే సమయంలో మీ లొకేషన్ చూపిస్తాయి."],
  repButton: ["Report an overflowing bin here", "यहाँ भरे कूड़ेदान की रिपोर्ट करें", "ఇక్కడ నిండిన బుట్టను రిపోర్ట్ చేయండి"],
  repSent: ["Report sent. Thank you!", "रिपोर्ट भेज दी। धन्यवाद!", "రిపోర్ట్ పంపాం. ధన్యవాదాలు!"],
  repFail: ["Couldn't reach the report service. Try again.", "रिपोर्ट सेवा तक नहीं पहुँच सके। फिर कोशिश करें।", "రిపోర్ట్ సేవను చేరలేకపోయాం. మళ్లీ ప్రయత్నించండి."],
  repNone: ["No reports in the last 7 days.", "पिछले 7 दिनों में कोई रिपोर्ट नहीं।", "గత 7 రోజుల్లో రిపోర్టులు లేవు."],
  repItem: ["Reported {d}", "{d} को रिपोर्ट", "{d} న రిపోర్ట్"], see: ["See on map", "नक्शे पर देखें", "మ్యాప్‌లో చూడండి"],
  scrapTitle: ["Scrap value", "कबाड़ का दाम", "స్క్రాప్ విలువ"],
  scrapHint: ["Indicative Hyderabad household rates from The Kabadiwala, checked 14 Dec 2026. Your dealer's price may differ.", "The Kabadiwala के हैदराबाद के अनुमानित भाव, 14 दिसंबर 2026 को देखे गए। आपके कबाड़ी का भाव अलग हो सकता है।", "The Kabadiwala నుండి హైదరాబాద్ అంచనా ధరలు, 14 డిసెంబర్ 2026న చూసినవి. మీ వ్యాపారి ధర వేరుగా ఉండవచ్చు."],
  weight: ["Weight in kg", "वज़न (किलो)", "బరువు (కిలోలు)"], about: ["About ₹{n}", "लगभग ₹{n}", "సుమారు ₹{n}"],
  quizTitle: ["Sorting quiz", "छँटाई क्विज़", "వేరుచేత క్విజ్"], quizStart: ["Play 5 questions", "5 सवाल खेलें", "5 ప్రశ్నలు ఆడండి"],
  quizQ: ["Which bin? {x}", "किस कूड़ेदान में? {x}", "ఏ బుట్ట? {x}"], right: ["✓ Correct!", "✓ सही!", "✓ సరైనది!"], wrong: ["✗ It's {x}", "✗ सही जवाब: {x}", "✗ సరైన జవాబు: {x}"],
  next: ["Next", "आगे", "తర్వాత"], score: ["You scored {n} out of 5", "आपका स्कोर: 5 में से {n}", "మీ స్కోరు: 5 లో {n}"],
  installBtn: ["Install app", "ऐप इंस्टॉल करें", "యాప్ ఇన్‌స్టాల్ చేయండి"],
  getTitle: ["Get the app", "ऐप पाएँ", "యాప్ పొందండి"],
  getHint: ["Install BinCheck on your phone or laptop. After the first visit it works offline.", "BinCheck को अपने फ़ोन या लैपटॉप पर इंस्टॉल करें। पहली बार खोलने के बाद यह बिना इंटरनेट भी चलता है।", "BinCheck ను మీ ఫోన్ లేదా ల్యాప్‌టాప్‌లో ఇన్‌స్టాల్ చేయండి. మొదటిసారి తెరిచాక ఇంటర్నెట్ లేకుండా కూడా పనిచేస్తుంది."],
  qrHint: ["Scan with your phone to open BinCheck.", "BinCheck खोलने के लिए फ़ोन से स्कैन करें।", "BinCheck తెరవడానికి ఫోన్‌తో స్కాన్ చేయండి."],
  laptopHint: ["Laptop or Android: tap Install, or use the install icon in the address bar.", "लैपटॉप या Android: इंस्टॉल दबाएँ, या एड्रेस बार का इंस्टॉल आइकन इस्तेमाल करें।", "ల్యాప్‌టాప్ లేదా Android: ఇన్‌స్టాల్ నొక్కండి, లేదా అడ్రస్ బార్‌లోని ఇన్‌స్టాల్ ఐకాన్ వాడండి."],
  iosHint: ["iPhone: tap Share, then Add to Home Screen.", "iPhone: शेयर दबाएँ, फिर होम स्क्रीन पर जोड़ें।", "iPhone: షేర్ నొక్కి, హోమ్ స్క్రీన్‌కు జోడించు ఎంచుకోండి."],
  codeLink: ["Download the source code", "सोर्स कोड डाउनलोड करें", "సోర్స్ కోడ్ డౌన్‌లోడ్ చేయండి"],
  dropHint: ["Or drop a photo here", "या यहाँ फ़ोटो डालें", "లేదా ఇక్కడ ఫోటో వేయండి"],
  tabScan: ["Scan", "स्कैन", "స్కాన్"], tabBins: ["Bins", "कूड़ेदान", "బుట్టలు"], tabScrap: ["Scrap", "कबाड़", "స్క్రాప్"],
  tabQuiz: ["Quiz", "क्विज़", "క్విజ్"], tabAI: ["AI", "AI", "AI"], tabApp: ["App", "ऐप", "యాప్"],
  heroTitle: ["Which bin does it go in?", "यह किस कूड़ेदान में जाएगा?", "ఇది ఏ చెత్తబుట్టలో వేయాలి?"],
  heroText: ["Point your camera at any item. BinCheck tells you which of India's four bins it belongs in, finds the nearest drop-off point, and works offline. Your photo never leaves your phone.", "किसी भी चीज़ पर कैमरा रखें। BinCheck बताता है कि वह भारत के चार कूड़ेदानों में से किसमें जाएगी, पास का ड्रॉप-ऑफ़ पॉइंट खोजता है, और बिना इंटरनेट भी चलता है। आपकी फ़ोटो फ़ोन से बाहर नहीं जाती।", "ఏదైనా వస్తువుపై కెమెరా పెట్టండి. అది భారతదేశంలోని నాలుగు చెత్తబుట్టల్లో ఏదో BinCheck చెబుతుంది, దగ్గరలోని డ్రాప్-ఆఫ్ పాయింట్‌ను కనుగొంటుంది, ఇంటర్నెట్ లేకుండా కూడా పనిచేస్తుంది. మీ ఫోటో ఫోన్ దాటి బయటకు వెళ్లదు."],
  getStarted: ["Get Started", "शुरू करें", "ప్రారంభించండి"],
  navFeatures: ["Features", "सुविधाएँ", "ఫీచర్లు"], navAI: ["How it works", "यह कैसे काम करता है", "ఇది ఎలా పనిచేస్తుంది"],
  featTitle: ["Built for India's 2026 four-bin rules", "भारत के 2026 के चार-कूड़ेदान नियमों के लिए", "భారతదేశ 2026 నాలుగు-బుట్టల నియమాల కోసం"],
  f1t: ["Scan", "स्कैन", "స్కాన్"], f1d: ["Photograph a dry item and get the right bin in a second.", "सूखी चीज़ की फ़ोटो लें और एक सेकंड में सही कूड़ेदान पाएँ।", "పొడి వస్తువు ఫోటో తీస్తే ఒక్క సెకనులో సరైన చెత్తబుట్ట తెలుస్తుంది."],
  f2t: ["Find a bin", "कूड़ेदान खोजें", "చెత్తబుట్ట కనుగొనండి"], f2d: ["See the nearest bins and recycling points, with directions.", "पास के कूड़ेदान और रीसायकल पॉइंट रास्ते के साथ देखें।", "దగ్గరలోని చెత్తబుట్టలు, రీసైకిల్ పాయింట్లను దారితో చూడండి."],
  f3t: ["Private and offline", "निजी और ऑफ़लाइन", "ప్రైవేట్ మరియు ఆఫ్‌లైన్"], f3d: ["The AI runs on your device. No account and no upload.", "AI आपके डिवाइस पर चलता है। न अकाउंट, न अपलोड।", "AI మీ పరికరంలోనే నడుస్తుంది. అకౌంట్ లేదు, అప్‌లోడ్ లేదు."],
  recTitle: ["Your sorting record", "आपका रिकॉर्ड", "మీ రికార్డు"],
  recHint: ["Tap “I binned it” to count an item. Saved only in this browser.", "चीज़ गिनने के लिए “मैंने डाल दिया” दबाएँ। सिर्फ़ इसी ब्राउज़र में सहेजा जाता है।", "లెక్కించడానికి “నేను వేశాను” నొక్కండి. ఈ బ్రౌజర్‌లో మాత్రమే సేవ్ అవుతుంది."]
};
let lang = "en";
try { const l = localStorage.getItem("bincheck-lang"); if (LANGS.includes(l)) lang = l; } catch {}
export const getLang = () => lang;
export const pick = list => list[LANGS.indexOf(lang)];
export const t = (key, vars = {}) => pick(S[key]).replace(/\{(\w)\}/g, (_, v) => vars[v]);
export function setLang(l) {
  lang = l;
  try { localStorage.setItem("bincheck-lang", l); } catch {}
  applyLang();
  document.dispatchEvent(new Event("langchange"));
}
export function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
  document.querySelectorAll("[data-ph]").forEach(e => { e.placeholder = t(e.dataset.ph); e.setAttribute("aria-label", e.placeholder); });
}
