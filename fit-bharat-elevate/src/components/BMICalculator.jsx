import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Calculator, Scale, Ruler, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { z } from "zod";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

const bmiInputSchema = z.object({
  height: z.number().min(50, "Height must be at least 50 cm").max(300, "Height must be less than 300 cm"),
  weight: z.number().min(10, "Weight must be at least 10 kg").max(500, "Weight must be less than 500 kg")
});











const getBMIResult = (bmi) => {
  if (bmi < 18.5) {
    return {
      value: bmi,
      category: "underweight",
      color: "text-blue-400",
      recommendation: "You're underweight. Focus on building muscle mass with proper nutrition.",
      tips: [
      "Increase caloric intake with nutrient-dense foods",
      "Focus on strength training to build muscle",
      "Consult our nutritionist for a personalized meal plan"]

    };
  } else if (bmi < 25) {
    return {
      value: bmi,
      category: "normal",
      color: "text-green-400",
      recommendation: "Great job! You're at a healthy weight. Keep maintaining your fitness routine.",
      tips: [
      "Continue your balanced diet and exercise routine",
      "Mix cardio with strength training for optimal health",
      "Stay consistent with your fitness goals"]

    };
  } else if (bmi < 30) {
    return {
      value: bmi,
      category: "overweight",
      color: "text-yellow-400",
      recommendation: "You're slightly overweight. A structured fitness plan can help you reach your ideal weight.",
      tips: [
      "Start with 30 minutes of cardio daily",
      "Reduce processed foods and sugary drinks",
      "Join our weight loss program for guided support"]

    };
  } else {
    return {
      value: bmi,
      category: "obese",
      color: "text-primary",
      recommendation: "Your health is our priority. Let our experts create a safe, effective fitness plan for you.",
      tips: [
      "Begin with low-impact exercises like walking or swimming",
      "Work with our certified trainers for personalized guidance",
      "Focus on sustainable lifestyle changes"]

    };
  }
};

