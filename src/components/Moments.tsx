"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function TimelineStory() {
  const firstMoment = {
    text: "Aapki behen se baate chal rhi thi meri aur aap beech mai aayi thi aur maine aapko kya bola tha yaad hai naa aapko?",
    revealText: "Mujhe phone par baat karne do, chocolate 🍫 dunga agar thodi der bahar chali jaogi 😂",
  };

  const restOfStory = [
    "That was our very first moment, aur sach kahun toh bilkul bhi nahi pata tha ki wahan se lekar yahan tak pohanch jayenge hum dono.",
    "Aur usi pal se lekar aapko bilkul bhi na jaane se lekar aapka meri jaan bann jaane tak ke safar ki shuruat already ho chuki thi.",
  ];

  const [showReveal, setShowReveal] = useState(false);

  return (
    <section className="min-h-screen bg-gradient-to-b from-[#f7e6ce] to-[#f5dcc0] text-[#3d3d3d] px-4 py-16 flex flex-col items-center">
      
      {/* Prelude Heading */}
      <motion.h2
        className="text-3xl md:text-4xl font-serif font-bold mb-8 text-center text-[#5b344f]"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        LET'S RELIVE OUR PRECIOUS MEMORIES
      </motion.h2>

      {/* Main Timeline Heading */}
      <h1 className="text-4xl md:text-5xl font-serif font-bold mb-12 text-center">
        Yahan se humari pyaar ki daastaan shuru hui thi
      </h1>

      <div className="flex flex-col gap-12 max-w-3xl w-full">
        {/* First moment */}
        <div className="flex flex-col items-center md:items-start gap-4">
          <motion.p
            className="text-lg md:text-2xl leading-relaxed text-center md:text-left"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
          >
            {firstMoment.text}
          </motion.p>

          {!showReveal ? (
            <button
              onClick={() => setShowReveal(true)}
              className="mt-2 px-6 py-3 bg-[#fc8bdc] text-white rounded-2xl text-lg hover:bg-[#e060b5] transition"
            >
              Janne ke liye dabaye 😅
            </button>
          ) : (
            <motion.p
              className="text-[#b3814b] text-lg md:text-xl font-semibold text-center md:text-left"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {firstMoment.revealText}
            </motion.p>
          )}
        </div>

        {/* Rest of story in bold dark brown */}
        {showReveal &&
          restOfStory.map((line, i) => (
            <motion.p
              key={i}
              className="text-lg md:text-3xl leading-relaxed text-center md:text-left font-bold text-[#5a2e00]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, delay: i * 0.3 }}
            >
              {line}
            </motion.p>
          ))}
      </div>
    </section>
  );
}
