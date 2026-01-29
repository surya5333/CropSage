import { useState, useEffect, useRef } from "react";
declare global {
  interface Window {
    webkitSpeechRecognition?: any;
    SpeechRecognition?: any;
  }
}
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mic, MicOff, Send, Volume2, VolumeX } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface AIAssistantProps {
  className?: string;
}

const languages = [
  { code: "en", name: "English" },
  { code: "hi", name: "Hindi" },
  { code: "ta", name: "Tamil" },
  { code: "te", name: "Telugu" },
  { code: "mr", name: "Marathi" },
  { code: "bn", name: "Bengali" },
  { code: "gu", name: "Gujarati" },
  { code: "kn", name: "Kannada" },
  { code: "ml", name: "Malayalam" },
  { code: "pa", name: "Punjabi" },
];

const translations = {
  en: {
    title: "CropSage AI Assistant",
    placeholder: "Ask about crops, weather, diseases, or farming techniques...",
    send: "Send",
    listening: "Listening...",
    startVoice: "Start Voice",
    stopVoice: "Stop Voice",
    enableTTS: "Enable Text-to-Speech",
    disableTTS: "Disable Text-to-Speech",
    languageSelect: "Select Language",
  },
  hi: {
    title: "क्रॉपसेज AI सहायक",
    placeholder: "फसलों, मौसम, बीमारियों, या खेती तकनीकों के बारे में पूछें...",
    send: "भेजें",
    listening: "सुन रहा है...",
    startVoice: "आवाज़ शुरू करें",
    stopVoice: "आवाज़ बंद करें",
    enableTTS: "टेक्स्ट-टू-स्पीच सक्षम करें",
    disableTTS: "टेक्स्ट-टू-स्पीच अक्षम करें",
    languageSelect: "भाषा चुनें",
  },
  ta: {
    title: "க்ராப்சேஜ் AI உதவியாளர்",
    placeholder: "பயிர்கள், வானிலை, நோய்கள் அல்லது விவசாய நுட்பங்களைப் பற்றி கேளுங்கள்...",
    send: "அனுப்பு",
    listening: "கேட்கிறது...",
    startVoice: "குரல் தொடக்க",
    stopVoice: "குரல் நிறுத்து",
    enableTTS: "டெக்ஸ்ட்-டு-ஸ்பீச் இயக்கு",
    disableTTS: "டெக்ஸ்ட்-டு-ஸ்பீச் முடக்கு",
    languageSelect: "மொழி தேர்ந்தெடு",
  },
  te: {
    title: "క్రాప్‌సేజ్ AI సహాయకుడు",
    placeholder: "పంటలు, వాతావరణం, వ్యాధులు లేదా వ్యవసాయ సాంకేతికతల గురించి అడగండి...",
    send: "పంపండి",
    listening: "వింటోంది...",
    startVoice: "వాయిస్ ప్రారంభించండి",
    stopVoice: "వాయిస్ ఆపండి",
    enableTTS: "టెక్స్ట్-టు-స్పీచ్ ప్రారంభించండి",
    disableTTS: "టెక్స్ట్-టు-స్పీచ్ ఆపండి",
    languageSelect: "భాష ఎంచుకోండి",
  },
  mr: {
    title: "क्रॉपसेज AI सहाय्यक",
    placeholder: "पिकांबद्दल, हवामान, रोग किंवा शेती तंत्रज्ञानाबद्दल विचारा...",
    send: "पाठवा",
    listening: "ऐकत आहे...",
    startVoice: "व्हॉइस सुरू करा",
    stopVoice: "व्हॉइस थांबवा",
    enableTTS: "टेक्स्ट-टू-स्पीच सुरू करा",
    disableTTS: "टेक्स्ट-टू-स्पीच थांबवा",
    languageSelect: "भाषा निवडा",
  },
  bn: {
    title: "ক্রপসেজ AI সহায়ক",
    placeholder: "শস্য, আবহাওয়া, রোগ বা কৃষি কৌশল সম্পর্কে জিজ্ঞাসা করুন...",
    send: "পাঠান",
    listening: "শুনছে...",
    startVoice: "ভয়েস শুরু করুন",
    stopVoice: "ভয়েস বন্ধ করুন",
    enableTTS: "টেক্সট-টু-স্পিচ সক্রিয় করুন",
    disableTTS: "টেক্সট-টু-স্পিচ নিষ্ক্রিয় করুন",
    languageSelect: "ভাষা নির্বাচন করুন",
  },
  gu: {
    title: "ક્રોપસેજ AI સહાયક",
    placeholder: "પાક, હવામાન, રોગો અથવા ખેતીની તકનીકો વિશે પૂછો...",
    send: "મોકલો",
    listening: "સાંભળી રહ્યું છે...",
    startVoice: "વોઇસ શરૂ કરો",
    stopVoice: "વોઇસ બંધ કરો",
    enableTTS: "ટેક્સ્ટ-ટુ-સ્પીચ સક્રિય કરો",
    disableTTS: "ટેક્સ્ટ-ટુ-સ્પીચ નિષ્ક્રિય કરો",
    languageSelect: "ભાષા પસંદ કરો",
  },
  kn: {
    title: "ಕ್ರಾಪ್‌ಸೇಜ್ AI ಸಹಾಯಕ",
    placeholder: "ಪಾಕಗಳು, ಹವಾಮಾನ, ರೋಗಗಳು ಅಥವಾ ಕೃಷಿ ತಂತ್ರಜ್ಞಾನಗಳ ಬಗ್ಗೆ ಕೇಳಿ...",
    send: "ಕಳುಹಿಸಿ",
    listening: "ಕೇಳುತ್ತಿದೆ...",
    startVoice: "ಧ್ವನಿ ಪ್ರಾರಂಭಿಸಿ",
    stopVoice: "ಧ್ವನಿ ನಿಲ್ಲಿಸಿ",
    enableTTS: "ಟೆಕ್ಸ್ಟ್-ಟು-ಸ್ಪೀಚ್ ಸಕ್ರಿಯಗೊಳಿಸಿ",
    disableTTS: "ಟೆಕ್ಸ್ಟ್-ಟು-ಸ್ಪೀಚ್ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಿ",
    languageSelect: "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
  },
  ml: {
    title: "ക്രോപ്‌സേജ് AI സഹായികൻ",
    placeholder: "പയറുകൾ, കാലാവസ്ഥ, രോഗങ്ങൾ അല്ലെങ്കിൽ കൃഷി സാങ്കേതികവിദ്യകളെക്കുറിച്ച് ചോദിക്കൂ...",
    send: "അയക്കുക",
    listening: "കേൾക്കുന്നു...",
    startVoice: "വോയിസ് ആരംഭിക്കുക",
    stopVoice: "വോയിസ് നിർത്തുക",
    enableTTS: "ടെക്സ്റ്റ്-ടു-സ്പീച്ച് സജീവമാക്കുക",
    disableTTS: "ടെക്സ്റ്റ്-ടു-സ്പീച്ച് നിർത്തുക",
    languageSelect: "ഭാഷ തിരഞ്ഞെടുക്കുക",
  },
  pa: {
    title: "ਕ੍ਰੋਪਸੇਜ AI ਸਹਾਇਕ",
    placeholder: "ਫਸਲਾਂ, ਮੌਸਮ, ਬਿਮਾਰੀਆਂ ਜਾਂ ਖੇਤੀਬਾੜੀ ਤਕਨੀਕਾਂ ਬਾਰੇ ਪੁੱਛੋ...",
    send: "ਭੇਜੋ",
    listening: "ਸੁਣ ਰਿਹਾ ਹੈ...",
    startVoice: "ਅਵਾਜ਼ ਸ਼ੁਰੂ ਕਰੋ",
    stopVoice: "ਅਵਾਜ਼ ਬੰਦ ਕਰੋ",
    enableTTS: "ਟੈਕਸਟ-ਟੂ-ਸਪੀਚ ਚਾਲੂ ਕਰੋ",
    disableTTS: "ਟੈਕਸਟ-ਟੂ-ਸਪੀਚ ਬੰਦ ਕਰੋ",
    languageSelect: "ਭਾਸ਼ਾ ਚੁਣੋ",
  },
};

