<div align="center">
  <img src="fit-bharat-elevate/public/readme_banner.png" alt="Fit Bharat Banner" width="100%" style="border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">

  # 🏋️ Fit Bharat Gym — Full Stack Fitness Ecosystem

  [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
  [![Nodemailer](https://img.shields.io/badge/Nodemailer-007ACC?style=for-the-badge&logo=gmail&logoColor=white)](https://nodemailer.com/)
  [![MIT License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

  **State-of-the-Art Fitness Excellence in Ranchi. Full stack transformation ecosystem with instant enquiry CRM and professional health diagnostics.**
</div>

---

## 🚀 Overview

**Fit Bharat Gym** is a comprehensive professional fitness ecosystem designed to bridge the gap between premium athletes and world-class training facilities. Built with a high-performance minimalist design, the platform offers real-time lead management, automated premium communications, and professional santé screening.

---

## 💡 Key Features

*   ⚡ **Instant Response Engine:** High-performance, non-blocking enquiry system with background fire-and-forget email delivery.
*   📧 **Premium CRM Communication:** Stunning dark-themed HTML email templates for customers and a functional dashboard for the owner.
*   📐 **Precise Health Tools:** Professional BMI calculator with health categorizations and customized fitness recommendations.
*   🎨 **Wow-Factor UI/UX:** Responsive glassmorphic layout with Framer Motion animations, theme switching, and confetti celebratory feedback.
*   🗺️ **Interactive Maps:** Real-time location pinpointing for Ranchi's premier gym location.

---

## 🛠️ Technology Stack

| Architecture | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind CSS, Framer Motion, Lucide Icons, canvas-confetti |
| **Backend** | Node.js, Express, Nodemailer, Gmail SMTP Integration, Dotenv |
| **Design** | Modern Glassmorphism, Premium Dark UI/UX, Customized Brand Identity |
| **Data Safety** | Environment Variable Protection, CORS policy protection |

---

## 📂 Project Structure

```bash
📦 fit-bharat-gym
 ┣ 📂 backend           # Server-side API & SMTP Logic
 ┃ ┣ 📂 routes          # API endpoints (Contact, BMI)
 ┃ ┣ 📜 server.js       # Main API entry point
 ┃ ┗ 📜 .env            # Private environment secrets
 ┣ 📂 fit-bharat-elevate # Client-side Application (React)
 ┃ ┣ 📂 src             # Source implementation
 ┃ ┃ ┣ 📂 components    # Branded UI components
 ┃ ┃ ┗ 📂 assets        # Branded media & static assets
 ┃ ┗ 📜 index.html      # SPA main shell
 ┗ 📜 README.md         # Documentation
```

---

## 🔧 Installation & Setup

### 1️⃣ Repository Setup
```bash
git clone https://github.com/adityakuma-r/fit-bharat-gym.git
cd fit-bharat-gym
```

### 2️⃣ Backend Configuration
```bash
cd backend
npm install
# Create .env and configure EMAIL_USER, EMAIL_PASS, RECEIVER_EMAIL
npm run dev
```

### 3️⃣ Frontend Configuration
```bash
cd fit-bharat-elevate
npm install
npm run dev
```

---

## 🚀 Deployment on Vercel

This project is already **Vercel-ready** with a unified `vercel.json` configuration at the root. Follow these steps to deploy both frontend and backend to a single URL:

### 1. Push to GitHub
1. Create a new repository on GitHub.
2. Initialize and push your project:
   ```bash
   git add .
   git commit -m "fit-bharat-v1: vercel deployment ready"
   git push origin main
   ```

### 2. Connect to Vercel
1. Go to [Vercel](https://vercel.com) and click **"Add New Project"**.
2. Select your GitHub repository.
3. Vercel will auto-detect the monorepo structure.

### 3. Configure Environment Variables
You MUST add these in Vercel **Settings > Environment Variables**:

| Variable | Value | Description |
| :--- | :--- | :--- |
| `EMAIL_USER` | `your-email@gmail.com` | Your Gmail address |
| `EMAIL_PASS` | `your-app-password` | Your Gmail App Password |
| `RECEIVER_EMAIL` | `your-email@gmail.com` | Where you receive enquiries |
| `NODE_ENV` | `production` | Enables production mode |

---

## 🧘 About Fit Bharat Gym

Located in **Ranchi, Jharkhand**, Fit Bharat Gym is dedicated to providing 24/7 world-class fitness services.

*   📍 **Location:** Main Road, Ranchi, Jharkhand 834001
*   📞 **Emergency Helpline:** +91 98765 43210
*   🌟 **Mission:** Providing premium fitness care with high-performance guidance.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a **Pull Request**.

---

## 📜 License

Released under the [MIT License](https://opensource.org/licenses/MIT).

<div align="center">
  <p>Dedicatedly developed with ❤️ by <strong>Aditya Kumar</strong></p>
</div>
