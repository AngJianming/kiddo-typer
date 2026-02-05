import { motion } from 'motion/react';

export function ColoredKeyboard() {
  // Exact color mapping from the reference image
  const keyColors = {
    red: '#FF3333',           // Red - pinkies
    orange: '#FF9933',        // Orange - ring fingers
    green: '#33FF33',         // Green - middle fingers
    cyan: '#33CCFF',          // Cyan/Light Blue - left index
    pink: '#FF33CC',          // Pink/Magenta - right index
    blue: '#3366FF',          // Blue - thumbs (spacebar)
    darkGray: '#4A4A4A',      // Dark gray - modifier keys
  };

  const topRow = [
    { key: 'esc', color: keyColors.darkGray, width: 'w-12' },
    { key: 'F1', color: keyColors.darkGray, width: 'w-10' },
    { key: 'F2', color: keyColors.darkGray, width: 'w-10' },
    { key: 'F3', color: keyColors.darkGray, width: 'w-10' },
    { key: 'F4', color: keyColors.darkGray, width: 'w-10' },
    { key: 'F5', color: keyColors.darkGray, width: 'w-10' },
    { key: 'F6', color: keyColors.darkGray, width: 'w-10' },
    { key: 'F7', color: keyColors.darkGray, width: 'w-10' },
    { key: 'F8', color: keyColors.darkGray, width: 'w-10' },
    { key: 'F9', color: keyColors.darkGray, width: 'w-10' },
    { key: 'F10', color: keyColors.darkGray, width: 'w-10' },
    { key: 'F11', color: keyColors.darkGray, width: 'w-10' },
    { key: 'F12', color: keyColors.darkGray, width: 'w-10' },
    { key: '⏏', color: keyColors.darkGray, width: 'w-10' },
  ];

  const numberRow = [
    { key: '`', color: keyColors.red },
    { key: '1', color: keyColors.red },
    { key: '2', color: keyColors.red },
    { key: '3', color: keyColors.orange },
    { key: '4', color: keyColors.green },
    { key: '5', color: keyColors.cyan },
    { key: '6', color: keyColors.cyan },
    { key: '7', color: keyColors.pink },
    { key: '8', color: keyColors.green },
    { key: '9', color: keyColors.orange },
    { key: '0', color: keyColors.red },
    { key: '-', color: keyColors.red },
    { key: '=', color: keyColors.red },
  ];

  const qwertyRow = [
    { key: 'Q', color: keyColors.red },
    { key: 'W', color: keyColors.orange },
    { key: 'E', color: keyColors.green },
    { key: 'R', color: keyColors.cyan },
    { key: 'T', color: keyColors.cyan },
    { key: 'Y', color: keyColors.pink },
    { key: 'U', color: keyColors.pink },
    { key: 'I', color: keyColors.green },
    { key: 'O', color: keyColors.orange },
    { key: 'P', color: keyColors.red },
    { key: '[', color: keyColors.red },
    { key: ']', color: keyColors.red },
    { key: '\\', color: keyColors.red },
  ];

  const homeRow = [
    { key: 'A', color: keyColors.red },
    { key: 'S', color: keyColors.orange },
    { key: 'D', color: keyColors.green },
    { key: 'F', color: keyColors.green },
    { key: 'G', color: keyColors.cyan },
    { key: 'H', color: keyColors.cyan },
    { key: 'J', color: keyColors.pink },
    { key: 'K', color: keyColors.pink },
    { key: 'L', color: keyColors.green },
    { key: ';', color: keyColors.orange },
    { key: "'", color: keyColors.red },
  ];

  const bottomLetterRow = [
    { key: 'Z', color: keyColors.red },
    { key: 'X', color: keyColors.orange },
    { key: 'C', color: keyColors.green },
    { key: 'V', color: keyColors.cyan },
    { key: 'B', color: keyColors.cyan },
    { key: 'N', color: keyColors.pink },
    { key: 'M', color: keyColors.pink },
    { key: ',', color: keyColors.green },
    { key: '.', color: keyColors.orange },
    { key: '/', color: keyColors.red },
  ];

  return (
    <div className="w-full overflow-x-auto pb-4">
      <div className="bg-gray-300 rounded-2xl p-6 shadow-lg min-w-[800px] mx-auto">
        {/* Function Keys Row */}
        <div className="flex justify-center gap-1 mb-3">
          {topRow.map((keyData, index) => (
            <motion.div
              key={index}
              className={`${keyData.width} h-8 rounded-md flex items-center justify-center font-semibold text-white shadow-md text-xs`}
              style={{ backgroundColor: keyData.color }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              {keyData.key}
            </motion.div>
          ))}
        </div>

        <div className="space-y-1">
          {/* Number Row */}
          <div className="flex justify-center gap-1">
            {numberRow.map((keyData, keyIndex) => (
              <motion.div
                key={keyIndex}
                className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-white shadow-md text-base"
                style={{ backgroundColor: keyData.color }}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
              >
                {keyData.key}
              </motion.div>
            ))}
            <motion.div
              className="w-16 h-12 rounded-lg flex items-center justify-center font-semibold text-white shadow-md text-xs"
              style={{ backgroundColor: keyColors.darkGray }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              delete
            </motion.div>
          </div>

          {/* QWERTY Row */}
          <div className="flex justify-center gap-1">
            <motion.div
              className="w-16 h-12 rounded-lg flex items-center justify-center font-semibold text-white shadow-md text-xs"
              style={{ backgroundColor: keyColors.darkGray }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              tab
            </motion.div>
            {qwertyRow.map((keyData, keyIndex) => (
              <motion.div
                key={keyIndex}
                className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-white shadow-md text-base"
                style={{ backgroundColor: keyData.color }}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
              >
                {keyData.key}
              </motion.div>
            ))}
          </div>

          {/* Home Row (ASDF) */}
          <div className="flex justify-center gap-1">
            <motion.div
              className="w-20 h-12 rounded-lg flex items-center justify-center font-semibold text-white shadow-md text-xs"
              style={{ backgroundColor: keyColors.darkGray }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              caps lock
            </motion.div>
            {homeRow.map((keyData, keyIndex) => (
              <motion.div
                key={keyIndex}
                className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-white shadow-md text-base"
                style={{ backgroundColor: keyData.color }}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
              >
                {keyData.key}
              </motion.div>
            ))}
            <motion.div
              className="w-20 h-12 rounded-lg flex items-center justify-center font-semibold text-white shadow-md text-xs"
              style={{ backgroundColor: keyColors.darkGray }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              enter
            </motion.div>
          </div>

          {/* Bottom Letter Row (ZXCV) */}
          <div className="flex justify-center gap-1">
            <motion.div
              className="w-24 h-12 rounded-lg flex items-center justify-center font-semibold text-white shadow-md text-xs"
              style={{ backgroundColor: keyColors.darkGray }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              shift
            </motion.div>
            {bottomLetterRow.map((keyData, keyIndex) => (
              <motion.div
                key={keyIndex}
                className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-white shadow-md text-base"
                style={{ backgroundColor: keyData.color }}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
              >
                {keyData.key}
              </motion.div>
            ))}
            <motion.div
              className="w-24 h-12 rounded-lg flex items-center justify-center font-semibold text-white shadow-md text-xs"
              style={{ backgroundColor: keyColors.darkGray }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              shift
            </motion.div>
          </div>

          {/* Bottom Row (Control keys and spacebar) */}
          <div className="flex justify-center gap-1">
            <motion.div
              className="w-14 h-12 rounded-lg flex items-center justify-center font-semibold text-white shadow-md text-xs"
              style={{ backgroundColor: keyColors.darkGray }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              ctrl
            </motion.div>
            <motion.div
              className="w-12 h-12 rounded-lg flex items-center justify-center font-semibold text-white shadow-md text-xs"
              style={{ backgroundColor: keyColors.darkGray }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              fn
            </motion.div>
            <motion.div
              className="w-12 h-12 rounded-lg flex items-center justify-center font-semibold text-white shadow-md text-xs"
              style={{ backgroundColor: keyColors.darkGray }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              alt
            </motion.div>

            {/* Spacebar */}
            <motion.div
              className="h-12 rounded-lg flex items-center justify-center font-semibold text-white shadow-md text-xs"
              style={{
                backgroundColor: keyColors.blue,
                width: '320px'
              }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
            </motion.div>

            <motion.div
              className="w-12 h-12 rounded-lg flex items-center justify-center font-semibold text-white shadow-md text-xs"
              style={{ backgroundColor: keyColors.darkGray }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              alt
            </motion.div>
            <motion.div
              className="w-14 h-12 rounded-lg flex items-center justify-center font-semibold text-white shadow-md text-xs"
              style={{ backgroundColor: keyColors.darkGray }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              ctrl
            </motion.div>
            <motion.div
              className="w-12 h-12 rounded-lg flex items-center justify-center font-semibold text-white shadow-md text-xs"
              style={{ backgroundColor: keyColors.darkGray }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              ◄
            </motion.div>
            <div className="flex flex-col gap-0.5">
              <motion.div
                className="w-12 h-6 rounded-md flex items-center justify-center font-semibold text-white shadow-md text-xs"
                style={{ backgroundColor: keyColors.darkGray }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                ▲
              </motion.div>
              <motion.div
                className="w-12 h-6 rounded-md flex items-center justify-center font-semibold text-white shadow-md text-xs"
                style={{ backgroundColor: keyColors.darkGray }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                ▼
              </motion.div>
            </div>
            <motion.div
              className="w-12 h-12 rounded-lg flex items-center justify-center font-semibold text-white shadow-md text-xs"
              style={{ backgroundColor: keyColors.darkGray }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              ►
            </motion.div>
          </div>
        </div>

        <div className="mt-4 text-center text-sm text-gray-600">
          <p className="font-semibold">Each color = one finger! 🌈</p>
        </div>
      </div>
    </div>
  );
}
