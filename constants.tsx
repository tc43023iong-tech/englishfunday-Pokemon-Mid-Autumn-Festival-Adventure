
import React from 'react';
import { Riddle, Sentence } from './types';

export const MEMORY_WORDS = [
  { id: 'moon', word: 'Full Moon', cn: '圓月', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/35.png' }, // Clefairy
  { id: 'cake', word: 'Mooncake', cn: '月餅', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png' }, // Snorlax
  { id: 'rabbit', word: 'Jade Rabbit', cn: '玉兔', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png' }, // Eevee
  { id: 'lantern', word: 'Lantern', cn: '燈籠', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/175.png' }, // Togepi
  { id: 'family', word: 'Family', cn: '家人', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png' }, // Pikachu
  { id: 'tea', word: 'Sweet Tea', cn: '甜茶', img: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/151.png' }, // Mew
];

export const MID_AUTUMN_RIDDLES: Riddle[] = [
  {
    question: "I am round and yellow in the night sky. What am I?",
    questionCn: "我在夜空中又圓又黃。我是什麼？",
    options: ["Sun", "Moon", "Ball"],
    optionsCn: ["太陽", "月亮", "球"],
    answer: "Moon",
    hint: "It comes out at night! (它在晚上出現！)"
  },
  {
    question: "I am a sweet snack we eat during Mid-Autumn. What am I?",
    questionCn: "我是中秋節吃的甜點。我是什麼？",
    options: ["Apple", "Cake", "Mooncake"],
    optionsCn: ["蘋果", "蛋糕", "月餅"],
    answer: "Mooncake",
    hint: "It has a round shape like the moon. (它的形狀像月亮一樣圓。)"
  },
  {
    question: "I am a pretty light you carry at night. What am I?",
    questionCn: "我是你晚上提著的漂亮燈火。我是什麼？",
    options: ["Flashlight", "Lantern", "Candle"],
    optionsCn: ["手電筒", "燈籠", "蠟燭"],
    answer: "Lantern",
    hint: "Often red or shaped like a bunny. (通常是紅色的，或者是兔子形狀。)"
  },
  {
    question: "I live on the moon and have long ears. Who am I?",
    questionCn: "我住在月亮上，有長長的耳朵。我是誰？",
    options: ["Pikachu", "Jade Rabbit", "Snorlax"],
    optionsCn: ["皮卡丘", "玉兔", "卡比獸"],
    answer: "Jade Rabbit",
    hint: "Hop, hop, hop! (跳呀跳呀跳！)"
  },
  {
    question: "People gather together on this day. What is it called?",
    questionCn: "人們在這一天聚在一起。這叫什麼？",
    options: ["Party", "Reunion", "Birthday"],
    optionsCn: ["派對", "團圓", "生日"],
    answer: "Reunion",
    hint: "It means being together with family. (意思是指與家人團聚。)"
  }
];

export const MID_AUTUMN_SENTENCES: Sentence[] = [
  { full: "The moon is big and round.", cn: "月亮又大又圓。", words: ["The", "moon", "is", "big", "and", "round", "."] },
  { full: "I like to eat mooncakes.", cn: "我喜歡吃月餅。", words: ["I", "like", "to", "eat", "mooncakes", "."] },
  { full: "We carry lanterns together.", cn: "我們一起提著燈籠。", words: ["We", "carry", "lanterns", "together", "."] },
  { full: "Happy Mid-Autumn Festival!", cn: "中秋節快樂！", words: ["Happy", "Mid-Autumn", "Festival", "!"] }
];

export const WORD_SEARCH_LIST = [
  { word: "moon", cn: "月亮" },
  { word: "cake", cn: "月餅" },
  { word: "rabbit", cn: "兔子" },
  { word: "lantern", cn: "燈籠" },
  { word: "family", cn: "家人" },
  { word: "tea", cn: "茶" }
];