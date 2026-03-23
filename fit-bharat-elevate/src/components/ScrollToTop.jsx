import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";import { jsx as _jsx } from "react/jsx-runtime";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (/*#__PURE__*/
    _jsx(AnimatePresence, { children:
      isVisible && /*#__PURE__*/
      _jsx(motion.button, {
        initial: { opacity: 0, scale: 0 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0 },
        whileHover: { scale: 1.1 },
        whileTap: { scale: 0.95 },
        onClick: scrollToTop,
        className: "fixed bottom-6 left-6 z-50 w-12 h-12 bg-primary hover:bg-primary/90 rounded-full flex items-center justify-center shadow-lg shadow-primary/30 transition-colors",
        "aria-label": "Scroll to top", children: /*#__PURE__*/

        _jsx(ArrowUp, { className: "w-5 h-5 text-primary-foreground" }) }
      ) }

    ));

};

export default ScrollToTop;