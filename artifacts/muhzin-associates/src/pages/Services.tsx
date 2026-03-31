import { motion } from "framer-motion";
import { Building2, Globe, Scale, Briefcase, Home, Lightbulb, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "Corporate Services",
    description: "Setup, structuring, governance, and operational readiness.",
    tags: ["Company setup", "Compliance"],
    Icon: Building2
  },
  {
    title: "Foreign & Global Services",
    description: "Expansion strategy, cross-border support, and execution playbooks.",
    tags: ["Market entry", "Risk mapping"],
    Icon: Globe
  },
  {
    title: "Legal Services",
    description: "Legal opinions, documentation guidance, and dispute support.",
    tags: ["Opinions", "Arbitration"],
    Icon: Scale
  },
  {
    title: "Project Management",
    description: "Structured delivery: scope, timeline, milestones, and reporting.",
    tags: ["Milestones", "Governance"],
    Icon: Briefcase
  },
  {
    title: "Real Estate & Brokerage",
    description: "Smart property moves with clear valuation and risk controls.",
    tags: ["Portfolio", "Due diligence"],
    Icon: Home
  },
  {
    title: "Startup Advice & Trading",
    description: "Founder support: positioning, execution, and growth decisions.",
    tags: ["Go-to-market", "Strategy"],
    Icon: Lightbulb
  }
];

export default function Services() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="pt-32 pb-20 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        <div className="container px-4 md:px-6 mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-primary text-sm font-medium uppercase tracking-widest mb-4">Services</p>
            <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight mb-6">
              High-impact services,<br />delivered with <span className="text-primary">rigor.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-8">
              Choose exactly what you need. Each engagement is scoped, measurable, and aligned to your timeline.
            </p>
            <Button
              data-testid="button-get-recommendations"
              variant="outline"
              className="rounded-xl border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
              asChild
            >
              <Link href="/contact">Get recommendations</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 relative">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-card border border-border rounded-3xl p-8 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <service.Icon className="w-7 h-7 text-primary" />
                </div>

                <h3 className="font-serif text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 text-sm text-primary font-medium hover:gap-2 transition-all"
                >
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
