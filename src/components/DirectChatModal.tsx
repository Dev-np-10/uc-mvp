import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Send, 
  ShieldCheck, 
  PhoneCall, 
  Clock, 
  CheckCheck, 
  Sparkles,
  MapPin
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'pro';
  text: string;
  time: string;
}

export const DirectChatModal: React.FC = () => {
  const { selectedProForChat, setSelectedProForChat } = useApp();

  if (!selectedProForChat) return null;

  const [inputMessage, setInputMessage] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'pro',
      text: `Namaste Priya ji! Rajesh here. I am currently in Palm Grove Towers (Tower 4) completing a maintenance job. How can I assist you with your home appliances today?`,
      time: '12:40 PM'
    }
  ]);
  const [isTyping, setIsTyping] = useState<boolean>(false);

  const quickPrompts = [
    'Are you carrying Daikin genuine OEM gas & capacitors?',
    'Can you come by today at 2:30 PM?',
    'Please bring foam jet wash attachment for outdoor unit.'
  ];

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const newMsg: ChatMessage = {
      id: 'msg_' + Date.now(),
      sender: 'user',
      text,
      time: 'Just now'
    };

    setMessages(prev => [...prev, newMsg]);
    if (!textToSend) setInputMessage('');

    // Simulate Pro intelligent reply
    setIsTyping(true);
    setTimeout(() => {
      let replyText = `Absolutely! I have verified OEM parts in my Urban Company kit and will ensure your 30-Day Guarantee is logged. See you soon!`;
      if (text.toLowerCase().includes('gas') || text.toLowerCase().includes('daikin')) {
        replyText = `Yes Priya ji! I have factory-sealed Daikin R32 refrigerant cylinders with QR verification barcodes and digital manifold gauges. I'll test the pressure right in front of you.`;
      } else if (text.toLowerCase().includes('2:30') || text.toLowerCase().includes('today') || text.toLowerCase().includes('come')) {
        replyText = `Yes! I can reach Apt 402 right at 2:30 PM. I am already in Tower 4. Please book on the 1-Click Rebook button so the ₹10,000 damage shield gets locked in.`;
      }

      setMessages(prev => [
        ...prev,
        {
          id: 'reply_' + Date.now(),
          sender: 'pro',
          text: replyText,
          time: 'Just now'
        }
      ]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full h-[580px] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95">
        
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              {selectedProForChat.photo ? (
                <img 
                  src={selectedProForChat.photo} 
                  alt={selectedProForChat.name} 
                  className="w-10 h-10 rounded-full object-cover border border-white/20"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-xs">
                  {selectedProForChat.name.split(' ').map(n => n[0]).join('')}
                </div>
              )}
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-slate-900" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white">
                  {selectedProForChat.name}
                </h3>
                <span className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.2 rounded font-mono">
                  {selectedProForChat.rating}★
                </span>
              </div>
              <p className="text-[11px] text-slate-300 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-emerald-400" />
                {selectedProForChat.currentLocation}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button 
              onClick={() => setSelectedProForChat(null)}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Protection Banner */}
        <div className="bg-purple-50 px-4 py-2 text-[11px] text-purple-900 flex items-center justify-between border-b border-purple-100 shrink-0">
          <span className="flex items-center gap-1 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-purple-700" />
            In-app communication backed by ₹10,000 Platform Warranty
          </span>
          <span className="text-[10px] text-purple-600 font-semibold hidden sm:inline">
            Anti-Leakage Protected
          </span>
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
          {messages.map((msg) => (
            <div 
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] rounded-xl p-3 text-xs leading-relaxed space-y-1 ${
                msg.sender === 'user' 
                  ? 'bg-slate-900 text-white rounded-tr-none' 
                  : 'bg-white text-slate-800 border border-slate-200/80 rounded-tl-none shadow-xs'
              }`}>
                <p>{msg.text}</p>
                <div className={`text-[10px] flex items-center justify-end gap-1 ${
                  msg.sender === 'user' ? 'text-slate-400' : 'text-slate-400'
                }`}>
                  <span>{msg.time}</span>
                  {msg.sender === 'user' && <CheckCheck className="w-3 h-3 text-purple-400" />}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-200 text-slate-500 rounded-xl px-3 py-2 text-xs flex items-center gap-1.5 shadow-xs">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                <span className="text-[11px] ml-1">{selectedProForChat.name.split(' ')[0]} is typing...</span>
              </div>
            </div>
          )}
        </div>

        {/* Quick Prompts */}
        <div className="p-2.5 bg-white border-t border-slate-200 flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
          {quickPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(prompt)}
              className="px-2.5 py-1 text-[11px] bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg whitespace-nowrap cursor-pointer transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0">
          <input
            type="text"
            placeholder={`Message ${selectedProForChat.name.split(' ')[0]} directly...`}
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            className="flex-1 text-xs p-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-slate-900 bg-slate-50 focus:bg-white"
          />
          <button
            onClick={() => handleSendMessage()}
            className="p-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl cursor-pointer transition-colors"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
