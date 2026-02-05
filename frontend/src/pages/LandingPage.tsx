import { motion } from 'motion/react';
import { Keyboard, Sparkles, LogIn } from 'lucide-react';
import { TypingHands } from '../components/landing/TypingHands';
import { FloatingKeys } from '../components/landing/FloatingKeys';
import { ColoredKeyboard } from '../components/landing/ColoredKeyboard';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 relative overflow-hidden text-gray-800 flex flex-col">
      <FloatingKeys />

      {/* Auth Modal was here, now simple navigation */}

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
        {/* Header with Login Button */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <Keyboard className="w-8 h-8 text-purple-600" strokeWidth={2.5} />
            <span className="text-2xl font-bold text-purple-600">Kiddo Typer</span>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/login')}
            className="flex items-center gap-2 bg-white text-purple-600 font-bold px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-shadow"
          >
            <LogIn className="w-5 h-5" />
            Login / Sign Up
          </motion.button>
        </div>

        {/* Main Title */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-block mb-4"
          >
            <Keyboard className="w-16 h-16 text-purple-500 mx-auto" strokeWidth={2.5} />
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
            Kiddo Typer
          </h1>

          <p className="text-2xl text-gray-700 font-medium">
            Learn to type with fun! 🎮
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="max-w-5xl mx-auto">
          {/* Keyboard Section */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 mb-8"
          >
            <div className="text-center mb-6">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="w-12 h-12 text-yellow-500 mx-auto mb-4" fill="currentColor" />
              </motion.div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                Color-Coded Keys! 🌈
              </h2>
              <p className="text-lg text-gray-600">
                Match the finger colors to the key colors
              </p>
            </div>
            <ColoredKeyboard />
          </motion.div>

          {/* Animated Hands Section */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 mb-8"
          >
            <div className="text-center mb-6">
              <h2 className="text-4xl font-bold text-gray-800 mb-2">
                Watch & Learn!
              </h2>
              <p className="text-xl text-gray-600">
                See how your fingers should dance on the keyboard
              </p>
            </div>

            <TypingHands />
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid md:grid-cols-3 gap-6 mb-12"
          >
            <div className="bg-gradient-to-br from-pink-400 to-pink-500 rounded-2xl p-6 text-white text-center shadow-lg">
              <div className="text-5xl mb-3">🎯</div>
              <h3 className="text-xl font-bold mb-2">Fun Games</h3>
              <p className="text-pink-100">Play while you learn to type faster!</p>
            </div>

            <div className="bg-gradient-to-br from-purple-400 to-purple-500 rounded-2xl p-6 text-white text-center shadow-lg">
              <div className="text-5xl mb-3">⭐</div>
              <h3 className="text-xl font-bold mb-2">Earn Stars</h3>
              <p className="text-purple-100">Collect stars for every level you beat!</p>
            </div>

            <div className="bg-gradient-to-br from-blue-400 to-blue-500 rounded-2xl p-6 text-white text-center shadow-lg">
              <div className="text-5xl mb-3">🏆</div>
              <h3 className="text-xl font-bold mb-2">Be a Pro</h3>
              <p className="text-purple-100">Become a typing champion!</p>
            </div>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6, type: "spring", stiffness: 200 }}
            className="text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/register')}
              className="bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white text-3xl font-bold py-6 px-16 rounded-full shadow-2xl hover:shadow-3xl transition-shadow"
            >
              <span className="flex items-center gap-3">
                Start Playing! 🚀
              </span>
            </motion.button>

            <p className="mt-4 text-gray-600 text-lg">
              Create a free account to save your progress!
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
