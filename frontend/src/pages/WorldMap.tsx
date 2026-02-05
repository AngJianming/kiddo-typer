import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Lock, Star, Trophy, Coins, Home } from 'lucide-react';

interface World {
  id: string;
  name: string;
  emoji: string;
  color: string;
  description: string;
  requiredXP: number;
  levels: Level[];
}

interface Level {
  id: number;
  name: string;
  difficulty: 'easy' | 'medium' | 'hard';
  stars: number; // 0-3 stars earned
  unlocked: boolean;
}

const WORLDS: World[] = [
  {
    id: 'meadow',
    name: 'Sunny Meadow',
    emoji: '🌻',
    color: 'from-green-400 to-emerald-500',
    description: 'Begin your typing adventure!',
    requiredXP: 0,
    levels: [
      { id: 1, name: 'First Steps', difficulty: 'easy', stars: 0, unlocked: true },
      { id: 2, name: 'Flower Path', difficulty: 'easy', stars: 0, unlocked: false },
      { id: 3, name: 'Butterfly Chase', difficulty: 'medium', stars: 0, unlocked: false },
      { id: 4, name: 'Meadow Boss', difficulty: 'hard', stars: 0, unlocked: false },
    ],
  },
  {
    id: 'ocean',
    name: 'Crystal Ocean',
    emoji: '🌊',
    color: 'from-blue-400 to-cyan-500',
    description: 'Dive into underwater typing!',
    requiredXP: 100,
    levels: [
      { id: 5, name: 'Shallow Waters', difficulty: 'easy', stars: 0, unlocked: false },
      { id: 6, name: 'Coral Reef', difficulty: 'medium', stars: 0, unlocked: false },
      { id: 7, name: 'Deep Sea', difficulty: 'medium', stars: 0, unlocked: false },
      { id: 8, name: 'Kraken Battle', difficulty: 'hard', stars: 0, unlocked: false },
    ],
  },
  {
    id: 'volcano',
    name: 'Fire Mountain',
    emoji: '🌋',
    color: 'from-orange-500 to-red-600',
    description: 'Type fast or get burned!',
    requiredXP: 300,
    levels: [
      { id: 9, name: 'Lava Path', difficulty: 'medium', stars: 0, unlocked: false },
      { id: 10, name: 'Ash Clouds', difficulty: 'medium', stars: 0, unlocked: false },
      { id: 11, name: 'Magma Core', difficulty: 'hard', stars: 0, unlocked: false },
      { id: 12, name: 'Dragon Boss', difficulty: 'hard', stars: 0, unlocked: false },
    ],
  },
  {
    id: 'space',
    name: 'Cosmic Station',
    emoji: '🚀',
    color: 'from-purple-600 to-indigo-700',
    description: 'The final frontier!',
    requiredXP: 500,
    levels: [
      { id: 13, name: 'Zero Gravity', difficulty: 'hard', stars: 0, unlocked: false },
      { id: 14, name: 'Asteroid Field', difficulty: 'hard', stars: 0, unlocked: false },
      { id: 15, name: 'Black Hole', difficulty: 'hard', stars: 0, unlocked: false },
      { id: 16, name: 'Final Boss', difficulty: 'hard', stars: 0, unlocked: false },
    ],
  },
];

