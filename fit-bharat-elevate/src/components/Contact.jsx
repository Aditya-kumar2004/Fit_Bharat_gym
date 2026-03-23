import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Clock, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

const contactInfo = [
{
  icon: MapPin,
  title: "Location",
  lines: ["Fit Bharat Gym", "Main Road, Ranchi", "Jharkhand 834001"]
},
{
  icon: Phone,
  title: "Phone",
  lines: ["+91 98765 43210", "+91 87654 32109"]
},
{
  icon: Clock,
  title: "Hours",
  lines: ["Monday - Saturday: 6 AM - 11 PM", "Sunday: 7 AM - 8 PM"]
},
{
  icon: Mail,
  title: "Email",
  lines: ["info@fitbharatgym.com", "join@fitbharatgym.com"]
}];


const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (/*#__PURE__*/
    _jsx("section", { id: "contact", className: "py-24 bg-secondary/30", children: /*#__PURE__*/
      _jsxs("div", { className: "container mx-auto px-4", children: [/*#__PURE__*/

        _jsxs(motion.div, {
          ref: ref,
          initial: { opacity: 0, y: 30 },
          animate: isInView ? { opacity: 1, y: 0 } : {},
          transition: { duration: 0.6 },
          className: "text-center max-w-3xl mx-auto mb-16", children: [/*#__PURE__*/

          _jsx("p", { className: "section-subtitle mb-4", children: "Contact Us" }), /*#__PURE__*/
          _jsxs("h2", { className: "section-title mb-6", children: ["VISIT ", /*#__PURE__*/
            _jsx("span", { className: "text-primary", children: "FIT BHARAT" })] }
          ), /*#__PURE__*/
          _jsx("p", { className: "text-muted-foreground", children: "Ready to start your fitness journey? Visit us today or get in touch for any queries." }

          )] }
        ), /*#__PURE__*/

        _jsxs("div", { className: "grid lg:grid-cols-2 gap-12", children: [/*#__PURE__*/

          _jsxs(motion.div, {
            initial: { opacity: 0, x: -50 },
            animate: isInView ? { opacity: 1, x: 0 } : {},
            transition: { duration: 0.7 },
            className: "relative rounded-2xl overflow-hidden h-[400px] lg:h-full min-h-[400px]", children: [/*#__PURE__*/

            _jsx("iframe", {
              src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3659.4!2d85.2997059!3d23.3543496!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e17e11727c11%3A0x6a656d7e025442b0!2sFit%20Bharat%20Gym!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
              className: "w-full h-full border-0",
              allowFullScreen: true,
              loading: "lazy",
              referrerPolicy: "no-referrer-when-downgrade",
              title: "Fit Bharat Gym Location" }
            ), /*#__PURE__*/
            _jsx("div", { className: "absolute inset-0 border-2 border-border rounded-2xl pointer-events-none" })] }
          ), /*#__PURE__*/


          _jsxs(motion.div, {
            initial: { opacity: 0, x: 50 },
            animate: isInView ? { opacity: 1, x: 0 } : {},
            transition: { duration: 0.7, delay: 0.2 }, children: [/*#__PURE__*/

            _jsx("div", { className: "grid sm:grid-cols-2 gap-6 mb-8", children:
              contactInfo.map((item, index) => /*#__PURE__*/
              _jsxs(motion.div, {

                initial: { opacity: 0, y: 20 },
                animate: isInView ? { opacity: 1, y: 0 } : {},
                transition: { delay: 0.3 + index * 0.1, duration: 0.5 },
                className: "gym-card", children: [/*#__PURE__*/

                _jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4", children: /*#__PURE__*/
                  _jsx(item.icon, { className: "w-6 h-6 text-primary" }) }
                ), /*#__PURE__*/
                _jsx("h4", { className: "font-display text-xl tracking-wide mb-2", children:
                  item.title }
                ),
                item.lines.map((line, idx) => /*#__PURE__*/
                _jsx("p", { className: "text-muted-foreground text-sm", children:
                  line }, idx
                )
                )] }, index
              )
              ) }
            ), /*#__PURE__*/


            _jsxs("div", { className: "flex flex-col sm:flex-row gap-4", children: [/*#__PURE__*/
              _jsx("a", { href: "tel:+919876543210", className: "flex-1", children: /*#__PURE__*/
                _jsxs(Button, { variant: "hero", size: "xl", className: "w-full group", children: ["Call Now", /*#__PURE__*/

                  _jsx(Phone, { className: "w-5 h-5" })] }
                ) }
              ), /*#__PURE__*/
              _jsx("a", { href: "https://www.google.com/maps/place/Fit+Bharat+Gym/@23.3543496,85.2997059,17z/data=!4m6!3m5!1s0x39f4e17e11727c11:0x6a656d7e025442b0!8m2!3d23.3543496!4d85.2997059!16s%2Fg%2F11m68wtj7w?entry=ttu&g_ep=EgoyMDI2MDMxOC4xIKXMDSoASAFQAw%3D%3D", target: "_blank", rel: "noopener noreferrer", className: "flex-1", children: /*#__PURE__*/
                _jsxs(Button, { variant: "heroOutline", size: "xl", className: "w-full", children: ["Get Directions", /*#__PURE__*/

                  _jsx(ArrowRight, { className: "w-5 h-5" })] }
                ) }
              )] }
            )] }
          )] }
        )] }
      ) }
    ));

};

export default Contact;