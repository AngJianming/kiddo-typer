import { motion } from 'framer-motion';
import { Keyboard, Sparkles, LogIn, Map, ShoppingBag, Star, Trophy, Gamepad2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import TypingPet from '../components/landing/TypingPet';

export default function LandingPage() {
  const navigate = useNavigate();
  const [petStage, setPetStage] = useState({ emoji: '🥚', name: 'Egg' });
  const [playerXP, setPlayerXP] = useState(0);

  useEffect(() => {
    const savedPet = localStorage.getItem('typingPet');
    if (savedPet) {
      const pet = JSON.parse(savedPet);
      setPlayerXP(pet.xp || 0);
      const stages = [
        { xp: 0, emoji: '🥚', name: 'Egg' },
        { xp: 50, emoji: '🐣', name: 'Baby Typer' },
        { xp: 150, emoji: '🐥', name: 'Keyboard Kid' },
        { xp: 300, emoji: '🦜', name: 'Speed Champ' },
        { xp: 500, emoji: '🦅', name: 'Type Master' },
      ];
      for (let i = stages.length - 1; i >= 0; i--) {
        if (pet.xp >= stages[i].xp) {
          setPetStage(stages[i]);
          break;
        }
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 via-purple-200 to-pink-200 relative overflow-hidden">
      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {['⌨️', '🎮', '⭐', '🏆', '🎯', '💎'].map((emoji, i) => (
          <motion.div
            key={i}
            className="absolute text-4xl opacity-20"
            initial={{
              x: Math.random() * 100 + '%',
              y: '110%',
              rotate: 0
            }}
            animate={{
              y: '-10%',
              rotate: 360
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: i * 2,
              ease: 'linear'
            }}
            style={{ left: `${10 + i * 15}%` }}
          >
            {emoji}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex items-center gap-3"
          >
            <div className="bg-white/80 backdrop-blur-sm p-2 rounded-xl shadow-lg">
              <Keyboard className="w-8 h-8 text-purple-600" strokeWidth={2.5} />
            </div>
            <span className="text-2xl font-black text-white drop-shadow-lg">Kiddo Typer</span>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex items-center gap-2"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/map')}
              className="flex items-center gap-2 bg-gradient-to-r from-green-400 to-emerald-500 text-white font-bold px-4 py-2 rounded-full shadow-lg"
            >
              <Map className="w-4 h-4" />
              <span className="hidden sm:inline">Map</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/shop')}
              className="flex items-center gap-2 bg-gradient-to-r from-pink-400 to-purple-500 text-white font-bold px-4 py-2 rounded-full shadow-lg"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Shop</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/login')}
              className="flex items-center gap-2 bg-white text-purple-600 font-bold px-4 py-2 rounded-full shadow-lg"
            >
              <LogIn className="w-4 h-4" />
              <span className="hidden sm:inline">Login</span>
            </motion.button>
          </motion.div>
        </div>

        {/* Hero Section */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-8xl mb-6"
          >
            ⌨️
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-black text-white drop-shadow-lg mb-4">
            Kiddo Typer
          </h1>

          <p className="text-xl md:text-2xl text-white/90 font-medium drop-shadow">
            Learn to type while having fun! 🎮✨
          </p>
        </motion.div>

        {/* Pet Status Card (if player has progress) */}
        {playerXP > 0 && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 mb-8 max-w-md mx-auto"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-5xl">{petStage.emoji}</span>
                <div>
                  <div className="font-bold text-gray-800">{petStage.name}</div>
                  <div className="flex items-center gap-1 text-purple-600">
                    <Star size={14} className="fill-purple-400" />
                    <span className="text-sm font-bold">{playerXP} XP</span>
                  </div>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/game')}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold px-4 py-2 rounded-full shadow-lg"
              >
                Continue →
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Main Game Preview */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-white drop-shadow-lg mb-2">
              🐾 Meet Your Typing Pet!
            </h2>
            <p className="text-white/80">
              Type words to help your pet grow and evolve!
            </p>
          </div>

          <div className="max-w-4xl mx-auto shadow-2xl rounded-3xl overflow-hidden ring-4 ring-white/30">
            <TypingPet />
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl p-6 text-white text-center shadow-xl"
          >
            <Gamepad2 className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Fun Games</h3>
            <p className="text-green-100">Play exciting typing games and challenges!</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl p-6 text-white text-center shadow-xl"
          >
            <Star className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Earn XP & Stars</h3>
            <p className="text-purple-100">Level up and unlock cool rewards!</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl p-6 text-white text-center shadow-xl"
          >
            <Trophy className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Become a Champion</h3>
            <p className="text-orange-100">Master typing and show off your skills!</p>
          </motion.div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/register')}
            className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white text-2xl md:text-3xl font-bold py-5 px-12 rounded-full shadow-2xl"
          >
            <span className="flex items-center gap-3">
              <Sparkles className="w-8 h-8" />
              Start Playing!
              <span className="text-3xl">🚀</span>
            </span>
          </motion.button>

          <p className="mt-4 text-white/80 text-lg">
            Create a free account to save your progress!
          </p>
        </motion.div>

        {/* Footer */}
        <div className="mt-16 text-center text-white/60 text-sm">
          <p>Made with ❤️ for little typists everywhere</p>
        </div>
      </div>
    </div>
  );
}
