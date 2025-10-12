"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";

// Import images properly
import first1 from "../assets/first1.jpeg";
import first2 from "../assets/first2.jpeg";
import first3 from "../assets/first3.jpeg";
import first4 from "../assets/first4.jpeg";
import first5 from "../assets/first5.jpeg";
import first6 from "../assets/first6.jpeg";
import first7 from "../assets/first7.jpeg";
const firstMeetingStory = [
  "Yaad haina hmara first time milna kaise aapne risk liyaa mere se milne ke liye ❣️",
  "Phle phle thoda sa awkward hua thhaa, but uss waqtt dheere dheere sbb samay ke saath theek ho he gaya tha.",
  "I still remember that moment, kbi nhi bhool skta mai hmara first time milna."
];

const images = [first7,first3, first2, first1,first4,first5,first6];

export default function FirstMeeting() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true });
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!embla) return;
    timerRef.current = window.setInterval(() => embla.scrollNext(), 3000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [embla]);

  return (
    <section className="min-h-screen bg-gradient-to-b from-[#f7e6ce] to-[#f5dcc0] px-4 py-16 flex flex-col items-center text-[#5b344f]">
      
      <motion.h2
        className="text-4xl md:text-5xl font-serif font-bold mb-12 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Our First Meeting 💖
      </motion.h2>

      <div className="flex flex-col gap-6 max-w-3xl w-full mb-12">
        {firstMeetingStory.map((line, i) => (
          <motion.p
            key={i}
            className="text-lg md:text-2xl leading-relaxed text-center md:text-left"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: i * 0.3 }}
          >
            {line}
          </motion.p>
        ))}
      </div>

      <div ref={emblaRef} className="w-full max-w-3xl overflow-hidden rounded-3xl shadow-lg">
        <div className="flex">
          {images.map((img, i) => (
            <div key={i} className="flex-[0_0_100%] p-2">
              <motion.img
                src={img}
                alt={`Meeting ${i + 1}`}
                className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-contain rounded-3xl"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
