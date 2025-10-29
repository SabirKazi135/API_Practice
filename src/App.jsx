// App.jsx
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function App() {
  const [showBox, setShowBox] = useState(false);

  return (
    <div className="flex h-screen flex-col items-center justify-center bg-gray-900 text-white">
      <button
        onClick={() => setShowBox(!showBox)}
        className="mb-6 rounded-lg bg-blue-500 px-4 py-2 hover:bg-blue-600"
      >
        {showBox ? 'Hide Box' : 'Show Box'}
      </button>

      <AnimatePresence>
        {showBox && (
          <motion.div
            key="box"
            initial={{ opacity: 0, scale: 0.8 }} // when it appears
            animate={{ opacity: 1, scale: 1 }} // visible state
            exit={{ opacity: 0, scale: 0.8 }} // when it disappears
            transition={{ duration: 0.4 }}
            className="flex h-40 w-40 items-center justify-center rounded-xl bg-pink-500 shadow-lg"
          >
            ✨ Hello ✨
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
