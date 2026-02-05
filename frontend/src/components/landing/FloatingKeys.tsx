import { motion } from 'motion/react';

const keys = ['A', 'S', 'D', 'F', 'J', 'K', 'L'];

export function FloatingKeys() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {keys.map((key, index) => (
        <motion.div
          key={key}
          className="absolute text-6xl font-bold opacity-10"
          style={{
            left: `${10 + index * 15}%`,
            color: ['#FF6B9D', '#FFA07A', '#98D8C8', '#6C5CE7', '#A29BFE', '#FD79A8', '#FDCB6E'][index % 7],
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 3 + index * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.2,
          }}
        >
          {key}
        </motion.div>
      ))}
    </div>
  );
}
