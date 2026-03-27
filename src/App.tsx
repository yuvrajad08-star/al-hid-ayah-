/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Moon, Sun, Heart, Sparkles, BookOpen, Compass } from 'lucide-react';
import { sendMessage } from './lib/gemini';
import { MessageBubble } from './components/MessageBubble';

interface Message {
  role: 'user' | 'model';
  content: string;
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content: 'আসসালামু আলাইকুম। আমি **আমানাহ এআই (Amanah AI)**। আপনার জীবনের কঠিন সময়ে আমি আপনার পাশে থাকতে চাই। আপনার মনে যা কিছু আছে, নির্দ্বিধায় আমার সাথে শেয়ার করতে পারেন। আমি আপনাকে কুরআন ও সুন্নাহর আলোকে সঠিক পথ দেখাতে সাহায্য করব, ইনশাআল্লাহ।'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.content }]
    }));

    const response = await sendMessage(userMessage, history);
    setMessages(prev => [...prev, { role: 'model', content: response }]);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen sanctuary-bg flex flex-col font-sans text-islamic-blue overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="fixed top-10 left-10 opacity-10 pointer-events-none animate-float">
        <Moon size={120} className="text-islamic-gold" />
      </div>
      <div className="fixed bottom-20 right-10 opacity-10 pointer-events-none animate-float" style={{ animationDelay: '2s' }}>
        <Compass size={150} className="text-islamic-green" />
      </div>

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-islamic-mint p-4 sticky top-0 z-10 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-islamic-green rounded-full flex items-center justify-center text-islamic-cream shadow-inner">
            <Sparkles size={20} />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight text-islamic-green">Amanah AI</h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-islamic-gold font-semibold">Islamic Counselor</p>
          </div>
        </div>
        <div className="flex gap-4 text-islamic-green/60">
          <BookOpen size={20} className="cursor-pointer hover:text-islamic-green transition-colors" />
          <Heart size={20} className="cursor-pointer hover:text-islamic-green transition-colors" />
        </div>
      </header>

      {/* Chat Area */}
      <main 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 md:p-8 space-y-4 max-w-4xl mx-auto w-full scroll-smooth"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg, idx) => (
            <MessageBubble key={idx} role={msg.role} content={msg.content} />
          ))}
        </AnimatePresence>
        
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start mb-6"
          >
            <div className="bg-white p-4 rounded-2xl shadow-sm border-l-4 border-islamic-mint flex items-center gap-2">
              <div className="w-2 h-2 bg-islamic-gold rounded-full animate-bounce" />
              <div className="w-2 h-2 bg-islamic-gold rounded-full animate-bounce [animation-delay:0.2s]" />
              <div className="w-2 h-2 bg-islamic-gold rounded-full animate-bounce [animation-delay:0.4s]" />
              <span className="text-xs text-islamic-green/60 ml-2 font-medium">Amanah is reflecting...</span>
            </div>
          </motion.div>
        )}
      </main>

      {/* Input Area */}
      <footer className="p-4 md:p-6 bg-white/60 backdrop-blur-lg border-t border-islamic-mint">
        <div className="max-w-4xl mx-auto relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="আপনার সমস্যাটি এখানে লিখুন..."
            className="w-full bg-white border border-islamic-mint rounded-2xl py-4 pl-4 pr-14 focus:outline-none focus:ring-2 focus:ring-islamic-green/20 focus:border-islamic-green transition-all shadow-sm resize-none min-h-[60px] max-h-[200px]"
            rows={1}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-islamic-green text-white rounded-xl flex items-center justify-center hover:bg-islamic-blue transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md active:scale-95"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="text-center text-[10px] text-islamic-green/40 mt-3 font-medium">
          Amanah AI is a spiritual companion. For medical emergencies, please consult a professional.
        </p>
      </footer>
    </div>
  );
}
