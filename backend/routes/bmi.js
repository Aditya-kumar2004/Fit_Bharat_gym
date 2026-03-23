const express = require("express");
const router = express.Router();

// ─── BMI Calculator Logic ─────────────────────────────────────
const getBMIResult = (bmi) => {
  if (bmi < 18.5) {
    return {
      bmi: parseFloat(bmi.toFixed(1)),
      category: "Underweight",
      color: "blue",
      recommendation: "You're underweight. Focus on building muscle mass with proper nutrition.",
      tips: [
        "Increase caloric intake with nutrient-dense foods",
        "Focus on strength training to build muscle",
        "Consult our nutritionist for a personalized meal plan",
      ],
    };
  } else if (bmi < 25) {
    return {
      bmi: parseFloat(bmi.toFixed(1)),
      category: "Normal",
      color: "green",
      recommendation: "Great job! You're at a healthy weight. Keep maintaining your fitness routine.",
      tips: [
        "Continue your balanced diet and exercise routine",
        "Mix cardio with strength training for optimal health",
        "Stay consistent with your fitness goals",
      ],
    };
  } else if (bmi < 30) {
    return {
      bmi: parseFloat(bmi.toFixed(1)),
      category: "Overweight",
      color: "yellow",
      recommendation: "A structured fitness plan can help you reach your ideal weight.",
      tips: [
        "Start with 30 minutes of cardio daily",
        "Reduce processed foods and sugary drinks",
        "Join our weight loss program for guided support",
      ],
    };
  } else {
    return {
      bmi: parseFloat(bmi.toFixed(1)),
      category: "Obese",
      color: "red",
      recommendation: "Your health is our priority. Let our experts create a safe, effective plan for you.",
      tips: [
        "Begin with low-impact exercises like walking",
        "Work with our certified trainers for personalized guidance",
        "Focus on sustainable lifestyle changes",
      ],
    };
  }
};

// ─── POST /api/bmi ────────────────────────────────────────────
router.post("/", (req, res) => {
  const { height, weight } = req.body;

  const heightNum = parseFloat(height);
  const weightNum = parseFloat(weight);

  // Validate
  if (isNaN(heightNum) || heightNum < 50 || heightNum > 300) {
    return res.status(400).json({ success: false, message: "Height must be between 50 and 300 cm" });
  }
  if (isNaN(weightNum) || weightNum < 10 || weightNum > 500) {
    return res.status(400).json({ success: false, message: "Weight must be between 10 and 500 kg" });
  }

  // Calculate BMI: weight (kg) / (height in m)^2
  const heightInMeters = heightNum / 100;
  const bmi = weightNum / (heightInMeters * heightInMeters);
  const result = getBMIResult(bmi);

  return res.status(200).json({ success: true, data: result });
});

module.exports = router;
