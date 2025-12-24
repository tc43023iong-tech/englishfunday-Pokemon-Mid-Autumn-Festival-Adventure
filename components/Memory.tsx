
import React, { useState, useEffect, useCallback } from 'react';
import { Card } from '../types';
import { MEMORY_WORDS } from '../constants';

const Memory: React.FC = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);

  const initGame = useCallback(() => {
    let newCards: Card[] = [];
    MEMORY_WORDS.forEach((pair) => {
      // Create two cards for each word pair
      for (let i = 0; i < 2; i++) {
        newCards.push({
          id: 0,
          content: pair.word,
          type: 'word',
          pairId: pair.id,
          isFlipped: false,
          isMatched: false,
        });
      }
    });

    // Shuffle and assign unique IDs
    newCards = newCards.sort(() => Math.random() - 0.5).map((card, index) => ({
      ...card,
      id: index
    }));
    
    setCards(newCards);
    setFlippedCards([]);
    setMoves(0);
    setMatches(0);
  }, []);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const handleCardClick = (id: number) => {
    if (flippedCards.length === 2 || cards[id].isFlipped || cards[id].isMatched) return;

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [idx1, idx2] = newFlipped;
      
      if (cards[idx1].pairId === cards[idx2].pairId) {
        setTimeout(() => {
          setCards(prev => {
            const updated = [...prev];
            updated[idx1].isMatched = true;
            updated[idx2].isMatched = true;
            return updated;
          });
          setMatches(m => m + 1);
          setFlippedCards([]);
        }, 600);
      } else {
        setTimeout(() => {
          setCards(prev => {
            const updated = [...prev];
            updated[idx1].isFlipped = false;
            updated[idx2].isFlipped = false;
            return updated;
          });
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 py-4 relative">
      {/* Pokemon Decor */}
      <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/35.png" className="absolute -top-10 -left-10 w-28 h-28 opacity-20 animate-pulse pointer-events-none" alt="decor" />
      <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/175.png" className="absolute -bottom-10 -right-10 w-28 h-28 opacity-20 animate-bounce pointer-events-none" alt="decor" />

      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between w-full px-8 items-center bg-amber-50 p-6 rounded-[3rem] border-2 border-amber-100 shadow-sm gap-4">
        <h2 className="text-3xl font-black text-amber-800">Word Matcher!</h2>
        <div className="flex gap-4">
          <div className="bg-[#ff7f50] text-white px-6 py-2 rounded-full font-black border-b-4 border-[#d2691e] shadow-md">Moves: {moves}</div>
          <div className="bg-green-500 text-white px-6 py-2 rounded-full font-black border-b-4 border-green-700 shadow-md">Pairs: {matches}/{MEMORY_WORDS.length}</div>
        </div>
      </div>

      {/* Game Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 w-full max-w-5xl px-4">
        {cards.map(card => {
          const item = MEMORY_WORDS.find(w => w.id === card.pairId);
          return (
            <div 
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              className="h-48 md:h-64 cursor-pointer relative perspective-1000 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <div className={`w-full h-full relative transition-transform duration-500 preserve-3d ${card.isFlipped || card.isMatched ? 'rotate-y-180' : ''}`}>
                
                {/* Back of Card - Lantern Side */}
                <div className="absolute inset-0 bg-white rounded-[2.5rem] border-4 border-amber-100 flex flex-col items-center justify-center backface-hidden shadow-md">
                  <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden bg-amber-50/50 rounded-[2.2rem]">
                    <span className="text-6xl mb-2 drop-shadow-md">🏮</span>
                    <span className="text-[10px] font-black text-amber-400 tracking-[0.2em] uppercase">Mystery Card</span>
                  </div>
                </div>

                {/* Front of Card - Word & Pokemon Side */}
                <div className={`absolute inset-0 rounded-[2.5rem] border-4 flex flex-col items-center justify-center rotate-y-180 backface-hidden shadow-md p-4 md:p-6 ${card.isMatched ? 'bg-green-50 border-green-400' : 'bg-white border-amber-200'}`}>
                  <div className="flex-1 flex flex-col items-center justify-center text-center">
                    <img src={item?.img} className="w-20 h-20 md:w-32 md:h-32 object-contain mb-3 drop-shadow-sm" alt="Pokemon" />
                    <h3 className="text-lg md:text-xl font-black text-amber-800 uppercase leading-tight mb-1">{card.content}</h3>
                    <p className="text-sm font-bold text-amber-500">({item?.cn})</p>
                  </div>
                  {card.isMatched && (
                    <div className="absolute -top-3 -right-3 bg-green-500 text-white w-10 h-10 rounded-full flex items-center justify-center text-2xl border-4 border-white shadow-lg animate-bounce">
                      ✓
                    </div>
                  )}
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* Win Modal */}
      {matches === MEMORY_WORDS.length && (
        <div className="fixed inset-0 bg-amber-900/40 z-[100] flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-500 backdrop-blur-md">
          <div className="bg-white p-16 rounded-[5rem] border-8 border-amber-400 shadow-2xl flex flex-col items-center max-w-md scale-up-center">
            <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png" className="w-52 h-52 animate-bounce" alt="Pikachu Win" />
            <h2 className="text-5xl font-black text-amber-800 mt-6 uppercase tracking-tighter">Word Master!</h2>
            <p className="text-xl font-bold text-amber-600 mt-2 mb-8">You matched everything in {moves} moves!</p>
            <button 
              onClick={initGame} 
              className="px-12 py-5 bg-[#ff7f50] text-white rounded-full text-2xl font-black border-b-8 border-[#d2691e] active:border-b-0 active:translate-y-2 hover:scale-110 transition-all shadow-xl uppercase"
            >
              Play Again!
            </button>
          </div>
        </div>
      )}

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
        
        @keyframes scale-up-center {
          0% { transform: scale(0.5); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .scale-up-center { animation: scale-up-center 0.5s cubic-bezier(0.390, 0.575, 0.565, 1.000) both; }
      `}</style>
    </div>
  );
};

export default Memory;
