"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Button from "@/components/ui/Button";
import NotifyModal from "@/components/coming-soon/NotifyModal";
import RevealText from "@/components/coming-soon/RevealText";

// Page-load animation: the label letters slide up first, the title starts at TITLE_START,
// then the button fades up after the last title letter
const TITLE_START = 0.45;
const BUTTON_FADE = { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 1.2 };

// Coming soon: full-screen centered brand label, "Coming Soon" title and a button that opens the contact modal
export default function ComingSoonSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Button start position (no movement when the user asks for reduced motion)
  const buttonHiddenState = shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 };

  return (
    <section id="coming-soon" className="flex flex-1 items-center justify-center">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-20 text-center md:py-28">
        {/* Brand label: the rare accent font, revealed letter by letter */}
        <p className="coming-soon-label">
          <RevealText>Lumina Learners</RevealText>
        </p>

        {/* Main title, revealed letter by letter */}
        <h1 className="coming-soon-title mt-4 md:mt-6">
          <RevealText delay={TITLE_START}>Coming Soon</RevealText>
        </h1>

        {/* Button that opens the contact modal */}
        <motion.div
          className="mt-10 md:mt-12"
          initial={buttonHiddenState}
          animate={{ opacity: 1, y: 0 }}
          transition={BUTTON_FADE}
        >
          <Button onClick={() => setIsModalOpen(true)}>Contact us</Button>
        </motion.div>
      </div>

      <NotifyModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
