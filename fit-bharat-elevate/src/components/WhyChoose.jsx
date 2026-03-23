import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Building2,
  Dumbbell,
  Award,
  Heart,
  Wallet,
  Clock } from
"lucide-react";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

const features = [
{
  icon: Building2,
  title: "Clean & Spacious",
  description: "Hygienically maintained facility with ample space for comfortable workouts"
},
{
  icon: Dumbbell,
  title: "Modern Equipment",
  description: "Latest fitness machines and free weights from top international brands"
},
{
  icon: Award,
  title: "Certified Trainers",
  description: "Experienced and certified fitness professionals to guide your journey"
},
{
  icon: Heart,
  title: "Friendly Environment",
  description: "Supportive community that motivates and celebrates your progress"
},
{
  icon: Wallet,
  title: "Affordable Plans",
  description: "Flexible membership options designed to fit every budget"
},
{
  icon: Clock,
  title: "Extended Hours",
  description: "Open from 6 AM to 11 PM, fitting your busy schedule"
}];


const WhyChoose = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (/*#__PURE__*/
    _jsx("section", { className: "py-24 bg-background", children: /*#__PURE__*/
      _jsxs("div", { className: "container mx-auto px-4", children: [/*#__PURE__*/

        _jsxs(motion.div, {
          ref: ref,
          initial: { opacity: 0, y: 30 },
          animate: isInView ? { opacity: 1, y: 0 } : {},
          transition: { duration: 0.6 },
          className: "text-center max-w-3xl mx-auto mb-16", children: [/*#__PURE__*/

          _jsx("p", { className: "section-subtitle mb-4", children: "Why Choose Us" }), /*#__PURE__*/
          _jsxs("h2", { className: "section-title mb-6", children: ["THE ", /*#__PURE__*/
            _jsx("span", { className: "text-primary", children: "FIT BHARAT" }), " DIFFERENCE"] }
          ), /*#__PURE__*/
          _jsx("p", { className: "text-muted-foreground", children: "We're not just a gym \u2013 we're your partner in transformation. Here's what sets us apart from the rest." }


          )] }
        ), /*#__PURE__*/


        _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6", children:
          features.map((feature, index) => /*#__PURE__*/
          _jsxs(motion.div, {

            initial: { opacity: 0, y: 30 },
            animate: isInView ? { opacity: 1, y: 0 } : {},
            transition: { duration: 0.5, delay: index * 0.1 },
            className: "gym-card group", children: [/*#__PURE__*/

            _jsx("div", { className: "w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors", children: /*#__PURE__*/
              _jsx(feature.icon, { className: "w-7 h-7 text-primary" }) }
            ), /*#__PURE__*/
            _jsx("h3", { className: "font-display text-2xl tracking-wide mb-3", children:
              feature.title }
            ), /*#__PURE__*/
            _jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children:
              feature.description }
            )] }, index
          )
          ) }
        )] }
      ) }
    ));

};

export default WhyChoose;