export default function WorldMap() {
  const navigate = useNavigate();
  const [playerXP, setPlayerXP] = useState(0);
  const [playerCoins, setPlayerCoins] = useState(0);
  const [selectedWorld, setSelectedWorld] = useState<World | null>(null);
  const [petStage, setPetStage] = useState({ emoji: '🐣', name: 'Baby Typer' });

  useEffect(() => {
    // Load player data from localStorage
    const savedPet = localStorage.getItem('typingPet');
    if (savedPet) {
      const pet = JSON.parse(savedPet);
      setPlayerXP(pet.xp || 0);
      setPlayerCoins(pet.totalWords * 2 || 0); // Convert words to coins

      // Determine pet stage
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

  const isWorldUnlocked = (world: World) => playerXP >= world.requiredXP;

  const handleLevelClick = (level: Level) => {
    if (level.unlocked) {
      // Navigate to game with level info
      navigate('/game', { state: { levelId: level.id, difficulty: level.difficulty } });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 via-sky-400 to-blue-500 p-4 md:p-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg hover:bg-white transition-all"
          >
            <Home size={20} />
            <span className="font-bold">Home</span>
          </button>

          <div className="flex items-center gap-4">
            {/* Coins Display */}
            <div className="flex items-center gap-2 bg-yellow-400 px-4 py-2 rounded-full shadow-lg">
              <Coins size={20} className="text-yellow-700" />
              <span className="font-bold text-yellow-800">{playerCoins}</span>
            </div>

            {/* XP Display */}
            <div className="flex items-center gap-2 bg-purple-500 px-4 py-2 rounded-full shadow-lg text-white">
              <Star size={20} />
              <span className="font-bold">{playerXP} XP</span>
            </div>

            {/* Pet Avatar */}
            <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
              <span className="text-2xl">{petStage.emoji}</span>
              <span className="font-bold text-gray-700">{petStage.name}</span>
            </div>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-black text-center text-white drop-shadow-lg mb-8">
          🗺️ World Map
        </h1>

        {/* Worlds Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {WORLDS.map((world, index) => {
            const unlocked = isWorldUnlocked(world);

            return (
              <motion.div
                key={world.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded-3xl overflow-hidden shadow-2xl cursor-pointer transform transition-all hover:scale-105 ${unlocked ? '' : 'grayscale opacity-70'
                  }`}
                onClick={() => unlocked && setSelectedWorld(selectedWorld?.id === world.id ? null : world)}
              >
                <div className={`bg-gradient-to-r ${world.color} p-6`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="text-6xl">{world.emoji}</span>
                      <div>
                        <h2 className="text-2xl font-bold text-white">{world.name}</h2>
                        <p className="text-white/80">{world.description}</p>
                      </div>
                    </div>

                    {!unlocked && (
                      <div className="bg-black/30 rounded-full p-3">
                        <Lock className="text-white" size={24} />
                      </div>
                    )}
                  </div>

                  {!unlocked && (
                    <div className="mt-4 bg-black/20 rounded-lg px-4 py-2 inline-block">
                      <span className="text-white font-bold">{world.requiredXP} XP needed</span>
                    </div>
                  )}
                </div>

                {/* Expanded Level Selection */}
                {selectedWorld?.id === world.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="bg-white/90 backdrop-blur-sm p-4"
                  >
                    <div className="grid grid-cols-2 gap-3">
                      {world.levels.map((level, levelIndex) => (
                        <button
                          key={level.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleLevelClick({ ...level, unlocked: levelIndex === 0 || world.levels[levelIndex - 1].stars > 0 });
                          }}
                          disabled={levelIndex > 0 && world.levels[levelIndex - 1].stars === 0}
                          className={`p-3 rounded-xl text-left transition-all ${levelIndex === 0 || world.levels[levelIndex - 1].stars > 0
                            ? 'bg-white shadow-md hover:shadow-lg hover:scale-105'
                            : 'bg-gray-200 opacity-50 cursor-not-allowed'
                            }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-gray-800">{level.name}</span>
                            {levelIndex === 0 || world.levels[levelIndex - 1].stars > 0 ? (
                              <div className="flex gap-0.5">
                                {[1, 2, 3].map((star) => (
                                  <Star
                                    key={star}
                                    size={14}
                                    className={star <= level.stars ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                                  />
                                ))}
                              </div>
                            ) : (
                              <Lock size={14} className="text-gray-400" />
                            )}
                          </div>
                          <div className="mt-1">
                            <span className={`text-xs px-2 py-0.5 rounded-full ${level.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                              level.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-red-100 text-red-700'
                              }`}>
                              {level.difficulty}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Quick Play Button */}
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/game')}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-4 px-8 rounded-full text-xl shadow-2xl flex items-center gap-3"
        >
          <Trophy size={24} />
          Quick Play
        </motion.button>
      </div>
    </div>
  );
}
