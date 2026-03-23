import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

const CTA = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (/*#__PURE__*/
    _jsxs("section", { className: "py-24 bg-background relative overflow-hidden", children: [/*#__PURE__*/

      _jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /*#__PURE__*/
        _jsx("div", { className: "w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" }) }
      ), /*#__PURE__*/

      _jsx("div", { className: "container mx-auto px-4 relative z-10", children: /*#__PURE__*/
        _jsxs(motion.div, {
          ref: ref,
          initial: { opacity: 0, y: 40 },
          animate: isInView ? { opacity: 1, y: 0 } : {},
          transition: { duration: 0.7 },
          className: "max-w-4xl mx-auto text-center", children: [/*#__PURE__*/

          _jsx("p", { className: "section-subtitle mb-6", children: "Start Today" }), /*#__PURE__*/
          _jsxs("h2", { className: "font-display text-5xl md:text-6xl lg:text-7xl tracking-wide mb-6", children: ["START YOUR ", /*#__PURE__*/
            _jsx("span", { className: "text-primary glow-text", children: "FITNESS" }), /*#__PURE__*/
            _jsx("br", {}), "JOURNEY TODAY"] }

          ), /*#__PURE__*/
          _jsx("p", { className: "text-xl text-muted-foreground mb-10 max-w-2xl mx-auto", children: "Join the Fit Bharat family and transform your body, mind, and life. Your strongest self is waiting." }


          ), /*#__PURE__*/

          _jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [/*#__PURE__*/
            _jsxs(Button, { variant: "glow", size: "xl", className: "group", children: ["Join Now", /*#__PURE__*/

              _jsx(ArrowRight, { className: "w-5 h-5 group-hover:translate-x-1 transition-transform" })] }
            ), /*#__PURE__*/
            _jsx("a", { href: "tel:+919876543210", children: /*#__PURE__*/
              _jsxs(Button, { variant: "heroOutline", size: "xl", className: "w-full sm:w-auto", children: [/*#__PURE__*/
                _jsx(Phone, { className: "w-5 h-5" }), "Call Gym"] }

              ) }
            )] }
          )] }
        ) }
      )] }
    ));

};

export default CTA;