import React, { useEffect, useRef } from 'react';
import type { TypingState } from '../hooks/useTypingEngine';
import { RefreshCw } from 'lucide-react';
import clsx from 'clsx';

interface Props {
  text: string;
  state: TypingState;
  handleKey: (key: string) => void;
  reset: () => void;
}

const TypingCanvas: React.FC<Props> = ({ text, state, handleKey, reset }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input on click
  const focusInput = () => {
    inputRef.current?.focus();
  };

  useEffect(() => {
    focusInput();
  }, []);

  // Handle global keydown if focused
  const handleKeyDown = (e: React.KeyboardEvent) => {
    handleKey(e.key);
  };

  return (
    <div
      className="w-full max-w-4xl mx-auto p-8 rounded-2xl bg-surface shadow-2xl border border-white/5 outline-none focus:ring-2 focus:ring-primary/50"
      onClick={focusInput}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      ref={inputRef}
    >
      {/* Stats Header */}
      <div className="flex justify-between items-center mb-8 text-xl font-mono text-gray-400">
        <div className="flex gap-8">
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-wider">WPM</span>
            <span className="text-3xl font-bold text-primary">{state.wpm}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-wider">Accuracy</span>
            <span className="text-3xl font-bold text-secondary">{state.accuracy}%</span>
          </div>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); reset(); focusInput(); }}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
        >
          <RefreshCw size={24} />
        </button>
      </div>

      {/* Text Display */}
      <div className="text-3xl font-mono leading-relaxed break-all relative min-h-[150px]">
        {text.split('').map((char, index) => {
          let colorClass = 'text-gray-600'; // Upcoming
          if (index < state.currIndex) {
            const typedChar = state.typedHistory[index];
            if (typedChar === char) {
              colorClass = 'text-white'; // Correct
            } else {
              colorClass = 'text-red-500'; // Incorrect
            }
          }

          const isCurrent = index === state.currIndex;

          return (
            <span key={index} className={clsx("relative transition-colors duration-100", colorClass)}>
              {isCurrent && (
                <span className="absolute -left-[1px] top-0 bottom-0 w-[2px] bg-primary animate-pulse" />
              )}
              {char}
            </span>
          );
        })}
      </div>

      <div className="mt-8 text-center text-sm text-gray-500">
        {state.isFinished ? "Level Complete! 🎉" : "Start typing..."}
      </div>
    </div>
  );
};

export default TypingCanvas;
