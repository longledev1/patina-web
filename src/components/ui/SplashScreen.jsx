import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SplashScreen({ onFinish }) {
  const [isVisible, setIsVisible] = useState(true);

  // Array of letters with custom optical kerning coordinates in a 1200x300 viewBox
  const letters = [
    { char: "P", x: 280 },
    { char: "A", x: 420 },
    { char: "T", x: 555 },
    { char: "I", x: 660 },
    { char: "N", x: 775 },
    { char: "A", x: 920 },
  ];

  useEffect(() => {
    // Total duration for slow, deliberate calligraphy reveal before exiting
    // Letters take ~3.8s to fully draw and ink, then 0.7s pause, total ~4.6s
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 4600);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onFinish}>
      {isVisible && (
        <motion.div
          key="splash-screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 1.2,
              ease: [0.16, 1, 0.3, 1], // Smooth white fade into the Hero
            },
          }}
          className="fixed inset-0 z-[100] bg-white text-black flex items-center justify-center select-none overflow-hidden"
        >
          {/* Only the slow sequential calligraphy drawing of PATINA */}
          <div className="w-full px-6 max-w-4xl flex items-center justify-center">
            <svg
              viewBox="0 0 1200 300"
              className="w-full h-auto max-w-3xl overflow-visible"
            >
              {letters.map((item, index) => {
                // Slower staggered timing: each letter starts 0.45s after the previous
                const drawDelay = index * 0.45 + 0.3;
                const fillDelay = drawDelay + 0.85;

                return (
                  <motion.text
                    key={index}
                    x={item.x}
                    y="55%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    stroke="#000000"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',
                      fontSize: "118px",
                      fontWeight: 500,
                      letterSpacing: "0.05em",
                    }}
                    initial={{
                      strokeDasharray: 500,
                      strokeDashoffset: 500,
                      fill: "rgba(0, 0, 0, 0)",
                    }}
                    animate={{
                      strokeDashoffset: 0,
                      fill: "rgba(0, 0, 0, 1)",
                    }}
                    transition={{
                      strokeDashoffset: {
                        duration: 1.4,
                        delay: drawDelay,
                        ease: [0.25, 1, 0.5, 1], // Deliberate smooth stroke drawing
                      },
                      fill: {
                        duration: 0.7,
                        delay: fillDelay,
                        ease: "easeOut", // Soft ink saturation
                      },
                    }}
                  >
                    {item.char}
                  </motion.text>
                );
              })}
            </svg>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
