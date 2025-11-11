import { useState } from 'react';
import { motion } from 'framer-motion';

export default function App() {
  const [input, setInput] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const secretWord = 'LUA'; // palavra secreta

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.toUpperCase() === secretWord) {
      setUnlocked(true);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white text-center">
      {!unlocked ? (
        <>
          <motion.img
            src="https://upload.wikimedia.org/wikipedia/commons/f/fc/Batman_Begins_logo.svg"
            alt="Batman Begins Logo"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="w-72 mb-8 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
          />
          <p className="tracking-[0.5em] text-xl mb-4">_ _ _ _</p>
          <form onSubmit={handleSubmit} className="flex flex-col items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="bg-transparent border-b-2 border-gray-500 text-center text-xl w-40 focus:outline-none"
              maxLength={4}
            />
            <button
              type="submit"
              className="mt-4 px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition"
            >
              ENVIAR
            </button>
          </form>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-3xl font-semibold"
        >
          💫 O mistério foi revelado 💫
        </motion.div>
      )}
    </div>
  );
}
