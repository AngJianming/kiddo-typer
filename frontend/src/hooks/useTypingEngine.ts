import { useState, useCallback } from 'react';

export interface TypingState {
  currIndex: number;
  typedHistory: string;
  errors: number;
  startTime: number | null;
  endTime: number | null;
  wpm: number;
  accuracy: number;
  isFinished: boolean;
}

export const useTypingEngine = (text: string) => {
  const [state, setState] = useState<TypingState>({
    currIndex: 0,
    typedHistory: '',
    errors: 0,
    startTime: null,
    endTime: null,
    wpm: 0,
    accuracy: 100,
    isFinished: false,
  });

  const reset = useCallback(() => {
    setState({
      currIndex: 0,
      typedHistory: '',
      errors: 0,
      startTime: null,
      endTime: null,
      wpm: 0,
      accuracy: 100,
      isFinished: false,
    });
  }, []);

  const handleKey = useCallback((key: string) => {
    setState((prev) => {
        if (prev.isFinished) return prev;
        
        const now = Date.now();
        let startTime = prev.startTime;
        
        if (!startTime) {
            startTime = now;
        }

        if (key === 'Backspace') {
             if (prev.currIndex > 0) {
                 return {
                     ...prev,
                     currIndex: prev.currIndex - 1,
                     typedHistory: prev.typedHistory.slice(0, -1),
                 }
             }
             return prev;
        }

        if (key.length !== 1) return prev; // Ignore non-char keys

        const expectedChar = text[prev.currIndex];
        const isCorrect = key === expectedChar;
        const newErrors = isCorrect ? prev.errors : prev.errors + 1;
        const newHistory = prev.typedHistory + key;
        const newIndex = prev.currIndex + 1;
        const isFinished = newIndex >= text.length;
        
        // Calculate Stats
        const timeElapsedMin = (now - startTime) / 60000;
        const words = newIndex / 5;
        const wpm = timeElapsedMin > 0 ? Math.round(words / timeElapsedMin) : 0;
        const accuracy = Math.round(((newIndex - newErrors) / newIndex) * 100);

        return {
            ...prev,
            currIndex: newIndex,
            typedHistory: newHistory,
            errors: newErrors,
            startTime,
            endTime: isFinished ? now : null,
            wpm,
            accuracy,
            isFinished
        };
    });
  }, [text]);

  return { state, handleKey, reset };
};
