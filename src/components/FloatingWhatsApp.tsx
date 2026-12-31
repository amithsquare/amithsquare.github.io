import { motion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "../lib/whatsapp";

const FloatingWhatsApp = () => {
  return (
    <motion.a
      href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
      onClick={() => {
        const gtag = (
          window as Window & {
            gtag?: (...args: unknown[]) => void;
          }
        ).gtag;

        if (typeof gtag === "function") {
          gtag("event", "whatsapp_click", {
            event_category: "contact",
            event_label: "Floating WhatsApp Button",
          });
        }
      }}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 2 }}
      className="fixed bottom-5 right-5 md:bottom-8 md:right-8 z-50 w-14 h-14 md:w-16 md:h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-[#128C7E] transition-colors duration-300 group"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={32} />
      <span className="absolute right-full mr-4 bg-white text-primary px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-lg">
        Chat with us
      </span>
    </motion.a>
  );
};

export default FloatingWhatsApp;
