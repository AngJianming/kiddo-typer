import React from 'react';
import clsx from 'clsx';

// Simple mapping: finger index (0=left pinky, 9=right pinky) -> keys
const FINGER_MAP: Record<string, number> = {
  // Left Hand
  '`': 0, '1': 0, 'q': 0, 'a': 0, 'z': 0,
  '2': 1, 'w': 1, 's': 1, 'x': 1,
  '3': 2, 'e': 2, 'd': 2, 'c': 2,
  '4': 3, 'r': 3, 'f': 3, 'v': 3, '5': 3, 't': 3, 'g': 3, 'b': 3,
  // Thumbs
  ' ': 4, // or 5
  // Right Hand
  '6': 6, 'y': 6, 'h': 6, 'n': 6, '7': 6, 'u': 6, 'j': 6, 'm': 6,
  '8': 7, 'i': 7, 'k': 7, ',': 7,
  '9': 8, 'o': 8, 'l': 8, '.': 8,
  '0': 9, 'p': 9, ';': 9, '/': 9, '-': 9, '=': 9, '[': 9, ']': 9, '\\': 9, '\'': 9
};

interface Props {
  activeChar: string;
}

const Hands: React.FC<Props> = ({ activeChar }) => {
  const fingerIndex = FINGER_MAP[activeChar.toLowerCase()] ?? -1;

  // We can render SVG hands or just simple circles representing fingers
  // For MVP, let's do a stylish "Finger Bar" or simple SVG hands if possible.
  // Let's do a purely CSS based representation of two hands (circles).

  return (
    <div className="flex justify-center gap-12 mt-8 opacity-50">
      {/* Left Hand */}
      <div className="flex gap-2 items-end">
        {[0, 1, 2, 3, 4].map(idx => (
          <div key={idx} className={clsx(
            "w-8 h-12 rounded-full border-2 transition-all duration-200",
            fingerIndex === idx ? "bg-secondary border-secondary -translate-y-4" : "border-gray-600 bg-transparent"
          )} />
        ))}
      </div>

      {/* Right Hand */}
      <div className="flex gap-2 items-end">
        {[5, 6, 7, 8, 9].map(idx => (
          <div key={idx} className={clsx(
            "w-8 h-12 rounded-full border-2 transition-all duration-200",
            fingerIndex === idx ? "bg-secondary border-secondary -translate-y-4" : "border-gray-600 bg-transparent"
          )} />
        ))}
      </div>
    </div>
  );
};

export default Hands;
