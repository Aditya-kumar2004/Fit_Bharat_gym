import { motion } from "framer-motion";
import { ArrowRight, Star, Dumbbell, Users, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-gym.jpg";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

const trustIndicators = [
{ icon: Star, label: "4.9 Rating", value: "Google" },
{ icon: Dumbbell, label: "Modern", value: "Equipment" },
{ icon: Users, label: "Certified", value: "Trainers" },
{ icon: Clock, label: "Open Till", value: "11 PM" }];


const Hero = () => {
  return (/*#__PURE__*/
    _jsxs("section", {
      id: "home",
      className: "relative min-h-screen flex items-center justify-center overflow-hidden", children: [/*#__PURE__*/


      _jsxs("div", { className: "absolute inset-0", children: [/*#__PURE__*/
        _jsx("img", {
          src: heroImage,
          alt: "Fit Bharat Gym Interior",
          className: "w-full h-full object-cover" }
        ), /*#__PURE__*/
        _jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/85" }), /*#__PURE__*/
        _jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" })] }
      ), /*#__PURE__*/


      _jsx("div", { className: "relative z-10 container mx-auto px-4 pt-20", children: /*#__PURE__*/
        _jsxs("div", { className: "max-w-5xl mx-auto text-center", children: [/*#__PURE__*/

          _jsx(motion.p, {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6 },
            className: "section-subtitle mb-6", children:
            "Transform \u2022 Elevate \u2022 Dominate" }

          ), /*#__PURE__*/


          _jsxs(motion.h1, {
            initial: { opacity: 0, y: 30 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.2 },
            className: "hero-title mb-4", children: [/*#__PURE__*/

            _jsx("span", { className: "hero-title-accent", children: "BUILD YOUR" }), /*#__PURE__*/
            _jsx("br", {}), "STRONGEST BODY"] }

          ), /*#__PURE__*/


          _jsx(motion.p, {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.4 },
            className: "text-lg md:text-xl text-white/75 max-w-2xl mx-auto mb-10", children:
            "Train in a clean, modern, and motivating environment with expert trainers and top-quality equipment at Ranchi's premier fitness center" }


          ), /*#__PURE__*/


          _jsxs(motion.div, {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.6 },
            className: "flex flex-col sm:flex-row gap-4 justify-center mb-16", children: [/*#__PURE__*/

            _jsxs(Button, { variant: "hero", size: "xl", className: "group", onClick: () => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }), children: ["Join Now", /*#__PURE__*/

              _jsx(ArrowRight, { className: "w-5 h-5 group-hover:translate-x-1 transition-transform" })] }
            ), /*#__PURE__*/
            _jsx(Button, { variant: "heroOutline", size: "xl", className: "group", onClick: () => document.getElementById('programs').scrollIntoView({ behavior: 'smooth' }), children: /*#__PURE__*/
              _jsxs("span", { className: "flex items-center gap-2", children: [/*#__PURE__*/
                _jsx(Dumbbell, { className: "w-5 h-5 group-hover:rotate-12 transition-transform" }), "Explore Programs"] })
            }
            )] }
          ), /*#__PURE__*/


          _jsx(motion.div, {
            initial: { opacity: 0, y: 30 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.8 },
            className: "grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto", children:

            trustIndicators.map((item, index) => /*#__PURE__*/
            _jsxs("div", {

              className: "flex flex-col items-center p-4 rounded-xl bg-black/40 backdrop-blur-sm border border-white/10 hover:border-primary/50 transition-colors", children: [/*#__PURE__*/

              _jsx(item.icon, { className: "w-6 h-6 text-primary mb-2" }), /*#__PURE__*/
              _jsx("span", { className: "text-sm text-white/60", children: item.label }), /*#__PURE__*/
              _jsx("span", { className: "font-semibold text-white", children: item.value })] }, index
            )
            ) }
          )] }
        ) }
      ), /*#__PURE__*/


      _jsx(motion.div, {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { delay: 1.2 },
        className: "absolute bottom-8 left-1/2 -translate-x-1/2", children: /*#__PURE__*/

        _jsx("div", { className: "w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center p-2", children: /*#__PURE__*/
          _jsx(motion.div, {
            animate: { y: [0, 12, 0] },
            transition: { duration: 1.5, repeat: Infinity },
            className: "w-1.5 h-1.5 rounded-full bg-primary" }
          ) }
        ) }
      )] }
    ));

};

export default Hero;