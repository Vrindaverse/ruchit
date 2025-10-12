import { motion } from "framer-motion";

export default function LoveLetter() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#f5dcc0] to-[#f2d1a8] text-center px-6 py-16 text-[#3d3d3d]">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-3xl sm:text-4xl font-serif font-bold mb-6"
      >
        A Small Letter for u meri jaanuu💌
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="whitespace-pre-line text-base sm:text-lg md:text-xl bg-white/80 border border-[#e4d5b7] p-6 sm:p-8 rounded-2xl w-full max-w-md sm:max-w-lg shadow leading-relaxed"
      >
        Hey you 🌻,{"\n"}Every time I see your name pop up on my phone,  
        the world gets just a little bit brighter.{"\n\n"}
        You’ve got this magical way of making me smile,  
        even when I didn’t know I needed it.{"\n\n"}
        I just wanted to say… I really love you — like, *really really*. ❤️
      </motion.p>
    </section>
  );
}
