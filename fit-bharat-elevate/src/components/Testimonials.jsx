import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

const testimonials = [
{
  name: "Amit Sharma",
  role: "Software Engineer",
  rating: 5,
  text: "Fit Bharat Gym transformed my life! Lost 15kgs in 4 months with their expert trainers. The environment is so clean and motivating. Best gym in Ranchi!",
  avatar: "AS"
},
{
  name: "Sneha Kumari",
  role: "Teacher",
  rating: 5,
  text: "As a beginner, I was nervous about joining a gym. But the trainers here are so friendly and supportive. They made me feel comfortable from day one.",
  avatar: "SK"
},
{
  name: "Rajesh Patel",
  role: "Business Owner",
  rating: 5,
  text: "The equipment quality is top-notch and the facility is always spotless. The extended hours are perfect for my busy schedule. Highly recommended!",
  avatar: "RP"
}];


const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (/*#__PURE__*/
    _jsx("section", { className: "py-24 bg-secondary/30", children: /*#__PURE__*/
      _jsxs("div", { className: "container mx-auto px-4", children: [/*#__PURE__*/

        _jsxs(motion.div, {
          ref: ref,
          initial: { opacity: 0, y: 30 },
          animate: isInView ? { opacity: 1, y: 0 } : {},
          transition: { duration: 0.6 },
          className: "text-center max-w-3xl mx-auto mb-16", children: [/*#__PURE__*/

          _jsx("p", { className: "section-subtitle mb-4", children: "Testimonials" }), /*#__PURE__*/
          _jsxs("h2", { className: "section-title mb-6", children: ["WHAT OUR ", /*#__PURE__*/
            _jsx("span", { className: "text-primary", children: "MEMBERS SAY" })] }
          ), /*#__PURE__*/
          _jsx("p", { className: "text-muted-foreground", children: "Real stories from real members who transformed their lives at Fit Bharat Gym." }

          )] }
        ), /*#__PURE__*/


        _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8", children:
          testimonials.map((testimonial, index) => /*#__PURE__*/
          _jsxs(motion.div, {

            initial: { opacity: 0, y: 40 },
            animate: isInView ? { opacity: 1, y: 0 } : {},
            transition: { duration: 0.6, delay: index * 0.15 },
            className: "gym-card relative", children: [/*#__PURE__*/


            _jsx("div", { className: "absolute -top-3 -left-3 w-10 h-10 rounded-full bg-primary flex items-center justify-center", children: /*#__PURE__*/
              _jsx(Quote, { className: "w-5 h-5 text-primary-foreground" }) }
            ), /*#__PURE__*/


            _jsx("div", { className: "flex gap-1 mb-4 pt-2", children:
              [...Array(testimonial.rating)].map((_, i) => /*#__PURE__*/
              _jsx(Star, { className: "w-4 h-4 fill-primary text-primary" }, i)
              ) }
            ), /*#__PURE__*/


            _jsxs("p", { className: "text-muted-foreground mb-6 leading-relaxed", children: ["\"",
              testimonial.text, "\""] }
            ), /*#__PURE__*/


            _jsxs("div", { className: "flex items-center gap-3", children: [/*#__PURE__*/
              _jsx("div", { className: "w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center", children: /*#__PURE__*/
                _jsx("span", { className: "font-display text-primary text-lg", children:
                  testimonial.avatar }
                ) }
              ), /*#__PURE__*/
              _jsxs("div", { children: [/*#__PURE__*/
                _jsx("p", { className: "font-semibold", children: testimonial.name }), /*#__PURE__*/
                _jsx("p", { className: "text-sm text-muted-foreground", children: testimonial.role })] }
              )] }
            )] }, index
          )
          ) }
        ), /*#__PURE__*/


        _jsx(motion.div, {
          initial: { opacity: 0, y: 20 },
          animate: isInView ? { opacity: 1, y: 0 } : {},
          transition: { duration: 0.6, delay: 0.6 },
          className: "mt-12 text-center", children: /*#__PURE__*/

          _jsxs("div", { className: "inline-flex items-center gap-4 px-6 py-3 rounded-full bg-card border border-border", children: [/*#__PURE__*/
            _jsx("div", { className: "flex gap-1", children:
              [...Array(5)].map((_, i) => /*#__PURE__*/
              _jsx(Star, { className: "w-5 h-5 fill-primary text-primary" }, i)
              ) }
            ), /*#__PURE__*/
            _jsx("span", { className: "font-display text-2xl", children: "4.9" }), /*#__PURE__*/
            _jsx("span", { className: "text-muted-foreground", children: "on Google Reviews" })] }
          ) }
        )] }
      ) }
    ));

};

export default Testimonials;