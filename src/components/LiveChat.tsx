import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ChatMessage } from '../types';
import { MessageSquare, X, Send, Bot, User, PhoneCall, Sparkles } from 'lucide-react';

export function LiveChat() {
  const { t, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome-1',
      sender: 'assistant',
      text: t('chat_welcome'),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      quickReplies: [
        t('chat_quick_1'),
        t('chat_quick_2'),
        t('chat_quick_3'),
        t('chat_quick_4'),
      ],
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Update welcome message if language changes and conversation is fresh
  useEffect(() => {
    if (messages.length === 1 && messages[0].sender === 'assistant') {
      setMessages([
        {
          id: 'welcome-1',
          sender: 'assistant',
          text: t('chat_welcome'),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          quickReplies: [
            t('chat_quick_1'),
            t('chat_quick_2'),
            t('chat_quick_3'),
            t('chat_quick_4'),
          ],
        },
      ]);
    }
  }, [language, t]);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setUnreadCount(0);
    }
  };

  const getBotReply = (userMsg: string): string => {
    const lower = userMsg.toLowerCase();

    if (lower.includes('postuler') || lower.includes('apply') || lower.includes('bewerben') || lower.includes('dossier')) {
      if (language === 'de') {
        return "Um sich für eine ARA-Förderung zu bewerben, füllen Sie einfach das Online-Formular auf unserer Website im Bereich 'Bewerbung' aus. Sie geben dort Ihre Kontaktdaten, das Land und eine kurze Beschreibung Ihres Projekts an. Unser Komitee wird Ihr Dossier innerhalb von 24 bis 48 Arbeitsstunden prüfen.";
      }
      if (language === 'en') {
        return "To apply for ARA funding, simply fill out the online form in the 'Application' section of our website. Enter your contact details, country, and a description of your project. Our committee will review your file within 24 to 48 business hours.";
      }
      if (language === 'es') {
        return "Para solicitar financiación de ARA, simplemente complete el formulario en la sección 'Solicitud'. Ingrese sus datos, país y una descripción de su proyecto. Nuestro comité revisará su expediente en 24-48 horas laborables.";
      }
      if (language === 'pt') {
        return "Para solicitar o financiamento da ARA, basta preencher o formulário na secção 'Candidatura'. Insira os seus dados, país e a descrição do projeto. A nossa comissão analisará o seu processo em 24 a 48 horas úteis.";
      }
      return "Pour postuler à un financement ARA, il vous suffit de remplir le formulaire dans la section 'Candidature' sur ce site. Indiquez vos coordonnées, votre pays et la description de votre projet. Notre comité étudiera votre dossier sous 24 à 48 heures ouvrées.";
    }

    if (lower.includes('montant') || lower.includes('amount') || lower.includes('betrag') || lower.includes('fonds')) {
      if (language === 'de') {
        return "ARA bietet Förderbeträge von 4.200 € bis 294.000 € (oder 500.000 XPF bis 35.000.000 XPF) an, je nach Größe und Wirkung Ihres Projekts.";
      }
      if (language === 'en') {
        return "ARA provides grants ranging from €4,200 to €294,000 depending on the scope and impact of your project.";
      }
      if (language === 'es') {
        return "ARA ofrece ayudas de 4.200 € a 294.000 € según la envergadura y el impacto de su proyecto.";
      }
      if (language === 'pt') {
        return "A ARA oferece financiamentos de 4.200 € a 294.000 € dependendo do âmbito do seu projeto.";
      }
      return "ARA propose des accompagnements financiers allant de 4 200 € à 294 000 € (équivalent 500 000 XPF à 35 000 000 XPF), selon l'ampleur et l'impact de votre projet.";
    }

    if (lower.includes('délai') || lower.includes('time') || lower.includes('zeit') || lower.includes('réponse')) {
      if (language === 'de') {
        return "Nach Einreichung Ihrer Bewerbung antwortet unser Expertenkomitee innerhalb von 24 bis 48 Arbeitsstunden. Ein Berater wird Sie direkt kontaktieren.";
      }
      if (language === 'en') {
        return "After submitting your application, our expert committee responds within 24 to 48 business hours. A dedicated advisor will reach out directly.";
      }
      return "Après le dépôt de votre dossier, notre comité d'experts vous répond sous 24 à 48 heures ouvrées. Un conseiller vous contactera directement.";
    }

    if (lower.includes('contact') || lower.includes('téléphone') || lower.includes('humain') || lower.includes('parler')) {
      if (language === 'de') {
        return "Sie können Ihre Fragen direkt über das Bewerbungsformular einreichen oder hier im Chat stellen. Unser Team prüft alle Anfragen sorgfältig.";
      }
      if (language === 'en') {
        return "You can submit your questions directly through the application form or ask them here in the chat. Our team reviews all requests carefully.";
      }
      return "Vous pouvez soumettre votre projet via le formulaire en ligne sur ce site. Notre comité examinera votre demande avec attention.";
    }

    // Default polite response
    if (language === 'de') {
      return "Vielen Dank für Ihre Nachricht! Unser ARA-Komitee steht Ihnen zur Verfügung. Wir empfehlen Ihnen, das Bewerbungsformular auf der Website auszufüllen.";
    }
    if (language === 'en') {
      return "Thank you for your message! An ARA advisor is ready to assist you. We invite you to complete the application form on the site.";
    }
    return "Merci pour votre message ! Notre comité ARA est à votre écoute. Nous vous invitons à remplir le formulaire de candidature sur le site pour soumettre votre dossier.";
  };

  const handleSendMessage = (textToSend?: string) => {
    const messageText = (textToSend || inputText).trim();
    if (!messageText) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInputText('');

    // Simulate Bot response after 600ms
    setTimeout(() => {
      const botReplyText = getBotReply(messageText);
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: botReplyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        quickReplies: [
          t('chat_quick_1'),
          t('chat_quick_2'),
          t('chat_quick_4'),
        ],
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 600);
  };

  return (
    <>
      {/* Floating Chat Trigger Button */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={handleToggle}
          className="relative bg-gradient-to-r from-[#1A4B8C] via-[#2980B9] to-[#1ABC9C] text-white p-3.5 sm:p-4 rounded-full shadow-[0_8px_30px_rgba(26,75,140,0.5)] border-2 border-[#F39C12] hover:scale-105 transition-all cursor-pointer flex items-center justify-center group"
          aria-label="Ouvrir le chat ARA"
        >
          <MessageSquare className="w-6 h-6 text-white group-hover:rotate-12 transition-transform" />
          {unreadCount > 0 && !isOpen && (
            <span className="absolute -top-1 -right-1 bg-[#E74C3C] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0B1F3A] animate-pulse">
              {unreadCount}
            </span>
          )}
        </button>
      </div>

      {/* Chat Window Drawer */}
      {isOpen && (
        <div className="fixed bottom-22 left-4 sm:left-6 z-50 w-[92vw] sm:w-[380px] bg-gradient-to-b from-[#0d2847] to-[#0B1F3A] border-2 border-[#F39C12]/60 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[520px] max-h-[80vh] animate-fadeIn">
          {/* Header */}
          <div className="bg-[#132d52] p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-[#F39C12] to-[#1ABC9C] flex items-center justify-center shadow-md">
                <Bot className="w-5 h-5 text-white" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#25D366] rounded-full border border-[#132d52]" />
              </div>
              <div>
                <h4 className="font-playfair font-bold text-white text-base leading-tight flex items-center gap-1.5">
                  <span>{t('chat_title')}</span>
                  <Sparkles className="w-3.5 h-3.5 text-[#F39C12]" />
                </h4>
                <p className="text-[11px] text-[#1ABC9C] font-semibold">
                  {t('chat_subtitle')}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/60 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs sm:text-sm">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                  <div className="flex items-end gap-2 max-w-[85%]">
                    {!isUser && (
                      <div className="w-7 h-7 rounded-full bg-[#1A4B8C] border border-[#2980B9]/40 flex items-center justify-center shrink-0 text-[#F39C12] mb-1">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}
                    <div
                      className={`p-3.5 rounded-2xl leading-relaxed shadow-sm ${
                        isUser
                          ? 'bg-gradient-to-r from-[#F39C12] to-[#e67e22] text-white rounded-br-none font-medium'
                          : 'bg-[#1A4B8C]/40 border border-[#2980B9]/30 text-white/90 rounded-bl-none'
                      }`}
                    >
                      {msg.text}
                    </div>
                    {isUser && (
                      <div className="w-7 h-7 rounded-full bg-[#1ABC9C]/30 border border-[#1ABC9C]/50 flex items-center justify-center shrink-0 text-[#1ABC9C] mb-1">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </div>

                  <span className="text-[10px] text-white/40 mt-1 px-1">{msg.timestamp}</span>

                  {/* Quick Replies */}
                  {msg.quickReplies && msg.quickReplies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3 max-w-[90%]">
                      {msg.quickReplies.map((reply, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            if (reply.includes('WhatsApp')) {
                              window.open('https://wa.me/33648706866', '_blank');
                            } else {
                              handleSendMessage(reply);
                            }
                          }}
                          className="px-3 py-1.5 rounded-full bg-[#1A4B8C]/40 hover:bg-[#F39C12]/20 border border-[#2980B9]/40 hover:border-[#F39C12] text-white/90 hover:text-[#F39C12] text-[11px] font-semibold transition-all cursor-pointer flex items-center gap-1"
                        >
                          {reply.includes('WhatsApp') && <PhoneCall className="w-3 h-3 text-[#25D366]" />}
                          <span>{reply}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <div ref={chatEndRef} />
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-[#0B1F3A] border-t border-white/10 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={t('chat_input_placeholder')}
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#F39C12]"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="p-2.5 rounded-xl bg-gradient-to-r from-[#F39C12] to-[#e67e22] text-white disabled:opacity-40 transition-opacity cursor-pointer shadow-md"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
