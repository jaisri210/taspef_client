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
  typing: { en: "JULIE is typing...", ta: "JULIE is typing...", hi: "JULIE is typing..." },
  networkError: { en: "I could not connect just now. Please try again.", ta: "I could not connect just now. Please try again.", hi: "I could not connect just now. Please try again." },
  retry: { en: "Retry", ta: "Retry", hi: "Retry" },
  fallback: {
    en: "Sorry, I could not find a matching answer. Please try different words or ask me anything.",
    ta: "மன்னிக்கவும், பொருத்தமான பதில் கிடைக்கவில்லை. வேறு சொற்களில் கேட்கவும் அல்லது என்னでも கேளுங்கள்.",
    hi: "क्षमा करें, इसका उपयुक्त उत्तर नहीं मिला। कृपया अलग शब्दों में पूछें या कुछ भी पूछें।",
  },
  placeholder: {
    en: "Type a question or keyword…",
    ta: "கேள்வி அல்லது சொல்லைத் தட்டச்சு செய்யவும்…",
    hi: "प्रश्न या कीवर्ड लिखें…",
  },
  send: { en: "Send", ta: "அனுப்பு", hi: "भेजें" },
  reset: { en: "Reset chat", ta: "அரட்டையை மீட்டமை", hi: "चैट रीसेट करें" },
  close: { en: "Close chat", ta: "அரட்டையை மூடு", hi: "चैट बंद करें" },
  open: { en: "Open chat", ta: "அரட்டையைத் திற", hi: "चैट खोलें" },
};