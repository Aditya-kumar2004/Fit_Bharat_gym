import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import confetti from "canvas-confetti";
import {
  Send, User, Mail, Phone, MessageSquare,
  CheckCircle, Loader2, X, Sparkles, Star, Dumbbell
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

// ─── Confetti Burst ────────────────────────────────────────────────────────
const fireConfetti = () => {
  const count = 200;
  const defaults = { startVelocity: 30, spread: 360, ticks: 80, zIndex: 9999 };

  const fire = (particleRatio, opts) => {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio),
    });
  };

  // Gym-themed colors: red, white, gold
  const colors = ["#E63946", "#ffffff", "#FFD700", "#ff6b6b", "#ff3333"];

  // Left burst
  fire(0.35, { origin: { x: 0.1, y: 0.6 }, colors });
  // Right burst
  fire(0.35, { origin: { x: 0.9, y: 0.6 }, colors });
  // Center top burst
  fire(0.5, { origin: { x: 0.5, y: 0.3 }, scalar: 1.2, colors });

  // Delayed follow-up sprinkles
  setTimeout(() => {
    confetti({ particleCount: 80, angle: 60, spread: 70, origin: { x: 0 }, colors, zIndex: 9999 });
    confetti({ particleCount: 80, angle: 120, spread: 70, origin: { x: 1 }, colors, zIndex: 9999 });
  }, 300);

  setTimeout(() => {
    confetti({ particleCount: 50, spread: 100, origin: { x: 0.5, y: 0.5 }, colors, zIndex: 9999, scalar: 0.8 });
  }, 600);
};

const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().regex(/^[+]?[\d\s\-(]{10,20}$/, "Please enter a valid phone number"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000),
});

