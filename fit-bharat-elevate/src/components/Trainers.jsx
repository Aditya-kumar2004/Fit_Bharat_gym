import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Instagram, Award } from "lucide-react";
import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

const trainers = [
{
  name: "Rahul Kumar",
  role: "Head Trainer",
  specialty: "Strength & Conditioning",
  experience: "8+ Years Experience",
  image: trainer1,
  certifications: ["ACE Certified", "CrossFit L2"]
},
{
  name: "Priya Singh",
  role: "Fitness Coach",
  specialty: "Weight Loss & HIIT",
  experience: "6+ Years Experience",
  image: trainer2,
  certifications: ["ISSA Certified", "Nutrition Expert"]
}];


const Trainers = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (/*#__PURE__*/
    _jsx("section", { id: "trainers", className: "py-24 bg-background", children: /*#__PURE__*/
      _jsxs("div", { className: "container mx-auto px-4", children: [/*#__PURE__*/

        _jsxs(motion.div, {
          ref: ref,
          initial: { opacity: 0, y: 30 },
          animate: isInView ? { opacity: 1, y: 0 } : {},
          transition: { duration: 0.6 },
          className: "text-center max-w-3xl mx-auto mb-16", children: [/*#__PURE__*/

          _jsx("p", { className: "section-subtitle mb-4", children: "Our Team" }), /*#__PURE__*/
          _jsxs("h2", { className: "section-title mb-6", children: ["MEET YOUR ", /*#__PURE__*/
            _jsx("span", { className: "text-primary", children: "TRAINERS" })] }
          ), /*#__PURE__*/
          _jsx("p", { className: "text-muted-foreground", children: "Our certified fitness experts are dedicated to helping you achieve your goals with personalized guidance and motivation." }


          )] }
        ), /*#__PURE__*/


        _jsx("div", { className: "grid md:grid-cols-2 gap-8 max-w-4xl mx-auto", children:
          trainers.map((trainer, index) => /*#__PURE__*/
          _jsx(motion.div, {

            initial: { opacity: 0, y: 40 },
            animate: isInView ? { opacity: 1, y: 0 } : {},
            transition: { duration: 0.6, delay: index * 0.2 },
            className: "group relative", children: /*#__PURE__*/

            _jsxs("div", { className: "relative rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/30 transition-all duration-500", children: [/*#__PURE__*/

              _jsxs("div", { className: "relative h-96 overflow-hidden", children: [/*#__PURE__*/
                _jsx("img", {
                  src: trainer.image,
                  alt: trainer.name,
                  className: "w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" }
                ), /*#__PURE__*/
                _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" }), /*#__PURE__*/


                _jsx("div", { className: "absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity", children: /*#__PURE__*/
                  _jsx("button", { className: "w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center hover:bg-primary transition-colors", children: /*#__PURE__*/
                    _jsx(Instagram, { className: "w-5 h-5 text-primary-foreground" }) }
                  ) }
                )] }
              ), /*#__PURE__*/


              _jsxs("div", { className: "p-6 -mt-20 relative z-10", children: [/*#__PURE__*/
                _jsxs("div", { className: "flex items-center gap-2 mb-2", children: [/*#__PURE__*/
                  _jsx(Award, { className: "w-4 h-4 text-primary" }), /*#__PURE__*/
                  _jsx("span", { className: "text-xs text-primary uppercase tracking-wider", children:
                    trainer.experience }
                  )] }
                ), /*#__PURE__*/
                _jsx("h3", { className: "font-display text-3xl tracking-wide mb-1 text-white", children:
                  trainer.name }
                ), /*#__PURE__*/
                _jsx("p", { className: "text-primary font-medium text-sm mb-2", children:
                  trainer.role }
                ), /*#__PURE__*/
                _jsx("p", { className: "text-muted-foreground text-sm mb-4", children:
                  trainer.specialty }
                ), /*#__PURE__*/


                _jsx("div", { className: "flex flex-wrap gap-2", children:
                  trainer.certifications.map((cert, idx) => /*#__PURE__*/
                  _jsx("span", {

                    className: "px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/80 text-xs", children:

                    cert }, idx
                  )
                  ) }
                )] }
              )] }
            ) }, index
          )
          ) }
        )] }
      ) }
    ));

};

export default Trainers;