"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";

// ✅ Local imports (safe for build)
import last1 from "../assets/last1.jpeg";
import last2 from "../assets/last2.jpeg";
import last3 from "../assets/last3.jpeg";
import last4 from "../assets/last4.jpeg";
import last5 from "../assets/last5.jpeg";
import last6 from "../assets/last6.jpeg";
import last7 from "../assets/last7.jpeg";

import video1 from "../assets/Video1.jpeg";
import video2 from "../assets/Video2.jpeg";
import video3 from "../assets/Video4.jpeg";
import video4 from "../assets/Video3.jpeg";
import video5 from "../assets/Video5.jpeg";

import diya1 from "../assets/diya1.jpeg";
import diya2 from "../assets/diya2.jpeg";
import diya3 from "../assets/diya3.jpeg";
import tshirt1 from "../assets/tshirt1.jpeg";
import next1 from "../assets/next1.png";
import shambu1 from "../assets/shambu1.jpeg";
import shambu2 from "../assets/shambu2.jpeg";
import shambu3 from "../assets/shambu3.jpeg";
import shambu4 from "../assets/shambu4.jpeg";

interface Memory {
  title?: string;
  text: string[];
  images?: string[];
}

const MemoryCard = ({ title, text, images }: Memory) => {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const timer = setInterval(() => embla.scrollNext(), 4000);
    embla.on("select", () => setSelectedIndex(embla.selectedScrollSnap()));
    return () => clearInterval(timer);
  }, [embla]);

  return (
    <section className="relative w-full px-6 py-20 flex flex-col items-center overflow-hidden bg-gradient-to-b from-[#f7e6ce] to-[#f5dcc0]">
      {/* Floating hearts */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.15 }}
      >
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-5xl"
            initial={{ y: 0, opacity: 0.5 }}
            animate={{ y: [0, -40, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 6 + i, repeat: Infinity }}
            style={{
              left: `${10 + i * 12}%`,
              top: `${10 + i * 10}%`,
            }}
          >
            💞
          </motion.div>
        ))}
      </motion.div>

      {/* Title */}
      {title && (
        <motion.h2
          className="text-4xl md:text-5xl font-[Dancing Script] mb-10 text-center drop-shadow-lg text-[#5b344f]"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {title}
        </motion.h2>
      )}

      {/* Text */}
      <div className="flex flex-col gap-6 max-w-3xl text-center z-10">
        {text.map((line, i) => (
          <motion.p
            key={i}
            className="text-lg md:text-xl leading-relaxed font-medium text-[#5b344f]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
          >
            {line}
          </motion.p>
        ))}
      </div>

      {/* Carousel */}
      {images && images.length > 0 && (
        <div
          ref={emblaRef}
          className="w-full max-w-3xl overflow-hidden rounded-3xl shadow-xl mt-12 relative group"
        >
          <div className="flex">
            {images.map((img, i) => (
              <motion.div
                key={i}
                className="flex-[0_0_100%] p-2"
                animate={{
                  scale: selectedIndex === i ? 1 : 0.97,
                  opacity: selectedIndex === i ? 1 : 0.85,
                }}
              >
                <div className="w-full h-80 md:h-[500px] overflow-hidden rounded-3xl bg-white/20">
                  <img
                    src={img}
                    alt={`Memory ${i + 1}`}
                    className="w-full h-full object-cover rounded-3xl select-none"
                    draggable={false}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Pagination dots */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {images.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => embla?.scrollTo(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  selectedIndex === i ? "bg-[#5b344f] scale-125" : "bg-black/20"
                }`}
                whileHover={{ scale: 1.3 }}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default function MemoriesPage() {
  const memories: Memory[] = [
    {
      title: "Our first meeting jo ki possible nhi ho paye",
      text: [
        "Jab pehli baar milne ka plan bana tha…",
        "Mai uppar nahi aaya, sirf niche se dekhta raha 😔",
        "I know you were hurt, and I’m sorry… but maine thaan liya tha — next time, kuch bhi ho, piche nahi hatunga 💪",
      ],
    },
    {
      title: "First time meeting at Diya's home🏠",

    text: [
      "Diya ke ghar pehli baar milna 😊",
      "Iss waqt hum Diya ke ghar pehli baar mile the… yaad hai na, jaane ke time par kaise flower pot 🪴 ke piche chupe the mai aur Yatin 😂",
      "Aur aap baar baar uppar mujhe dekhne ke liye aa rahi thi 😳",
      "So risky yet beautiful moment ❤️",
    ],
  images: [diya1, diya2, diya3],

    },
    {
      title: " Our next moments 😊",
      text: [
        "Fir hum 3-4 times mile, Shiv Ji ki kripa se 🙏",
        "Yatin aur Diya ke karan bhi… har moment ek blessing tha 💖",
      ],
      images: [next1],
    },
    {
      title: "T-shirt Moment 💕",
      text: ["Jab aapne meri t-shirt pehni… I swear that moment froze my heart 😭💖"],
      images: [tshirt1],
    },
    {
      title: "Video Calls Memories 📱",
      text: ["Yeh hamare video call moments hai… distance ke bawajood hum hamesha connected rahe 💞"],
      images: [video1, video2,video3,video4,video5],
    },
    {
      title: "Aap Shambu Mandir moments 🙏🏻",
      text: ["shiv ji ki kripa se mandir mein milee and uske baad bahar road pr thoda sa ghoome yeh moment b mere liye kaafi special haii utha he special jitnii ki aap khud ho 💫"],
      images: [shambu1, shambu2,shambu3,shambu4],
    },
    {
      title: "Last Day at Diya's Home 😭",
      text: [
        "Last din sbse zyada risky and dangerous thaa aapko to yaad he hogaa 😭🤐",
        "Sahi mein saari umeeden chhootne lagi thi uss din...",
        "Voh almirah ke andar ghusna kaafi damm ghut gaya tha 😩",
        "Jab almirah ke bahar nikal kar aapne hug kraa, tab mann mein thodi rahat mili ❤️",
        "Fir ussi din aapne apne haathon se mujhe khaana khilaya 🍛",
        "I still remember that moment, aur main pray karta hoon ki aise din wapas na aaye 🥺",
        "Aur jab Yatin aaya tab seene mein wapas ek umeed jaag gayi 💫",
        "Seriouslyyy I love uu forever ❤️ And I love u sooo sooo muchh ❤️",
      ],
      images: [last1, last2, last3, last4, last5, last6, last7],
    },
    {
      title: "Final Words ❤️",
      text: [
        "This was my small surprise for you 💕",
        "Maybe not perfect, but from my heart. I love you, meri jaan ❤️",
      ],
    },
  ];

  return (
    <main className="flex flex-col items-center bg-gradient-to-b from-[#f7e6ce] to-[#f5dcc0]">
      {memories.map((mem, idx) => (
        <MemoryCard key={idx} {...mem} />
      ))}
    </main>
  );
}