export default function AIAssistant({ className }: AIAssistantProps) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [isTTSEnabled, setIsTTSEnabled] = useState(false);
  const [language, setLanguage] = useState("en");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  // Get translations based on selected language
  const t = translations[language as keyof typeof translations] || translations.en;

  useEffect(() => {
    // Initialize speech synthesis
    if (typeof window !== "undefined") {
      synthRef.current = window.speechSynthesis;
    }

    return () => {
      // Clean up
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  useEffect(() => {
    // Scroll to bottom when messages change
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    
    // Show loading state
    const loadingId = setTimeout(() => {
      setMessages((prev) => [...prev, { role: "assistant", content: "Thinking..." }]);
    }, 300);
    
    try {
      // Detect language from input for response
      let detectedLang = language;
      
      // Auto-detect language from input text
      if (/[\u0900-\u097F]/.test(input)) {
        detectedLang = "hi"; // Hindi
      } else if (/[\u0B80-\u0BFF]/.test(input)) {
        detectedLang = "ta"; // Tamil
      } else if (/[\u0C00-\u0C7F]/.test(input)) {
        detectedLang = "te"; // Telugu
      } else if (/[\u0D00-\u0D7F]/.test(input)) {
        detectedLang = "ml"; // Malayalam
      } else if (/[\u0A00-\u0A7F]/.test(input)) {
        detectedLang = "pa"; // Punjabi
      } else if (/[\u0980-\u09FF]/.test(input)) {
        detectedLang = "bn"; // Bengali
      } else if (/[\u0A80-\u0AFF]/.test(input)) {
        detectedLang = "gu"; // Gujarati
      } else if (/[\u0C80-\u0CFF]/.test(input)) {
        detectedLang = "kn"; // Kannada
      } else if (/[\u0E00-\u0E7F]/.test(input)) {
        detectedLang = "mr"; // Marathi
      }
      
      // Simulate AI response (replace with actual API call)
      const aiResponse: Message = { 
        role: "assistant", 
        content: getMockResponse(input, detectedLang) 
      };
      
      // Clear loading message if it was shown
      clearTimeout(loadingId);
      
      // Small delay to simulate processing
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setMessages((prev) => {
        // Remove loading message if it exists
        const filtered = prev.filter(msg => msg.content !== "Thinking...");
        return [...filtered, aiResponse];
      });
      
      // Speak the response if TTS is enabled
      if (isTTSEnabled) {
        speakText(aiResponse.content);
      }
    } catch (error) {
      console.error("Error getting response:", error);
      clearTimeout(loadingId);
      setMessages((prev) => {
        const filtered = prev.filter(msg => msg.content !== "Thinking...");
        return [...filtered, { role: "assistant", content: "Sorry, I encountered an error. Please try again." }];
      });
    }

    setInput("");
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Your browser doesn't support speech recognition. Try Chrome or Edge.");
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.continuous = true;
    recognitionRef.current.interimResults = true;
    recognitionRef.current.lang = language;

    recognitionRef.current.onresult = (event: any) => {
      const transcript = event.results[event.results.length - 1][0].transcript;
      setInput(transcript);
      
      // Auto-send message if confidence is high and sentence is complete
      const confidence = event.results[event.results.length - 1][0].confidence;
      const isFinalResult = event.results[event.results.length - 1].isFinal;
      
      if (isFinalResult && confidence > 0.8 && transcript.trim().endsWith("?")) {
        setTimeout(() => {
          handleSend();
          stopListening();
        }, 500);
      }
    };

    recognitionRef.current.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current.onerror = (event: any) => {
      console.error('Speech recognition error', event.error);
      setIsListening(false);
    };

    recognitionRef.current.start();
    setIsListening(true);
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const toggleTTS = () => {
    setIsTTSEnabled(!isTTSEnabled);
  };

  const speakText = (text: string) => {
    if (!synthRef.current) return;

    // Cancel any ongoing speech
    synthRef.current.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    synthRef.current.speak(utterance);
  };

  const handleLanguageChange = (value: string) => {
    setLanguage(value);
    
    // Update speech recognition language if active
    if (recognitionRef.current && isListening) {
      stopListening();
      setTimeout(() => {
        startListening();
      }, 100);
    }
  };

  // Mock response function - replace with actual API call
  const getMockResponse = (query: string, lang: string): string => {
    // Simple mock responses based on keywords
    const lowerQuery = query.toLowerCase();
    
    switch (lang) {
      case "en":
        if (lowerQuery.includes("weather")) {
          return "The weather forecast for your area shows sunny conditions with temperatures around 28°C for the next 3 days. Perfect for crop maintenance activities.";
        } else if (lowerQuery.includes("disease") || lowerQuery.includes("pest")) {
          return "Based on recent reports, there's an increased risk of powdery mildew in your region. Consider preventative fungicide application and ensure proper air circulation between plants.";
        } else if (lowerQuery.includes("fertilizer") || lowerQuery.includes("nutrient")) {
          return "For your current crop stage, I recommend a balanced NPK fertilizer with micronutrients. Apply 5kg per acre and ensure soil moisture for proper absorption.";
        } else {
          return "I'm your CropSage AI assistant. I can help with crop recommendations, disease identification, weather forecasts, and farming best practices. What specific information do you need today?";
        }
      
      case "hi":
        if (lowerQuery.includes("weather") || lowerQuery.includes("मौसम")) {
          return "आपके क्षेत्र के लिए मौसम का पूर्वानुमान अगले 3 दिनों के लिए धूप वाली स्थिति और लगभग 28°C तापमान दिखाता है। फसल रखरखाव गतिविधियों के लिए एकदम सही है।";
        } else if (lowerQuery.includes("disease") || lowerQuery.includes("बीमारी") || lowerQuery.includes("कीट")) {
          return "हाल की रिपोर्टों के आधार पर, आपके क्षेत्र में पाउडरी मिल्ड्यू का खतरा बढ़ गया है। निवारक कवकनाशी अनुप्रयोग पर विचार करें और पौधों के बीच उचित वायु संचार सुनिश्चित करें।";
        } else if (lowerQuery.includes("fertilizer") || lowerQuery.includes("उर्वरक") || lowerQuery.includes("पोषक")) {
          return "आपके वर्तमान फसल चरण के लिए, मैं सूक्ष्म पोषक तत्वों के साथ संतुलित NPK उर्वरक की सिफारिश करता हूं। प्रति एकड़ 5 किलोग्राम लागू करें और उचित अवशोषण के लिए मिट्टी की नमी सुनिश्चित करें।";
        } else {
          return "मैं आपका क्रॉपसेज AI सहायक हूं। मैं फसल की सिफारिशों, बीमारी की पहचान, मौसम के पूर्वानुमान और खेती के सर्वोत्तम अभ्यासों में मदद कर सकता हूं। आज आपको किस विशिष्ट जानकारी की आवश्यकता है?";
        }
      
      case "ta":
        if (lowerQuery.includes("weather") || lowerQuery.includes("மழை") || lowerQuery.includes("வானிலை")) {
          return "உங்கள் பகுதிக்கான வானிலை முன்னறிவிப்பு அடுத்த 3 நாட்களுக்கு வெயிலான நிலைகள் மற்றும் சுமார் 28°C வெப்பநிலையைக் காட்டுகிறது. பயிர் பராமரிப்பு செயல்பாடுகளுக்கு சரியானது.";
        } else if (lowerQuery.includes("disease") || lowerQuery.includes("நோய்") || lowerQuery.includes("பூச்சி")) {
          return "சமீபத்திய அறிக்கைகளின்படி, உங்கள் பகுதியில் பவுடர் மில்டியூவின் அபாயம் அதிகரித்துள்ளது. தடுப்பு பூஞ்சைக்கொல்லி பயன்பாட்டைக் கருத்தில் கொள்ளுங்கள் மற்றும் தாவரங்களுக்கிடையேயான சரியான காற்றோட்டத்தை உறுதி செய்யுங்கள்.";
        } else if (lowerQuery.includes("fertilizer") || lowerQuery.includes("உரம்") || lowerQuery.includes("போஷாக்கு")) {
          return "உங்கள் தற்போதைய பயிர் கட்டத்திற்கு, நான் சிறந்த ஊட்டச்சத்துகளுடன் சமநிலையான NPK உரத்தை பரிந்துரைக்கிறேன். ஒரு ஏக்கருக்கு 5 கிலோ பயன்படுத்தவும் மற்றும் சரியான உறிஞ்சுதலுக்கான மண் ஈரத்தை உறுதி செய்யவும்.";
        } else {
          return "நான் உங்கள் க்ராப்சேஜ் AI உதவியாளர். நான் பயிர் பரிந்துரைகள், நோய் அடையாளம், வானிலை முன்னறிவிப்புகள் மற்றும் விவசாய சிறந்த நடைமுறைகளில் உதவ முடியும். இன்று உங்களுக்கு என்ன குறிப்பிட்ட தகவல் தேவை?";
        }
      
      case "te":
        if (lowerQuery.includes("weather") || lowerQuery.includes("వాతావరణం") || lowerQuery.includes("వాన")) {
          return "మీ ప్రాంతానికి వాతావరణ సూచనలు వచ్చే 3 రోజుల్లో ఎండలు మరియు సుమారు 28°C ఉష్ణోగ్రతలను చూపిస్తున్నాయి. పంట నిర్వహణ కార్యకలాపాలకు ఇది పరిపూర్ణమైనది.";
        } else if (lowerQuery.includes("disease") || lowerQuery.includes("వ్యాధి") || lowerQuery.includes("పురుగు")) {
          return "ఇటీవలి నివేదికల ప్రకారం, మీ ప్రాంతంలో పౌడరీ మిల్డ్యూ ప్రమాదం పెరిగింది. నివారణ శిలీంధ్ర నాశక అనువర్తనాన్ని పరిగణనలోకి తీసుకోండి మరియు మొక్కల మధ్య సరైన గాలి ప్రసరణను ఖచ్చితంగా చేయండి.";
        } else if (lowerQuery.includes("fertilizer") || lowerQuery.includes("ఎరువులు") || lowerQuery.includes("పోషకాలు")) {
          return "మీ ప్రస్తుత పంట దశకు, నేను సూక్ష్మ పోషకాలతో సమతుల్య NPK ఎరువును సిఫార్సు చేస్తున్నాను. ఎకరాకు 5 కిలోలు వర్తించండి మరియు సరైన గ్రహణం కోసం మట్టి తేమను ఖచ్చితంగా చేయండి.";
        } else {
          return "నేను మీ క్రాప్‌సేజ్ AI సహాయకుడిని. నేను పంట సిఫార్సులు, వ్యాధి గుర్తింపు, వాతావరణ సూచనలు మరియు వ్యవసాయ ఉత్తమ పద్ధతులతో సహాయం చేయగలను. ఈరోజు మీకు ఏ నిర్దిష్ట సమాచారం కావాలి?";
        }
      
      default:
        // For other languages, respond in the selected language with basic support
        const langNames: { [key: string]: string } = {
          mr: "मराठी",
          bn: "বাংলা", 
          gu: "ગુજરાતી",
          kn: "ಕನ್ನಡ",
          ml: "മലയാളം",
          pa: "ਪੰਜਾਬੀ"
        };
        
        if (lowerQuery.includes("weather") || lowerQuery.includes("मौसम") || lowerQuery.includes("வானிலை") || lowerQuery.includes("వాతావరణం")) {
          return `I can help with weather information. Currently, I support basic responses in ${langNames[lang] || 'your language'}. For detailed weather forecasts, please try in English or Hindi.`;
        } else if (lowerQuery.includes("disease") || lowerQuery.includes("बीमारी") || lowerQuery.includes("நோய்") || lowerQuery.includes("వ్యాధి")) {
          return `I can help with disease identification. Currently, I support basic responses in ${langNames[lang] || 'your language'}. For detailed disease information, please try in English or Hindi.`;
        } else if (lowerQuery.includes("fertilizer") || lowerQuery.includes("उर्वरक") || lowerQuery.includes("உரம்") || lowerQuery.includes("ఎరువులు")) {
          return `I can help with fertilizer recommendations. Currently, I support basic responses in ${langNames[lang] || 'your language'}. For detailed fertilizer advice, please try in English or Hindi.`;
        } else {
          return `I'm your CropSage AI assistant. I can help with crop recommendations, disease identification, weather forecasts, and farming best practices. Currently, I support basic responses in ${langNames[lang] || 'your language'}. For detailed information, please try in English or Hindi. What specific information do you need today?`;
        }
    }
  };

  return (
    <Card className={`w-full ${className}`}>
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          <span>{t.title}</span>
          <div className="flex items-center gap-2">
            <Select value={language} onValueChange={handleLanguageChange}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder={t.languageSelect} />
              </SelectTrigger>
              <SelectContent>
                {languages.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    {lang.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={toggleTTS}
              title={isTTSEnabled ? t.disableTTS : t.enableTTS}
            >
              {isTTSEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] overflow-y-auto mb-4 space-y-4 p-2">
          {messages.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
              Ask me anything about farming, crops, or agricultural practices
            </div>
          ) : (
            messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <div className="flex w-full items-center space-x-2">
          <Button
            variant="outline"
            size="icon"
            onClick={toggleListening}
            className={isListening ? "bg-red-100 text-red-500 animate-pulse" : "hover:bg-green-100 hover:text-green-500"}
            title={isListening ? t.stopVoice : t.startVoice}
          >
            {isListening ? <MicOff size={18} /> : <Mic size={18} />}
          </Button>
          <Input
            placeholder={t.placeholder}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="flex-1"
          />
          <Button onClick={handleSend} disabled={!input.trim()}>
            <Send className="mr-2 h-4 w-4" />
            {t.send}
          </Button>
        </div>
        {isListening && (
          <div className="w-full">
            <div className="flex items-center justify-center gap-1 text-sm text-red-500 mt-2">
              <span className="animate-pulse">{t.listening}</span>
              <span className="flex gap-1">
                <span className="animate-bounce delay-0 h-1 w-1 bg-red-500 rounded-full"></span>
                <span className="animate-bounce delay-150 h-1 w-1 bg-red-500 rounded-full"></span>
                <span className="animate-bounce delay-300 h-1 w-1 bg-red-500 rounded-full"></span>
              </span>
            </div>
            <div className="text-xs text-center mt-1 text-muted-foreground">
              Ask a question and end with "?" for automatic response
            </div>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
