// Items found by name. Each entry is [English, Hindi, Telugu].
export const STREAMS = { wet: "#2e7d32", dry: "#1565c0", sanitary: "#c62828", special: "#6a1b9a" };
const list = (stream, text) => text.trim().split("\n").map(line => ({ stream, names: line.split("|") }));
export const ITEMS = [
  ...list("wet", `
Food leftovers|बचा हुआ खाना|మిగిలిన ఆహారం
Vegetable peel|सब्ज़ी के छिलके|కూరగాయల తొక్కలు
Fruit peel|फलों के छिलके|పండ్ల తొక్కలు
Rice|चावल|అన్నం
Roti|रोटी|రొట్టె
Tea leaves|चाय की पत्ती|టీ పొడి చెత్త
Egg shells|अंडे के छिलके|గుడ్డు పెంకులు
Meat and fish bones|मांस-मछली की हड्डियाँ|మాంసం, చేప ఎముకలు
Flowers|फूल|పూలు
Garden leaves|बगीचे के पत्ते|తోట ఆకులు
Coconut shell|नारियल का खोल|కొబ్బరి చిప్ప`),
  ...list("dry", `
Newspaper|अख़बार|వార్తాపత్రిక
Cardboard box|गत्ते का डिब्बा|అట్ట పెట్టె
Notebook paper|कॉपी का काग़ज़|నోట్‌బుక్ కాగితం
Plastic bottle|प्लास्टिक की बोतल|ప్లాస్టిక్ సీసా
Milk packet|दूध का पैकेट|పాల ప్యాకెట్
Chips packet|चिप्स का पैकेट|చిప్స్ ప్యాకెట్
Carry bag|कैरी बैग|క్యారీ బ్యాగ్
Glass bottle|काँच की बोतल|గాజు సీసా
Drink can|ड्रिंक कैन|డ్రింక్ క్యాన్
Aluminium foil|एल्युमिनियम फ़ॉयल|అల్యూమినియం ఫాయిల్
Cloth|कपड़ा|గుడ్డ
Shoes|जूते|చెప్పులు, బూట్లు
Thermocol|थर्माकोल|థర్మోకోల్`),
  ...list("sanitary", `
Diaper|डायपर|డైపర్
Sanitary napkin|सैनिटरी नैपकिन|శానిటరీ నాప్కిన్
Used bandage|इस्तेमाल की हुई पट्टी|వాడిన బ్యాండేజ్
Used cotton swab|इस्तेमाल की हुई रुई|వాడిన దూది`),
  ...list("special", `
Battery|बैटरी|బ్యాటరీ
Phone charger|फ़ोन चार्जर|ఫోన్ ఛార్జర్
Old phone|पुराना फ़ोन|పాత ఫోన్
Light bulb|बल्ब|బల్బు
Tube light|ट्यूब लाइट|ట్యూబ్ లైట్
Medicine|दवाई|మందులు
Syringe|सिरिंज|సిరంజి
Paint can|पेंट का डिब्बा|పెయింట్ డబ్బా
Pesticide bottle|कीटनाशक की बोतल|పురుగుమందు సీసా
Mercury thermometer|पारे वाला थर्मामीटर|పాదరస థర్మామీటర్`)
];
