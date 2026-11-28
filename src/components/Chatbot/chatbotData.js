// Knowledge base for the TASPEF public-site chatbot.
// 100% client-side. Do NOT import members.json, services/api.js or any admin data here.

export const LOGO_SRC = "/assets/images/taspef-logo.png";
export const AVATAR_SRC = "/assets/images/julie-avatar.png";
export const SUPPORTED_LANGS = ["en", "ta", "hi"];

// Maps i18n.language ("en", "ta-IN", "hi", ...) to a supported language, defaulting to English.
export function pickLang(code) {
  const short = String(code || "en").slice(0, 2).toLowerCase();
  return SUPPORTED_LANGS.includes(short) ? short : "en";
}

export const UI = {
  title: { en: "JULIE", ta: "JULIE", hi: "JULIE" },
  subtitle: {
    en: "Ask me about this website",
    ta: "இந்த இணையதளம் பற்றி கேளுங்கள்",
    hi: "इस वेबसाइट के बारे में पूछें",
  },
  welcome: {
    en: "Hello! Welcome to the TASPEF website. What would you like to know about?",
    ta: "வணக்கம்! TASPEF இணையதளத்திற்கு வரவேற்கிறோம். எதைப் பற்றி அறிய விரும்புகிறீர்கள்?",
    hi: "नमस्ते! TASPEF वेबसाइट में आपका स्वागत है। आप किस विषय के बारे में जानना चाहते हैं?",
  },
  menuPrompt: {
    en: "Sure! What would you like to know about?",
    ta: "சரி! எதைப் பற்றி அறிய விரும்புகிறீர்கள்?",
    hi: "ठीक है! आप किस बारे में जानना चाहेंगे?",
  },
  typing: { en: "JULIE is typing...", ta: "JULIE is typing...", hi: "JULIE is typing..." },
  networkError: { en: "I could not connect just now. Please try again.", ta: "I could not connect just now. Please try again.", hi: "I could not connect just now. Please try again." },
  retry: { en: "Retry", ta: "Retry", hi: "Retry" },
  fallback: {
    en: "Sorry, I could not find a matching answer. Please pick one of the topics below or try different words.",
    ta: "மன்னிக்கவும், பொருத்தமான பதில் கிடைக்கவில்லை. கீழே உள்ள தலைப்புகளில் ஒன்றைத் தேர்வு செய்யவும் அல்லது வேறு சொற்களில் கேட்கவும்.",
    hi: "क्षमा करें, इसका उपयुक्त उत्तर नहीं मिला। कृपया नीचे दिए गए विषयों में से चुनें या अलग शब्दों में पूछें।",
  },
  moreHint: {
    en: "You can also ask:",
    ta: "நீங்கள் இதையும் கேட்கலாம்:",
    hi: "आप यह भी पूछ सकते हैं:",
  },
  placeholder: {
    en: "Type a question or keyword…",
    ta: "கேள்வி அல்லது சொல்லைத் தட்டச்சு செய்யவும்…",
    hi: "प्रश्न या कीवर्ड लिखें…",
  },
  send: { en: "Send", ta: "அனுப்பு", hi: "भेजें" },
  backToMenu: {
    en: "Back to Main Menu",
    ta: "முதன்மை பட்டியலுக்குத் திரும்பு",
    hi: "मुख्य मेनू पर वापस",
  },
  reset: { en: "Reset chat", ta: "அரட்டையை மீட்டமை", hi: "चैट रीसेट करें" },
  close: { en: "Close chat", ta: "அரட்டையை மூடு", hi: "चैट बंद करें" },
  open: { en: "Open chat", ta: "அரட்டையைத் திற", hi: "चैट खोलें" },
};

const MINUTES_PDF =
  "/assets/Minutes_of_the_TASPEF_EC_meeting_held_on%206th_June_2026_.pdf";

// type "route" -> React Router <Link>, type "pdf" -> <a target="_blank">
const LINKS = {
  home: { type: "route", to: "/", label: { en: "Home Page", ta: "முகப்புப் பக்கம்", hi: "होम पेज" } },
  officeBearers: { type: "route", to: "/office-bearers", label: { en: "Office Bearers", ta: "நிர்வாகிகள்", hi: "पदाधिकारी" } },
  agmReports: { type: "route", to: "/agm-reports", label: { en: "AGM Reports", ta: "AGM அறிக்கைகள்", hi: "AGM रिपोर्ट" } },
  minutesPdf: { type: "pdf", href: MINUTES_PDF, label: { en: "EC Minutes (PDF)", ta: "EC கூட்டக் குறிப்புகள் (PDF)", hi: "EC कार्यवृत्त (PDF)" } },
  eMagazines: { type: "route", to: "/e-magazines", label: { en: "E-Magazines", ta: "மின்னிதழ்கள்", hi: "ई-पत्रिकाएँ" } },
  files: { type: "route", to: "/files", label: { en: "File Library", ta: "கோப்பு நூலகம்", hi: "फ़ाइल लाइब्रेरी" } },
  gallery: { type: "route", to: "/gallery", label: { en: "Gallery", ta: "புகைப்படத் தொகுப்பு", hi: "गैलरी" } },
  quiz: { type: "route", to: "/quiz", label: { en: "Forest Quiz", ta: "வன வினாடி வினா", hi: "वन क्विज़" } },
  members: { type: "route", to: "/members", label: { en: "Members", ta: "உறுப்பினர்கள்", hi: "सदस्य" } },
  directoryPdf: { type: "pdf", href: "/IFS_Directory.pdf", label: { en: "2024 TASPEF Directory (PDF)", ta: "2024 TASPEF கோப்பகம் (PDF)", hi: "2024 TASPEF निर्देशिका (PDF)" } },
};

