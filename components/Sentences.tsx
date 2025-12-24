
import React, { useState, useEffect } from 'react';
import { MID_AUTUMN_SENTENCES } from '../constants';

const Sentences: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [shuffledWords, setShuffledWords] = useState<string[]>([]);
  const [userWords, setUserWords] = useState<string[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  const currentSentence = MID_AUTUMN_SENTENCES[currentIdx];

  const initLevel = (idx: number) => {
    setShuffledWords([...MID_AUTUMN_SENTENCES[idx].words].sort(() => Math.random() - 0.5));
    setUserWords([]);
    setIsCorrect(null);
  };

  useEffect(() => {
    initLevel(currentIdx);
  }, [currentIdx]);

  const handleWordClick = (word: string, index: number, isFromShuffled: boolean) => {
    if (isFromShuffled) {
      setUserWords([...userWords, word]);
      setShuffledWords(prev => prev.filter((_, i) => i !== index));
    } else {
      setShuffledWords([...shuffledWords, word]);
      setUserWords(prev => prev.filter((_, i) => i !== index));
    }
  };

  const checkSentence = () => {
    const built = userWords.join(' ').replace(/\s+([.!?;])/g, '$1');
    const isMatched = built === currentSentence.full;
    
    setIsCorrect(isMatched);
    if (isMatched) {
      if (currentIdx < MID_AUTUMN_SENTENCES.length - 1) {
        setTimeout(() => setCurrentIdx(i => i + 1), 2000);
      } else {
        // Last sentence completed
        setTimeout(() => setIsFinished(true), 2000);
      }
    } else {
      setTimeout(() => setIsCorrect(null), 1500);
    }
  };

  const restartGame = () => {
    setCurrentIdx(0);
    setIsFinished(false);
    initLevel(0);
  };

  return (
    <div className="flex flex-col items-center gap-8 relative max-w-4xl mx-auto">
      {/* Pokemon Decor */}
      <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png" className="absolute -top-10 -right-10 w-24 h-24 opacity-20 animate-float pointer-events-none" alt="Snorlax" />

      {/* Header with Instruction */}
      <div className="text-center w-full">
        <h2 className="text-3xl font-black text-amber-800 mb-2 uppercase tracking-tight">Sentence Builder</h2>
        <p className="text-amber-600 font-bold bg-amber-50 inline-block px-6 py-1 rounded-full text-sm">Tap the words to put them in the right order! (點擊單詞來正確排序！)</p>
      </div>

      {/* Target Area with Chinese Translation */}
      <div className="w-full flex flex-col gap-4">
        {/* Translation Box */}
        <div className="text-center animate-in fade-in slide-in-from-top duration-500">
           <span className="text-2xl md:text-3xl font-black text-amber-900 bg-amber-100/50 px-8 py-4 rounded-[2rem] border-2 border-amber-200 inline-block shadow-sm">
             {currentSentence.cn}
           </span>
        </div>

        {/* Building Area */}
        <div className="bg-white p-10 rounded-[3rem] w-full min-h-[160px] flex flex-wrap gap-4 justify-center items-center border-4 border-amber-50 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.05)] relative overflow-hidden">
          <div className="absolute top-4 left-4 opacity-5">
             <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png" className="w-24" alt="Pikachu BG" />
          </div>
          
          {userWords.length === 0 && (
            <div className="flex flex-col items-center gap-2 text-amber-200">
              <span className="text-4xl">📝</span>
              <p className="font-bold italic">Start building the English sentence here...</p>
            </div>
          )}
          
          {userWords.map((word, i) => (
            <button 
              key={i}
              onClick={() => handleWordClick(word, i, false)}
              className="bg-[#ff7f50] text-white px-6 py-3 rounded-2xl font-black text-lg hover:scale-105 active:scale-95 transition-all shadow-md border-b-4 border-[#d2691e] animate-in zoom-in"
            >
              {word}
            </button>
          ))}
        </div>
      </div>

      {/* Word Pool Area */}
      <div className="flex flex-wrap gap-3 justify-center bg-amber-50/50 p-8 rounded-[3rem] border-2 border-amber-100 w-full shadow-inner">
        {shuffledWords.map((word, i) => (
          <button 
            key={i}
            onClick={() => handleWordClick(word, i, true)}
            className="bg-white text-amber-800 px-6 py-3 rounded-2xl font-black text-lg hover:bg-amber-100 hover:-translate-y-1 active:scale-95 transition-all shadow-md border-b-4 border-amber-200"
          >
            {word}
          </button>
        ))}
      </div>

      {/* Controls */}
      <div className="w-full flex justify-between items-center px-4">
        <div className="flex flex-col items-start">
           <span className="text-xs font-black text-amber-400 mb-1">PROGRESS</span>
           <span className="text-xl font-black bg-white text-amber-700 px-6 py-2 rounded-full border-2 border-amber-100 shadow-sm">
             {currentIdx + 1} / {MID_AUTUMN_SENTENCES.length}
           </span>
        </div>
        
        <button 
          onClick={checkSentence}
          disabled={shuffledWords.length > 0 || isCorrect === true}
          className={`px-12 py-5 rounded-[2rem] font-black text-2xl transition-all shadow-xl ${
            shuffledWords.length === 0 
            ? 'bg-green-400 text-white hover:scale-105 animate-bounce border-b-[8px] border-green-600 active:border-b-0 active:translate-y-2' 
            : 'bg-amber-100 text-amber-200 cursor-not-allowed border-b-[8px] border-amber-200'
          }`}
        >
          CHECK!
        </button>
      </div>

      {/* Feedback Overlay */}
      {isCorrect === true && !isFinished && (
        <div className="fixed inset-0 flex items-center justify-center bg-white/80 z-[100] backdrop-blur-md animate-in fade-in duration-500">
          <div className="bg-white p-16 rounded-[4rem] border-[12px] border-amber-400 shadow-[0_40px_80px_rgba(0,0,0,0.2)] flex flex-col items-center max-w-md scale-up-center">
            <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/35.png" className="w-48 h-48 animate-bounce" alt="Clefairy Success" />
            <h3 className="text-5xl font-black text-amber-600 mt-6 uppercase tracking-tighter italic">Amazing!</h3>
            <div className="bg-amber-50 p-6 rounded-3xl mt-6 border-2 border-amber-100">
               <p className="text-xl font-black text-amber-900 leading-tight">"{currentSentence.full}"</p>
               <p className="text-lg font-bold text-amber-500 mt-2">({currentSentence.cn})</p>
            </div>
          </div>
        </div>
      )}

      {isCorrect === false && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[101]">
          <div className="bg-[#ff7f50] text-white px-10 py-5 rounded-full font-black text-2xl shadow-2xl border-b-8 border-[#d2691e] animate-shake">
            Try again! Pika! 🍀
          </div>
        </div>
      )}

      {/* Final Success Modal / "Exit" button equivalent */}
      {isFinished && (
        <div className="fixed inset-0 flex items-center justify-center bg-amber-900/40 z-[110] backdrop-blur-lg animate-in fade-in duration-500">
          <div className="bg-white p-12 rounded-[4rem] border-8 border-yellow-400 shadow-2xl text-center max-w-sm scale-up-center">
            <div className="relative inline-block mb-6">
              <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png" className="w-48 h-48 mx-auto animate-bounce" alt="Snorlax Winner" />
              <div className="absolute -top-4 -right-4 text-5xl">🎉</div>
            </div>
            <h2 className="text-4xl font-black text-amber-800 mb-2 uppercase italic tracking-tighter">Mission Clear!</h2>
            <p className="text-amber-500 font-bold mb-10">You've mastered all the Mid-Autumn sentences!</p>
            <div className="flex flex-col gap-4">
              <button 
                onClick={restartGame} 
                className="w-full bg-[#ff7f50] text-white py-4 rounded-3xl text-2xl font-black border-b-8 border-[#d2691e] active:border-b-0 active:translate-y-2 hover:scale-105 transition-all shadow-lg uppercase"
              >
                Play Again
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake { animation: shake 0.2s ease-in-out infinite; }
        
        @keyframes scale-up-center {
          0% { transform: scale(0.7); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .scale-up-center { animation: scale-up-center 0.5s cubic-bezier(0.175, 0.885, 0.320, 1.275) both; }
      `}</style>
    </div>
  );
};

export default Sentences;
