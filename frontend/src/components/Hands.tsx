import React from 'react';
import { motion } from 'framer-motion';

// Color mapping matching the keyboard
const keyColors = {
  red: '#FF3333',
  orange: '#FF9933',
  green: '#33FF33',
  cyan: '#33CCFF',
  pink: '#FF33CC',
  blue: '#3366FF',
};

// Simple mapping: finger index (0=left pinky, 9=right pinky) -> keys
const FINGER_MAP: Record<string, number> = {
  // Left Hand
  '`': 0, '1': 0, 'q': 0, 'a': 0, 'z': 0,
  '2': 1, 'w': 1, 's': 1, 'x': 1,
  '3': 2, 'e': 2, 'd': 2, 'c': 2,
  '4': 3, 'r': 3, 'f': 3, 'v': 3, '5': 3, 't': 3, 'g': 3, 'b': 3,
  // Left Thumb
  ' ': 4,
  // Right Thumb
  // Right Hand
  '6': 6, 'y': 6, 'h': 6, 'n': 6, '7': 6, 'u': 6, 'j': 6, 'm': 6,
  '8': 7, 'i': 7, 'k': 7, ',': 7,
  '9': 8, 'o': 8, 'l': 8, '.': 8,
  '0': 9, 'p': 9, ';': 9, '/': 9, '-': 9, '=': 9, '[': 9, ']': 9, '\\': 9, '\'': 9
};

const FINGER_COLORS = [
  keyColors.red,    // 0: Left pinky
  keyColors.orange, // 1: Left ring
  keyColors.green,  // 2: Left middle
  keyColors.cyan,   // 3: Left index
  keyColors.blue,   // 4: Left thumb
  keyColors.blue,   // 5: Right thumb
  keyColors.pink,   // 6: Right index
  keyColors.green,  // 7: Right middle
  keyColors.orange, // 8: Right ring
  keyColors.red,    // 9: Right pinky
];

interface Props {
  activeChar: string;
}

const Hands: React.FC<Props> = ({ activeChar }) => {
  const fingerIndex = FINGER_MAP[activeChar.toLowerCase()] ?? -1;
  const palmColor = '#000000';

  return (
    <div className="relative w-full max-w-2xl mx-auto h-64">
      <svg
        viewBox="0 0 500 250"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left Hand */}
        <g>
          {/* Left Palm */}
          <path
            d="M 120 150 Q 110 170 120 190 L 180 190 Q 190 170 180 150 L 120 150"
            fill={palmColor}
            stroke="#1A1A1A"
            strokeWidth="2"
          />
          
          {/* Left Pinky - Red */}
          <motion.path
            d="M 125 150 L 125 100 Q 125 90 130 90 Q 135 90 135 100 L 135 150"
            fill={FINGER_COLORS[0]}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: fingerIndex === 0 ? -10 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
          
          {/* Left Ring - Orange */}
          <motion.path
            d="M 140 150 L 140 85 Q 140 75 145 75 Q 150 75 150 85 L 150 150"
            fill={FINGER_COLORS[1]}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: fingerIndex === 1 ? -10 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
          
          {/* Left Middle - Green */}
          <motion.path
            d="M 155 150 L 155 75 Q 155 65 160 65 Q 165 65 165 75 L 165 150"
            fill={FINGER_COLORS[2]}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: fingerIndex === 2 ? -10 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
          
          {/* Left Index - Cyan */}
          <motion.path
            d="M 170 150 L 170 85 Q 170 75 175 75 Q 180 75 180 85 L 180 150"
            fill={FINGER_COLORS[3]}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: fingerIndex === 3 ? -10 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
          
          {/* Left Thumb - Blue */}
          <motion.path
            d="M 120 160 Q 100 155 95 145 Q 90 135 95 125 Q 100 120 105 125 Q 110 130 115 140 L 120 150"
            fill={FINGER_COLORS[4]}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: fingerIndex === 4 ? -10 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
        </g>

        {/* Right Hand */}
        <g>
          {/* Right Palm */}
          <path
            d="M 320 150 Q 310 170 320 190 L 380 190 Q 390 170 380 150 L 320 150"
            fill={palmColor}
            stroke="#1A1A1A"
            strokeWidth="2"
          />
          
          {/* Right Thumb - Blue */}
          <motion.path
            d="M 380 160 Q 400 155 405 145 Q 410 135 405 125 Q 400 120 395 125 Q 390 130 385 140 L 380 150"
            fill={FINGER_COLORS[5]}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: fingerIndex === 5 ? -10 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
          
          {/* Right Index - Pink */}
          <motion.path
            d="M 320 150 L 320 85 Q 320 75 325 75 Q 330 75 330 85 L 330 150"
            fill={FINGER_COLORS[6]}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: fingerIndex === 6 ? -10 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
          
          {/* Right Middle - Green */}
          <motion.path
            d="M 335 150 L 335 75 Q 335 65 340 65 Q 345 65 345 75 L 345 150"
            fill={FINGER_COLORS[7]}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: fingerIndex === 7 ? -10 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
          
          {/* Right Ring - Orange */}
          <motion.path
            d="M 350 150 L 350 85 Q 350 75 355 75 Q 360 75 360 85 L 360 150"
            fill={FINGER_COLORS[8]}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: fingerIndex === 8 ? -10 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
          
          {/* Right Pinky - Red */}
          <motion.path
            d="M 365 150 L 365 100 Q 365 90 370 90 Q 375 90 375 100 L 375 150"
            fill={FINGER_COLORS[9]}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: fingerIndex === 9 ? -10 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
        </g>
      </svg>
      
      <div className="mt-2 text-center text-sm text-gray-700 font-semibold">
        Watch your fingers move! 👀
      </div>
    </div>
  );
};

export default Hands;
