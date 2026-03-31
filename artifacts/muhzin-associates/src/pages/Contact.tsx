import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, MessageCircle, ArrowRight, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = "service_r5eac52";
const EMAILJS_TEMPLATE_ID = "template_0aeqsvz";
const EMAILJS_PUBLIC_KEY = "HZXH9VQtjAkuJLJRQ";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  service: "",
  date: "",
  time: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form, EMAILJS_PUBLIC_KEY);
      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      console.error(err);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <section className="pt-32 pb-20 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background" />
        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <p className="text-primary text-sm font-medium uppercase tracking-widest mb-4">Contact</p>
            <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Let's map your<br /><span className="text-primary">next move.</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Book a consultation and we'll respond with a clear plan — scope, timeline, and next steps.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-10"
            >
              <div>
                <h3 className="font-serif text-3xl font-bold mb-8">Office Address</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-lg mb-1">Address</h4>
                      <p className="text-muted-foreground leading-relaxed">
                        Wayanad Rd, Kunnamangalam,<br />
                        Kerala 683571
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                      <MessageCircle className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-lg mb-1">WhatsApp Enquiry</h4>
                      <a
                        href="tel:+919846555556"
                        data-testid="link-whatsapp-india"
                        className="text-muted-foreground hover:text-primary transition-colors block"
                      >
                        098465 55556
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#25D366]/10 rounded-full flex items-center justify-center shrink-0">
                      <MessageCircle className="w-6 h-6 text-[#25D366]" />
                    </div>
                    <div>
                      <h4 className="font-medium text-lg mb-1">WhatsApp (UAE)</h4>
                      <a
                        href="https://wa.me/971555449285"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="link-whatsapp-uae"
                        className="text-muted-foreground hover:text-primary transition-colors block"
                      >
                        +971 55 544 9285
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-lg mb-1">Email</h4>
                      <a
                        href="mailto:info@muhzinassociates.com"
                        data-testid="link-email"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        info@muhzinassociates.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Prefer WhatsApp callout */}
              <a
                href="https://wa.me/971555449285"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-whatsapp-callout"
                className="flex items-center gap-4 p-6 rounded-2xl border border-[#25D366]/30 bg-[#25D366]/5 hover:bg-[#25D366]/10 transition-colors group"
              >
                <div className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Prefer WhatsApp?</p>
                  <p className="text-[#25D366] font-semibold">+971 55 544 9285</p>
                </div>
              </a>

              {/* Google Map */}
              <div className="rounded-3xl border border-border overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.324787079437!2d75.87978927587278!3d11.310954449105202!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba65d02af7ca547%3A0xafbccd343ef5ecb!2sMuhzin%20Associates!5e0!3m2!1sen!2sin!4v1774941815281!5m2!1sen!2sin"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Muhzin Associates Office Location"
                  data-testid="google-map"
                />
              </div>
            </motion.div>

            {/* Booking Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-card border border-border p-8 md:p-12 rounded-3xl shadow-xl"
            >
              {/* Success Screen */}
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center justify-center text-center py-12 gap-6"
                >
                  <div className="w-20 h-20 rounded-full bg-green-500/10 border-2 border-green-500/30 flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-serif text-3xl font-bold mb-3">Booking Confirmed!</h3>
                    <p className="text-muted-foreground leading-relaxed max-w-sm">
                      Thank you for reaching out. We've received your consultation request and will confirm your appointment within <span className="text-foreground font-medium">24 hours</span>.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20 text-sm text-muted-foreground w-full max-w-sm">
                    For urgent matters, reach us on WhatsApp:<br />
                    <a href="https://wa.me/971555449285" className="text-primary font-semibold hover:underline">+971 55 544 9285</a>
                  </div>
                  <button
                    onClick={() => setStatus("idle")}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors underline underline-offset-4"
                  >
                    Submit another request
                  </button>
                </motion.div>
              ) : (
                <>
                  <h3 className="font-serif text-3xl font-bold mb-2">Book a Consultation</h3>
                  <p className="text-muted-foreground text-sm mb-8">Fill in the details and we'll confirm your slot.</p>

                  {status === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 mb-6 text-sm"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      <span>Failed to send. Please try WhatsApp: +971 55 544 9285</span>
                    </motion.div>
                  )}

              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Full Name *</label>
                    <Input
                      name="name"
                      data-testid="input-name"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="bg-background border-border h-12 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Email *</label>
                    <Input
                      name="email"
                      type="email"
                      data-testid="input-email"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="bg-background border-border h-12 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Phone Number *</label>
                  <Input
                    name="phone"
                    data-testid="input-phone"
                    placeholder="+91 or +971"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className="bg-background border-border h-12 rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Service *</label>
                  <select
                    name="service"
                    data-testid="select-service"
                    value={form.service}
                    onChange={handleChange}
                    required
                    className="flex h-12 w-full items-center justify-between rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                  >
                    <option value="">Select a service</option>
                    <option value="Corporate Services">Corporate Services</option>
                    <option value="Foreign & Global Services">Foreign &amp; Global Services</option>
                    <option value="Legal Services">Legal Services</option>
                    <option value="Project Management">Project Management</option>
                    <option value="Real Estate & Brokerage">Real Estate &amp; Brokerage</option>
                    <option value="Startup Advice & Trading">Startup Advice &amp; Trading</option>
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Preferred Date *</label>
                    <Input
                      name="date"
                      type="date"
                      data-testid="input-date"
                      value={form.date}
                      onChange={handleChange}
                      required
                      min={new Date().toISOString().split("T")[0]}
                      className="bg-background border-border h-12 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Preferred Time *</label>
                    <Input
                      name="time"
                      type="time"
                      data-testid="input-time"
                      value={form.time}
                      onChange={handleChange}
                      required
                      className="bg-background border-border h-12 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Additional Notes</label>
                  <Textarea
                    name="message"
                    data-testid="input-message"
                    placeholder="Tell us what you're trying to achieve, your timeline, or any specific concerns."
                    value={form.message}
                    onChange={handleChange}
                    className="min-h-[120px] bg-background border-border rounded-xl resize-none"
                  />
                </div>

                <p className="text-xs text-muted-foreground">
                  By submitting, you agree to be contacted about your inquiry. We respond within 24 hours.
                </p>

                <Button
                  data-testid="button-submit-contact"
                  type="submit"
                  disabled={loading}
                  className="w-full h-14 bg-gradient-to-r from-primary to-[#E5C870] hover:from-primary/90 hover:to-primary text-primary-foreground rounded-xl text-lg font-medium shadow-lg hover:shadow-primary/20 transition-all hover:scale-[1.02] disabled:opacity-70 disabled:scale-100"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" />
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Book Consultation
                      <ArrowRight className="w-5 h-5" />
                    </span>
                  )}
                </Button>
              </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