// ─── Premium Success Modal ─────────────────────────────────────────────────
const SuccessModal = ({ name, onClose }) => (
  <AnimatePresence>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backdropFilter: "blur(12px)", background: "rgba(0,0,0,0.7)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: 40 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md"
      >
        {/* Glow effect behind card */}
        <div className="absolute -inset-1 bg-gradient-to-r from-primary via-red-400 to-primary rounded-3xl blur-xl opacity-40" />

        {/* Card */}
        <div className="relative bg-card border border-primary/20 rounded-3xl overflow-hidden shadow-2xl">

          {/* Top red stripe */}
          <div className="h-1 w-full bg-gradient-to-r from-primary via-red-400 to-primary" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted/50 hover:bg-muted flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="p-8 text-center">
            {/* Animated check icon */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="relative w-24 h-24 mx-auto mb-6"
            >
              <div className="absolute inset-0 rounded-full bg-green-500/20 animate-ping" />
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg shadow-green-500/30">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <p className="text-sm uppercase tracking-[0.3em] text-primary font-medium mb-2">
                Message Received
              </p>
              <h2 className="font-display text-4xl tracking-wide mb-1">
                THANK YOU,
              </h2>
              <h2 className="font-display text-4xl tracking-wide text-primary mb-4">
                {name.toUpperCase()}!
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Your enquiry has been sent to our team. We'll reach out within{" "}
                <span className="text-foreground font-semibold">24 hours</span> to
                kickstart your fitness journey.
              </p>
            </motion.div>

            {/* Info Cards */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-3 gap-3 mb-6"
            >
              {[
                { icon: Star, label: "4.9 Rating", sub: "Google" },
                { icon: Dumbbell, label: "Expert", sub: "Trainers" },
                { icon: Sparkles, label: "Free", sub: "Trial" },
              ].map((item, i) => (
                <div key={i} className="p-3 rounded-xl bg-muted/50 border border-border">
                  <item.icon className="w-5 h-5 text-primary mx-auto mb-1" />
                  <p className="text-xs font-semibold">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.sub}</p>
                </div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-3"
            >
              <a href="tel:+919876543210" className="block">
                <Button variant="hero" className="w-full">
                  <Phone className="w-4 h-4" />
                  Call Us Now — +91 98765 43210
                </Button>
              </a>
              <button
                onClick={onClose}
                className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
              >
                Close
              </button>
            </motion.div>
          </div>

          {/* Bottom branding */}
          <div className="px-8 pb-5 text-center">
            <p className="text-xs text-muted-foreground">
              🏋️ <span className="font-display tracking-wider">FIT <span className="text-primary">BHARAT</span></span> — Ranchi's Premier Fitness Center
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  </AnimatePresence>
);

// ─── Contact Form ──────────────────────────────────────────────────────────
const ContactForm = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();

  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const validation = contactFormSchema.safeParse(formData);
    if (!validation.success) {
      const fieldErrors = {};
      validation.error.errors.forEach((err) => {
        fieldErrors[err.path[0]] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          toast({
            title: "Something went wrong!",
            description: data.message || "Please try again later.",
            variant: "destructive",
          });
        }
        setIsSubmitting(false);
        return;
      }

      setSubmittedName(formData.name);
      setFormData({ name: "", email: "", phone: "", message: "" });
      setIsSubmitting(false);
      setShowSuccessModal(true);
      fireConfetti();

    } catch (error) {
      console.error("Contact form error:", error);
      setIsSubmitting(false);
      toast({
        title: "Connection Error",
        description: "Could not reach the server. Make sure the backend is running.",
        variant: "destructive",
      });
    }
  };

  return (
    <>
      {/* Success Modal */}
      {showSuccessModal && (
        <SuccessModal
          name={submittedName}
          onClose={() => setShowSuccessModal(false)}
        />
      )}

      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">

            {/* Left — Form */}
            <motion.div
              ref={ref}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <p className="section-subtitle mb-4">Get In Touch</p>
              <h2 className="section-title mb-6">
                SEND US A <span className="text-primary">MESSAGE</span>
              </h2>
              <p className="text-muted-foreground mb-8">
                Have questions about our programs or membership? Fill out the form and our team will get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-2">
                    <User className="w-4 h-4 text-primary" /> Full Name
                  </label>
                  <input
                    type="text" name="name" value={formData.name} onChange={handleChange}
                    placeholder="Enter your full name" disabled={isSubmitting}
                    className={`w-full h-12 px-4 rounded-lg bg-card border ${errors.name ? "border-destructive" : "border-border"} focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all`}
                  />
                  {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-2">
                    <Mail className="w-4 h-4 text-primary" /> Email Address
                  </label>
                  <input
                    type="email" name="email" value={formData.email} onChange={handleChange}
                    placeholder="Enter your email address" disabled={isSubmitting}
                    className={`w-full h-12 px-4 rounded-lg bg-card border ${errors.email ? "border-destructive" : "border-border"} focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all`}
                  />
                  {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-2">
                    <Phone className="w-4 h-4 text-primary" /> Phone Number
                  </label>
                  <input
                    type="tel" name="phone" value={formData.phone} onChange={handleChange}
                    placeholder="+91 98765 43210" disabled={isSubmitting}
                    className={`w-full h-12 px-4 rounded-lg bg-card border ${errors.phone ? "border-destructive" : "border-border"} focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all`}
                  />
                  {errors.phone && <p className="text-destructive text-sm mt-1">{errors.phone}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium mb-2">
                    <MessageSquare className="w-4 h-4 text-primary" /> Your Message
                  </label>
                  <textarea
                    name="message" value={formData.message} onChange={handleChange}
                    placeholder="Tell us about your fitness goals or any questions..." rows={5}
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3 rounded-lg bg-card border ${errors.message ? "border-destructive" : "border-border"} focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none`}
                  />
                  {errors.message && <p className="text-destructive text-sm mt-1">{errors.message}</p>}
                </div>

                <Button type="submit" variant="hero" size="xl" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Sending...</>
                  ) : (
                    <>Send Message <Send className="w-5 h-5" /></>
                  )}
                </Button>
              </form>
            </motion.div>

            {/* Right — Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="gym-card p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <CheckCircle className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-display text-xl tracking-wide mb-2">Quick Response</h4>
                    <p className="text-muted-foreground text-sm">Our team responds to all inquiries within 24 hours. For urgent matters, call us directly.</p>
                  </div>
                </div>
              </div>

              <div className="gym-card p-6">
                <h4 className="font-display text-xl tracking-wide mb-4">What Happens Next?</h4>
                <div className="space-y-4">
                  {[
                    { step: "1", title: "We Review", desc: "Our team reviews your inquiry" },
                    { step: "2", title: "We Call", desc: "A trainer contacts you to discuss goals" },
                    { step: "3", title: "Free Trial", desc: "Book your complimentary gym session" },
                  ].map((item) => (
                    <div key={item.step} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-display text-lg shrink-0">
                        {item.step}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{item.title}</p>
                        <p className="text-muted-foreground text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="gym-card p-6 bg-primary/5 border-primary/20">
                <h4 className="font-display text-xl tracking-wide mb-4">Prefer to Talk?</h4>
                <p className="text-muted-foreground text-sm mb-4">Call us directly for immediate assistance with memberships or questions.</p>
                <a href="tel:+919876543210">
                  <Button variant="hero" className="w-full">
                    <Phone className="w-4 h-4" /> +91 98765 43210
                  </Button>
                </a>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
};

export default ContactForm;