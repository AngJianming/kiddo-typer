import React from 'react';
import clsx from 'clsx';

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
  }

  return (
    <div className="flex flex-col gap-2 p-4 bg-surface rounded-xl shadow-lg border border-white/5 select-none w-full max-w-4xl mx-auto mt-8">
      {ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center gap-1.5">
          {row.map((key) => {
            const active = isActive(key);
            let width = 'w-12';
            if (key === 'Space') width = 'w-96';
            if (['Backspace', 'Tab', 'CapsLock', 'Enter', 'Shift'].includes(key)) width = 'flex-grow px-4';

            return (
              <div
                key={key}
                className={clsx(
                  "h-12 flex items-center justify-center rounded-lg text-sm font-semibold transition-all duration-200",
                  width,
                  active ? "bg-primary text-white shadow-[0_0_15px_rgba(79,70,229,0.5)] transform scale-105" : "bg-gray-800 text-gray-400 border-b-2 border-gray-900"
                )}
              >
                {key === 'Space' ? '' : key}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default VirtualKeyboard;
