"use client";
import { motion } from "framer-motion";

// ✅ Import your images properly (adjust paths based on file location)
import yatinImg from "../assets/yatin.jpeg";
import diyaImg from "../assets/diya.png";

export default function HeroShoutout() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-[#f7e6ce] to-[#f5dcc0] px-4 py-16 flex flex-col items-center text-[#5b344f]">
      
      {/* Title */}
      <motion.h2
        className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-12 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Big Shoutout to Our Hero: YATIN! 🙌
      </motion.h2>

      {/* Hero Image */}
      <motion.div
        className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-3xl overflow-hidden shadow-lg mb-8"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <img
          src={yatinImg} // ✅ use imported image here
          alt="Yatin"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Story text */}
      <motion.div
        className="flex flex-col gap-6 max-w-3xl w-full"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <p className="text-lg sm:text-xl md:text-2xl leading-relaxed text-center md:text-left">
          Jisne itni mehnat kari aur itna risk liya hum dono ko milwaane ke liye, aur aapka (apni behen ka) mere liye pyaar dekhkr aur samajh kr humme milwaya.
        </p>

        <p className="text-lg sm:text-xl md:text-2xl leading-relaxed italic text-center md:text-left">
          (Bhaiiiii 😭 tujey pta b nhi hai ki kitna bada ehsaan kra hai tune hum pr, hum dono ko milwaa kr)
        </p>

        <p className="text-lg sm:text-xl md:text-2xl leading-relaxed text-center md:text-left">
          (Aage b aiise he milwate rhnaaa 🙂)
        </p>

        {/* Diya shoutout */}
        <div className="flex flex-col items-center gap-6 mt-8">
          <div className="font-extrabold text-lg sm:text-xl md:text-2xl text-center">
            Aur haaaan, Diya ne bhi kaafi kuch kraa hai —
          </div>

          <motion.div
            className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-3xl overflow-hidden shadow-lg"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <img
              src={diyaImg} // ✅ correct import
              alt="Pyaari Diya"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="font-medium text-center sm:text-left text-lg sm:text-xl md:text-2xl max-w-3xl">
            Apne ghr ka room dia hum dono ke milne ke liye aur jab aap low feel krte thee aapko assure kiya future ke liyee.  
            Aur auur b kaafi cheeze kro hai hmaree liyee. Words mein than kuy kaise kahu, nhi samajh aata, but still aapko b bahut bada thankuuu 😭
          </div>
        </div>
      </motion.div>
    </section>
  );
}
