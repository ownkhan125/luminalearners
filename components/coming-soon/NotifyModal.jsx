"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import NotifyForm from "@/components/coming-soon/NotifyForm";

// Animation settings for the dark overlay and the panel
const OVERLAY_FADE = { duration: 0.2, ease: "easeOut" };
const PANEL_SPRING = { type: "spring", bounce: 0.2, duration: 0.4 };

// Elements the keyboard can reach inside the panel (used by the focus trap)
const FOCUSABLE_SELECTOR = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

// Contact modal: overlay + centered panel with the contact form.
// Closes with Escape, the close button or a click on the overlay.
export default function NotifyModal({ isOpen, onClose }) {
  const panelRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  // While open: lock page scroll, listen for Escape, and give focus back to the opener on close
  useEffect(() => {
    if (!isOpen) return;

    const openerElement = document.activeElement;
    document.body.style.overflow = "hidden";

    function handleEscapeKey(event) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleEscapeKey);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleEscapeKey);
      openerElement?.focus();
    };
  }, [isOpen, onClose]);

  // Focus trap: Tab on the last element jumps to the first, Shift+Tab on the first jumps to the last
  function handlePanelKeyDown(event) {
    if (event.key !== "Tab") return;

    const focusableElements = panelRef.current.querySelectorAll(FOCUSABLE_SELECTOR);
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        // Overlay: dark backdrop, a click on it (not on the panel) closes the modal
        <motion.div
          className="modal-overlay fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={OVERLAY_FADE}
        >
          {/* Panel: the dialog itself, full width on mobile, max-w-md from tablet up */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="notify-modal-title"
            className="modal-panel relative w-full max-w-md p-6 md:p-8"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={handlePanelKeyDown}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 16 }}
            transition={PANEL_SPRING}
          >
            {/* Close button (icon only) */}
            <button type="button" onClick={onClose} aria-label="Close" className="modal-close absolute top-4 right-4 p-2">
              <span aria-hidden="true">✕</span>
            </button>

            {/* Title */}
            <h2 id="notify-modal-title" className="modal-title mb-6 pr-10">
              Get In Touch
            </h2>

            <NotifyForm onClose={onClose} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
