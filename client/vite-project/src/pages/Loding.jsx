// src/components/LoadingPage.jsx
import React from "react";
import { motion } from "framer-motion";

function LoadingPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <div className="flex flex-col items-center">
        {/* Spinner */}
        <motion.div
          className="w-24 h-24 border-8 border-white border-t-transparent rounded-full"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        />

        {/* Glow Text */}
        <motion.h1
          className="mt-6 text-3xl font-bold text-white drop-shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
        >
          Loading, please wait...
        </motion.h1>

        {/* Sub-text */}
        <motion.p
          className="mt-2 text-white/80 text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
        >
          Fetching your secure session 🚀
        </motion.p>
      </div>
    </div>
  );
}

export default LoadingPage;
