import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import heroGym from "@/assets/hero-gym.jpg";
import gymEquipment from "@/assets/gym-equipment.jpg";
import strengthTraining from "@/assets/strength-training.jpg";
import weightLoss from "@/assets/weight-loss.jpg";
import functionalTraining from "@/assets/functional-training.jpg";
import trainer1 from "@/assets/trainer-1.jpg";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

const galleryImages = [
{ src: heroGym, alt: "Main Gym Floor", span: "col-span-2 row-span-2" },
{ src: gymEquipment, alt: "Weight Training Area", span: "col-span-1 row-span-1" },
{ src: strengthTraining, alt: "Strength Training", span: "col-span-1 row-span-1" },
{ src: weightLoss, alt: "Cardio Zone", span: "col-span-1 row-span-1" },
{ src: functionalTraining, alt: "Functional Training", span: "col-span-1 row-span-1" },
{ src: trainer1, alt: "Personal Training", span: "col-span-1 row-span-1" }];


const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [lightboxImage, setLightboxImage] = useState(null);

  return (/*#__PURE__*/
    _jsxs("section", { id: "gallery", className: "py-24 bg-background", children: [/*#__PURE__*/
      _jsxs("div", { className: "container mx-auto px-4", children: [/*#__PURE__*/

        _jsxs(motion.div, {
          ref: ref,
          initial: { opacity: 0, y: 30 },
          animate: isInView ? { opacity: 1, y: 0 } : {},
          transition: { duration: 0.6 },
          className: "text-center max-w-3xl mx-auto mb-16", children: [/*#__PURE__*/

          _jsx("p", { className: "section-subtitle mb-4", children: "Gallery" }), /*#__PURE__*/
          _jsxs("h2", { className: "section-title mb-6", children: ["INSIDE ", /*#__PURE__*/
            _jsx("span", { className: "text-primary", children: "FIT BHARAT" })] }
          ), /*#__PURE__*/
          _jsx("p", { className: "text-muted-foreground", children: "Take a virtual tour of our state-of-the-art facility and see where your transformation begins." }

          )] }
        ), /*#__PURE__*/


        _jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", children:
          galleryImages.map((image, index) => /*#__PURE__*/
          _jsxs(motion.div, {

            initial: { opacity: 0, scale: 0.9 },
            animate: isInView ? { opacity: 1, scale: 1 } : {},
            transition: { duration: 0.5, delay: index * 0.1 },
            className: `relative overflow-hidden rounded-xl cursor-pointer group ${
            index === 0 ? "md:col-span-2 md:row-span-2" : ""}`,

            onClick: () => setLightboxImage(image.src), children: [/*#__PURE__*/

            _jsx("img", {
              src: image.src,
              alt: image.alt,
              className: "w-full h-full object-cover aspect-square transition-transform duration-500 group-hover:scale-110" }
            ), /*#__PURE__*/
            _jsx("div", { className: "absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center", children: /*#__PURE__*/
              _jsx("span", { className: "font-display text-xl tracking-wider", children: image.alt }) }
            )] }, index
          )
          ) }
        )] }
      ),


      lightboxImage && /*#__PURE__*/
      _jsxs(motion.div, {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        className: "fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-4",
        onClick: () => setLightboxImage(null), children: [/*#__PURE__*/

        _jsx("button", {
          className: "absolute top-6 right-6 w-12 h-12 rounded-full bg-card flex items-center justify-center hover:bg-primary transition-colors",
          onClick: () => setLightboxImage(null), children: /*#__PURE__*/

          _jsx(X, { className: "w-6 h-6" }) }
        ), /*#__PURE__*/
        _jsx("img", {
          src: lightboxImage,
          alt: "Gallery",
          className: "max-w-full max-h-[80vh] rounded-xl object-contain" }
        )] }
      )] }

    ));

};

export default Gallery;