// Main-menu chips. entryId points at the entry shown when the chip is clicked.
export const CATEGORIES = [
  { id: "about", entryId: "about-main", label: { en: "About TASPEF & Office Bearers", ta: "TASPEF பற்றி & நிர்வாகிகள்", hi: "TASPEF के बारे में और पदाधिकारी" } },
  { id: "agm", entryId: "agm-main", label: { en: "AGM Reports & EC Minutes", ta: "AGM அறிக்கைகள் & EC கூட்டக் குறிப்புகள்", hi: "AGM रिपोर्ट और EC कार्यवृत्त" } },
  { id: "emag", entryId: "emag-main", label: { en: "E-Magazines (Namathu Vanam)", ta: "மின்னிதழ்கள் (நமது வனம்)", hi: "ई-पत्रिकाएँ (नमथु वनम)" } },
  { id: "files", entryId: "files-main", label: { en: "File Library & Circulars", ta: "கோப்பு நூலகம் & சுற்றறிக்கைகள்", hi: "फ़ाइल लाइब्रेरी और परिपत्र" } },
  { id: "gallery", entryId: "gallery-main", label: { en: "Gallery & Forest Quiz", ta: "புகைப்படத் தொகுப்பு & வன வினாடி வினா", hi: "गैलरी और वन क्विज़" } },
  { id: "member", entryId: "member-main", label: { en: "Membership & Contact Info", ta: "உறுப்பினர் & தொடர்புத் தகவல்", hi: "सदस्यता और संपर्क जानकारी" } },
];

