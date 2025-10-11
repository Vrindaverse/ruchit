"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CarouselProps {
  items: string[];
  interval?: number; // autoplay delay
}

export default function Carousel({ items, interval = 3000 }: CarouselProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % items.length);
    }, interval);
    return () => clearInterval(timer);
  }, [items.length, interval]);

  return (
    <div className="w-full max-w-3xl overflow-hidden rounded-3xl shadow-2xl bg-[#f7e6ce]">
      <AnimatePresence mode="wait">
        {items.map((media, index) =>
          index === current ? (
            <motion.div
              key={media}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.8 }}
              className="w-full"
            >
              {media.endsWith(".mp4") ? (
                <video
                  src={media}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-auto max-h-[80vh] object-contain"
                />
              ) : (
                <img
                  src={media}
                  alt={`Memory ${index + 1}`}
                  className="w-full h-auto max-h-[80vh] object-contain"
                />
              )}
            </motion.div>
          ) : null
        )}
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-center mt-4 gap-2">
        {items.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full ${
              idx === current ? "bg-[#5b344f]" : "bg-[#ccc]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
