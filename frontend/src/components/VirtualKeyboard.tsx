import React from 'react';
import clsx from 'clsx';

// Color mapping matching the reference image
const keyColors = {
  red: '#FF3333',           // Red - pinkies
  orange: '#FF9933',        // Orange - ring fingers
  green: '#33FF33',         // Green - middle fingers
  cyan: '#33CCFF',          // Cyan/Light Blue - left index
  pink: '#FF33CC',          // Pink/Magenta - right index
  blue: '#3366FF',          // Blue - thumbs (spacebar)
  darkGray: '#4A4A4A',      // Dark gray - modifier keys
};

// Map each key to its color based on which finger presses it
const KEY_COLORS: Record<string, string> = {
  // Number row
  '`': keyColors.red, '1': keyColors.red, '2': keyColors.red,
  '3': keyColors.orange, '4': keyColors.green,
  '5': keyColors.cyan, '6': keyColors.cyan,
  '7': keyColors.pink, '8': keyColors.green,
  '9': keyColors.orange, '0': keyColors.red,
  '-': keyColors.red, '=': keyColors.red,
  
  // QWERTY row
  'q': keyColors.red, 'w': keyColors.orange, 'e': keyColors.green,
  'r': keyColors.cyan, 't': keyColors.cyan,
  'y': keyColors.pink, 'u': keyColors.pink,
  'i': keyColors.green, 'o': keyColors.orange, 'p': keyColors.red,
  '[': keyColors.red, ']': keyColors.red, '\\': keyColors.red,
  
  // Home row (ASDF)
  'a': keyColors.red, 's': keyColors.orange, 'd': keyColors.green,
  'f': keyColors.green, 'g': keyColors.cyan,
  'h': keyColors.cyan, 'j': keyColors.pink,
  'k': keyColors.pink, 'l': keyColors.green,
  ';': keyColors.orange, '\'': keyColors.red,
  
  // Bottom row (ZXCV)
  'z': keyColors.red, 'x': keyColors.orange, 'c': keyColors.green,
  'v': keyColors.cyan, 'b': keyColors.cyan,
  'n': keyColors.pink, 'm': keyColors.pink,
  ',': keyColors.green, '.': keyColors.orange, '/': keyColors.red,
};

const ROWS = [
  ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'Backspace'],
  ['Tab', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
  ['CapsLock', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', '\'', 'Enter'],
  ['Shift', 'z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/', 'Shift'],
  ['Space']
];

interface Props {
  activeChar: string;
}

const VirtualKeyboard: React.FC<Props> = ({ activeChar }) => {
  const isActive = (key: string) => {
    if (key === 'Space' && activeChar === ' ') return true;
    if (key.length === 1 && key.toLowerCase() === activeChar.toLowerCase()) return true;
    return false;
  };

  const getKeyColor = (key: string) => {
    if (key === 'Space') return keyColors.blue;
    if (['Backspace', 'Tab', 'CapsLock', 'Enter', 'Shift'].includes(key)) return keyColors.darkGray;
    return KEY_COLORS[key.toLowerCase()] || keyColors.darkGray;
  };

  return (
    <div className="flex flex-col gap-2 p-4 bg-gray-300 rounded-2xl shadow-lg select-none w-full max-w-4xl mx-auto">
      {ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center gap-1">
          {row.map((key) => {
            const active = isActive(key);
            let width = 'w-12';
            if (key === 'Space') width = 'flex-1 max-w-md';
            if (key === 'Backspace') width = 'w-16';
            if (key === 'Tab') width = 'w-16';
            if (key === 'CapsLock') width = 'w-20';
            if (key === 'Enter') width = 'w-20';
            if (key === 'Shift') width = 'w-24';

            const backgroundColor = getKeyColor(key);

            return (
              <div
                key={key}
                className={clsx(
                  "h-12 flex items-center justify-center rounded-lg font-bold text-white shadow-md transition-all duration-200",
                  width,
                  active && "ring-4 ring-yellow-400 scale-110"
                )}
                style={{ backgroundColor }}
              >
                <span className="text-sm">
                  {key === 'Space' ? '' : key.length > 1 ? key.toLowerCase() : key}
                </span>
              </div>
            );
          })}
        </div>
      ))}
      <div className="mt-2 text-center text-sm text-gray-700 font-semibold">
        Each color = one finger! 🌈
      </div>
    </div>
  );
};

export default VirtualKeyboard;