export const ENTRIES = [
  {
    id: "about-main",
    category: "about",
    question: { en: "What is TASPEF?", ta: "TASPEF என்றால் என்ன?", hi: "TASPEF क्या है?" },
    answer: {
      en: "TASPEF's mission and objectives are described on the Home page. The Office Bearers page gives an overview of the current leadership team.",
      ta: "TASPEF-இன் நோக்கம் மற்றும் இலக்குகள் முகப்புப் பக்கத்தில் விளக்கப்பட்டுள்ளன. தற்போதைய நிர்வாகக் குழுவின் விவரங்களை நிர்வாகிகள் பக்கத்தில் காணலாம்.",
      hi: "TASPEF का उद्देश्य और लक्ष्य होम पेज पर बताए गए हैं। वर्तमान नेतृत्व की जानकारी पदाधिकारी पृष्ठ पर देखें।",
    },
    links: [LINKS.home, LINKS.officeBearers],
    keywords: ["taspef", "about", "mission", "objective", "objectives", "aim", "organisation", "organization", "நோக்கம்", "பற்றி", "முகப்பு", "उद्देश्य", "लक्ष्य", "बारे"],
  },
  {
    id: "about-bearers",
    category: "about",
    question: { en: "Who are the office bearers?", ta: "நிர்வாகிகள் யார்?", hi: "पदाधिकारी कौन हैं?" },
    answer: {
      en: "The Office Bearers page lists the Patron (A. Udhayan, IFS, PCCF & HoFF), Executive President (Mr V. Prabhakaran), General Secretary (Mr D. Arun), Vice President (Mr S. Deepalingam), Joint Secretary (Mr G. Sivagurunathan), Treasurer (Mr S. Velumani), and Executive Committee members.",
      ta: "நிர்வாகிகள் பக்கத்தில் புரவலர் (A. உதயன், IFS), செயல் தலைவர் (திரு V. பிரபாகரன்), பொதுச் செயலாளர் (திரு D. அருண்), துணைத் தலைவர் (திரு S. தீபாலிங்கம்), இணைச் செயலாளர் (திரு G. சிவகுருநாதன்), பொருளாளர் (திரு S. வேலுமணி) மற்றும் செயற்குழு உறுப்பினர்கள் பட்டியலிடப்பட்டுள்ளனர்.",
      hi: "पदाधिकारी पृष्ठ पर संरक्षक (A. उदयन, IFS), कार्यकारी अध्यक्ष (श्री V. प्रभाकरन), महासचिव (श्री D. अरुण), उपाध्यक्ष (श्री S. दीपालिंगम), संयुक्त सचिव (श्री G. शिवगुरुनाथन), कोषाध्यक्ष (श्री S. वेलुमणि) और कार्यकारिणी सदस्य सूचीबद्ध हैं।",
    },
    links: [LINKS.officeBearers],
    keywords: ["office", "bearer", "bearers", "president", "secretary", "treasurer", "patron", "leadership", "leaders", "committee", "prabhakaran", "arun", "udhayan", "velumani", "நிர்வாகிகள்", "தலைவர்", "செயலாளர்", "பொருளாளர்", "पदाधिकारी", "अध्यक्ष", "सचिव", "कोषाध्यक्ष"],
  },
  {
    id: "about-registration",
    category: "about",
    question: { en: "What is TASPEF's registration number?", ta: "TASPEF-இன் பதிவு எண் என்ன?", hi: "TASPEF का पंजीकरण नंबर क्या है?" },
    answer: {
      en: "TASPEF (Tamil Nadu Association of Senior Professionals of Environment and Forests) is registered under Regn. No. 270/2007 dated 10.09.2007, working together to protect and conserve Tamil Nadu's forests and wildlife.",
      ta: "TASPEF (தமிழ்நாடு சுற்றுச்சூழல் மற்றும் வனத்துறை மூத்த நிபுணர்கள் சங்கம்) 10.09.2007 தேதியிட்ட பதிவு எண் 270/2007 கீழ் பதிவு செய்யப்பட்டுள்ளது; தமிழ்நாட்டின் காடுகள் மற்றும் வனவிலங்குகளைப் பாதுகாக்க இணைந்து செயல்படுகிறது.",
      hi: "TASPEF (तमिलनाडु पर्यावरण और वन वरिष्ठ पेशेवर संघ) 10.09.2007 दिनांकित पंजीकरण संख्या 270/2007 के तहत पंजीकृत है और तमिलनाडु के वनों व वन्यजीवों के संरक्षण के लिए कार्य करता है।",
    },
    links: [LINKS.officeBearers, LINKS.home],
    keywords: ["registration", "regn", "270", "2007", "full", "form", "meaning", "stand", "society", "wildlife", "forests", "பதிவு", "எண்", "पंजीकरण", "संख्या"],
  },
  {
    id: "about-directory",
    category: "about",
    question: { en: "Where is the 2024 TASPEF Directory?", ta: "2024 TASPEF கோப்பகம் எங்கே உள்ளது?", hi: "2024 TASPEF निर्देशिका कहाँ है?" },
    answer: {
      en: "The 2024 TASPEF Directory (IFS Directory) is available directly as a PDF from the site header or via the link below.",
      ta: "2024 TASPEF கோப்பகம் (IFS Directory) இணையதளத்தின் மேல் பட்டியிலும் கீழே உள்ள இணைப்பிலும் PDF ஆகக் கிடைக்கிறது.",
      hi: "2024 TASPEF निर्देशिका (IFS Directory) वेबसाइट के हेडर और नीचे दिए गए लिंक से सीधे PDF के रूप में उपलब्ध है।",
    },
    links: [LINKS.directoryPdf],
    keywords: ["directory", "ifs", "2024", "pdf", "booklet", "contacts", "கோப்பகம்", "निर्देशिका"],
  },
  {
    id: "about-languages",
    category: "about",
    question: { en: "Which languages does this website support?", ta: "இந்த இணையதளம் எந்த மொழிகளை ஆதரிக்கிறது?", hi: "यह वेबसाइट किन भाषाओं में उपलब्ध है?" },
    answer: {
      en: "The website and this assistant support English (EN), Tamil (தமிழ்), and Hindi (हिंदी). Use the language buttons in the top navigation bar to switch languages anytime.",
      ta: "இந்த இணையதளமும் உதவியாளரும் ஆங்கிலம் (EN), தமிழ், மற்றும் இந்தி (हिंदी) ஆகிய மொழிகளை ஆதரிக்கின்றன. மேல் பட்டியில் உள்ள மொழி பொத்தான்கள் மூலம் எப்போது வேண்டுமானாலும் மொழியை மாற்றலாம்.",
      hi: "यह वेबसाइट और चैटबॉट अंग्रेज़ी (EN), तमिल (தமிழ்) और हिंदी भाषाओं का समर्थन करते हैं। ऊपर नेविगेशन बार में दिए गए भाषा बटन से आप कभी भी भाषा बदल सकते हैं।",
    },
    links: [LINKS.home],
    keywords: ["language", "languages", "tamil", "hindi", "english", "translate", "switch", "மொழி", "தமிழ்", "இந்தி", "भाषा", "हिंदी", "तमिल"],
  },
  {
    id: "agm-main",
    category: "agm",
    question: { en: "Where are the AGM reports?", ta: "AGM அறிக்கைகள் எங்கே உள்ளன?", hi: "AGM रिपोर्ट कहाँ हैं?" },
    answer: {
      en: "AGM reports are listed on the AGM Reports page, and each report has its own detail page. The minutes of the EC meeting held on 6 June 2026 are available as a PDF.",
      ta: "AGM அறிக்கைகள் AGM அறிக்கைகள் பக்கத்தில் பட்டியலிடப்பட்டுள்ளன; ஒவ்வொரு அறிக்கைக்கும் தனி விவரப் பக்கம் உண்டு. 2026 ஜூன் 6 அன்று நடைபெற்ற EC கூட்டத்தின் குறிப்புகள் PDF ஆகக் கிடைக்கின்றன.",
      hi: "AGM रिपोर्ट AGM रिपोर्ट पृष्ठ पर सूचीबद्ध हैं और हर रिपोर्ट का अलग विवरण पृष्ठ है। 6 जून 2026 को हुई EC बैठक का कार्यवृत्त PDF में उपलब्ध है।",
    },
    links: [LINKS.agmReports, LINKS.minutesPdf],
    keywords: ["agm", "annual", "general", "meeting", "report", "reports", "ec", "minutes", "executive", "அறிக்கை", "அறிக்கைகள்", "கூட்டம்", "ஆண்டு", "रिपोर्ट", "बैठक", "कार्यवृत्त", "वार्षिक"],
  },
  {
    id: "agm-minutes",
    category: "agm",
    question: { en: "What did the 6 June 2026 EC meeting record?", ta: "2026 ஜூன் 6 EC கூட்டத்தில் என்ன பதிவு செய்யப்பட்டது?", hi: "6 जून 2026 की EC बैठक में क्या दर्ज हुआ?" },
    answer: {
      en: "The minutes of the EC meeting held on 6 June 2026 recorded resolutions including the expenditure for the Namathu Vanam e-magazine and 5 September 2026 as the AGM date. That is a historical, recorded decision, so please open the PDF for the exact wording.",
      ta: "2026 ஜூன் 6 அன்று நடைபெற்ற EC கூட்டக் குறிப்புகளில், நமது வனம் மின்னிதழுக்கான செலவு மற்றும் AGM நடைபெறும் தேதியாக 2026 செப்டம்பர் 5 உள்ளிட்ட தீர்மானங்கள் பதிவாகியுள்ளன. இது ஏற்கனவே பதிவு செய்யப்பட்ட முடிவு; சரியான வாசகத்திற்கு PDF-ஐத் திறந்து பார்க்கவும்.",
      hi: "6 जून 2026 की EC बैठक के कार्यवृत्त में नमथु वनम ई-पत्रिका के व्यय और 5 सितंबर 2026 को AGM की तिथि के रूप में दर्ज करने सहित प्रस्ताव दर्ज हैं। यह पहले से दर्ज किया गया निर्णय है; सटीक शब्दों के लिए कृपया PDF खोलें।",
    },
    links: [LINKS.minutesPdf],
    keywords: ["agm", "minutes", "june", "6th", "resolution", "resolutions", "expenditure", "september", "date", "ec", "தீர்மானம்", "தீர்மானங்கள்", "செப்டம்பர்", "ஜூன்", "प्रस्ताव", "सितंबर", "जून", "तिथि"],
  },
  {
    id: "agm-venue",
    category: "agm",
    question: { en: "Where are AGM meetings usually held?", ta: "AGM கூட்டங்கள் வழக்கமாக எங்கே நடைபெறும்?", hi: "AGM बैठकें आमतौर पर कहाँ होती हैं?" },
    answer: {
      en: "Recent Annual General Body Meetings (such as the XVIII and XIX AGMs) were held at the IFS Officers Mess, Velachery, Chennai. Check the AGM Reports page for the latest invitation poster, dates, and recorded resolutions.",
      ta: "சமீபத்திய ஆண்டு பொதுக்குழு கூட்டங்கள் (XVIII மற்றும் XIX AGM போன்றவை) சென்னை வேளச்சேரியில் உள்ள IFS அதிகாரிகள் மெஸ்ஸில் நடைபெற்றன. சமீபத்திய அழைப்பிதழ், தேதிகள் மற்றும் தீர்மானங்களுக்கு AGM அறிக்கைகள் பக்கத்தைப் பார்க்கவும்.",
      hi: "हाल की वार्षिक आम बैठकें (जैसे XVIII और XIX AGM) वेलाचेरी, चेन्नई स्थित IFS ऑफिसर्स मेस में आयोजित की गईं। नवीनतम आमंत्रण, तिथियों और प्रस्तावों के लिए AGM रिपोर्ट पृष्ठ देखें।",
    },
    links: [LINKS.agmReports],
    keywords: ["venue", "velachery", "velacherry", "mess", "where", "held", "invitation", "invite", "poster", "இடம்", "வேளச்சேரி", "अजेंडा", "स्थान", "वेलाचेरी"],
  },
  {
    id: "agm-download",
    category: "agm",
    question: { en: "Can I view or download AGM reports?", ta: "AGM அறிக்கைகளைப் பார்க்கவோ பதிவிறக்கவோ முடியுமா?", hi: "क्या मैं AGM रिपोर्ट देख या डाउनलोड कर सकता हूँ?" },
    answer: {
      en: "Yes! On the AGM Reports page, click 'View Report' on any published report to read its details and agenda resolutions, or click 'Download' when a PDF file is attached.",
      ta: "ஆம்! AGM அறிக்கைகள் பக்கத்தில், வெளியிடப்பட்ட எந்த அறிக்கையிலும் 'View Report' என்பதைக் கிளிக் செய்து விவரங்களைப் படிக்கலாம்; PDF இணைக்கப்பட்டிருந்தால் 'Download' மூலம் பதிவிறக்கலாம்.",
      hi: "हाँ! AGM रिपोर्ट पृष्ठ पर किसी भी प्रकाशित रिपोर्ट के विवरण और प्रस्ताव पढ़ने के लिए 'View Report' पर क्लिक करें, या PDF संलग्न होने पर 'Download' पर क्लिक करें।",
    },
    links: [LINKS.agmReports],
    keywords: ["download", "view", "agenda", "pdf", "report", "reports", "பதிவிறக்கம்", "பார்க்க", "डाउनलोड", "देखें"],
  },
  {
    id: "emag-main",
    category: "emag",
    question: { en: "Tell me about Namathu Vanam", ta: "நமது வனம் பற்றிச் சொல்லுங்கள்", hi: "नमथु वनम के बारे में बताइए" },
    answer: {
      en: "Namathu Vanam is TASPEF's e-magazine. Issues can be read online on the E-Magazines page, and each issue opens on its own detail page.",
      ta: "நமது வனம் TASPEF-இன் மின்னிதழ். இதழ்களை மின்னிதழ்கள் பக்கத்தில் ஆன்லைனில் படிக்கலாம்; ஒவ்வொரு இதழும் தனிப் பக்கத்தில் திறக்கும்.",
      hi: "नमथु वनम TASPEF की ई-पत्रिका है। अंक ई-पत्रिकाएँ पृष्ठ पर ऑनलाइन पढ़े जा सकते हैं और हर अंक अपने विवरण पृष्ठ पर खुलता है।",
    },
    links: [LINKS.eMagazines],
    keywords: ["namathu", "vanam", "magazine", "magazines", "e-magazine", "e-magazines", "emagazine", "issue", "issues", "newsletter", "இதழ்", "இதழ்கள்", "மின்னிதழ்", "மின்னிதழ்கள்", "நமது", "வனம்", "पत्रिका", "पत्रिकाएँ", "अंक", "नमथु", "वनम"],
  },
  {
    id: "emag-read",
    category: "emag",
    question: { en: "How do I read an issue?", ta: "இதழை எப்படிப் படிப்பது?", hi: "अंक कैसे पढ़ें?" },
    answer: {
      en: "Open the E-Magazines page and choose the issue you want. It opens on its own page where you can read it.",
      ta: "மின்னிதழ்கள் பக்கத்தைத் திறந்து விரும்பிய இதழைத் தேர்வு செய்யுங்கள். அது தனிப் பக்கத்தில் திறக்கும்; அங்கே படிக்கலாம்.",
      hi: "ई-पत्रिकाएँ पृष्ठ खोलें और अपना पसंदीदा अंक चुनें। वह अपने पृष्ठ पर खुलेगा जहाँ आप उसे पढ़ सकते हैं।",
    },
    links: [LINKS.eMagazines],
    keywords: ["read", "open", "issue", "issues", "latest", "படிக்க", "படிப்பது", "पढ़ें", "पढ़ना"],
  },
  {
    id: "emag-editorial",
    category: "emag",
    question: { en: "Who is on the Namathu Vanam Editorial Board?", ta: "நமது வனம் ஆசிரியர் குழுவில் யார் உள்ளனர்?", hi: "नमथु वनम संपादकीय मंडल में कौन हैं?" },
    answer: {
      en: "The Namathu Vanam Editorial Board is led by Editor Thiru V. Prabhakaran, IFS (APCCF Retd.), along with members Thiru D. Arun, IFS (CF Retd.), Dr. S. Paulraj, IFS (CF Retd.), Thiru G. Ramprasad (AD Statistics Retd.), and Thiru G. Sivagurunathan (ACF Retd.).",
      ta: "நமது வனம் ஆசிரியர் குழுவிற்கு ஆசிரியர் திரு V. பிரபாகரன், IFS (APCCF ஓய்வு) தலைமை தாங்குகிறார்; உறுப்பினர்களாக திரு D. அருண், IFS, முனைவர் S. பால்ராஜ், IFS, திரு G. ராம்ப்ரசாத், மற்றும் திரு G. சிவகுருநாதன் ஆகியோர் உள்ளனர்.",
      hi: "नमथु वनम संपादकीय मंडल का नेतृत्व संपादक थिरु V. प्रभाकरन, IFS (APCCF सेवानिवृत्त) करते हैं, और सदस्यों में थिरु D. अरुण, डॉ. S. पॉलराज, थिरु G. रामप्रसाद और थिरु G. शिवगुरुनाथन शामिल हैं।",
    },
    links: [LINKS.eMagazines],
    keywords: ["editorial", "board", "editor", "team", "namadhu", "namathu", "ஆசிரியர்", "குழு", "संपादक", "संपादकीय", "मंडल"],
  },
  {
    id: "emag-previous",
    category: "emag",
    question: { en: "Can I view previous issues or download PDFs?", ta: "முந்தைய இதழ்களைப் பார்க்கவோ PDF பதிவிறக்கவோ முடியுமா?", hi: "क्या मैं पुराने अंक देख सकता हूँ या PDF डाउनलोड कर सकता हूँ?" },
    answer: {
      en: "Yes. On the E-Magazines page, use the 'Sort By' dropdown to switch between 'Latest Issue' and 'Previous Issue', then view any issue online or download its PDF.",
      ta: "ஆம். மின்னிதழ்கள் பக்கத்தில் 'Sort By' தேர்வு மூலம் 'Latest Issue' மற்றும் 'Previous Issue' இடையே மாற்றி, எந்த இதழையும் ஆன்லைனில் பார்க்கவோ PDF பதிவிறக்கவோ செய்யலாம்.",
      hi: "हाँ। ई-पत्रिकाएँ पृष्ठ पर 'Sort By' ड्रॉपडाउन से 'Latest Issue' और 'Previous Issue' के बीच बदलें, फिर किसी भी अंक को ऑनलाइन देखें या PDF डाउनलोड करें।",
    },
    links: [LINKS.eMagazines],
    keywords: ["previous", "old", "archive", "back", "sort", "download", "pdf", "முந்தைய", "பதிவிறக்க", "पुराने", "पिछले", "डाउनलोड"],
  },
  {
    id: "files-main",
    category: "files",
    question: { en: "Where is the File Library?", ta: "கோப்பு நூலகம் எங்கே உள்ளது?", hi: "फ़ाइल लाइब्रेरी कहाँ है?" },
    answer: {
      en: "Circulars and other shared documents are kept in the File Library. Open it to browse and view the files.",
      ta: "சுற்றறிக்கைகள் மற்றும் பகிரப்பட்ட பிற ஆவணங்கள் கோப்பு நூலகத்தில் உள்ளன. அதைத் திறந்து கோப்புகளைப் பார்க்கலாம்.",
      hi: "परिपत्र और अन्य साझा दस्तावेज़ फ़ाइल लाइब्रेरी में रखे गए हैं। इसे खोलकर फ़ाइलें देख सकते हैं।",
    },
    links: [LINKS.files],
    keywords: ["file", "files", "library", "document", "documents", "download", "form", "forms", "pdf", "கோப்பு", "கோப்புகள்", "ஆவணம்", "ஆவணங்கள்", "फ़ाइल", "फाइल", "दस्तावेज़", "दस्तावेज"],
  },
  {
    id: "files-circulars",
    category: "files",
    question: { en: "Where can I find circulars?", ta: "சுற்றறிக்கைகளை எங்கே காணலாம்?", hi: "परिपत्र कहाँ मिलेंगे?" },
    answer: {
      en: "Please check the File Library page for circulars and other official documents.",
      ta: "சுற்றறிக்கைகள் மற்றும் பிற அதிகாரப்பூர்வ ஆவணங்களுக்கு கோப்பு நூலகப் பக்கத்தைப் பார்க்கவும்.",
      hi: "परिपत्रों और अन्य आधिकारिक दस्तावेज़ों के लिए फ़ाइल लाइब्रेरी पृष्ठ देखें।",
    },
    links: [LINKS.files],
    keywords: ["circular", "circulars", "notice", "notices", "order", "orders", "சுற்றறிக்கை", "சுற்றறிக்கைகள்", "परिपत्र", "सूचना"],
  },
  {
    id: "files-preview",
    category: "files",
    question: { en: "Can I preview files before downloading?", ta: "பதிவிறக்குவதற்கு முன் கோப்புகளைப் பார்க்க முடியுமா?", hi: "क्या मैं डाउनलोड करने से पहले फ़ाइलों का पूर्वावलोकन कर सकता हूँ?" },
    answer: {
      en: "Yes! In the File Library, PDFs and images can be previewed directly in a popup window, and you can also download any file directly to your device.",
      ta: "ஆம்! கோப்பு நூலகத்தில் PDF மற்றும் படங்களை நேரடியாகப் பாப்-அப் சாளரத்தில் முன்னோட்டம் பார்க்கலாம்; மேலும் எந்தக் கோப்பையும் பதிவிறக்கலாம்.",
      hi: "हाँ! फ़ाइल लाइब्रेरी में PDF और छवियों का सीधे पॉपअप विंडो में पूर्वावलोकन किया जा सकता है, और आप किसी भी फ़ाइल को डाउनलोड भी कर सकते हैं।",
    },
    links: [LINKS.files],
    keywords: ["preview", "open", "view", "image", "pdf", "download", "முன்னோட்டம்", "பார்க்க", "पूर्वावलोकन", "देखें"],
  },
  {
    id: "gallery-main",
    category: "gallery",
    question: { en: "What is in the Gallery?", ta: "புகைப்படத் தொகுப்பில் என்ன உள்ளது?", hi: "गैलरी में क्या है?" },
    answer: {
      en: "The Gallery page shows photos shared by TASPEF. You can also try the Forest Quiz.",
      ta: "புகைப்படத் தொகுப்புப் பக்கத்தில் TASPEF பகிர்ந்த புகைப்படங்களைக் காணலாம். வன வினாடி வினாவையும் முயற்சிக்கலாம்.",
      hi: "गैलरी पृष्ठ पर TASPEF द्वारा साझा की गई तस्वीरें देखी जा सकती हैं। आप वन क्विज़ भी आज़मा सकते हैं।",
    },
    links: [LINKS.gallery, LINKS.quiz],
    keywords: ["gallery", "photo", "photos", "picture", "pictures", "images", "album", "புகைப்படம்", "புகைப்படங்கள்", "படங்கள்", "गैलरी", "तस्वीर", "तस्वीरें", "फोटो"],
  },
  {
    id: "gallery-quiz",
    category: "gallery",
    question: { en: "How do I take the Forest Quiz?", ta: "வன வினாடி வினாவை எப்படி எடுப்பது?", hi: "वन क्विज़ कैसे खेलें?" },
    answer: {
      en: "Open the Forest Quiz page and answer the questions. You will see your result when you finish.",
      ta: "வன வினாடி வினாப் பக்கத்தைத் திறந்து கேள்விகளுக்குப் பதிலளியுங்கள். முடித்ததும் உங்கள் முடிவைக் காணலாம்.",
      hi: "वन क्विज़ पृष्ठ खोलें और प्रश्नों के उत्तर दें। पूरा करने पर आपका परिणाम दिखेगा।",
    },
    links: [LINKS.quiz],
    keywords: ["quiz", "forest", "test", "question", "questions", "game", "result", "score", "வினாடி", "வினா", "வன", "क्विज़", "क्विज", "वन", "परिणाम"],
  },
  {
    id: "gallery-categories",
    category: "gallery",
    question: { en: "What photo categories are in the Gallery?", ta: "புகைப்படத் தொகுப்பில் என்னென்ன பிரிவுகள் உள்ளன?", hi: "गैलरी में कौन-कौन सी श्रेणियाँ हैं?" },
    answer: {
      en: "The Gallery organizes photos into categories including New Arrivals, Meetings, and Wild Life. Select any category to browse photos and open them full-screen.",
      ta: "புகைப்படத் தொகுப்பில் புதிய வரவுகள் (New Arrivals), கூட்டங்கள் (Meetings), மற்றும் வனவிலங்குகள் (Wild Life) போன்ற பிரிவுகள் உள்ளன. எந்தப் பிரிவையும் தேர்வு செய்து புகைப்படங்களைப் பார்க்கலாம்.",
      hi: "गैलरी में New Arrivals, Meetings और Wild Life जैसी श्रेणियाँ हैं। किसी भी श्रेणी को चुनकर फ़ोटो देखें और उन्हें फ़ुल-स्क्रीन में खोलें।",
    },
    links: [LINKS.gallery],
    keywords: ["category", "categories", "wildlife", "wild", "life", "meetings", "arrivals", "album", "பிரிவுகள்", "வனவிலங்கு", "கூட்டங்கள்", "श्रेणियाँ", "वन्यजीव", "बैठक"],
  },
  {
    id: "member-main",
    category: "member",
    question: { en: "How do I join or contact TASPEF?", ta: "TASPEF-இல் எப்படி இணைவது அல்லது தொடர்பு கொள்வது?", hi: "TASPEF से कैसे जुड़ें या संपर्क करें?" },
    answer: {
      en: "For membership guidance, please visit the Members page. TASPEF is based in Chennai, and the full address is in the footer at the bottom of every page. For privacy, this chatbot does not share personal phone numbers or member records.",
      ta: "உறுப்பினர் வழிகாட்டுதலுக்கு உறுப்பினர்கள் பக்கத்தைப் பார்வையிடுங்கள். TASPEF சென்னையில் உள்ளது; முழு முகவரி ஒவ்வொரு பக்கத்தின் அடியிலும் உள்ள அடிக்குறிப்பில் உள்ளது. தனியுரிமை காரணமாக, இந்த உதவியாளர் தனிப்பட்ட தொலைபேசி எண்களையோ உறுப்பினர் பதிவுகளையோ பகிராது.",
      hi: "सदस्यता मार्गदर्शन के लिए कृपया सदस्य पृष्ठ देखें। TASPEF चेन्नई में स्थित है और पूरा पता हर पृष्ठ के नीचे फ़ुटर में दिया गया है। गोपनीयता के कारण यह चैटबॉट व्यक्तिगत फ़ोन नंबर या सदस्य रिकॉर्ड साझा नहीं करता।",
    },
    links: [LINKS.members],
    keywords: ["member", "members", "membership", "contact", "reach", "உறுப்பினர்", "உறுப்பினர்கள்", "தொடர்பு", "सदस्य", "सदस्यता", "संपर्क"],
  },
  {
    id: "member-join",
    category: "member",
    question: { en: "How do I become a member?", ta: "உறுப்பினராவது எப்படி?", hi: "सदस्य कैसे बनें?" },
    answer: {
      en: "Please see the Members page for membership details and guidance.",
      ta: "உறுப்பினர் விவரங்களுக்கும் வழிகாட்டுதலுக்கும் உறுப்பினர்கள் பக்கத்தைப் பாருங்கள்.",
      hi: "सदस्यता की जानकारी और मार्गदर्शन के लिए सदस्य पृष्ठ देखें।",
    },
    links: [LINKS.members],
    keywords: ["join", "become", "apply", "enrol", "enroll", "registration", "register", "இணைவது", "சேர", "जुड़ें", "जुड़ना", "पंजीकरण"],
  },
  {
    id: "member-register",
    category: "member",
    question: { en: "What is shown on the Members page?", ta: "உறுப்பினர்கள் பக்கத்தில் என்ன உள்ளது?", hi: "सदस्य पृष्ठ पर क्या दिखाया गया है?" },
    answer: {
      en: "The Members page displays TASPEF's official Register of Members (Society Regn. dated 10.09.2007), listing member names and subscription details.",
      ta: "உறுப்பினர்கள் பக்கத்தில் TASPEF-இன் அதிகாரப்பூர்வ உறுப்பினர் பதிவேடு (பதிவு தேதி 10.09.2007) மற்றும் உறுப்பினர் சந்தா விவரங்கள் காட்டப்படுகின்றன.",
      hi: "सदस्य पृष्ठ पर TASPEF का आधिकारिक सदस्य रजिस्टर (पंजीकरण तिथि 10.09.2007) और सदस्यता विवरण प्रदर्शित हैं।",
    },
    links: [LINKS.members],
    keywords: ["register", "list", "directory", "subscription", "life", "member", "பதிவேடு", "பட்டியல்", "सदस्य", "रजिस्टर", "सूची"],
  },
  {
    id: "member-location",
    category: "member",
    question: { en: "Where is TASPEF located?", ta: "TASPEF எங்கே உள்ளது?", hi: "TASPEF कहाँ स्थित है?" },
    answer: {
      en: "TASPEF is in Chennai. Scroll to the footer at the bottom of any page for the full address and contact details.",
      ta: "TASPEF சென்னையில் உள்ளது. முழு முகவரி மற்றும் தொடர்புத் தகவலுக்கு எந்தப் பக்கத்தின் அடியிலும் உள்ள அடிக்குறிப்பைப் பாருங்கள்.",
      hi: "TASPEF चेन्नई में है। पूरे पते और संपर्क विवरण के लिए किसी भी पृष्ठ के नीचे फ़ुटर देखें।",
    },
    links: [],
    keywords: ["location", "located", "address", "chennai", "map", "visit", "இடம்", "முகவரி", "சென்னை", "पता", "स्थान", "चेन्नई"],
  },
  {
    id: "member-privacy",
    category: "member",
    question: { en: "Can you share a member's phone number?", ta: "உறுப்பினரின் தொலைபேசி எண்ணைப் பகிர முடியுமா?", hi: "क्या आप किसी सदस्य का फ़ोन नंबर दे सकते हैं?" },
    answer: {
      en: "No. To protect privacy, this chatbot never shares phone numbers, member records or any private data.",
      ta: "இல்லை. தனியுரிமையைப் பாதுகாக்க, இந்த உதவியாளர் தொலைபேசி எண்கள், உறுப்பினர் பதிவுகள் அல்லது எந்தத் தனிப்பட்ட தரவையும் பகிராது.",
      hi: "नहीं। गोपनीयता की रक्षा के लिए यह चैटबॉट फ़ोन नंबर, सदस्य रिकॉर्ड या कोई निजी डेटा साझा नहीं करता।",
    },
    links: [],
    keywords: ["phone", "number", "mobile", "whatsapp", "privacy", "private", "personal", "records", "data", "email", "தொலைபேசி", "எண்", "தனியுரிமை", "फ़ोन", "फोन", "नंबर", "गोपनीयता"],
  },
];

