"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader({ onFinish }: { onFinish: () => void }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + Math.random() * 12;
        if (next >= 100) {
          clearInterval(interval);
          setDone(true);
          setTimeout(onFinish, 1200);
        }
        return Math.min(next, 100);
      });
    }, 300);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-br from-[#0d0d0f] via-[#1a0f1f] to-[#2b0f2b] text-white overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: done ? 0 : 1 }}
      transition={{ duration: 1.2 }}
    >
      {/* Floating ambient particles */}
      {[...Array(20)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute bg-pink-400/30 rounded-full blur-md"
          style={{
            width: Math.random() * 6 + 4,
            height: Math.random() * 6 + 4,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -50, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Main RR Text */}
      <motion.h1
        className="text-[100px] md:text-[160px] font-[900] tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-rose-300 to-pink-500 drop-shadow-[0_0_25px_rgba(255,120,160,0.7)]"
        style={{ fontFamily: '"Cinzel Decorative", serif' }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: [0, 1, 1, 0.9, 1],
          scale: [0.8, 1.2, 1],
        }}
        transition={{
          duration: 2,
          ease: "easeInOut",
        }}
      >
        RR
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="text-lg md:text-2xl italic text-pink-200 mt-4 font-light tracking-wider"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: [0, 1], y: [30, 0] }}
        transition={{ duration: 1.5, delay: 1 }}
      >
        when <span className="font-semibold text-pink-400">Ruchit</span> meets{" "}
        <span className="font-semibold text-pink-400">Ridhimaa</span>
      </motion.p>

      {/* Rhythmic Music Bars */}
      <div className="flex items-end justify-center gap-2 mt-16 h-24">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="w-3 rounded-full bg-gradient-to-t from-pink-600 to-pink-300 shadow-[0_0_15px_rgba(255,100,150,0.6)]"
            animate={{
              height: [
                "20%",
                `${50 + Math.random() * 40}%`,
                "20%",
              ],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 0.4 + Math.random() * 0.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Smooth Progress Bar */}
      <div className="w-72 h-2 mt-8 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-pink-400 via-rose-400 to-pink-600"
          animate={{ width: `${progress}%` }}
          transition={{ ease: "easeOut", duration: 0.3 }}
        />
      </div>

      {/* Glow pulse underlay */}
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full bg-pink-500/10 blur-3xl"
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.4, 0.9, 0.4],
        }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  );
}
