"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Proposal() {
  const [open] = useState(true);
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);
  const [hearts, setHearts] = useState<number[]>([]);
  const [showPopup, setShowPopup] = useState(false);
  const [buttonShift, setButtonShift] = useState(false);
  const [noTapped, setNoTapped] = useState(false);
  const [fadePopup, setFadePopup] = useState(false);

  useEffect(() => {
    if (answer === "yes") {
      const ids = Array.from({ length: 30 }, (_, i) => i);
      setHearts(ids);
      const t = setTimeout(() => {
        setHearts([]);
        setShowPopup(true); // show Yes popup after animation
      }, 4000);
      return () => clearTimeout(t);
    }
    if (answer === "no") {
      setShowPopup(true); // show No popup immediately
      const t = setTimeout(() => {
        setFadePopup(true); // trigger fade out
      }, 2000); // stay visible for 2 seconds
      const t2 = setTimeout(() => {
        setShowPopup(false);
        setFadePopup(false);
      }, 3000); // completely remove after 3 seconds
      return () => {
        clearTimeout(t);
        clearTimeout(t2);
      };
    }
  }, [answer]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!open) return;
      if (e.key === "y" || e.key === "Y") setAnswer("yes");
      if (e.key === "n" || e.key === "N") setAnswer("no");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5e6d0] p-6">
      <AnimatePresence>
        {open && (
          <motion.div
            className="relative w-full max-w-2xl rounded-3xl p-8 bg-[#f5e6d0]/90 backdrop-blur-md shadow-2xl border border-white/30"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.45 }}
          >
            <motion.h1
              className="text-4xl md:text-5xl font-[Dancing Script] text-[#6b2746] text-center mb-6"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              Ek choti si baat... ❤️
            </motion.h1>

            <motion.p
              className="text-center text-lg text-[#5b344f] max-w-xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
            >
            Mai aapke sath apni saari zindagi bitaana chahta hu, har khushi, har dukh mein aapka haath pakadkar chalna chahta hu, bas aap meri duniya ho. ❤️
Aap meri zindagi ka voh hissa ho jo mai kbi khona nhi cahta 



Kya aap poori zindagii mere saath mera haath pakad kr cahaloogii????🥺❤️
            </motion.p>

            <div className="mt-8 flex items-center justify-center gap-6 relative">
              <motion.button
                onClick={() => setAnswer("yes")}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-full bg-[#6b2746] text-white shadow-lg font-semibold hover:brightness-110 z-10"
              >
                Yes 💍
              </motion.button>

              {!noTapped && (
                <motion.button
                  onMouseEnter={() => setButtonShift(!buttonShift)}
                  onClick={() => {
                    setAnswer("no");
                    setNoTapped(true); // hide the no button
                  }}
                  whileTap={{ scale: 0.95 }}
                  animate={{
                    x: buttonShift ? [-10, 10, -5, 5, 0] : 0,
                    y: buttonShift ? [-5, 5, -3, 3, 0] : 0,
                  }}
                  transition={{ duration: 0.5 }}
                  className="px-8 py-3 rounded-full bg-white border border-[#6b2746] text-[#6b2746] shadow hover:bg-[#fff6f8] font-semibold z-10"
                >
                  No 😢
                </motion.button>
              )}
            </div>

            {/* Hearts Animation for YES */}
            {answer === "yes" && (
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {hearts.map((id) => (
                  <motion.div
                    key={id}
                    initial={{ y: 0, opacity: 1, x: 0, scale: 0.8 }}
                    animate={{
                      y: -400 - Math.random() * 200,
                      x: (Math.random() - 0.5) * 400,
                      opacity: 0,
                      rotate: Math.random() * 360,
                      scale: [0.8, 1.2, 1],
                    }}
                    transition={{ duration: 4 + Math.random() * 1.5, ease: "easeOut" }}
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: "50%",
                      fontSize: 28,
                    }}
                  >
                    {Math.random() > 0.4 ? "💞" : "✨"}
                  </motion.div>
                ))}
              </div>
            )}

            {/* Popup Modal */}
            <AnimatePresence>
              {showPopup && answer && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center bg-black/30 z-20"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: fadePopup ? 0 : 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.5 }}
                >
                  <motion.div
                    className="bg-white rounded-2xl p-6 text-center max-w-sm mx-auto shadow-xl"
                    initial={{ scale: 0.8 }}
                    animate={{ scale: fadePopup ? 0.8 : 1 }}
                    exit={{ scale: 0.8 }}
                  >
                    {answer === "no" ? (
                      <>
                        <h2 className="text-2xl font-bold text-red-600 mb-2">Oops! 😢</h2>
                        <p className="text-sm text-[#5b344f] mb-4">
                          Mat todo iss nadaan ka dil 💔 <br />
                          Ab ya dil bhi toh tumhara ho chuka hai 😢
                        </p>
                        <button
                          onClick={() => {
                            setShowPopup(false);
                            setAnswer("yes"); // triggers Yes celebration
                          }}
                          className="px-6 py-2 rounded-full bg-[#ffdce6] text-[#6b2746] font-semibold"
                        >
                          Okay, I will accept 💖
                        </button>
                      </>
                    ) : (
                      <>
                        <h2 className="text-2xl font-bold text-[#6b2746] mb-2 animate-bounce">
                          Yay! 💖
                        </h2>
                        <p className="text-sm text-[#5b344f]">
                          Dil garden garden ho gaya 🌸  
                          Tap the button for your special gift 🎁
                                                </p>
                        <button
                          onClick={() => window.open("https://detectors.my.canva.site/ruchit-ridhima", "_blank")}
                          className="mt-4 px-6 py-2 rounded-full bg-[#ffdce6] text-[#6b2746] font-semibold animate-pulse"
                        >
                          Tap for Gift 🎁
                        </button>

                      </>
                    )}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="mt-6 text-center text-xs text-[#6b2746]">
              Tip: Press <strong>Y</strong> for Yes, <strong>N</strong> for No
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
