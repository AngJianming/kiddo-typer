import React, { useState, useEffect, useRef } from 'react';
import { Heart } from 'lucide-react';

export default function TypingPet() {
  const [pet, setPet] = useState({
    name: 'Typo',
    stage: 0,
    xp: 0,
    hearts: 5,
    totalWords: 0,
    bestWPM: 0
  });

  const [gameState, setGameState] = useState('menu'); // menu, playing, results
  const [currentWord, setCurrentWord] = useState('');
  const [userInput, setUserInput] = useState('');
  const [wordList, setWordList] = useState<string[]>([]);
  const [wordIndex, setWordIndex] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [correctWords, setCorrectWords] = useState(0);
  const [wrongWords, setWrongWords] = useState(0);
  const [, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const inputRef = useRef<HTMLInputElement>(null);

  const stages = [
    { name: 'Egg', xpNeeded: 0, emoji: '🥚', color: '#fef3c7' },
    { name: 'Baby Typer', xpNeeded: 50, emoji: '🐣', color: '#ddd6fe' },
    { name: 'Keyboard Kid', xpNeeded: 150, emoji: '🐥', color: '#fae8ff' },
    { name: 'Speed Champ', xpNeeded: 300, emoji: '🦜', color: '#bfdbfe' },
    { name: 'Type Master', xpNeeded: 500, emoji: '🦅', color: '#fed7aa' }
  ];

  const wordLists = {
    easy: ['cat', 'dog', 'sun', 'run', 'fun', 'hat', 'bat', 'sit', 'big', 'red', 'blue', 'jump', 'play', 'ball', 'book'],
    medium: ['apple', 'happy', 'tiger', 'pizza', 'water', 'music', 'pencil', 'flower', 'rocket', 'castle', 'dragon', 'rainbow'],
    hard: ['elephant', 'butterfly', 'adventure', 'chocolate', 'keyboard', 'wonderful', 'sunshine', 'dinosaur', 'trampoline', 'calculator']
  };

  useEffect(() => {
    const savedPet = localStorage.getItem('typingPet');
    if (savedPet) {
      setPet(JSON.parse(savedPet));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('typingPet', JSON.stringify(pet));
  }, [pet]);

  const getCurrentStage = () => {
    for (let i = stages.length - 1; i >= 0; i--) {
      if (pet.xp >= stages[i].xpNeeded) return i;
    }
    return 0;
  };

  const currentStageIndex = getCurrentStage();
  const currentStage = stages[currentStageIndex];
  const nextStage = stages[currentStageIndex + 1];

  const getProgressToNext = () => {
    if (!nextStage) return 100;
    const current = pet.xp - currentStage.xpNeeded;
    const needed = nextStage.xpNeeded - currentStage.xpNeeded;
    return (current / needed) * 100;
  };

  const startGame = (level: 'easy' | 'medium' | 'hard') => {
    setDifficulty(level);
    const words = [...wordLists[level]].sort(() => Math.random() - 0.5).slice(0, 10);
    setWordList(words);
    setWordIndex(0);
    setCurrentWord(words[0]);
    setUserInput('');
    setCorrectWords(0);
    setWrongWords(0);
    setStartTime(Date.now());
    setGameState('playing');
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setUserInput(value);

    if (value === currentWord) {
      // Correct word!
      setCorrectWords(prev => prev + 1);

      if (wordIndex < wordList.length - 1) {
        setWordIndex(prev => prev + 1);
        setCurrentWord(wordList[wordIndex + 1]);
        setUserInput('');
      } else {
        endGame();
      }
    }
  };

  const endGame = () => {
    const timeElapsed = (Date.now() - (startTime || 0)) / 1000 / 60; // minutes
    const wpm = Math.round(correctWords / (timeElapsed || 1));
    const accuracy = Math.round((correctWords / (correctWords + wrongWords)) * 100) || 100;

    // Calculate XP based on performance
    let earnedXP = correctWords * 5;
    if (accuracy >= 90) earnedXP += 10;
    if (wpm > pet.bestWPM) earnedXP += 15;

    setPet(prev => ({
      ...prev,
      xp: prev.xp + earnedXP,
      totalWords: prev.totalWords + correctWords,
      bestWPM: Math.max(prev.bestWPM, wpm),
      hearts: Math.min(5, prev.hearts + 1)
    }));

    setGameState('results');
  };

  const skipWord = () => {
    if (pet.hearts > 0) {
      setPet(prev => ({ ...prev, hearts: prev.hearts - 1 }));
      setWrongWords(prev => prev + 1);

      if (wordIndex < wordList.length - 1) {
        setWordIndex(prev => prev + 1);
        setCurrentWord(wordList[wordIndex + 1]);
        setUserInput('');
      } else {
        endGame();
      }
    }
  };

  const returnToMenu = () => {
    setGameState('menu');
  };

  if (gameState === 'menu') {
    return (
      <div className="h-full min-h-[600px] w-full bg-gradient-to-br from-blue-100 to-purple-100 p-8 rounded-3xl flex flex-col justify-center">
        <div className="max-w-2xl mx-auto w-full">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-2 text-purple-900">
            ⌨️ Type & Grow! ⌨️
          </h1>
          <p className="text-center text-purple-600 mb-8 text-lg">Help {pet.name} grow by typing faster!</p>

          {/* Pet Display */}
          <div
            className="bg-white rounded-3xl shadow-xl p-8 mb-6 transition-all"
            style={{ backgroundColor: currentStage.color }}
          >
            <div className="text-center">
              <div className="text-9xl mb-4 animate-bounce">{currentStage.emoji}</div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">{currentStage.name}</h2>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-white/60 rounded-lg p-3">
                  <div className="text-xs text-gray-600">Level</div>
                  <div className="text-xl font-bold">{currentStageIndex + 1}</div>
                </div>
                <div className="bg-white/60 rounded-lg p-3">
                  <div className="text-xs text-gray-600">Best WPM</div>
                  <div className="text-xl font-bold">{pet.bestWPM}</div>
                </div>
                <div className="bg-white/60 rounded-lg p-3">
                  <div className="text-xs text-gray-600">Total Words</div>
                  <div className="text-xl font-bold">{pet.totalWords}</div>
                </div>
              </div>

              {/* Hearts */}
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Heart
                    key={i}
                    size={24}
                    className={i < pet.hearts ? 'fill-red-500 text-red-500' : 'text-gray-300'}
                  />
                ))}
              </div>

              {/* Progress Bar */}
              {nextStage && (
                <div>
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Growing to {nextStage.name}</span>
                    <span>{Math.round(getProgressToNext())}%</span>
                  </div>
                  <div className="w-full bg-white rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-green-400 to-blue-500 h-full transition-all"
                      style={{ width: `${getProgressToNext()}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Difficulty Selection */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-2xl font-bold mb-4 text-center text-gray-800">
              Choose Your Level!
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => startGame('easy')}
                className="bg-gradient-to-r from-green-400 to-green-500 text-white rounded-xl p-4 hover:from-green-500 hover:to-green-600 transition-all transform hover:scale-105 active:scale-95 shadow-md"
              >
                <div className="text-xl font-bold">🌟 Easy</div>
                <div className="text-xs mt-1">Short words</div>
              </button>
              <button
                onClick={() => startGame('medium')}
                className="bg-gradient-to-r from-blue-400 to-blue-500 text-white rounded-xl p-4 hover:from-blue-500 hover:to-blue-600 transition-all transform hover:scale-105 active:scale-95 shadow-md"
              >
                <div className="text-xl font-bold">⚡ Medium</div>
                <div className="text-xs mt-1">Medium words</div>
              </button>
              <button
                onClick={() => startGame('hard')}
                className="bg-gradient-to-r from-purple-400 to-purple-500 text-white rounded-xl p-4 hover:from-purple-500 hover:to-purple-600 transition-all transform hover:scale-105 active:scale-95 shadow-md"
              >
                <div className="text-xl font-bold">🔥 Hard</div>
                <div className="text-xs mt-1">Long words</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'playing') {
    return (
      <div className="h-full min-h-[600px] w-full bg-gradient-to-br from-yellow-100 to-orange-100 p-8 rounded-3xl flex flex-col justify-center">
        <div className="max-w-2xl mx-auto w-full">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div className="bg-white rounded-lg px-4 py-2 shadow">
              <div className="text-sm text-gray-600">Progress</div>
              <div className="text-xl font-bold">{wordIndex + 1} / {wordList.length}</div>
            </div>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Heart
                  key={i}
                  size={28}
                  className={i < pet.hearts ? 'fill-red-500 text-red-500' : 'text-gray-300'}
                />
              ))}
            </div>
          </div>

          {/* Pet Cheering */}
          <div className="text-center mb-6">
            <div className="text-7xl mb-2 animate-bounce">{currentStage.emoji}</div>
            <div className="text-2xl font-bold text-gray-700">{pet.name} is cheering for you!</div>
          </div>

          {/* Word Display */}
          <div className="bg-white rounded-3xl shadow-2xl p-12 mb-6">
            <div className="text-center">
              <div className="text-4xl md:text-6xl font-bold text-purple-600 mb-8 tracking-wider">
                {currentWord}
              </div>

              <input
                ref={inputRef}
                type="text"
                value={userInput}
                onChange={handleInput}
                className="w-full text-4xl text-center p-4 border-4 border-purple-300 rounded-xl focus:outline-none focus:border-purple-500 font-mono"
                placeholder="Type here..."
                autoFocus
              />
            </div>
          </div>

          {/* Skip Button */}
          <div className="text-center">
            <button
              onClick={skipWord}
              disabled={pet.hearts === 0}
              className="bg-red-400 hover:bg-red-500 disabled:bg-gray-300 text-white font-bold py-3 px-8 rounded-full transition-all shadow-lg disabled:cursor-not-allowed"
            >
              Skip (Costs 1 ❤️)
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'results') {
    const timeElapsed = (Date.now() - (startTime || 0)) / 1000 / 60;
    const wpm = Math.round(correctWords / (timeElapsed || 1));
    const accuracy = Math.round((correctWords / (correctWords + wrongWords)) * 100) || 100;

    return (
      <div className="h-full min-h-[600px] w-full bg-gradient-to-br from-green-100 to-blue-100 p-8 rounded-3xl flex flex-col justify-center">
        <div className="max-w-2xl mx-auto w-full">
          <div className="bg-white rounded-3xl shadow-2xl p-12 text-center">
            <div className="text-8xl mb-6">🎉</div>
            <h2 className="text-4xl font-bold mb-6 text-gray-800">Great Job!</h2>

            <div className="text-7xl mb-6">{currentStage.emoji}</div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-blue-100 rounded-xl p-4">
                <div className="text-sm text-gray-600">Words Per Minute</div>
                <div className="text-3xl font-bold text-blue-600">{wpm}</div>
              </div>
              <div className="bg-green-100 rounded-xl p-4">
                <div className="text-sm text-gray-600">Accuracy</div>
                <div className="text-3xl font-bold text-green-600">{accuracy}%</div>
              </div>
              <div className="bg-purple-100 rounded-xl p-4">
                <div className="text-sm text-gray-600">Words Typed</div>
                <div className="text-3xl font-bold text-purple-600">{correctWords}</div>
              </div>
              <div className="bg-yellow-100 rounded-xl p-4">
                <div className="text-sm text-gray-600">XP Earned</div>
                <div className="text-3xl font-bold text-yellow-600">+{correctWords * 5}</div>
              </div>
            </div>

            <button
              onClick={returnToMenu}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-4 px-12 rounded-full text-xl hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 shadow-lg"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
