
export enum View {
  CHAT = 'CHAT',
  MEMORY = 'MEMORY',
  SENTENCES = 'SENTENCES',
  RIDDLES = 'RIDDLES',
  SEARCH = 'SEARCH'
}

export interface Card {
  id: number;
  content: string;
  type: 'word' | 'image';
  pairId: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface Riddle {
  question: string;
  questionCn: string;
  options: string[];
  optionsCn: string[];
  answer: string;
  hint: string;
}

export interface Sentence {
  full: string;
  cn: string;
  words: string[];
}