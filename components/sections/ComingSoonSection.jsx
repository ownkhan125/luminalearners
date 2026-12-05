"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import Button from "@/components/ui/Button";
import NotifyModal from "@/components/coming-soon/NotifyModal";
import RevealText from "@/components/coming-soon/RevealText";

// Page-load animation: the logo fades up first, the title letters start at TITLE_START,
// then the intro text and the button fade up one after the other
const TITLE_START = 0.45;
const FADE_UP = { duration: 0.7, ease: [0.22, 1, 0.36, 1] };
const TEXT_DELAY = 1.0;
const BUTTON_DELAY = 1.2;

// Coming soon: full-screen centered logo, "Coming Soon" title, a short intro and a button that opens the contact modal
export default function ComingSoonSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Start position for the fade-up blocks (no movement when the user asks for reduced motion)
  const fadeHiddenState = shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 };

  return (
    <section id="coming-soon" className="flex flex-1 items-center justify-center">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-20 text-center md:py-28">
        {/* Logo (icon + brand name), preloaded because it is the first thing on the screen */}
        <motion.div initial={fadeHiddenState} animate={{ opacity: 1, y: 0 }} transition={FADE_UP}>
          <Image
            src="/images/logo-full.png"
            alt="Lumina Learners"
            width={800}
            height={579}
            preload
            className="h-auto w-36 md:w-44 lg:w-52"
          />
        </motion.div>

        {/* Main title, revealed letter by letter */}
        <h1 className="coming-soon-title mt-10 md:mt-12">
          <RevealText delay={TITLE_START}>Coming Soon</RevealText>
        </h1>

        {/* Short intro under the title */}
        <motion.p
          className="text-lead text-muted mt-6 max-w-xl md:mt-8"
          initial={fadeHiddenState}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...FADE_UP, delay: TEXT_DELAY }}
        >
          But you don&apos;t have to wait!
        </motion.p>

        {/* Button that opens the contact modal */}
        <motion.div
          className="mt-10"
          initial={fadeHiddenState}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...FADE_UP, delay: BUTTON_DELAY }}
        >
          <Button onClick={() => setIsModalOpen(true)}>Get In Touch</Button>
        </motion.div>
      </div>

      <NotifyModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
