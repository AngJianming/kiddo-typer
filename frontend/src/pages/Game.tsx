import React, { useEffect, useState } from 'react';
import { useTypingEngine } from '../hooks/useTypingEngine';
import TypingCanvas from '../components/TypingCanvas';
import VirtualKeyboard from '../components/VirtualKeyboard';
import Hands from '../components/Hands';
import client from '../api/client';
import { useAuth } from '../context/AuthContext';

const Game: React.FC = () => {
  const { user } = useAuth();
  const [text, setText] = useState("Loading...");
  const { state, handleKey, reset } = useTypingEngine(text);
  const [saved, setSaved] = useState(false);

  // Fetch lesson
  useEffect(() => {
    const fetchLesson = async () => {
      try {
        const res = await client.get('/game/lessons/');
        // Pick random or first
        if (res.data.length > 0) {
          // Random pick
          const random = res.data[Math.floor(Math.random() * res.data.length)];
          setText(random.content);
        } else {
          setText("The quick brown fox jumps over the lazy dog."); // Fallback
        }
      } catch (err) {
        console.error("Failed to fetch lessons", err);
        setText("The quick brown fox jumps over the lazy dog. (Offline Mode)");
      }
    };
    fetchLesson();
  }, []);

  // Save score when finished
  useEffect(() => {
    if (state.isFinished && !saved && state.startTime && state.endTime) {
      const saveScore = async () => {
        try {
          const duration = (state.endTime! - state.startTime!) / 1000;
          await client.post('/game/sessions/', {
            wpm: state.wpm,
            accuracy: state.accuracy,
            duration_seconds: duration,
          });
          setSaved(true);
        } catch (error) {
          console.error("Failed to save score", error);
        }
      };
      saveScore();
    }
  }, [state.isFinished, state.wpm, state.accuracy, state.startTime, state.endTime, saved]);

  // Reset saved state on reset
  const handleReset = () => {
    reset();
    setSaved(false);
    // Optionally fetch new lesson here too
  }

  // Get current character for keyboard/hands
  const currentChar = text[state.currIndex] || '';

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 flex flex-col items-center py-12 px-4 text-gray-800">
      <div className="w-full max-w-4xl flex justify-between items-end mb-6">
        <div>
          <h1 className="text-4xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
            Typing Dojo
          </h1>
          <p className="text-gray-600 font-medium">Welcome, {user?.username}!</p>
        </div>
        <div className="text-sm bg-white/50 px-3 py-1 rounded-full text-purple-600 font-semibold border border-purple-100">
          Level 1: Novice
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl w-full max-w-4xl p-1 border border-white/50">
        <TypingCanvas
          text={text}
          state={state}
          handleKey={handleKey}
          reset={handleReset}
        />
      </div>

      <div className="w-full max-w-4xl mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 w-full overflow-hidden">
          <h3 className="text-lg font-bold text-gray-700 mb-4 text-center">Ghost Keyboard</h3>
          <div className="overflow-x-auto pb-2">
            <div className="min-w-[700px]">
              <VirtualKeyboard activeChar={currentChar} />
            </div>
          </div>
        </div>
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 w-full overflow-hidden">
          <h3 className="text-lg font-bold text-gray-700 mb-4 text-center">Finger Guide</h3>
          <div className="overflow-x-auto pb-2">
            <div className="min-w-[300px] flex justify-center">
              <Hands activeChar={currentChar} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Game;
