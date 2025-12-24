
import React, { useState, useEffect, useCallback } from 'react';
import { WORD_SEARCH_LIST } from '../constants';

const GRID_SIZE = 10;

interface Point {
  r: number;
  c: number;
}

const WordSearch: React.FC = () => {
  const [grid, setGrid] = useState<string[][]>([]);
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [foundCells, setFoundCells] = useState<Point[]>([]);
  const [startCell, setStartCell] = useState<Point | null>(null);
  const [mooncakes, setMooncakes] = useState<number>(0);

  // Initialize word search grid
  const initGrid = useCallback(() => {
    const chars = 'abcdefghijklmnopqrstuvwxyz';
    const newGrid: (string | null)[][] = Array(GRID_SIZE).fill(null).map(() => 
      Array(GRID_SIZE).fill(null)
    );

    // Sort words by length (longest first for easier placement)
    const sortedWords = [...WORD_SEARCH_LIST].sort((a, b) => b.word.length - a.word.length);

    sortedWords.forEach(item => {
      let placed = false;
      let attempts = 0;
      const lowerWord = item.word.toLowerCase();
      
      while (!placed && attempts < 150) {
        const isHorizontal = Math.random() > 0.5;
        const r = Math.floor(Math.random() * (isHorizontal ? GRID_SIZE : GRID_SIZE - lowerWord.length));
        const c = Math.floor(Math.random() * (isHorizontal ? GRID_SIZE - lowerWord.length : GRID_SIZE));
        
        let canPlace = true;
        for (let i = 0; i < lowerWord.length; i++) {
          const currR = isHorizontal ? r : r + i;
          const currC = isHorizontal ? c + i : c;
          if (newGrid[currR][currC] !== null && newGrid[currR][currC] !== lowerWord[i]) {
            canPlace = false;
            break;
          }
        }

        if (canPlace) {
          for (let i = 0; i < lowerWord.length; i++) {
            const currR = isHorizontal ? r : r + i;
            const currC = isHorizontal ? c + i : c;
            newGrid[currR][currC] = lowerWord[i];
          }
          placed = true;
        }
        attempts++;
      }
    });

    // Fill remaining nulls with random lowercase chars
    const finalGrid: string[][] = newGrid.map(row => 
      row.map(cell => cell || chars[Math.floor(Math.random() * chars.length)])
    );

    setGrid(finalGrid);
    setFoundWords([]);
    setFoundCells([]);
    setMooncakes(0);
    setStartCell(null);
  }, []);

  useEffect(() => {
    initGrid();
  }, [initGrid]);

  const handleCellClick = (r: number, c: number) => {
    if (!startCell) {
      setStartCell({ r, c });
    } else {
      const { r: r1, c: c1 } = startCell;
      const { r: r2, c: c2 } = { r, c };

      // Selection must be horizontal or vertical
      const isHorizontal = r1 === r2;
      const isVertical = c1 === c2;

      if (!isHorizontal && !isVertical) {
        setStartCell({ r, c }); // Reset to new starting cell if diagonal
        return;
      }

      const selectedCells: Point[] = [];
      let selectedWord = "";

      if (isHorizontal) {
        const minC = Math.min(c1, c2);
        const maxC = Math.max(c1, c2);
        for (let i = minC; i <= maxC; i++) {
          selectedWord += grid[r1][i];
          selectedCells.push({ r: r1, c: i });
        }
      } else {
        const minR = Math.min(r1, r2);
        const maxR = Math.max(r1, r2);
        for (let i = minR; i <= maxR; i++) {
          selectedWord += grid[i][c1];
          selectedCells.push({ r: i, c: c1 });
        }
      }

      const reversedWord = [...selectedWord].reverse().join('');
      const targetWords = WORD_SEARCH_LIST.map(w => w.word.toLowerCase());
      
      let matchedWord = "";
      if (targetWords.includes(selectedWord) && !foundWords.includes(selectedWord)) {
        matchedWord = selectedWord;
      } else if (targetWords.includes(reversedWord) && !foundWords.includes(reversedWord)) {
        matchedWord = reversedWord;
      }

      if (matchedWord) {
        setFoundWords(prev => [...prev, matchedWord]);
        setFoundCells(prev => [...prev, ...selectedCells]);
        setMooncakes(m => m + 1);
      }
      
      setStartCell(null);
    }
  };

  const isCellFound = (r: number, c: number) => {
    return foundCells.some(cell => cell.r === r && cell.c === c);
  };

  return (
    <div className="flex flex-col gap-10 relative">
      {/* Word List Header */}
      <div className="bg-amber-50 p-6 rounded-[3rem] border-2 border-amber-100 shadow-inner">
        <div className="flex items-center justify-center gap-4 mb-6">
          <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/35.png" className="w-12 h-12 animate-float" alt="Clefairy" />
          <h2 className="text-2xl font-black text-amber-800 uppercase tracking-tighter">Word Hunt Challenge</h2>
          <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/175.png" className="w-12 h-12 animate-float" style={{ animationDelay: '1s'}} alt="Togepi" />
        </div>
        <div className="flex flex-wrap gap-3 justify-center">
          {WORD_SEARCH_LIST.map(item => {
            const isFound = foundWords.includes(item.word.toLowerCase());
            return (
              <span 
                key={item.word} 
                className={`px-5 py-2 rounded-full text-base font-black transition-all border-2 flex items-center gap-2 ${
                  isFound 
                  ? 'bg-green-400 text-white border-green-500 line-through scale-90 opacity-60' 
                  : 'bg-white text-amber-700 border-amber-200 shadow-sm'
                }`}
              >
                <span>{item.word.toLowerCase()}</span>
                <span className={`text-[10px] font-bold ${isFound ? 'text-white' : 'text-amber-400'}`}>({item.cn})</span>
              </span>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-start justify-center">
        {/* The Grid Container */}
        <div className="relative group p-6 bg-amber-100 rounded-[3.5rem] shadow-[0_20px_0_rgba(251,191,36,0.3)]">
          <div className="grid grid-cols-10 gap-1.5 md:gap-2">
            {grid.map((row, r) => row.map((char, c) => {
              const isStart = startCell?.r === r && startCell?.c === c;
              const isFound = isCellFound(r, c);
              return (
                <button
                  key={`${r}-${c}`}
                  onClick={() => handleCellClick(r, c)}
                  className={`w-9 h-9 md:w-11 md:h-11 flex items-center justify-center font-black rounded-2xl text-lg transition-all duration-300 ${
                    isFound 
                    ? 'bg-green-400 text-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)]' 
                    : isStart 
                      ? 'bg-amber-400 text-white ring-4 ring-amber-300 animate-pulse' 
                      : 'bg-white text-amber-900 border border-amber-50 hover:bg-amber-50 hover:scale-110 active:scale-95'
                  }`}
                >
                  {char}
                </button>
              );
            }))}
          </div>
        </div>

        {/* Plate of Mooncakes UI */}
        <div className="w-full max-w-sm flex flex-col items-center">
          <div className="bg-[#ff7f50] text-white px-8 py-3 rounded-full font-black text-lg shadow-xl mb-8 flex items-center gap-2 border-b-4 border-[#d2691e]">
             <span>🥮</span> 
             <span>MOONCAKE COLLECTION</span>
          </div>
          
          <div className="relative">
            {/* The Plate Visual */}
            <div className="w-64 h-64 bg-white rounded-full shadow-[0_20px_50px_-10px_rgba(0,0,0,0.1)] border-8 border-amber-50 flex flex-wrap content-center justify-center p-8 gap-3 relative z-10 overflow-hidden">
              <div className="absolute inset-4 border-2 border-dashed border-amber-100 rounded-full opacity-40"></div>
              {Array(mooncakes).fill(null).map((_, i) => (
                <div key={i} className="animate-in zoom-in spin-in-45 duration-700 hover:scale-125 transition-transform">
                  <span className="text-5xl drop-shadow-md">🥮</span>
                </div>
              ))}
              {mooncakes === 0 && (
                <div className="flex flex-col items-center opacity-10 grayscale">
                  <span className="text-6xl">🥮</span>
                  <p className="text-xs font-black mt-2">Empty Plate</p>
                </div>
              )}
            </div>
            
            {/* Pikachu Decoration */}
            <div className="absolute -bottom-10 -right-6 z-20">
               <img 
                src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png" 
                className="w-24 h-24 drop-shadow-2xl animate-bounce" 
                style={{ animationDuration: '3s' }}
                alt="Cheerleader" 
              />
            </div>
          </div>

          <div className="mt-10 w-full bg-amber-50 rounded-2xl p-4 border border-amber-100">
             <div className="flex justify-between items-center mb-2">
                <span className="text-amber-800 font-black text-xs">COLLECTION PROGRESS</span>
                <span className="text-amber-600 font-bold text-xs">{foundWords.length}/{WORD_SEARCH_LIST.length}</span>
             </div>
             <div className="w-full bg-amber-200 h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-green-400 h-full transition-all duration-1000 ease-out"
                  style={{ width: `${(foundWords.length / WORD_SEARCH_LIST.length) * 100}%` }}
                ></div>
             </div>
          </div>
        </div>
      </div>
      
      {/* Help Tip */}
      <div className="mt-2 p-6 bg-white rounded-[2rem] border-2 border-amber-50 shadow-sm flex items-center gap-4 max-w-2xl mx-auto">
        <div className="bg-amber-100 w-10 h-10 rounded-full flex items-center justify-center text-xl shrink-0">💡</div>
        <p className="text-amber-700 font-bold text-sm">
          Select words by tapping the <span className="text-amber-500 font-black">first letter</span> and then the <span className="text-amber-500 font-black">last letter</span>. They can be horizontal or vertical!
        </p>
      </div>

      {/* Celebration Modal */}
      {foundWords.length === WORD_SEARCH_LIST.length && (
        <div className="fixed inset-0 z-[100] bg-amber-900/40 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-500">
          <div className="bg-white p-12 rounded-[4rem] border-8 border-amber-400 shadow-2xl text-center max-w-sm scale-up-center">
            <div className="relative inline-block mb-6">
              <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/35.png" className="w-40 h-40 mx-auto animate-bounce" alt="Winner" />
              <div className="absolute -top-4 -right-4 text-5xl animate-pulse">🌕</div>
            </div>
            <h2 className="text-4xl font-black text-amber-700 mb-2 uppercase italic">Full Plate!</h2>
            <p className="text-amber-500 font-bold mb-8">You found all the English words and collected every mooncake!</p>
            <button 
              onClick={initGrid} 
              className="w-full bg-[#ff7f50] text-white py-4 rounded-3xl text-2xl font-black border-b-8 border-[#d2691e] active:border-b-0 active:translate-y-2 hover:scale-105 transition-all shadow-lg"
            >
              PLAY AGAIN
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scale-up-center {
          0% { transform: scale(0.7); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .scale-up-center { animation: scale-up-center 0.4s cubic-bezier(0.175, 0.885, 0.320, 1.275) both; }
      `}</style>
    </div>
  );
};

export default WordSearch;
