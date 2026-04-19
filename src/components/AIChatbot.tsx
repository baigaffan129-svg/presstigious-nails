import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, Bot, User as UserIcon, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { cn } from '../lib/utils';

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'ai' | 'user'; text: string }[]>([
    { role: 'ai', text: 'Hello Gorgeous! ✨ Welcome to Presstigious Nails. How can I help you find your perfect set today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      // Integration with Gemini
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        throw new Error("Missing or invalid GEMINI_API_KEY");
      }

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
        systemInstruction: "You are an AI beauty assistant for 'Presstigious Nails'. You are helpful, elegant, feminine, and knowledgeable about press-on nails. Recommend products like 'Diamond Gloss', 'Lavender Queen', or 'French Luxe'. If the user has a problem, ask for their name and phone to connect them to support.",
      });

      const response = await model.generateContent(userMsg);
      const aiText = response.response.text();
      setMessages(prev => [...prev, { role: 'ai', text: aiText }]);

      // Check if it's a support request to send to Telegram
      if (aiText.toLowerCase().includes('name') || aiText.toLowerCase().includes('support')) {
        // Logic to detect if we should trigger the Telegram API
      }

    } catch (error: any) {
      console.error('Chat Error:', error);
      setMessages(prev => [...prev, { role: 'ai', text: "Beauty takes a moment! My systems are refreshing. Please try again soon." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full holo-gradient flex items-center justify-center text-white shadow-2xl border-4 border-white/50"
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-50 w-[350px] sm:w-[400px] h-[550px] glass-card rounded-3xl overflow-hidden flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="holo-gradient p-6 flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                <Sparkles size={20} className="text-white" />
              </div>
              <div className="text-white">
                <div className="font-serif font-bold text-lg">Nail Assistant</div>
                <div className="text-xs opacity-80 flex items-center">
                  <div className="w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse" />
                  Online & Ready to Shine
                </div>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-grow overflow-y-auto p-6 space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={cn(
                  "flex items-end space-x-2 animate-in fade-in slide-in-from-bottom-2",
                  msg.role === 'user' ? "flex-row-reverse space-x-reverse" : ""
                )}>
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center shrink-0 border",
                    msg.role === 'ai' ? "bg-brand-primary/20 border-brand-primary/30" : "bg-white border-brand-primary/10"
                  )}>
                    {msg.role === 'ai' ? <Bot size={16} className="text-brand-dark" /> : <UserIcon size={16} className="text-brand-dark" />}
                  </div>
                  <div className={cn(
                    "max-w-[80%] px-4 py-2 rounded-2xl text-sm shadow-sm",
                    msg.role === 'ai' ? "bg-white text-brand-dark rounded-bl-none" : "bg-brand-primary text-white rounded-br-none"
                  )}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-brand-primary/20 flex items-center justify-center shrink-0">
                    <Bot size={16} className="text-brand-dark" />
                  </div>
                  <div className="flex space-x-1 p-3 bg-white rounded-2xl">
                    <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 bg-white/50 border-t border-brand-primary/10">
              <div className="flex items-center space-x-2 bg-white rounded-full px-4 py-2 border border-brand-primary/20 shadow-inner">
                <input
                  type="text"
                  placeholder="Ask about luxury sets..."
                  className="flex-grow bg-transparent border-none focus:outline-none text-sm font-ui"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
                <button 
                  onClick={handleSend}
                  className="p-1 hover:text-brand-primary transition-colors text-brand-dark"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