const BMICalculator = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);
  const [errors, setErrors] = useState({});

  const calculateBMI = () => {
    setErrors({});
    setResult(null);

    const heightNum = parseFloat(height);
    const weightNum = parseFloat(weight);

    const validation = bmiInputSchema.safeParse({ height: heightNum, weight: weightNum });

    if (!validation.success) {
      const fieldErrors = {};
      validation.error.errors.forEach((err) => {
        if (err.path[0] === "height") fieldErrors.height = err.message;
        if (err.path[0] === "weight") fieldErrors.weight = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    // BMI Formula: weight (kg) / (height (m))^2
    const heightInMeters = heightNum / 100;
    const bmiRaw = weightNum / (heightInMeters * heightInMeters);
    const bmi = Number(bmiRaw.toFixed(1));
    setResult(getBMIResult(bmi));
  };

  const resetCalculator = () => {
    setHeight("");
    setWeight("");
    setResult(null);
    setErrors({});
  };

  return (/*#__PURE__*/
    _jsxs("section", { className: "py-24 bg-background relative overflow-hidden", children: [/*#__PURE__*/

      _jsx("div", { className: "absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" }), /*#__PURE__*/
      _jsx("div", { className: "absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" }), /*#__PURE__*/

      _jsxs("div", { className: "container mx-auto px-4 relative z-10", children: [/*#__PURE__*/

        _jsxs(motion.div, {
          ref: ref,
          initial: { opacity: 0, y: 30 },
          animate: isInView ? { opacity: 1, y: 0 } : {},
          transition: { duration: 0.6 },
          className: "text-center max-w-3xl mx-auto mb-16", children: [/*#__PURE__*/

          _jsx("p", { className: "section-subtitle mb-4", children: "Free Tool" }), /*#__PURE__*/
          _jsxs("h2", { className: "section-title mb-6", children: ["BMI ", /*#__PURE__*/
            _jsx("span", { className: "text-primary", children: "CALCULATOR" })] }
          ), /*#__PURE__*/
          _jsx("p", { className: "text-muted-foreground", children: "Calculate your Body Mass Index and get personalized fitness recommendations from our experts." }

          )] }
        ), /*#__PURE__*/

        _jsx("div", { className: "max-w-4xl mx-auto", children: /*#__PURE__*/
          _jsxs(motion.div, {
            initial: { opacity: 0, y: 40 },
            animate: isInView ? { opacity: 1, y: 0 } : {},
            transition: { duration: 0.6, delay: 0.2 },
            className: "gym-card p-8 md:p-10", children: [/*#__PURE__*/

            _jsxs("div", { className: "grid md:grid-cols-2 gap-8", children: [/*#__PURE__*/

              _jsxs("div", { children: [/*#__PURE__*/
                _jsxs("div", { className: "flex items-center gap-3 mb-6", children: [/*#__PURE__*/
                  _jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center", children: /*#__PURE__*/
                    _jsx(Calculator, { className: "w-6 h-6 text-primary" }) }
                  ), /*#__PURE__*/
                  _jsx("h3", { className: "font-display text-2xl tracking-wide", children: "Enter Your Details" })] }
                ), /*#__PURE__*/

                _jsxs("div", { className: "space-y-6", children: [/*#__PURE__*/

                  _jsxs("div", { children: [/*#__PURE__*/
                    _jsxs("label", { className: "flex items-center gap-2 text-sm font-medium mb-2", children: [/*#__PURE__*/
                      _jsx(Ruler, { className: "w-4 h-4 text-primary" }), "Height (cm)"] }

                    ), /*#__PURE__*/
                    _jsx("input", {
                      type: "number",
                      value: height,
                      onChange: (e) => setHeight(e.target.value),
                      placeholder: "e.g., 170",
                      className: `w-full h-12 px-4 rounded-lg bg-muted border ${
                      errors.height ? "border-destructive" : "border-border"} focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all`,

                      min: "50",
                      max: "300" }
                    ),
                    errors.height && /*#__PURE__*/
                    _jsx("p", { className: "text-destructive text-sm mt-1", children: errors.height })] }

                  ), /*#__PURE__*/


                  _jsxs("div", { children: [/*#__PURE__*/
                    _jsxs("label", { className: "flex items-center gap-2 text-sm font-medium mb-2", children: [/*#__PURE__*/
                      _jsx(Scale, { className: "w-4 h-4 text-primary" }), "Weight (kg)"] }

                    ), /*#__PURE__*/
                    _jsx("input", {
                      type: "number",
                      value: weight,
                      onChange: (e) => setWeight(e.target.value),
                      placeholder: "e.g., 70",
                      className: `w-full h-12 px-4 rounded-lg bg-muted border ${
                      errors.weight ? "border-destructive" : "border-border"} focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all`,

                      min: "10",
                      max: "500" }
                    ),
                    errors.weight && /*#__PURE__*/
                    _jsx("p", { className: "text-destructive text-sm mt-1", children: errors.weight })] }

                  ), /*#__PURE__*/


                  _jsxs("div", { className: "flex gap-4", children: [/*#__PURE__*/
                    _jsxs(Button, {
                      variant: "hero",
                      size: "lg",
                      onClick: calculateBMI,
                      className: "flex-1", children: [
                      "Calculate BMI", /*#__PURE__*/

                      _jsx(ArrowRight, { className: "w-4 h-4" })] }
                    ),
                    result && /*#__PURE__*/
                    _jsx(Button, {
                      variant: "outline",
                      size: "lg",
                      onClick: resetCalculator, children:
                      "Reset" }

                    )] }

                  )] }
                )] }
              ), /*#__PURE__*/


              _jsx("div", { className: "flex flex-col", children:
                result ? /*#__PURE__*/
                _jsxs(motion.div, {
                  initial: { opacity: 0, scale: 0.95 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 0.4 },
                  className: "flex-1", children: [/*#__PURE__*/


                  _jsxs("div", { className: "text-center mb-6 p-6 rounded-xl bg-muted/50 border border-border", children: [/*#__PURE__*/
                    _jsx("p", { className: "text-sm text-muted-foreground mb-2", children: "Your BMI" }), /*#__PURE__*/
                    _jsx("p", { className: `font-display text-6xl ${result.color}`, children:
                      result.value.toFixed(1) }
                    ), /*#__PURE__*/
                    _jsx("p", { className: `text-lg font-semibold capitalize mt-2 ${result.color}`, children:
                      result.category }
                    )] }
                  ), /*#__PURE__*/


                  _jsx("div", { className: "mb-4", children: /*#__PURE__*/
                    _jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children:
                      result.recommendation }
                    ) }
                  ), /*#__PURE__*/


                  _jsxs("div", { className: "space-y-3", children: [/*#__PURE__*/
                    _jsx("p", { className: "text-sm font-medium", children: "Our Recommendations:" }),
                    result.tips.map((tip, index) => /*#__PURE__*/
                    _jsxs("div", { className: "flex items-start gap-2", children: [/*#__PURE__*/
                      _jsx(CheckCircle, { className: "w-4 h-4 text-primary mt-0.5 shrink-0" }), /*#__PURE__*/
                      _jsx("p", { className: "text-sm text-muted-foreground", children: tip })] }, index
                    )
                    )] }
                  )] }
                ) : /*#__PURE__*/

                _jsxs("div", { className: "flex-1 flex flex-col items-center justify-center text-center p-6 rounded-xl bg-muted/30 border border-dashed border-border", children: [/*#__PURE__*/
                  _jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4", children: /*#__PURE__*/
                    _jsx(Scale, { className: "w-8 h-8 text-primary" }) }
                  ), /*#__PURE__*/
                  _jsx("p", { className: "text-muted-foreground", children: "Enter your height and weight to calculate your BMI and get personalized recommendations." }

                  )] }
                ) }

              )] }
            ), /*#__PURE__*/


            _jsxs("div", { className: "mt-8 pt-8 border-t border-border", children: [/*#__PURE__*/
              _jsx("p", { className: "text-sm text-muted-foreground mb-4 text-center", children: "BMI Categories" }), /*#__PURE__*/
              _jsxs("div", { className: "flex flex-wrap justify-center gap-4 text-sm", children: [/*#__PURE__*/
                _jsxs("div", { className: "flex items-center gap-2", children: [/*#__PURE__*/
                  _jsx("div", { className: "w-3 h-3 rounded-full bg-blue-400" }), /*#__PURE__*/
                  _jsx("span", { children: "Underweight (<18.5)" })] }
                ), /*#__PURE__*/
                _jsxs("div", { className: "flex items-center gap-2", children: [/*#__PURE__*/
                  _jsx("div", { className: "w-3 h-3 rounded-full bg-green-400" }), /*#__PURE__*/
                  _jsx("span", { children: "Normal (18.5-24.9)" })] }
                ), /*#__PURE__*/
                _jsxs("div", { className: "flex items-center gap-2", children: [/*#__PURE__*/
                  _jsx("div", { className: "w-3 h-3 rounded-full bg-yellow-400" }), /*#__PURE__*/
                  _jsx("span", { children: "Overweight (25-29.9)" })] }
                ), /*#__PURE__*/
                _jsxs("div", { className: "flex items-center gap-2", children: [/*#__PURE__*/
                  _jsx("div", { className: "w-3 h-3 rounded-full bg-primary" }), /*#__PURE__*/
                  _jsx("span", { children: "Obese (\u226530)" })] }
                )] }
              )] }
            )] }
          ) }
        )] }
      )] }
    ));

};

export default BMICalculator;