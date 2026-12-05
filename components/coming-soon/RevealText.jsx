"use client";

import { motion, useReducedMotion } from "motion/react";

// Reveal animation: each letter slides up from below a hidden edge (the mask), LETTER_STAGGER seconds apart
const LETTER_REVEAL = { duration: 0.7, ease: [0.22, 1, 0.36, 1] };
const LETTER_STAGGER = 0.04;

// RevealText: shows a short text letter by letter on page load. delay = seconds before the first letter starts.
// The text is split here only for the animation; it is still written in the JSX where RevealText is used.
export default function RevealText({ children, delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  const words = children.split(" ");

  // Reduced motion: only fade in, no movement
  const hiddenState = shouldReduceMotion ? { opacity: 0 } : { y: "110%" };
  const visibleState = shouldReduceMotion ? { opacity: 1 } : { y: "0%" };

  return (
    <>
      {/* Screen readers read the whole text once, not letter by letter */}
      <span className="sr-only">{children}</span>

      {/* Animated letters (hidden from screen readers) */}
      <span aria-hidden="true">
        {words.map((word, wordIndex) => {
          // How many letters came before this word, so the delay keeps counting across words
          const lettersBefore = words.slice(0, wordIndex).join("").length;

          return (
            <span key={wordIndex}>
              {wordIndex > 0 && " "}
              {/* One word: its letters never break onto two lines */}
              <span className="inline-block whitespace-nowrap">
                {word.split("").map((letter, letterIndex) => (
                  <span key={letterIndex} className="reveal-mask inline-block overflow-hidden align-bottom">
                    <motion.span
                      className="inline-block"
                      initial={hiddenState}
                      animate={visibleState}
                      transition={{ ...LETTER_REVEAL, delay: delay + (lettersBefore + letterIndex) * LETTER_STAGGER }}
                    >
                      {letter}
                    </motion.span>
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </>
  );
}
