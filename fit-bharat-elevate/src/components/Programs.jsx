import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import strengthTraining from "@/assets/strength-training.jpg";
import weightLoss from "@/assets/weight-loss.jpg";
import functionalTraining from "@/assets/functional-training.jpg";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

const programs = [
{
  title: "Strength Training",
  description: "Build raw power and muscle mass with our comprehensive strength programs designed for all levels.",
  image: strengthTraining,
  features: ["Progressive overload", "Compound movements", "Personalized plans"]
},
{
  title: "Weight Loss",
  description: "Achieve your ideal body with our scientifically-backed fat loss programs and nutrition guidance.",
  image: weightLoss,
  features: ["HIIT workouts", "Cardio training", "Diet counseling"]
},
{
  title: "Functional Fitness",
  description: "Improve everyday performance with functional movements that build real-world strength.",
  image: functionalTraining,
  features: ["Core stability", "Mobility work", "Athletic performance"]
}];


const Programs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (/*#__PURE__*/
    _jsx("section", { id: "programs", className: "py-24 bg-secondary/30", children: /*#__PURE__*/
      _jsxs("div", { className: "container mx-auto px-4", children: [/*#__PURE__*/

        _jsxs(motion.div, {
          ref: ref,
          initial: { opacity: 0, y: 30 },
          animate: isInView ? { opacity: 1, y: 0 } : {},
          transition: { duration: 0.6 },
          className: "text-center max-w-3xl mx-auto mb-16", children: [/*#__PURE__*/

          _jsx("p", { className: "section-subtitle mb-4", children: "Our Services" }), /*#__PURE__*/
          _jsxs("h2", { className: "section-title mb-6", children: ["ELITE ", /*#__PURE__*/
            _jsx("span", { className: "text-primary", children: "TRAINING PROGRAMS" })] }
          ), /*#__PURE__*/
          _jsx("p", { className: "text-muted-foreground", children: "Discover our premium fitness programs designed to push your limits and transform your body. Each program is crafted by experts." }


          )] }
        ), /*#__PURE__*/


        _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8", children:
          programs.map((program, index) => /*#__PURE__*/
          _jsxs(motion.div, {

            initial: { opacity: 0, y: 40 },
            animate: isInView ? { opacity: 1, y: 0 } : {},
            transition: { duration: 0.6, delay: index * 0.15 },
            className: "group relative rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/30 transition-all duration-500", children: [/*#__PURE__*/


            _jsxs("div", { className: "relative h-64 overflow-hidden", children: [/*#__PURE__*/
              _jsx("img", {
                src: program.image,
                alt: program.title,
                className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" }
              ), /*#__PURE__*/
              _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" })] }
            ), /*#__PURE__*/


            _jsxs("div", { className: "p-6 -mt-16 relative z-10", children: [/*#__PURE__*/
              _jsx("h3", { className: "font-display text-3xl tracking-wide mb-3 text-white group-hover:text-primary transition-colors", children:
                program.title }
              ), /*#__PURE__*/
              _jsx("p", { className: "text-muted-foreground text-sm mb-4 leading-relaxed", children:
                program.description }
              ), /*#__PURE__*/


              _jsx("ul", { className: "space-y-2 mb-6", children:
                program.features.map((feature, idx) => /*#__PURE__*/
                _jsxs("li", { className: "flex items-center gap-2 text-sm", children: [/*#__PURE__*/
                  _jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-primary" }),
                  feature] }, idx
                )
                ) }
              ), /*#__PURE__*/


              _jsxs("button", { className: "flex items-center gap-2 text-primary font-medium text-sm group/btn", children: ["Learn More", /*#__PURE__*/

                _jsx(ArrowRight, { className: "w-4 h-4 group-hover/btn:translate-x-1 transition-transform" })] }
              )] }
            )] }, index
          )
          ) }
        )] }
      ) }
    ));

};

export default Programs;