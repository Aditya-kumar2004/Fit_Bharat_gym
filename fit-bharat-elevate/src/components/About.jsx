import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Wifi, Lock, ShowerHead, Car } from "lucide-react";
import gymEquipment from "@/assets/gym-equipment.jpg";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

const stats = [
{ number: "500+", label: "Happy Members" },
{ number: "5+", label: "Years Experience" },
{ number: "6AM-11PM", label: "Daily Hours" },
{ number: "10+", label: "Expert Trainers" }];


const amenities = [
{ icon: Wifi, label: "Free Wi-Fi" },
{ icon: Lock, label: "Secure Lockers" },
{ icon: ShowerHead, label: "Shower Facilities" },
{ icon: Car, label: "Easy Parking" }];


const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (/*#__PURE__*/
    _jsx("section", { id: "about", className: "py-24 bg-secondary/30", children: /*#__PURE__*/
      _jsx("div", { className: "container mx-auto px-4", children: /*#__PURE__*/
        _jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-center", children: [/*#__PURE__*/

          _jsxs(motion.div, {
            ref: ref,
            initial: { opacity: 0, x: -50 },
            animate: isInView ? { opacity: 1, x: 0 } : {},
            transition: { duration: 0.7 },
            className: "relative", children: [/*#__PURE__*/

            _jsxs("div", { className: "relative rounded-2xl overflow-hidden", children: [/*#__PURE__*/
              _jsx("img", {
                src: gymEquipment,
                alt: "Modern Gym Equipment",
                className: "w-full h-[500px] object-cover" }
              ), /*#__PURE__*/
              _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" })] }
            ), /*#__PURE__*/

            _jsx(motion.div, {
              initial: { opacity: 0, y: 20 },
              animate: isInView ? { opacity: 1, y: 0 } : {},
              transition: { delay: 0.4, duration: 0.5 },
              className: "absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-lg", children: /*#__PURE__*/

              _jsxs("div", { className: "flex items-center gap-3", children: [/*#__PURE__*/
                _jsx(Sparkles, { className: "w-8 h-8" }), /*#__PURE__*/
                _jsxs("div", { children: [/*#__PURE__*/
                  _jsx("p", { className: "text-sm opacity-90", children: "Premium" }), /*#__PURE__*/
                  _jsx("p", { className: "text-xl font-display tracking-wider", children: "EQUIPMENT" })] }
                )] }
              ) }
            )] }
          ), /*#__PURE__*/


          _jsxs(motion.div, {
            initial: { opacity: 0, x: 50 },
            animate: isInView ? { opacity: 1, x: 0 } : {},
            transition: { duration: 0.7, delay: 0.2 }, children: [/*#__PURE__*/

            _jsx("p", { className: "section-subtitle mb-4", children: "About Us \u2022 Mission \u2022 Vision" }), /*#__PURE__*/
            _jsxs("h2", { className: "section-title mb-6", children: ["FOCUS ON ", /*#__PURE__*/
              _jsx("span", { className: "text-primary", children: "YOUR GOALS" })] }
            ), /*#__PURE__*/
            _jsx("p", { className: "text-muted-foreground mb-6 leading-relaxed", children: "At Fit Bharat Gym, we're dedicated to empowering individuals to achieve their fitness goals through personalized training programs and a supportive community. Our clean, modern facility in Ranchi provides the perfect environment for your transformation journey." }




            ), /*#__PURE__*/
            _jsx("p", { className: "text-muted-foreground mb-8 leading-relaxed", children: "Whether you're a beginner starting your fitness journey or an experienced athlete pushing your limits, our certified trainers and state-of-the-art equipment are here to help you succeed." }



            ), /*#__PURE__*/


            _jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4 mb-8", children:
              stats.map((stat, index) => /*#__PURE__*/
              _jsxs(motion.div, {

                initial: { opacity: 0, y: 20 },
                animate: isInView ? { opacity: 1, y: 0 } : {},
                transition: { delay: 0.4 + index * 0.1, duration: 0.5 },
                className: "text-center p-4 rounded-lg bg-card border border-border", children: [/*#__PURE__*/

                _jsx("p", { className: "stat-number", children: stat.number }), /*#__PURE__*/
                _jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider", children:
                  stat.label }
                )] }, index
              )
              ) }
            ), /*#__PURE__*/


            _jsx("div", { className: "flex flex-wrap gap-4", children:
              amenities.map((amenity, index) => /*#__PURE__*/
              _jsxs("div", {

                className: "flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 text-sm", children: [/*#__PURE__*/

                _jsx(amenity.icon, { className: "w-4 h-4 text-primary" }),
                amenity.label] }, index
              )
              ) }
            )] }
          )] }
        ) }
      ) }
    ));

};

export default About;