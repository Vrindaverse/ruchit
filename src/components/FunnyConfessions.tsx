"use client";
import { motion } from "framer-motion";

const story = [
  {
    id: 1,
    text: "Fir humari kaafi mahino tak call pr baate aur voh video calls pr ki huii baate.",
  },
  {
    id: 2,
    text: "Inn sab se mein dheere dheere aapse aur kareeb aata raha |",
  },
  {
    id: 3,
    text: "Sach mein nhi pta chala ki kaise mujey aapse itna pyaar hoo gya aur aapke itna kareeb aa gaya.",
    bold: true,
  },
  {
    id: 4,
    text: "And I hope and I pray to god ki hamesha hum aiise he pyaar se ek saath rahe.",
    bold: true,
  },
];

export default function LoveJourney() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-[#f7e6ce] to-[#f5dcc0] px-4 py-16 flex flex-col items-center text-[#5b344f]">
      <h1 className="text-4xl md:text-5xl font-serif font-bold mb-12 text-center">
        Our Journey Together ❤️
      </h1>

      <div className="flex flex-col gap-10 max-w-3xl w-full">
        {story.map((moment, i) => (
          <motion.p
            key={moment.id}
            className={`text-lg md:text-2xl leading-relaxed text-center md:text-left ${
              moment.bold ? "font-bold" : ""
            }`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: i * 0.3 }}
          >
            {moment.text}
          </motion.p>
        ))}

        {/* Special ending line */}
        <motion.p
          className="text-3xl md:text-5xl font-serif font-extrabold text-center mt-12"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, delay: 1 }}
        >
          (meri ridhu)❣️
        </motion.p>
      </div>
    </section>
  );
}
