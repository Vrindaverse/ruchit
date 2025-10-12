"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import ridhimaImg from "../assets/ridhima.png";

export default function Welcome() {
  const giftText = "I  HOPE AAPKO MERA YE CHOTA SA GIFT PASAND AAYE 💖";
  const [displayedText, setDisplayedText] = useState("");
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    let index = 0;
    const typingSpeed = 90;

    const interval = setInterval(() => {
      // ✅ Ensure index is within bounds
      if (index < giftText.length) {
        setDisplayedText((prev) => prev + giftText.charAt(index));
        index++;
      } else {
        clearInterval(interval);
        setTimeout(() => setCursorVisible(false), 1000);
      }
    }, typingSpeed);

    return () => clearInterval(interval);
  }, []); // 👈 no need for [giftText] since it's constant

  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-b from-[#f7e6ce] to-[#f5dcc0] overflow-hidden">
      {/* LEFT IMAGE */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="relative w-full md:w-1/2 h-[50vh] md:h-screen flex justify-center items-center"
      >
        <img
          src={ridhimaImg}
          alt="Ridhima"
          className="rounded-3xl w-[75%] h-[75%] object-cover object-center shadow-lg border-[3px] border-[#f5e0c9]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#fdfaf6]/50 via-transparent to-transparent rounded-3xl"></div>
      </motion.div>

      {/* RIGHT TEXT */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-start text-center md:text-left px-6 sm:px-10 lg:px-16"
      >
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl font-serif font-bold text-[#3d3d3d]"
        >
          Hey <span className="text-[#b3814b]">RIDHIMA💛</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-base sm:text-lg md:text-xl text-[#4a4a4a] max-w-md sm:max-w-lg leading-relaxed"
        >
          I made this little webpage to remind you how much you mean to me —  
          and maybe make you blush a little too 😅
        </motion.p>

        {/* Floating arrow */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mt-10 text-[#b3814b] text-3xl"
        >
          ↓
        </motion.div>

        {/* Typewriter effect */}
        <h3 className="mt-6 text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#fc8bdc] font-mono">
          {displayedText}
          {cursorVisible && <span className="animate-pulse">|</span>}
        </h3>
      </motion.div>
    </section>
  );
}
