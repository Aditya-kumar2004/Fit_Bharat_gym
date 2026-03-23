import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, X } from "lucide-react";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

const WHATSAPP_NUMBER = "919876543210"; // Replace with actual number
const PHONE_NUMBER = "+919876543210"; // Replace with actual number
const DEFAULT_MESSAGE = "Hi! I'm interested in joining Fit Bharat Gym. Can you share more details about membership plans?";

const FloatingButtons = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show buttons after scrolling down a bit
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    // Initial check
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(DEFAULT_MESSAGE);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleCallClick = () => {
    window.location.href = `tel:${PHONE_NUMBER}`;
  };

  return (/*#__PURE__*/
    _jsx(AnimatePresence, { children:
      isVisible && /*#__PURE__*/
      _jsxs("div", { className: "fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3", children: [/*#__PURE__*/

        _jsx(AnimatePresence, { children:
          isOpen && /*#__PURE__*/
          _jsxs(motion.div, {
            initial: { opacity: 0, y: 10, scale: 0.9 },
            animate: { opacity: 1, y: 0, scale: 1 },
            exit: { opacity: 0, y: 10, scale: 0.9 },
            transition: { duration: 0.2 },
            className: "bg-card border border-border rounded-2xl p-4 shadow-xl max-w-[280px]", children: [/*#__PURE__*/

            _jsxs("div", { className: "flex items-start justify-between gap-2 mb-3", children: [/*#__PURE__*/
              _jsxs("div", { className: "flex items-center gap-2", children: [/*#__PURE__*/
                _jsx("div", { className: "w-10 h-10 rounded-full bg-primary flex items-center justify-center", children: /*#__PURE__*/
                  _jsx(Phone, { className: "w-5 h-5 text-primary-foreground" }) }
                ), /*#__PURE__*/
                _jsxs("div", { children: [/*#__PURE__*/
                  _jsx("p", { className: "font-semibold text-sm", children: "Fit Bharat Gym" }), /*#__PURE__*/
                  _jsx("p", { className: "text-xs text-muted-foreground", children: "We're here to help!" })] }
                )] }
              ), /*#__PURE__*/
              _jsx("button", {
                onClick: () => setIsOpen(false),
                className: "text-muted-foreground hover:text-foreground transition-colors", children: /*#__PURE__*/

                _jsx(X, { className: "w-4 h-4" }) }
              )] }
            ), /*#__PURE__*/
            _jsx("p", { className: "text-sm text-muted-foreground mb-4", children: "\uD83D\uDC4B Have questions? Reach out to us via WhatsApp or give us a call!" }

            ), /*#__PURE__*/


            _jsxs("div", { className: "flex flex-col gap-2", children: [/*#__PURE__*/
              _jsxs("button", {
                onClick: handleWhatsAppClick,
                className: "w-full py-3 px-4 bg-green-500 hover:bg-green-600 text-white rounded-xl font-medium text-sm transition-colors flex items-center justify-center gap-2", children: [/*#__PURE__*/

                _jsx(MessageCircle, { className: "w-4 h-4" }), "Chat on WhatsApp"] }

              ), /*#__PURE__*/
              _jsxs("button", {
                onClick: handleCallClick,
                className: "w-full py-3 px-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-medium text-sm transition-colors flex items-center justify-center gap-2", children: [/*#__PURE__*/

                _jsx(Phone, { className: "w-4 h-4" }), "Call Now"] }

              )] }
            )] }
          ) }

        ), /*#__PURE__*/


        _jsxs("div", { className: "flex flex-col gap-3", children: [/*#__PURE__*/

          _jsx(motion.a, {
            href: `tel:${PHONE_NUMBER}`,
            initial: { opacity: 0, scale: 0 },
            animate: { opacity: 1, scale: 1 },
            exit: { opacity: 0, scale: 0 },
            whileHover: { scale: 1.1 },
            whileTap: { scale: 0.95 },
            transition: { delay: 0.1 },
            className: "w-12 h-12 bg-primary hover:bg-primary/90 rounded-full flex items-center justify-center shadow-lg shadow-primary/30 transition-colors",
            "aria-label": "Call us", children: /*#__PURE__*/

            _jsx(Phone, { className: "w-5 h-5 text-primary-foreground" }) }
          ), /*#__PURE__*/


          _jsxs(motion.button, {
            initial: { opacity: 0, scale: 0 },
            animate: { opacity: 1, scale: 1 },
            exit: { opacity: 0, scale: 0 },
            whileHover: { scale: 1.1 },
            whileTap: { scale: 0.95 },
            onClick: () => setIsOpen(!isOpen),
            className: "w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 transition-colors relative",
            "aria-label": "Chat on WhatsApp", children: [/*#__PURE__*/

            _jsx(MessageCircle, { className: "w-7 h-7 text-white" }), /*#__PURE__*/


            _jsx("span", { className: "absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30" }), /*#__PURE__*/


            _jsx("span", { className: "absolute top-0 right-0 w-4 h-4 bg-green-400 border-2 border-background rounded-full" })] }
          )] }
        )] }
      ) }

    ));

};

export default FloatingButtons;