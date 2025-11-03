import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [items, setItems] = useState([{ id: 1, text: 'First item' }]);
  const [count, setCount] = useState(2);

  const addItem = () => {
    setItems([...items, { id: count, text: `Item ${count}` }]);
    setCount(count + 1);
  };

  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white">
      <button
        onClick={addItem}
        className="mb-4 rounded-lg bg-green-500 px-4 py-2 transition hover:bg-green-600"
      >
        Add Item
      </button>

      <ul className="w-64 space-y-3">
        <AnimatePresence>
          {items.map((item) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="flex items-center justify-between rounded-lg bg-blue-500 px-4 py-2 shadow-lg"
            >
              {item.text}
              <button
                onClick={() => removeItem(item.id)}
                className="ml-2 rounded bg-red-500 px-2 py-1 hover:bg-red-600"
              >
                ✖
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
