
import React, { useState, useEffect, useRef } from 'react';
import { getGeminiChatResponse } from '../geminiService';

interface Message {
  role: 'ai' | 'user';
  sender: string;
  avatar: string;
  text: string;
  translation?: string;
  color: string;
}

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'ai',
      sender: 'Pikachu',
      avatar: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
      text: "Welcome to our Mid-Autumn Group Chat! Today we are going to learn about the most beautiful festival in autumn.",
      translation: "歡迎來到中秋群聊！今天我們要學習秋天最美麗的節日。",
      color: 'text-amber-600'
    },
    {
      role: 'ai',
      sender: 'Clefairy',
      avatar: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/35.png',
      text: "I'm so excited! The moon is getting bigger and rounder. Did you know why? It's because of the story of Chang'e!",
      translation: "我太興奮了！月亮正變得越來越大、越來越圓。你知道為什麼嗎？這是因為嫦娥的故事！",
      color: 'text-pink-400'
    },
    {
      role: 'ai',
      sender: 'Eevee',
      avatar: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/133.png',
      text: "Yes! A hero named Hou Yi shot down 9 suns with his arrows! His wife, Chang'e, flew to the moon to protect it.",
      translation: "沒錯！一位名叫后羿的英雄用箭射下了九個太陽！他的妻子嫦娥為了保護它而飛向了月亮。",
      color: 'text-orange-500'
    },
    {
      role: 'ai',
      sender: 'Togepi',
      avatar: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/175.png',
      text: "Don't forget the fun activities! We enjoy a big family reunion dinner (團圓飯) and appreciate the full moon (賞月) together.",
      translation: "不要忘記有趣的活動！我們一起享受豐盛的家庭團圓飯，並一起賞月。",
      color: 'text-yellow-500'
    },
    {
      role: 'ai',
      sender: 'Mew',
      avatar: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/151.png',
      text: "We also have many seasonal fruits! We eat sweet pomelo (柚子), starfruit (楊桃), and even taro (芋頭)!",
      translation: "我們還有很多時令水果！我們吃甜甜的柚子、楊桃，甚至還有芋頭！",
      color: 'text-purple-400'
    },
    {
      role: 'ai',
      sender: 'Snorlax',
      avatar: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/143.png',
      text: "Mmm... Mooncakes! My favorite part is the food! Families sit together to eat round mooncakes and play with lanterns (玩燈籠).",
      translation: "嗯……月餅！我最喜歡的部分就是食物！家人們坐在一起吃圓圓的月餅，還玩燈籠。",
      color: 'text-slate-600'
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
    const userMsg = input;
    setInput('');
    
    setMessages(prev => [...prev, { 
      role: 'user', 
      sender: 'You', 
      avatar: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/151.png', 
      text: userMsg,
      color: 'text-amber-700'
    }]);
    
    setIsLoading(true);

    const aiResponse = await getGeminiChatResponse(userMsg);
    
    // Attempt to split response if it contains a translation in brackets
    const bracketMatch = aiResponse.match(/^(.*)\((.*)\)$/s) || aiResponse.match(/^(.*)（(.*)）$/s);
    let finalMsg: string, finalTrans: string | undefined;

    if (bracketMatch) {
      finalMsg = bracketMatch[1].trim();
      finalTrans = bracketMatch[2].trim();
    } else {
      finalMsg = aiResponse;
    }

    setMessages(prev => [...prev, { 
      role: 'ai', 
      sender: 'Pikachu', 
      avatar: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png', 
      text: finalMsg,
      translation: finalTrans,
      color: 'text-amber-600'
    }]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Group Chat UI */}
      <div className="bg-amber-50 p-6 rounded-[3rem] border-2 border-amber-100 shadow-sm flex-1 flex flex-col overflow-hidden">
        <div className="flex items-center gap-2 mb-6 px-4">
           <div className="flex -space-x-3">
              <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png" className="w-8 h-8 rounded-full border-2 border-white bg-white" />
              <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/35.png" className="w-8 h-8 rounded-full border-2 border-white bg-white" />
              <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/143.png" className="w-8 h-8 rounded-full border-2 border-white bg-white" />
              <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/175.png" className="w-8 h-8 rounded-full border-2 border-white bg-white" />
           </div>
           <span className="text-xs font-black text-amber-800 uppercase tracking-widest bg-amber-200/50 px-3 py-1 rounded-full ml-2">Moonlight Chat Group</span>
        </div>
        
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto flex flex-col gap-6 px-2 pb-4 scroll-smooth"
        >
          {messages.map((m, i) => (
            <div 
              key={i} 
              className={`flex items-start gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className="flex-shrink-0 mt-1">
                <div className={`w-10 h-10 rounded-2xl border-2 ${m.role === 'user' ? 'border-amber-400 bg-amber-50' : 'border-amber-100 bg-white'} overflow-hidden shadow-sm`}>
                  <img src={m.avatar} className="w-full h-full object-contain" alt={m.sender} />
                </div>
              </div>
              <div className={`max-w-[85%] flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                <span className={`text-[10px] font-black mb-1 tracking-tight ${m.color}`}>{m.sender}</span>
                <div className={`rounded-[1.2rem] p-4 shadow-sm flex flex-col gap-1.5 ${
                  m.role === 'user' 
                  ? 'bg-amber-400 text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 border border-amber-50 rounded-tl-none'
                }`}>
                  <p className="text-sm md:text-base font-bold leading-relaxed whitespace-pre-wrap">{m.text}</p>
                  {m.translation && (
                    <div className={`text-[11px] md:text-xs font-bold pt-1.5 border-t ${m.role === 'user' ? 'border-amber-300 text-amber-50' : 'border-amber-50 text-amber-500/80'}`}>
                       {m.translation}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start items-center gap-2 ml-4">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-amber-300 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-amber-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-amber-300 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 flex gap-3 bg-white p-2 rounded-3xl border border-amber-100 shadow-sm">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Say something to the group..."
            className="flex-1 bg-transparent px-4 py-2 text-amber-900 font-bold placeholder-amber-200 focus:outline-none"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="bg-[#ff7f50] text-white px-6 py-2 rounded-2xl font-black shadow-md hover:scale-105 active:scale-95 transition-all border-b-4 border-[#d2691e]"
          >
            SEND
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
