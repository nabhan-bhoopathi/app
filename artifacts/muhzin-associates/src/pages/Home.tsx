import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/ServiceCard";
import { Building2, Globe, Scale, ShieldCheck, ArrowRight, Search, PenTool, Zap, MessageCircle } from "lucide-react";

const steps = [
  {
    number: "01",
    label: "Diagnose",
    description: "Clarify goals, constraints, and hidden risks."
  },
  {
    number: "02",
    label: "Design",
    description: "A plan with decision points and timelines."
  },
  {
    number: "03",
    label: "Execute",
    description: "Move with confidence, compliance, and accountability."
  }
];

const testimonials = [
  {
    step: "Schedule a Consultation",
    tag: "Consultation",
    description: "Share your goals, and we'll map out your hurdles with crystal-clear insights."
  },
  {
    step: "Execute with Expertise",
    tag: "Delivery",
    description: "Tailored services with secure, scalable execution — so every step stays accountable."
  },
  {
    step: "Grow &amp; Thrive",
    tag: "Ongoing support",
    description: "Regular updates and guidance to avoid pitfalls and keep momentum strong."
  }
];

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />

        <div className="container px-4 md:px-6 relative z-10 mx-auto text-center mt-10 md:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 backdrop-blur border border-border text-sm text-muted-foreground mb-8"
          >
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span>Trusted guidance since 2002 &bull; UAE &amp; Global</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground max-w-5xl mx-auto leading-[1.1] mb-8"
          >
            Premium corporate advisory for leaders who demand <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#E5C870]">clarity.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            We help entrepreneurs, investors, and corporations make high-stakes decisions with confidence — through structured advice, risk-aware execution, and a calm, results-first approach.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              size="lg"
              data-testid="button-book-consultation"
              className="w-full sm:w-auto h-14 px-8 bg-gradient-to-r from-primary to-[#E5C870] hover:from-primary/90 hover:to-primary text-primary-foreground rounded-2xl text-lg font-medium shadow-[0_0_40px_-10px_rgba(201,168,76,0.5)] transition-all hover:scale-105"
              asChild
            >
              <Link href="/contact">Book a consultation <ArrowRight className="ml-2 w-5 h-5" /></Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              data-testid="button-explore-services"
              className="w-full sm:w-auto h-14 px-8 rounded-2xl text-lg font-medium border-border hover:bg-secondary/50 transition-all hover:text-primary"
              asChild
            >
              <Link href="/services">Explore services</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-card border-y border-border relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <div className="grid grid-cols-3 gap-8 md:gap-16 text-center">
            <div className="flex flex-col items-center">
              <span className="font-serif text-4xl md:text-5xl font-bold text-primary mb-2">2002</span>
              <span className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-wider">Established</span>
            </div>
            <div className="flex flex-col items-center border-x border-border/50 px-4">
              <span className="font-serif text-4xl md:text-5xl font-bold text-primary mb-2">Multi&#8209;sector</span>
              <span className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-wider">Advisory coverage</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-serif text-4xl md:text-5xl font-bold text-primary mb-2">Fast</span>
              <span className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-wider">Clear next steps</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-32 relative">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl bg-secondary overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-card to-background flex items-center justify-center">
                  <div className="w-full h-full opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '32px 32px' }} />
                  <Building2 className="w-32 h-32 text-primary/20 absolute" />
                </div>
                <div className="absolute inset-4 border border-primary/20 rounded-2xl z-10" />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-card border border-border p-8 rounded-2xl shadow-xl max-w-xs">
                <p className="font-serif text-2xl font-bold text-foreground mb-2">Established 2002</p>
                <p className="text-sm text-muted-foreground">Two decades of unyielding commitment to global business excellence.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-primary text-sm font-medium uppercase tracking-widest mb-4">About Muhzin Associates</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Trusted, discreet, and outcomes-focused.</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We help clients navigate corporate setup, legal clarity, project delivery, arbitration support, real estate brokerage, and cross-border expansion.
              </p>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                Our work is structured, evidence-based, and designed to reduce noise — so you can make decisions faster.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="p-5 bg-card border border-border rounded-2xl">
                  <h4 className="font-serif text-lg font-bold text-primary mb-1">Integrity</h4>
                  <p className="text-sm text-muted-foreground">Clear advice, clean execution.</p>
                </div>
                <div className="p-5 bg-card border border-border rounded-2xl">
                  <h4 className="font-serif text-lg font-bold text-primary mb-1">Precision</h4>
                  <p className="text-sm text-muted-foreground">Prioritized next steps.</p>
                </div>
              </div>
              <Button
                variant="outline"
                size="lg"
                data-testid="button-learn-more"
                className="rounded-2xl h-14 px-8 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all group"
                asChild
              >
                <Link href="/about">
                  Read our story
                  <ArrowRight className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3 Steps Section */}
      <section className="py-32 bg-card border-y border-border relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <p className="text-primary text-sm font-medium uppercase tracking-widest mb-4">What we optimize</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold">In 3 steps</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                <div className="p-8 bg-background border border-border rounded-3xl hover:border-primary/40 transition-colors group h-full">
                  <span className="font-serif text-6xl font-bold text-primary/15 group-hover:text-primary/25 transition-colors block mb-4 leading-none">
                    {step.number}
                  </span>
                  <h3 className="font-serif text-2xl font-bold mb-3 text-foreground">{step.label}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-border z-10" />
                )}
              </motion.div>
            ))}
          </div>

          {/* WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-16"
          >
            <a
              href="https://wa.me/971555449285"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-whatsapp-steps"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-[#25D366]/40 bg-[#25D366]/5 text-foreground hover:bg-[#25D366]/10 transition-colors text-sm"
            >
              <MessageCircle className="w-5 h-5 text-[#25D366]" />
              Prefer WhatsApp? <span className="text-[#25D366] font-semibold">+971 55 544 9285</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Services Grid Preview */}
      <section className="py-32 relative">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <p className="text-primary text-sm font-medium uppercase tracking-widest mb-4">Services</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">High-impact services,<br />delivered with rigor.</h2>
            <p className="text-lg text-muted-foreground">
              Each engagement is scoped, measurable, and aligned to your timeline.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              title="Corporate Services"
              description="Setup, structuring, governance, and operational readiness. Company setup and compliance at every stage."
              Icon={Building2}
              delay={0}
            />
            <ServiceCard
              title="Global Expansion"
              description="Expansion strategy, cross-border support, and execution playbooks. Market entry and risk mapping."
              Icon={Globe}
              delay={0.1}
            />
            <ServiceCard
              title="Legal Services"
              description="Legal opinions, documentation guidance, and dispute support including arbitration."
              Icon={Scale}
              delay={0.2}
            />
          </div>

          <div className="mt-16 text-center">
            <Button
              data-testid="button-view-all-services"
              className="rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground text-foreground px-8 py-6 transition-all shadow-sm group"
              asChild
            >
              <Link href="/services">
                View all services
                <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials / How it works section */}
      <section id="testimonials" className="py-32 bg-card border-y border-border relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <p className="text-primary text-sm font-medium uppercase tracking-widest mb-4">Testimonials</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Clear outcomes.<br />Calm execution.</h2>
            <p className="text-muted-foreground">
              A premium experience is built on trust, communication, and a plan that holds under pressure.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "Schedule a free consultation",
                tag: "Consultation",
                icon: Search,
                description: "Share your goals, and we'll map out your hurdles with crystal-clear insights."
              },
              {
                step: "Execute with Expertise",
                tag: "Delivery",
                icon: PenTool,
                description: "Tailored services with secure, scalable execution — so every step stays accountable."
              },
              {
                step: "Grow &amp; Thrive",
                tag: "Ongoing support",
                icon: Zap,
                description: "Regular updates and guidance to avoid pitfalls and keep momentum strong."
              }
            ].map((item, index) => (
              <motion.div
                key={item.tag}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="p-8 bg-background border border-border rounded-3xl hover:border-primary/40 transition-all hover:shadow-lg group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-primary mb-3 block">{item.tag}</span>
                <h3 className="font-serif text-xl font-bold mb-4 text-foreground" dangerouslySetInnerHTML={{ __html: item.step }} />
                <p className="text-muted-foreground leading-relaxed text-sm" dangerouslySetInnerHTML={{ __html: item.description }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="container px-4 md:px-6 mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto bg-card border border-border p-12 md:p-20 rounded-3xl shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <p className="text-primary text-sm font-medium uppercase tracking-widest mb-4 relative z-10">Need a plan within 48 hours?</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 relative z-10">Build Your Future<br />With Confidence</h2>
            <p className="text-xl text-muted-foreground mb-10 relative z-10 max-w-2xl mx-auto">
              Partner with Muhzin Associates and secure the competitive advantage your enterprise demands.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
              <Button
                size="lg"
                data-testid="button-cta-hire"
                className="h-16 px-10 bg-gradient-to-r from-primary to-[#E5C870] hover:from-primary/90 hover:to-primary text-primary-foreground rounded-2xl text-xl font-medium shadow-xl hover:shadow-primary/20 transition-all hover:scale-105"
                asChild
              >
                <Link href="/contact">Request a proposal</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                data-testid="button-cta-consult"
                className="h-16 px-10 rounded-2xl text-xl border-border hover:border-primary/50 hover:text-primary transition-all"
                asChild
              >
                <Link href="/contact">Get consultation</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
