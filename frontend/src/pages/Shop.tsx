import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Coins, Check, ArrowLeft, Sparkles } from 'lucide-react';

interface ShopItem {
  id: string;
  name: string;
  emoji: string;
  description: string;
  price: number;
  category: 'pet' | 'keyboard' | 'sound';
  owned?: boolean;
  equipped?: boolean;
}

const SHOP_ITEMS: ShopItem[] = [
  // Pet Skins
  { id: 'pet_dragon', name: 'Baby Dragon', emoji: '🐉', description: 'A fierce typing companion!', price: 100, category: 'pet' },
  { id: 'pet_unicorn', name: 'Sparkle Unicorn', emoji: '🦄', description: 'Magical typing powers!', price: 150, category: 'pet' },
  { id: 'pet_robot', name: 'Robo-Typer', emoji: '🤖', description: 'Beep boop, type fast!', price: 200, category: 'pet' },
  { id: 'pet_alien', name: 'Space Friend', emoji: '👽', description: 'Out of this world!', price: 250, category: 'pet' },

  // Keyboard Themes
  { id: 'kb_neon', name: 'Neon Glow', emoji: '💜', description: 'Glowing keys in the dark', price: 75, category: 'keyboard' },
  { id: 'kb_rainbow', name: 'Rainbow Wave', emoji: '🌈', description: 'Colors that move!', price: 100, category: 'keyboard' },
  { id: 'kb_galaxy', name: 'Galaxy Theme', emoji: '🌌', description: 'Type among the stars', price: 150, category: 'keyboard' },
  { id: 'kb_candy', name: 'Candy Pop', emoji: '🍬', description: 'Sweet pastel colors', price: 80, category: 'keyboard' },

  // Sound Packs
  { id: 'snd_arcade', name: 'Arcade Sounds', emoji: '🕹️', description: 'Retro game vibes', price: 50, category: 'sound' },
  { id: 'snd_nature', name: 'Nature Sounds', emoji: '🌿', description: 'Peaceful typing', price: 50, category: 'sound' },
  { id: 'snd_space', name: 'Space Sounds', emoji: '🛸', description: 'Sci-fi beeps', price: 60, category: 'sound' },
  { id: 'snd_music', name: 'Musical Notes', emoji: '🎵', description: 'Make music while typing!', price: 75, category: 'sound' },
];

export default function Shop() {
  const navigate = useNavigate();
  const [coins, setCoins] = useState(0);
  const [ownedItems, setOwnedItems] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<'pet' | 'keyboard' | 'sound'>('pet');
  const [purchaseAnimation, setPurchaseAnimation] = useState<string | null>(null);

  useEffect(() => {
    // Load from localStorage
    const savedPet = localStorage.getItem('typingPet');
    if (savedPet) {
      const pet = JSON.parse(savedPet);
      setCoins(pet.totalWords * 2 || 0);
    }

    const savedOwned = localStorage.getItem('ownedItems');
    if (savedOwned) {
      setOwnedItems(JSON.parse(savedOwned));
    }
  }, []);

  const handlePurchase = (item: ShopItem) => {
    if (coins >= item.price && !ownedItems.includes(item.id)) {
      setCoins(prev => prev - item.price);
      setOwnedItems(prev => {
        const newOwned = [...prev, item.id];
        localStorage.setItem('ownedItems', JSON.stringify(newOwned));
        return newOwned;
      });

      // Update coins in pet storage
      const savedPet = localStorage.getItem('typingPet');
      if (savedPet) {
        const pet = JSON.parse(savedPet);
        pet.totalWords = Math.floor((coins - item.price) / 2);
        localStorage.setItem('typingPet', JSON.stringify(pet));
      }

      setPurchaseAnimation(item.id);
      setTimeout(() => setPurchaseAnimation(null), 1000);
    }
  };

  const filteredItems = SHOP_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-300 via-purple-300 to-indigo-400 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg hover:bg-white transition-all"
          >
            <ArrowLeft size={20} />
            <span className="font-bold">Back</span>
          </button>

          <div className="flex items-center gap-2 bg-yellow-400 px-6 py-3 rounded-full shadow-lg">
            <Coins size={24} className="text-yellow-700" />
            <span className="font-bold text-xl text-yellow-800">{coins}</span>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-black text-center text-white drop-shadow-lg mb-2">
          🛍️ Pet Shop
        </h1>
        <p className="text-center text-white/80 mb-8">Spend your coins on cool stuff!</p>

        {/* Category Tabs */}
        <div className="flex justify-center gap-3 mb-8">
          {[
            { id: 'pet', label: 'Pet Skins', emoji: '🐾' },
            { id: 'keyboard', label: 'Keyboards', emoji: '⌨️' },
            { id: 'sound', label: 'Sounds', emoji: '🔊' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as 'pet' | 'keyboard' | 'sound')}
              className={`px-6 py-3 rounded-full font-bold transition-all ${selectedCategory === cat.id
                ? 'bg-white text-purple-600 shadow-lg scale-105'
                : 'bg-white/50 text-white hover:bg-white/70'
                }`}
            >
              <span className="mr-2">{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Items Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const isOwned = ownedItems.includes(item.id);
              const canAfford = coins >= item.price;

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className={`bg-white rounded-2xl p-6 shadow-lg relative overflow-hidden ${purchaseAnimation === item.id ? 'ring-4 ring-yellow-400' : ''
                    }`}
                >
                  {purchaseAnimation === item.id && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.5, 0] }}
                      className="absolute inset-0 flex items-center justify-center z-10"
                    >
                      <Sparkles className="text-yellow-400" size={60} />
                    </motion.div>
                  )}

                  <div className="text-6xl text-center mb-4">{item.emoji}</div>
                  <h3 className="text-xl font-bold text-center text-gray-800">{item.name}</h3>
                  <p className="text-gray-500 text-center text-sm mb-4">{item.description}</p>

                  <div className="flex items-center justify-center gap-2 mb-4">
                    <Coins size={18} className="text-yellow-500" />
                    <span className="font-bold text-lg text-yellow-600">{item.price}</span>
                  </div>

                  <button
                    onClick={() => handlePurchase(item)}
                    disabled={isOwned || !canAfford}
                    className={`w-full py-3 rounded-xl font-bold transition-all ${isOwned
                      ? 'bg-green-100 text-green-600'
                      : canAfford
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 shadow-md hover:shadow-lg'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                  >
                    {isOwned ? (
                      <span className="flex items-center justify-center gap-2">
                        <Check size={18} /> Owned
                      </span>
                    ) : canAfford ? (
                      'Buy Now'
                    ) : (
                      'Not enough coins'
                    )}
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Earn More Coins Hint */}
        <div className="mt-8 text-center">
          <p className="text-white/80">
            Need more coins? <span className="font-bold">Complete typing lessons to earn!</span>
          </p>
        </div>
      </div>
    </div>
  );
}
