import { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Send, Minimize2, RotateCcw, Download, Sparkles, ExternalLink, Copy, Check } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
  actions?: Array<{ label: string; link: string }>;
}

interface ConversationContext {
  lastTopic: string;
  userName?: string;
  interestedIn: string[];
}

export function AIChatbot() {
  const marketplaceUrl = "https://api-marketplace-uat.sealsure.in";
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);
  const [context, setContext] = useState<ConversationContext>({
    lastTopic: "",
    interestedIn: [],
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load conversation from localStorage
  useEffect(() => {
    const savedMessages = localStorage.getItem("sealsure-chat-messages");
    if (savedMessages) {
      try {
        const parsed = JSON.parse(savedMessages);
        setMessages(parsed.map((m: any) => ({
          ...m,
          timestamp: new Date(m.timestamp)
        })));
      } catch (e) {
        initializeChat();
      }
    } else {
      initializeChat();
    }
  }, []);

  // Save conversation to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem("sealsure-chat-messages", JSON.stringify(messages));
    }
  }, [messages]);

  const initializeChat = () => {
    setMessages([
      {
        id: "1",
        text: "👋 Hello! I'm SealSure AI Assistant. I can help you with:\n\n• eSign & Digital Signatures\n• e-Stamp Services\n• KYC/AML Verification\n• NOI Filing\n• API Integration & Pricing\n\nWhat would you like to explore today?",
        sender: "bot",
        timestamp: new Date(),
      },
    ]);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickReplies = [
    "Tell me about eSign",
    "KYC verification options",
    "Pricing & Plans",
    "API Integration Guide",
    "Talk to Sales",
  ];

  // Contextual quick replies based on conversation state
  const getContextualQuickReplies = (): string[] => {
    if (context.interestedIn.length === 0) {
      return [
        "🔐 Explore eSign",
        "✅ Learn about KYC",
        "📜 e-Stamp Services",
        "⚡ View APIs",
      ];
    }

    const service = context.interestedIn[context.interestedIn.length - 1];
    const baseReplies = [
      "Tell me more details",
      "How's the pricing?",
      "See demo or try for free",
      "Talk to Sales team",
    ];

    if (service === "esign") {
      return ["eSign use cases", "Integration guide", "View pricing", "Talk to sales"];
    } else if (service === "kyc") {
      return ["KYC features", "API documentation", "Pricing details", "Schedule demo"];
    } else if (service === "api") {
      return ["View SDK", "Get API keys", "Sandbox access", "Developer support"];
    }

    return baseReplies;
  };

  const getBotResponse = (userMessage: string): { text: string; actions?: Array<{ label: string; link: string }> } => {
    const lowerMessage = userMessage.toLowerCase();

    // Update context
    let topic = context.lastTopic;
    let newInterests = [...context.interestedIn];

    // Enhanced responses with better context awareness
    if (lowerMessage.includes("esign") || lowerMessage.includes("signature") || lowerMessage.includes("digital sign")) {
      topic = "esign";
      if (!newInterests.includes("esign")) newInterests.push("esign");
      setContext({ ...context, lastTopic: topic, interestedIn: newInterests });

      const relatedTopics = newInterests.filter(t => t !== "esign");
      return {
        text: `🔐 **Our eSign Platform** offers:\n\n• Aadhaar OTP & DSC-based signatures\n• Multi-party signing workflows\n• Complete audit trails & timestamps\n• IT Act 2000 compliant\n• Integration in under 15 minutes\n\n📊 **Performance**: Over 1M+ signatures processed with 99.9% uptime!\n\n${relatedTopics.length > 0 ? `💡 **Pro Tip**: You can combine eSign with ${relatedTopics[0]} for a complete solution!` : ""}`,
        actions: [
          { label: "View eSign Details", link: "/esign" },
          { label: "Request Access", link: marketplaceUrl },
          { label: "View Pricing", link: "/pricing" },
        ]
      };
    } else if (lowerMessage.includes("kyc") || lowerMessage.includes("verification") || lowerMessage.includes("identity") || lowerMessage.includes("aml")) {
      topic = "kyc";
      if (!newInterests.includes("kyc")) newInterests.push("kyc");
      setContext({ ...context, lastTopic: topic, interestedIn: newInterests });

      return {
        text: `✅ **Advanced KYC/AML Services**:\n\n**Document Verification:**\n• OCR-based ID recognition (99.2% accuracy)\n• Face matching with liveness detection\n• Document expiry & authenticity checks\n\n**Background Verification:**\n• Address verification\n• Employment validation\n• PEP/Sanction list screening\n• Bank account verification\n\n⚡ **Speed**: <10 seconds average response\n📱 **IDs Supported**: Aadhaar, PAN, Passport, Driving License, Voter ID, and 20+ more!`,
        actions: [
          { label: "Explore KYC APIs", link: "/kyc" },
          { label: "Full API Suite", link: "/api-suite" },
          { label: "See Pricing", link: "/pricing" },
        ]
      };
    } else if (lowerMessage.includes("estamp") || lowerMessage.includes("stamp") || lowerMessage.includes("stamp duty")) {
      topic = "estamp";
      if (!newInterests.includes("estamp")) newInterests.push("estamp");
      setContext({ ...context, lastTopic: topic, interestedIn: newInterests });

      return {
        text: `📜 **e-Stamp Solution** - Integrated with SHCIL:\n\n**What We've Delivered:**\n• 640,000+ cases handled\n• 3.5M+ e-stamps processed\n• Multiple state coverage\n• Instant QR-verified certificates\n\n**Key Features:**\n• Automated duty calculation\n• Online payment integration\n• Real-time status tracking\n• Paperless workflow\n\n✨ **Benefit**: Complete reduction in stamp duty processing time from weeks to minutes!`,
        actions: [
          { label: "Learn About e-Stamp", link: "/estamp" },
          { label: "Talk to Sales", link: "/contact?intent=sales#contact-form" },
          { label: "Contact Sales", link: "/contact?intent=sales#contact-form" },
        ]
      };
    } else if (lowerMessage.includes("noi") || lowerMessage.includes("intimation") || lowerMessage.includes("mortgage") || lowerMessage.includes("section 89b")) {
      topic = "noi";
      if (!newInterests.includes("noi")) newInterests.push("noi");
      setContext({ ...context, lastTopic: topic, interestedIn: newInterests });

      return {
        text: `📋 **NOI (Notice of Intimation) Filing** - Section 89B Compliance:\n\n**Automated Workflow:**\n• Auto document generation\n• Integrated eSigning workflow\n• Direct filing to state IGR portals\n• 30-day mandate compliance\n\n**Benefits:**\n• 95% reduction in manual effort\n• Real-time status tracking\n• Complete audit trail\n• Legal compliance assured\n\n💼 **Use Case**: Streamline mortgage registration & property transfers instantly!`,
        actions: [
          { label: "NOI Details", link: "/noi" },
          { label: "Talk to Sales", link: "/contact?intent=sales#contact-form" },
          { label: "See Demo", link: "/contact?intent=demo#contact-form" },
        ]
      };
    } else if (lowerMessage.includes("price") || lowerMessage.includes("pricing") || lowerMessage.includes("cost") || lowerMessage.includes("plan") || lowerMessage.includes("how much")) {
      topic = "pricing";
      if (!newInterests.includes("pricing")) newInterests.push("pricing");
      setContext({ ...context, lastTopic: topic, interestedIn: newInterests });

      return {
        text: `💰 **Transparent Pay-As-You-Go Pricing**:\n\n**Service Costs:**\n• eSign: Starting at ₹5/signature\n• KYC Verification: ₹10-50/check\n• e-Stamp: As per state duty + ₹50-200/filing\n• NOI Filing: ₹500/filing\n• API Calls: Volume-based pricing\n\n🎁 **Special Offers:**\n• Volume discounts (10% at 1000+)\n• No setup or hidden fees\n• Pay only for successful verifications\n\n💡 **Total Cost of Ownership**: 70% lower than traditional methods!`,
        actions: [
          { label: "Pricing Details", link: "/pricing" },
          { label: "Calculator", link: "/pricing" },
          { label: "Get Quote", link: marketplaceUrl },
        ]
      };
    } else if (lowerMessage.includes("api") || lowerMessage.includes("integration") || lowerMessage.includes("developer") || lowerMessage.includes("sdk") || lowerMessage.includes("rest") || lowerMessage.includes("webhook")) {
      topic = "api";
      if (!newInterests.includes("api")) newInterests.push("api");
      setContext({ ...context, lastTopic: topic, interestedIn: newInterests });

      return {
        text: `⚡ **Developer-Friendly eKyc API Suite** (50+ Endpoints):\n\n**Architecture:**\n• RESTful JSON API\n• Webhook support for real-time updates\n• OAuth 2.0 authentication\n• Rate limiting & quota management\n\n**SDKs Available:**\n• Node.js • Python • Java • PHP • Go • Ruby\n\n**Developer Experience:**\n• 📚 Comprehensive API documentation\n• 🧪 Sandbox environment (free)\n• 🔒 99.9% uptime SLA\n• 📞 Dedicated developer support\n• ⚙️ One-click integration templates\n\n🚀 **Integration Time**: 15-30 minutes for most use cases!`,
        actions: [
          { label: "API Documentation", link: marketplaceUrl },
          { label: "Request API Access", link: marketplaceUrl },
          { label: "Try Sandbox", link: marketplaceUrl },
        ]
      };
    } else if (lowerMessage.includes("contact") || lowerMessage.includes("sales") || lowerMessage.includes("demo") || lowerMessage.includes("talk") || lowerMessage.includes("call") || lowerMessage.includes("support")) {
      return {
        text: `📞 **Let's Connect!**\n\nOur team is here to help:\n\n**Direct Contact:**\n• 📱 Phone: +91 9823888052
\n• 📧 Email: contactus@sealsure.in\n• 🏢 Location: Pune, India\n• 🌐 Website: sealsure.in\n\n**What We Can Help With:**\n• Custom demos tailored to your needs\n• Enterprise pricing & quotes\n• Technical integration support\n• Industry-specific solutions\n• Implementation timeline planning`,
        actions: [
          { label: "Schedule Demo", link: "/contact?intent=demo#contact-form" },
          { label: "Contact Sales", link: "/contact?intent=sales#contact-form" },
          { label: "Send Query", link: "/contact#contact-form" },
        ]
      };
    } else if (lowerMessage.includes("compliance") || lowerMessage.includes("legal") || lowerMessage.includes("regulation") || lowerMessage.includes("certified") || lowerMessage.includes("secure")) {
      return {
        text: `🛡️ **Enterprise-Grade Security & Compliance**:\n\n**Legal Compliance:**\n• ✅ IT Act 2000 (Digital Signatures)\n• ✅ Indian Stamp Act 1899\n• ✅ RBI/PMLA KYC Norms\n• ✅ Section 89B Registration Act\n• ✅ Data Protection Act 2019\n\n**Security Certifications:**\n• 🏅 SOC 2 Type II certified\n• 🏅 ISO 27001 certified\n• 🏅 Regular third-party audits\n\n**Technical Security:**\n• 🔐 AES-256 encryption at rest\n• 🔐 TLS 1.3 in transit\n• 🔐 Multi-factor authentication\n• 🔐 Regular penetration testing`,
        actions: [
          { label: "Security Report", link: "/about" },
          { label: "Compliance Details", link: "/about" },
        ]
      };
    } else if (lowerMessage.includes("client") || lowerMessage.includes("customer") || lowerMessage.includes("who use") || lowerMessage.includes("enterprise")) {
      return {
        text: `🤝 **Trusted by 100+ Leading Enterprises**:\n\n**Our Clients:**\n• Bajaj Life Insurance\n• Bajaj Auto Limited\n• Yes Bank\n• IIFL Finance\n• Ageas Federal\n• IREP Consultants\n• SAKAL Group\n• SafeHands (fintech)\n\n**Industry Coverage:**\n• Financial Services (40%)\n• Insurance (25%)\n• Real Estate (18%)\n• Healthcare (12%)\n• Others (5%)\n\n📈 **Impact**: Our clients process 5M+ transactions monthly with 99.9% success rate!`,
        actions: [
          { label: "View Case Studies", link: "/about" },
          { label: "Contact Sales", link: "/contact?intent=sales#contact-form" },
        ]
      };
    } else if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("hey") || lowerMessage.includes("start")) {
      return {
        text: `👋 Welcome to **SealSure** by Contisoft Technologies!\n\nI'm your AI Assistant, here to help you explore our digital onboarding solutions.\n\n**What I Can Help You With:**\n✨ eSign & Digital Signatures\n✨ KYC/AML Verification\n✨ e-Stamp Services\n✨ NOI Filing\n✨ API Integration & Pricing\n✨ Enterprise Support\n\nJust ask me anything!`,
      };
    } else if (lowerMessage.includes("thank")) {
      return {
        text: `You're welcome! 😊\n\nHappy to help anytime. If you have more questions, just ask!\n\nReady to get started? Sign up for free access to our APIs! 🚀`,
        actions: [
          { label: "Request Access", link: marketplaceUrl },
        ]
      };
    } else if (lowerMessage.includes("reset") || lowerMessage.includes("restart") || lowerMessage.includes("clear")) {
      return {
        text: "Sure! I've cleared our conversation. Let's start fresh. How can I assist you today?",
      };
    } else {
      // Contextual response based on previous interactions
      if (context.interestedIn.length > 0) {
        const recommendations = context.interestedIn.length > 1
          ? `${context.interestedIn.slice(0, -1).join(", ")} & ${context.interestedIn[context.interestedIn.length - 1]}`
          : context.interestedIn[0];

        return {
          text: `Great question! 🤔\n\nBased on our chat, I see you're interested in **${recommendations}**. \n\n**Here's what I can help you with:**\n• Get more details on your interested services\n• Compare solutions\n• Review pricing & ROI\n• Connect with our sales team\n• Schedule a personalized demo\n\nWhat would you like to explore?`,
          actions: [
            { label: "View Solutions", link: "/api-suite" },
            { label: "Talk to Sales", link: "/contact?intent=sales#contact-form" },
            { label: "View Pricing", link: "/pricing" },
          ]
        };
      }

      return {
        text: `I'd love to help! 💡\n\n**Popular Topics:**\n• 🔐 eSign & Digital Signatures\n• ✅ KYC/AML Verification Systems\n• 📜 e-Stamp Automation\n• 📋 NOI Filing Services\n• ⚡ API Integration Guide\n• 💰 Pricing & Plans\n• 🏢 Enterprise Solutions\n\nJust ask any of these, or tell me what you're looking for!`,
      };
    }
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    // Handle reset command
    if (inputValue.toLowerCase().includes("reset") || inputValue.toLowerCase().includes("clear")) {
      setTimeout(() => {
        setMessages([]);
        setContext({ lastTopic: "", interestedIn: [] });
        localStorage.removeItem("sealsure-chat-messages");
        initializeChat();
      }, 300);
      setInputValue("");
      return;
    }

    setInputValue("");
    setIsTyping(true);

    // Intelligent response delay based on message length
    // Shorter messages = faster responses
    const messageLength = inputValue.trim().length;
    const baseDelay = Math.min(200, messageLength * 3);
    const randomDelay = Math.random() * 100;
    const totalDelay = baseDelay + randomDelay;

    setTimeout(() => {
      const response = getBotResponse(inputValue);
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: response.text,
        sender: "bot",
        timestamp: new Date(),
        actions: response.actions,
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, totalDelay);
  };

  const handleQuickReply = (reply: string) => {
    setInputValue(reply);
    setTimeout(() => handleSend(), 100);
  };

  const handleReset = () => {
    setMessages([]);
    setContext({ lastTopic: "", interestedIn: [] });
    localStorage.removeItem("sealsure-chat-messages");
    initializeChat();
  };

  const handleExportChat = () => {
    const chatText = messages
      .map((m) => `[${m.timestamp.toLocaleString()}] ${m.sender.toUpperCase()}: ${m.text}`)
      .join("\n\n");

    const blob = new Blob([chatText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sealsure-chat-${new Date().toISOString().split("T")[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyMessage = (messageId: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMessageId(messageId);
    setTimeout(() => setCopiedMessageId(null), 2000);
  };

  if (!isOpen) {
    return (
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center z-50 hover:shadow-blue-500/50 transition-shadow"
      >
        <MessageCircle className="w-6 h-6 lg:w-7 lg:h-7" />
        <motion.div
          className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
      </motion.button>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        height: isMinimized ? "60px" : "auto",
      }}
      className="fixed bottom-6 right-6 w-[90vw] md:w-96 bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden border border-gray-200"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center relative">
            <Sparkles className="w-5 h-5" />
            <motion.div
              className="absolute inset-0 bg-white/30 rounded-full"
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </div>
          <div>
            <div className="font-semibold flex items-center gap-2">
              SealSure AI
              <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">Beta</span>
            </div>
            <div className="text-xs text-blue-100 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Online • Instant replies
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            title="Reset conversation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={handleExportChat}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            title="Export chat"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            title="Minimize"
          >
            <Minimize2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {!isMinimized && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="flex flex-col"
          >
            {/* Messages */}
            <div className="flex-1 p-4 space-y-4 overflow-y-auto max-h-[60vh] md:max-h-96 bg-gradient-to-b from-gray-50 to-white">
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"
                    } group`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2 ${message.sender === "user"
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                        : "bg-white text-gray-900 border border-gray-200 shadow-sm"
                      }`}
                  >
                    <p className="text-sm whitespace-pre-line leading-relaxed">{message.text}</p>

                    {/* Action buttons */}
                    {message.actions && message.actions.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {message.actions.map((action, idx) => (
                          <a
                            key={idx}
                            href={action.link}
                            target={action.link.startsWith("http") ? "_blank" : "_self"}
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors"
                          >
                            {action.label}
                            {action.link.startsWith("http") && <ExternalLink className="w-3 h-3" />}
                          </a>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-2 gap-2">
                      <p
                        className={`text-xs ${message.sender === "user"
                            ? "text-blue-100"
                            : "text-gray-500"
                          }`}
                      >
                        {message.timestamp.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                      {message.sender === "bot" && (
                        <button
                          onClick={() => handleCopyMessage(message.id, message.text)}
                          className={`opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-gray-100 ${copiedMessageId === message.id ? "text-green-500" : "text-gray-400"
                            }`}
                          title="Copy message"
                        >
                          {copiedMessageId === message.id ? (
                            <Check className="w-3 h-3" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
                    <div className="flex gap-1">
                      <motion.div
                        className="w-2 h-2 bg-blue-400 rounded-full"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-blue-400 rounded-full"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-blue-400 rounded-full"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {messages.length <= 2 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-4 pb-3 bg-white border-t border-gray-100"
              >
                <div className="text-xs text-gray-500 mb-2 font-medium">💡 Quick replies:</div>
                <div className="flex flex-wrap gap-2">
                  {getContextualQuickReplies().map((reply) => (
                    <motion.button
                      key={reply}
                      onClick={() => handleQuickReply(reply)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-3 py-1.5 text-xs bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 rounded-full hover:from-blue-100 hover:to-indigo-100 transition-all border border-blue-200"
                    >
                      {reply}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-gray-200 bg-white">
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Type your message..."
                  className="flex-1 rounded-full border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                />
                <Button
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className="rounded-full w-10 h-10 p-0 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-gray-400 mt-2 text-center">
                Powered by SealSure AI • Type "reset" to clear chat
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
