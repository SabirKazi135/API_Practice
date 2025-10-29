import React from 'react';
import { motion } from 'framer-motion';

export default function App() {
  return (
    <div style={{ padding: 40 }}>
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          width: 300,
          height: 120,
          background: '#4f46e5',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 8,
        }}
      >
        Hello — animated with Framer Motion
      </motion.div>
    </div>
  );
}
