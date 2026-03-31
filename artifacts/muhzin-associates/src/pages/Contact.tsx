import { motion } from "framer-motion";
import { Mail, MapPin, Phone, ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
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
              Send a message and we'll respond with a clear plan — scope, timeline, and next steps.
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

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-card border border-border p-8 md:p-12 rounded-3xl shadow-xl"
            >
              <h3 className="font-serif text-3xl font-bold mb-8">Send a message</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Full name</label>
                  <Input
                    data-testid="input-name"
                    placeholder="Your name"
                    className="bg-background border-border h-12 rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Email</label>
                  <Input
                    data-testid="input-email"
                    type="email"
                    placeholder="you@company.com"
                    className="bg-background border-border h-12 rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Company</label>
                  <Input
                    data-testid="input-company"
                    placeholder="Company name"
                    className="bg-background border-border h-12 rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Service</label>
                  <select
                    data-testid="select-service"
                    className="flex h-12 w-full items-center justify-between rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                  >
                    <option value="">Select a service</option>
                    <option value="corporate">Corporate Services</option>
                    <option value="global">Foreign &amp; Global Services</option>
                    <option value="legal">Legal Services</option>
                    <option value="project">Project Management</option>
                    <option value="realestate">Real Estate &amp; Brokerage</option>
                    <option value="startup">Startup Advice &amp; Trading</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Message</label>
                  <Textarea
                    data-testid="input-message"
                    placeholder="Tell us what you're trying to achieve, and your timeline."
                    className="min-h-[140px] bg-background border-border rounded-xl resize-none"
                  />
                </div>

                <p className="text-xs text-muted-foreground">
                  By sending, you agree to be contacted about your inquiry.
                </p>

                <Button
                  data-testid="button-submit-contact"
                  type="submit"
                  className="w-full h-14 bg-gradient-to-r from-primary to-[#E5C870] hover:from-primary/90 hover:to-primary text-primary-foreground rounded-xl text-lg font-medium shadow-lg hover:shadow-primary/20 transition-all hover:scale-[1.02]"
                >
                  Send message
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
