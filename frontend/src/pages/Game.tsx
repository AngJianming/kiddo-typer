import { useEffect, useState } from 'react';
import { useTypingEngine } from '../hooks/useTypingEngine';
import TypingCanvas from '../components/TypingCanvas';
import VirtualKeyboard from '../components/VirtualKeyboard';
import Hands from '../components/Hands';
import { Confetti, StreakFire } from '../components/Confetti';
import { soundManager } from '../utils/sounds';
import client from '../api/client';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, ShoppingBag, Volume2, VolumeX, Eye, EyeOff, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Game: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [text, setText] = useState("Loading...");
  const { state, handleKey, reset } = useTypingEngine(text);
  const [saved, setSaved] = useState(false);

  // New features
  const [focusMode, setFocusMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [streak, setStreak] = useState(0);
  const [lastErrorCount, setLastErrorCount] = useState(0);

  // Fetch lesson
  useEffect(() => {
    const fetchLesson = async () => {
      try {
        const res = await client.get('/game/lessons/');
        if (res.data.length > 0) {
          const random = res.data[Math.floor(Math.random() * res.data.length)];
          setText(random.content);
        } else {
          setText("The quick brown fox jumps over the lazy dog.");
        }
      } catch (err) {
        console.error("Failed to fetch lessons", err);
        setText("The quick brown fox jumps over the lazy dog. Practice makes perfect!");
      }
    };
    fetchLesson();
  }, []);

  // Track streak and play sounds
  useEffect(() => {
    if (state.currIndex > 0) {
      // Check if a new error was made (error count increased)
      const newErrorMade = state.errors > lastErrorCount;

      if (!newErrorMade) {
        // Correct key!
        setStreak(prev => prev + 1);
        if (soundEnabled) {
          soundManager.playCorrectKey();
          if (streak > 0 && streak % 10 === 0) {
            soundManager.playCombo(streak);
          }
        }
      } else {
        // Error made
        setStreak(0);
        if (soundEnabled) {
          soundManager.playWrongKey();
        }
      }
      setLastErrorCount(state.errors);
    }
  }, [state.currIndex, state.errors, soundEnabled, streak, lastErrorCount]);

  // Save score when finished
  useEffect(() => {
    if (state.isFinished && !saved && state.startTime && state.endTime) {
      setShowConfetti(true);
      if (soundEnabled) {
        soundManager.playLevelComplete();
      }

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
  }, [state.isFinished, state.wpm, state.accuracy, state.startTime, state.endTime, saved, soundEnabled]);

  const handleReset = () => {
    reset();
    setSaved(false);
    setStreak(0);
    setShowConfetti(false);
  };

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
    soundManager.setEnabled(!soundEnabled);
  };

  const currentChar = text[state.currIndex] || '';

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 flex flex-col items-center py-8 px-4 text-gray-800 relative">
      {/* Confetti Effect */}
      <Confetti trigger={showConfetti} onComplete={() => setShowConfetti(false)} />

      {/* Streak Fire */}
      <AnimatePresence>
        {streak >= 5 && <StreakFire streak={streak} />}
      </AnimatePresence>

      {/* Top Navigation Bar */}
      <div className="w-full max-w-4xl flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/')}
            className="p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-md hover:bg-white transition-all"
            title="Home"
          >
            <Home size={20} />
          </button>
          <button
            onClick={() => navigate('/map')}
            className="p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-md hover:bg-white transition-all"
            title="World Map"
          >
            <Map size={20} />
          </button>
          <button
            onClick={() => navigate('/shop')}
            className="p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-md hover:bg-white transition-all"
            title="Shop"
          >
            <ShoppingBag size={20} />
          </button>
        </div>

        <div>
          <h1 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
            Typing Dojo
          </h1>
          <p className="text-gray-600 font-medium text-center text-sm">Welcome, {user?.username}!</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleSound}
            className={`p-2 rounded-full shadow-md transition-all ${soundEnabled ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
              }`}
            title={soundEnabled ? 'Mute sounds' : 'Enable sounds'}
          >
            {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </button>
          <button
            onClick={() => setFocusMode(!focusMode)}
            className={`p-2 rounded-full shadow-md transition-all ${focusMode ? 'bg-purple-100 text-purple-600' : 'bg-gray-100 text-gray-400'
              }`}
            title={focusMode ? 'Exit focus mode' : 'Enter focus mode'}
          >
            {focusMode ? <Eye size={20} /> : <EyeOff size={20} />}
          </button>
          <div className="text-sm bg-white/50 px-3 py-1 rounded-full text-purple-600 font-semibold border border-purple-100">
            {streak >= 5 ? `🔥 ${streak} combo!` : 'Level 1'}
          </div>
        </div>
      </div>

      {/* Main Typing Area */}
      <motion.div
        animate={{ scale: focusMode ? 1.05 : 1 }}
        className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl w-full max-w-4xl p-1 border border-white/50"
      >
        <TypingCanvas
          text={text}
          state={state}
          handleKey={handleKey}
          reset={handleReset}
        />
      </motion.div>

      {/* Keyboard and Hands - Hidden in Focus Mode */}
      <AnimatePresence>
        {!focusMode && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="w-full max-w-4xl mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start"
          >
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* Focus Mode Hint */}
      {focusMode && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          className="mt-8 text-gray-500 text-sm"
        >
          Focus Mode active. Press the eye button to show keyboard guides.
        </motion.p>
      )}
    </div>
  );
};

export default Game;
