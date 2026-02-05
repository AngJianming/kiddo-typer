import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  delay: number;
}

interface ConfettiProps {
  trigger: boolean;
  onComplete?: () => void;
}

const COLORS = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3', '#F38181', '#AA96DA', '#FCBAD3', '#A8D8EA'];

export const Confetti: React.FC<ConfettiProps> = ({ trigger, onComplete }) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (trigger) {
      const newParticles: Particle[] = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: -10,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: Math.random() * 10 + 5,
        delay: Math.random() * 0.5,
      }));
      setParticles(newParticles);

      setTimeout(() => {
        setParticles([]);
        onComplete?.();
      }, 3000);
    }
  }, [trigger, onComplete]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{
              x: `${particle.x}vw`,
              y: '-5vh',
              rotate: 0,
              opacity: 1
            }}
            animate={{
              y: '110vh',
              rotate: Math.random() * 720 - 360,
              opacity: [1, 1, 0]
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 2.5 + Math.random(),
              delay: particle.delay,
              ease: 'easeIn'
            }}
            style={{
              position: 'absolute',
              width: particle.size,
              height: particle.size,
              backgroundColor: particle.color,
              borderRadius: Math.random() > 0.5 ? '50%' : '2px',
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

// Sparkle effect for correct key presses
interface SparkleProps {
  x: number;
  y: number;
  onComplete: () => void;
}

export const Sparkle: React.FC<SparkleProps> = ({ x, y, onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ scale: 0, opacity: 1 }}
      animate={{ scale: 2, opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="pointer-events-none fixed z-50"
      style={{
        left: x - 15,
        top: y - 15,
        width: 30,
        height: 30,
      }}
    >
      <svg viewBox="0 0 30 30" className="w-full h-full">
        <motion.path
          d="M15 0 L17 13 L30 15 L17 17 L15 30 L13 17 L0 15 L13 13 Z"
          fill="#FFD700"
          initial={{ rotate: 0 }}
          animate={{ rotate: 90 }}
          transition={{ duration: 0.5 }}
        />
      </svg>
    </motion.div>
  );
};

// Streak fire effect
interface StreakFireProps {
  streak: number;
  maxStreak?: number;
}

export const StreakFire: React.FC<StreakFireProps> = ({ streak, maxStreak = 20 }) => {
  const intensity = Math.min(streak / maxStreak, 1);

  if (streak < 3) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{
        opacity: intensity,
        scale: 0.8 + intensity * 0.5,
      }}
      className="fixed bottom-4 right-4 text-6xl z-40 drop-shadow-lg"
    >
      <motion.div
        animate={{
          y: [0, -5, 0],
          rotate: [-3, 3, -3]
        }}
        transition={{
          duration: 0.3,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        🔥
      </motion.div>
      <div className="text-center text-white font-bold text-2xl drop-shadow-md">
        x{streak}
      </div>
    </motion.div>
  );
};
