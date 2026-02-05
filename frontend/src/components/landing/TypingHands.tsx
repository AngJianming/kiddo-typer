import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export function TypingHands() {
  const [currentFinger, setCurrentFinger] = useState(0);
  const fingers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]; // all fingers

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFinger((prev) => (prev + 1) % fingers.length);
    }, 600);
    return () => clearInterval(interval);
  }, []);

  // Exact colors from the reference image
  const leftPinky = '#FF3333';      // Red
  const leftRing = '#FF9933';       // Orange
  const leftMiddle = '#33FF33';     // Green
  const leftIndex = '#33CCFF';      // Cyan/Light Blue
  const leftThumb = '#3366FF';      // Blue

  const rightThumb = '#3366FF';     // Blue
  const rightIndex = '#FF33CC';     // Pink/Magenta
  const rightMiddle = '#33FF33';    // Green
  const rightRing = '#FF9933';      // Orange
  const rightPinky = '#FF3333';     // Red

  const palmColor = '#000000';      // Black

  return (
    <div className="relative w-full max-w-2xl mx-auto h-80">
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
            fill={leftPinky}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: currentFinger === 0 ? -10 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
          
          {/* Left Ring - Orange */}
          <motion.path
            d="M 140 150 L 140 85 Q 140 75 145 75 Q 150 75 150 85 L 150 150"
            fill={leftRing}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: currentFinger === 1 ? -10 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
          
          {/* Left Middle - Green */}
          <motion.path
            d="M 155 150 L 155 75 Q 155 65 160 65 Q 165 65 165 75 L 165 150"
            fill={leftMiddle}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: currentFinger === 2 ? -10 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
          
          {/* Left Index - Cyan */}
          <motion.path
            d="M 170 150 L 170 85 Q 170 75 175 75 Q 180 75 180 85 L 180 150"
            fill={leftIndex}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: currentFinger === 3 ? -10 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
          
          {/* Left Thumb - Blue */}
          <motion.path
            d="M 120 160 Q 100 155 95 145 Q 90 135 95 125 Q 100 120 105 125 Q 110 130 115 140 L 120 150"
            fill={leftThumb}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: currentFinger === 4 ? -10 : 0,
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
            fill={rightThumb}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: currentFinger === 5 ? -10 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
          
          {/* Right Index - Pink */}
          <motion.path
            d="M 320 150 L 320 85 Q 320 75 325 75 Q 330 75 330 85 L 330 150"
            fill={rightIndex}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: currentFinger === 6 ? -10 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
          
          {/* Right Middle - Green */}
          <motion.path
            d="M 335 150 L 335 75 Q 335 65 340 65 Q 345 65 345 75 L 345 150"
            fill={rightMiddle}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: currentFinger === 7 ? -10 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
          
          {/* Right Ring - Orange */}
          <motion.path
            d="M 350 150 L 350 85 Q 350 75 355 75 Q 360 75 360 85 L 360 150"
            fill={rightRing}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: currentFinger === 8 ? -10 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
          
          {/* Right Pinky - Red */}
          <motion.path
            d="M 365 150 L 365 100 Q 365 90 370 90 Q 375 90 375 100 L 375 150"
            fill={rightPinky}
            stroke="#1A1A1A"
            strokeWidth="2"
            animate={{
              y: currentFinger === 9 ? -10 : 0,
            }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
        </g>
      </svg>
      
      {/* Typing sparkles */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
        transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 0.3 }}
      >
        <div className="text-4xl">✨</div>
      </motion.div>
    </div>
  );
}
