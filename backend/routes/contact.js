const express = require("express");
const router = express.Router();
const nodemailer = require("nodemailer");

// ─── Validation Helper ────────────────────────────────────────
const validateContact = (data) => {
  const errors = {};
  const { name, email, phone, message } = data;

  if (!name || name.trim().length < 2)
    errors.name = "Name must be at least 2 characters";
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Please enter a valid email address";
  if (!phone || !/^[+]?[\d\s\-(]{10,20}$/.test(phone))
    errors.phone = "Please enter a valid phone number";
  if (!message || message.trim().length < 10)
    errors.message = "Message must be at least 10 characters";

  return errors;
};

// ─── POST /api/contact ────────────────────────────────────────
router.post("/", async (req, res) => {
  const { name, email, phone, message } = req.body;

  // Validate inputs
  const errors = validateContact({ name, email, phone, message });
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  // Log the submission
  console.log("📩 New Contact Form Submission:");
  console.log(`   Name   : ${name}`);
  console.log(`   Email  : ${email}`);
  console.log(`   Phone  : ${phone}`);
  console.log(`   Message: ${message}`);

  // ✅ Respond IMMEDIATELY — don't wait for email
  res.status(200).json({
    success: true,
    message: "Your message has been received. We'll get back to you within 24 hours!",
  });

  // ─── Send Email in Background (fire & forget) ──────────────
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    const nodemailer = require("nodemailer");
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email to gym owner — premium template
    transporter.sendMail({
      from: `"Fit Bharat Website 🏋️" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVER_EMAIL || process.env.EMAIL_USER,
      subject: `🔥 New Enquiry from ${name} — Fit Bharat Gym`,
      html: `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head><body style="margin:0;padding:0;background:#0a0a0a;font-family:'Segoe UI',Arial,sans-serif;"><div style="max-width:600px;margin:0 auto;background:#0a0a0a;">

<!-- Header -->
<div style="background:linear-gradient(135deg,#1a0000 0%,#E63946 50%,#1a0000 100%);padding:40px;text-align:center;">
  <div style="font-size:42px;margin-bottom:8px;">🔔</div>
  <div style="background:rgba(255,255,255,0.15);display:inline-block;padding:5px 18px;border-radius:30px;margin-bottom:14px;">
    <span style="color:#fff;font-size:11px;letter-spacing:4px;font-weight:600;text-transform:uppercase;">New Lead Alert</span>
  </div>
  <h1 style="color:#ffffff;font-size:28px;margin:0 0 6px 0;font-weight:800;letter-spacing:1px;">💪 New Gym Enquiry!</h1>
  <p style="color:rgba(255,255,255,0.75);font-size:14px;margin:0;">Someone wants to join Fit Bharat Gym. Contact them now!</p>
</div>

<!-- Lead Card -->
<div style="background:#161616;padding:36px;">

  <!-- Urgency Banner -->
  <div style="background:linear-gradient(135deg,#E63946,#c62a35);border-radius:10px;padding:14px 20px;margin-bottom:28px;text-align:center;">
    <p style="color:#fff;margin:0;font-size:14px;font-weight:700;">⚡ Respond within 1 hour to maximize conversion!</p>
  </div>

  <!-- Client Info -->
  <h2 style="color:#ffffff;font-size:15px;font-weight:700;margin:0 0 16px 0;letter-spacing:2px;text-transform:uppercase;">👤 Client Details</h2>

  <table style="width:100%;border-collapse:collapse;margin-bottom:28px;">
    <tr>
      <td style="padding:0 8px 10px 0;width:50%;vertical-align:top;">
        <div style="background:#1f1f1f;border:1px solid #2a2a2a;border-radius:10px;padding:16px;">
          <p style="color:#666;font-size:11px;margin:0 0 6px 0;letter-spacing:2px;text-transform:uppercase;">Full Name</p>
          <p style="color:#ffffff;font-size:17px;font-weight:700;margin:0;">${name}</p>
        </div>
      </td>
      <td style="padding:0 0 10px 8px;width:50%;vertical-align:top;">
        <div style="background:#1f1f1f;border:1px solid #2a2a2a;border-radius:10px;padding:16px;">
          <p style="color:#666;font-size:11px;margin:0 0 6px 0;letter-spacing:2px;text-transform:uppercase;">Phone</p>
          <p style="color:#E63946;font-size:17px;font-weight:700;margin:0;">${phone}</p>
        </div>
      </td>
    </tr>
    <tr>
      <td colspan="2" style="padding:0 0 10px 0;">
        <div style="background:#1f1f1f;border:1px solid #2a2a2a;border-radius:10px;padding:16px;">
          <p style="color:#666;font-size:11px;margin:0 0 6px 0;letter-spacing:2px;text-transform:uppercase;">Email Address</p>
          <p style="color:#60a5fa;font-size:15px;font-weight:600;margin:0;">${email}</p>
        </div>
      </td>
    </tr>
    <tr>
      <td colspan="2">
        <div style="background:#1f1f1f;border:1px solid #2a2a2a;border-left:3px solid #E63946;border-radius:0 10px 10px 0;padding:16px;">
          <p style="color:#666;font-size:11px;margin:0 0 6px 0;letter-spacing:2px;text-transform:uppercase;">Their Message</p>
          <p style="color:#e0e0e0;font-size:15px;line-height:1.7;margin:0;font-style:italic;">"${message}"</p>
        </div>
      </td>
    </tr>
  </table>

  <!-- Divider -->
  <div style="height:1px;background:linear-gradient(to right,transparent,#E63946,transparent);margin:0 0 28px 0;"></div>

  <!-- Quick Action Buttons -->
  <h2 style="color:#ffffff;font-size:15px;font-weight:700;margin:0 0 16px 0;letter-spacing:2px;text-transform:uppercase;">⚡ Quick Actions</h2>

  <table style="width:100%;border-collapse:collapse;margin-bottom:12px;">
    <tr>
      <td style="padding:0 6px 0 0;width:50%;">
        <a href="tel:${phone.replace(/\s/g,'')}" style="display:block;background:linear-gradient(135deg,#E63946,#c62a35);color:#ffffff;text-decoration:none;padding:14px;border-radius:10px;font-size:14px;font-weight:700;text-align:center;box-shadow:0 4px 15px rgba(230,57,70,0.3);">📞 Call ${name}</a>
      </td>
      <td style="padding:0 0 0 6px;width:50%;">
        <a href="mailto:${email}" style="display:block;background:#1f1f1f;border:1px solid #333;color:#60a5fa;text-decoration:none;padding:14px;border-radius:10px;font-size:14px;font-weight:700;text-align:center;">✉️ Reply via Email</a>
      </td>
    </tr>
  </table>

  <a href="https://wa.me/${phone.replace(/[^0-9]/g,'')}" style="display:block;background:linear-gradient(135deg,#25D366,#128C7E);color:#ffffff;text-decoration:none;padding:14px;border-radius:10px;font-size:14px;font-weight:700;text-align:center;margin-bottom:28px;box-shadow:0 4px 15px rgba(37,211,102,0.2);">💬 WhatsApp ${name}</a>

  <!-- Divider -->
  <div style="height:1px;background:linear-gradient(to right,transparent,#333,transparent);margin:0 0 28px 0;"></div>

  <!-- Tips -->
  <div style="background:#1a1000;border:1px solid #3a2a00;border-radius:10px;padding:16px;">
    <p style="color:#FFD700;font-size:13px;font-weight:700;margin:0 0 10px 0;">💡 Pro Tips to Convert This Lead:</p>
    <p style="color:#aaa;font-size:13px;margin:0 0 6px 0;">✅ Call within <strong style="color:#FFD700;">1 hour</strong> — leads convert 7x better when contacted fast</p>
    <p style="color:#aaa;font-size:13px;margin:0 0 6px 0;">✅ Offer a <strong style="color:#FFD700;">free trial session</strong> to get them in the door</p>
    <p style="color:#aaa;font-size:13px;margin:0;">✅ Ask about their <strong style="color:#FFD700;">fitness goals</strong> to recommend the right program</p>
  </div>
</div>

<!-- Footer -->
<div style="background:#0d0d0d;padding:20px 36px;text-align:center;border-top:1px solid #1a1a1a;">
  <p style="color:#E63946;font-size:16px;font-weight:800;margin:0 0 4px 0;letter-spacing:2px;">FIT BHARAT GYM</p>
  <p style="color:#444;font-size:11px;margin:0;">Main Road, Ranchi, Jharkhand 834001 • fitbharatgym.com</p>
  <p style="color:#333;font-size:10px;margin:8px 0 0 0;">This notification was generated automatically from your website contact form.</p>
</div>

</div></body></html>`,
    }).catch((err) => console.error("Owner email error:", err.message));

    // Auto-reply to customer — premium template
    transporter.sendMail({
      from: `"Fit Bharat Gym 💪" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Welcome to Fit Bharat, ${name}! Your Fitness Journey Starts Here 🔥`,
      html: `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head><body style="margin:0;padding:0;background:#0f0f0f;font-family:'Segoe UI',Arial,sans-serif;"><div style="max-width:600px;margin:0 auto;background:#0f0f0f;">
<div style="background:linear-gradient(135deg,#1a0000 0%,#E63946 50%,#1a0000 100%);padding:50px 40px;text-align:center;">
  <div style="font-size:48px;margin-bottom:8px;">💪</div>
  <div style="background:rgba(255,255,255,0.1);display:inline-block;padding:6px 20px;border-radius:30px;margin-bottom:16px;"><span style="color:#fff;font-size:11px;letter-spacing:4px;text-transform:uppercase;font-weight:600;">Fit Bharat Gym • Ranchi</span></div>
  <h1 style="color:#ffffff;font-size:34px;margin:0 0 8px 0;font-weight:800;letter-spacing:1px;line-height:1.2;">Welcome Aboard,<br><span style="color:#FFD700;">${name}!</span></h1>
  <p style="color:rgba(255,255,255,0.8);font-size:15px;margin:12px 0 0 0;line-height:1.6;">Your message has been received.<br>Your transformation journey is about to begin.</p>
</div>
<div style="background:#1a1a1a;padding:40px;">
  <p style="color:#e0e0e0;font-size:16px;line-height:1.8;margin:0 0 16px 0;">Dear <strong style="color:#E63946;">${name}</strong>,</p>
  <p style="color:#c0c0c0;font-size:15px;line-height:1.8;margin:0 0 16px 0;">Thank you for reaching out to <strong style="color:#ffffff;">Fit Bharat Gym</strong> — Ranchi's most trusted premium fitness destination. We are truly honoured by your interest and look forward to being a part of your fitness story.</p>
  <p style="color:#c0c0c0;font-size:15px;line-height:1.8;margin:0 0 32px 0;">Our dedicated team has received your enquiry and will personally get in touch with you within <strong style="color:#E63946;">24 hours</strong> to guide you through the best program suited for your goals.</p>
  <div style="height:1px;background:linear-gradient(to right,transparent,#E63946,transparent);margin:0 0 32px 0;"></div>
  <h2 style="color:#ffffff;font-size:16px;font-weight:700;margin:0 0 20px 0;letter-spacing:2px;text-transform:uppercase;">✨ What Happens Next?</h2>
  <div style="background:#242424;border-left:3px solid #E63946;border-radius:0 8px 8px 0;padding:16px 20px;margin-bottom:12px;"><p style="margin:0;color:#ffffff;font-size:14px;font-weight:700;">🔍 Step 1 — We Review Your Enquiry</p><p style="margin:6px 0 0 0;color:#888;font-size:13px;">Our team carefully reviews your message and identifies the perfect program for you.</p></div>
  <div style="background:#242424;border-left:3px solid #E63946;border-radius:0 8px 8px 0;padding:16px 20px;margin-bottom:12px;"><p style="margin:0;color:#ffffff;font-size:14px;font-weight:700;">📞 Step 2 — We Call You</p><p style="margin:6px 0 0 0;color:#888;font-size:13px;">A certified trainer personally reaches out to discuss your goals and answer questions.</p></div>
  <div style="background:#242424;border-left:3px solid #FFD700;border-radius:0 8px 8px 0;padding:16px 20px;margin-bottom:32px;"><p style="margin:0;color:#FFD700;font-size:14px;font-weight:700;">🎉 Step 3 — Your FREE Trial Session</p><p style="margin:6px 0 0 0;color:#888;font-size:13px;">Experience the Fit Bharat difference with a complimentary gym session — on us!</p></div>
  <div style="height:1px;background:linear-gradient(to right,transparent,#E63946,transparent);margin:0 0 32px 0;"></div>
  <h2 style="color:#ffffff;font-size:16px;font-weight:700;margin:0 0 20px 0;letter-spacing:2px;text-transform:uppercase;">🏆 Why Choose Fit Bharat?</h2>
  <table style="width:100%;border-collapse:collapse;margin-bottom:32px;">
    <tr>
      <td style="width:50%;padding:0 6px 12px 0;vertical-align:top;"><div style="background:#242424;border-radius:8px;padding:16px;text-align:center;"><div style="font-size:24px;margin-bottom:6px;">⭐</div><p style="color:#FFD700;font-size:20px;font-weight:800;margin:0;">4.9★</p><p style="color:#888;font-size:12px;margin:4px 0 0 0;">Google Rating</p></div></td>
      <td style="width:50%;padding:0 0 12px 6px;vertical-align:top;"><div style="background:#242424;border-radius:8px;padding:16px;text-align:center;"><div style="font-size:24px;margin-bottom:6px;">👥</div><p style="color:#E63946;font-size:20px;font-weight:800;margin:0;">500+</p><p style="color:#888;font-size:12px;margin:4px 0 0 0;">Happy Members</p></div></td>
    </tr>
    <tr>
      <td style="padding:0 6px 0 0;vertical-align:top;"><div style="background:#242424;border-radius:8px;padding:16px;text-align:center;"><div style="font-size:24px;margin-bottom:6px;">🏋️</div><p style="color:#E63946;font-size:20px;font-weight:800;margin:0;">10+</p><p style="color:#888;font-size:12px;margin:4px 0 0 0;">Expert Trainers</p></div></td>
      <td style="padding:0 0 0 6px;vertical-align:top;"><div style="background:#242424;border-radius:8px;padding:16px;text-align:center;"><div style="font-size:24px;margin-bottom:6px;">⏰</div><p style="color:#E63946;font-size:20px;font-weight:800;margin:0;">6AM–11PM</p><p style="color:#888;font-size:12px;margin:4px 0 0 0;">Open Daily</p></div></td>
    </tr>
  </table>
  <div style="text-align:center;margin-bottom:28px;">
    <a href="tel:+919876543210" style="display:inline-block;background:linear-gradient(135deg,#E63946,#c62a35);color:#ffffff;text-decoration:none;padding:16px 40px;border-radius:50px;font-size:16px;font-weight:700;letter-spacing:1px;box-shadow:0 4px 20px rgba(230,57,70,0.4);">📞 Call Us: +91 98765 43210</a>
  </div>
  <div style="text-align:center;">
    <p style="color:#555;font-size:13px;margin:0 0 10px 0;">Follow our fitness journey on Instagram</p>
    <a href="https://www.instagram.com/fit_bharat_gym/" style="display:inline-block;background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888);color:#fff;text-decoration:none;padding:10px 24px;border-radius:50px;font-size:13px;font-weight:600;">📸 @fit_bharat_gym</a>
  </div>
</div>
<div style="background:#111;padding:24px 40px;text-align:center;border-top:1px solid #222;">
  <p style="color:#E63946;font-size:18px;font-weight:800;margin:0 0 4px 0;letter-spacing:2px;">FIT BHARAT GYM</p>
  <p style="color:#555;font-size:12px;margin:0 0 8px 0;">Main Road, Ranchi, Jharkhand 834001</p>
  <p style="color:#444;font-size:11px;margin:0;">© 2025 Fit Bharat Gym. All rights reserved.<br><em style="color:#333;">This is an automated reply. Please do not reply to this email.</em></p>
</div>
</div></body></html>`,
    }).catch((err) => console.error("Customer email error:", err.message));
  }
});

module.exports = router;