export function getEntry(id) {
  return ENTRIES.find((entry) => entry.id === id);
}

// Other questions from the same category, shown as follow-up chips.
export function getFollowUps(id) {
  const entry = getEntry(id);
  if (!entry) return [];
  return ENTRIES.filter((e) => e.category === entry.category && e.id !== id).slice(0, 4);
}

const STOPWORDS = new Set([
  "the", "is", "are", "a", "an", "of", "to", "in", "on", "and", "or", "for", "me", "my",
  "you", "your", "i", "do", "does", "can", "how", "what", "where", "when", "who", "which",
  "about", "tell", "please", "there", "any", "get", "find", "show", "want", "need",
]);

function normalise(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Returns the best matching entry for a typed query, or null when nothing matches well.
export function findBestMatch(query) {
  const clean = normalise(query);
  if (!clean) return null;
  const tokens = clean.split(" ").filter((t) => t.length >= 2 && !STOPWORDS.has(t));
  if (tokens.length === 0) return null;

  let best = null;
  let bestScore = 0;

  ENTRIES.forEach((entry) => {
    const keywords = entry.keywords.map(normalise);
    const questions = Object.values(entry.question).map(normalise).join(" ");
    let score = 0;

    tokens.forEach((token) => {
      if (keywords.includes(token)) {
        score += 3;
      } else if (
        token.length >= 3 &&
        keywords.some((k) => k.length >= 3 && (k.includes(token) || token.includes(k)))
      ) {
        score += 2;
      } else if (token.length >= 3 && questions.includes(token)) {
        score += 1;
      }
    });

    if (keywords.some((k) => k.length >= 4 && clean.includes(k))) score += 1;

    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  });

  return bestScore >= 2 ? best : null;
}
