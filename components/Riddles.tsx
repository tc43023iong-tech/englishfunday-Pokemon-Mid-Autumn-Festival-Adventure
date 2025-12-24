
import React, { useState } from 'react';
import { MID_AUTUMN_RIDDLES } from '../constants';

const Riddles: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const riddle = MID_AUTUMN_RIDDLES[currentIdx];
  const progress = (currentIdx / MID_AUTUMN_RIDDLES.length) * 100;

  const handleOptionClick = (option: string) => {
    if (option === riddle.answer) {
      setFeedback('correct');
      setTimeout(() => {
        if (currentIdx < MID_AUTUMN_RIDDLES.length - 1) {
          setCurrentIdx(i => i + 1);
          setFeedback(null);
        } else {
            // Handled by final win state
        }
      }, 1500);
    } else {
      setFeedback('wrong');
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  const isLast = currentIdx === MID_AUTUMN_RIDDLES.length - 1;

  return (
    <div className="flex flex-col md:flex-row gap-8 items-stretch h-full relative">
      {/* Night Sky Moon Trip Progress */}
      <div className="w-full md:w-48 bg-[#0a192f] rounded-[3.5rem] p-4 relative flex flex-col items-center justify-between border-4 border-amber-200/30 overflow-hidden shadow-2xl">
        {/* Twinkling Stars Background */}
        <div className="stars-container absolute inset-0 pointer-events-none opacity-60">
           <div className="star" style={{ top: '10%', left: '20%', animationDelay: '0s' }}></div>
           <div className="star" style={{ top: '30%', left: '70%', animationDelay: '1s' }}></div>
           <div className="star" style={{ top: '50%', left: '15%', animationDelay: '0.5s' }}></div>
           <div className="star" style={{ top: '70%', left: '80%', animationDelay: '1.5s' }}></div>
           <div className="star" style={{ top: '20%', left: '40%', animationDelay: '2s' }}></div>
           <div className="star" style={{ top: '85%', left: '30%', animationDelay: '0.3s' }}></div>
        </div>

        {/* The Glowing Moon */}
        <div className="absolute top-6 z-10">
          <div className="text-7xl animate-pulse filter drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]">🌕</div>
          <div className="absolute inset-0 bg-yellow-200 rounded-full blur-2xl opacity-20 animate-pulse"></div>
        </div>

        {/* Vertical Path Line */}
        <div className="w-1.5 h-full bg-white/10 absolute rounded-full"></div>
        
        {/* Progress Fill Bar */}
        <div 
          className="w-3 absolute bottom-12 transition-all duration-1000 bg-gradient-to-t from-[#ff7f50] via-yellow-400 to-white rounded-full border border-white/30"
          style={{ height: `${progress}%` }}
        >
           <div className="absolute inset-0 bg-white blur-sm opacity-50"></div>
        </div>

        {/* Jumping Pokemon */}
        <div 
          className="absolute transition-all duration-1000 ease-out z-20"
          style={{ bottom: `calc(${progress}% + 40px)` }}
        >
          <div className="flex flex-col items-center group relative">
             {/* Sparkle effect around Pokemon */}
             <div className="absolute -inset-4 bg-white/20 blur-xl rounded-full animate-pulse"></div>
             
             <div className="bg-white p-2 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.4)] border-4 border-amber-300 relative z-10">
               <img 
                src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png" 
                alt="Eevee" 
                className="w-20 h-20 animate-bounce"
              />
             </div>
             <span className="bg-[#ff7f50] text-white px-4 py-1.5 rounded-full text-xs font-black mt-2 border-b-4 border-[#d2691e] shadow-lg uppercase tracking-wider">Jump!</span>
          </div>
        </div>

        {/* Earth/Ground Start */}
        <div className="mt-auto mb-4 relative z-10 group">
          <div className="absolute -inset-4 bg-green-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="text-5xl drop-shadow-lg">🎑</div>
          <p className="text-[10px] text-amber-200/50 font-black mt-1 uppercase text-center">Start</p>
        </div>
      </div>

      {/* Riddle Logic */}
      <div className="flex-1 flex flex-col gap-6">
        <div className="bg-white p-8 rounded-[3rem] border-4 border-amber-50 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.05)] relative overflow-hidden">
          {/* Decorative Corner Pokemon */}
          <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/35.png" className="absolute -top-6 -right-6 w-32 h-32 opacity-10 pointer-events-none" alt="decor" />
          
          <div className="absolute top-4 right-8 bg-[#ff7f50] text-white px-4 py-1 rounded-full font-black text-sm border-2 border-white shadow-sm z-10">
            LEVEL {currentIdx + 1}
          </div>

          <h2 className="text-amber-800 font-black text-xl mb-6 flex items-center gap-3">
            <span className="bg-amber-100 p-2 rounded-xl text-2xl shadow-inner">🏮</span> 
            <span className="tracking-tight uppercase">MID-AUTUMN RIDDLE (猜燈謎)</span>
          </h2>

          <div className="flex flex-col gap-5">
            <p className="text-2xl md:text-3xl font-black leading-snug text-amber-900 border-l-8 border-amber-200 pl-6">
              {riddle.question}
            </p>
            <p className="text-xl md:text-2xl font-bold text-amber-600 italic bg-amber-50/50 p-4 rounded-2xl border border-amber-100/50">
              {riddle.questionCn}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {riddle.options.map((option, i) => (
            <button
              key={i}
              onClick={() => handleOptionClick(option)}
              className={`py-6 px-10 rounded-[2.5rem] text-2xl font-black transition-all border-b-8 shadow-lg active:border-b-0 active:translate-y-2 ${
                feedback === 'correct' && option === riddle.answer ? 'bg-green-400 text-white border-green-600 scale-[1.02]' :
                feedback === 'wrong' && option !== riddle.answer ? 'bg-gray-100 text-gray-300 border-gray-200' :
                'bg-white text-amber-800 border-amber-50 hover:bg-amber-50 hover:scale-[1.01] hover:border-amber-100'
              }`}
            >
              <span className="flex items-center justify-center gap-4">
                 <span className="w-8 h-8 rounded-full bg-amber-50 text-amber-400 text-sm flex items-center justify-center border border-amber-100">{String.fromCharCode(65 + i)}</span>
                 <span>
                  {option} <span className="text-lg opacity-60">({riddle.optionsCn[i]})</span>
                 </span>
              </span>
            </button>
          ))}
        </div>

        {/* Hint Box */}
        <div className="p-6 bg-white rounded-[2rem] border-2 border-dashed border-amber-200 text-center shadow-sm">
            <p className="text-amber-700 font-bold text-base flex items-center justify-center gap-2">
              <span className="bg-amber-100 px-2 py-0.5 rounded-lg text-lg">💡</span> 
              <span>Hint: {riddle.hint}</span>
            </p>
        </div>

        {feedback === 'correct' && (
          <div className="text-center animate-bounce text-green-500 font-black text-2xl drop-shadow-sm flex items-center justify-center gap-2">
            ✨ <span className="uppercase italic tracking-tighter">Perfect! 太棒了！</span> ✨
          </div>
        )}
        {feedback === 'wrong' && (
          <div className="text-center text-[#ff7f50] font-black text-xl animate-shake flex items-center justify-center gap-2">
            Try again! 再試一次！ 🐰
          </div>
        )}

        {/* Celebration Finish Modal */}
        {isLast && feedback === 'correct' && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-amber-900/60 backdrop-blur-lg animate-in fade-in duration-500">
            <div className="text-center bg-white p-12 rounded-[5rem] border-[12px] border-yellow-400 shadow-[0_50px_100px_rgba(0,0,0,0.5)] max-w-lg mx-4 scale-up-center">
              <div className="relative inline-block mb-8">
                <div className="absolute inset-0 bg-yellow-200 blur-3xl rounded-full opacity-50 animate-pulse"></div>
                <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/35.png" className="w-56 h-56 mx-auto animate-float relative z-10" alt="won" />
                <div className="absolute -top-4 -right-4 text-7xl animate-bounce">🌕</div>
              </div>
              <h3 className="text-6xl font-black text-amber-800 uppercase tracking-tighter leading-none mb-4 italic">Moon Landing!</h3>
              <p className="text-2xl font-bold text-amber-500 mb-10 italic">"You are a Riddle Master!"</p>
              <button 
                onClick={() => {setCurrentIdx(0); setFeedback(null);}} 
                className="w-full bg-[#ff7f50] text-white px-12 py-6 rounded-full font-black text-3xl border-b-[10px] border-[#d2691e] shadow-2xl active:border-b-0 active:translate-y-2 hover:scale-105 transition-all uppercase tracking-widest"
              >
                Let's Fly Again!
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
        .animate-shake { animation: shake 0.2s ease-in-out infinite; }
        
        .star {
          position: absolute;
          width: 3px;
          height: 3px;
          background: white;
          border-radius: 50%;
          box-shadow: 0 0 10px white;
          animation: twinkle 2s infinite ease-in-out;
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.5); }
        }

        @keyframes scale-up-center {
          0% { transform: scale(0.7); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .scale-up-center { animation: scale-up-center 0.5s cubic-bezier(0.175, 0.885, 0.320, 1.275) both; }
      `}</style>
    </div>
  );
};

export default Riddles;