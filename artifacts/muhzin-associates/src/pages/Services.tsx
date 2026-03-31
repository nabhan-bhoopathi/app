import { motion } from "framer-motion";
import { ServiceCard } from "@/components/ServiceCard";
import { Building2, Globe, Scale, Briefcase, Home, Lightbulb } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Corporate Services",
      description: "End-to-end company formation, restructuring, and corporate governance. We ensure your business is built on a solid, compliant foundation ready for scale.",
      Icon: Building2
    },
    {
      title: "Foreign & Global Services",
      description: "Strategic entry into international markets. We handle jurisdictional analysis, cross-border compliance, licensing, and local partnership facilitation.",
      Icon: Globe
    },
    {
      title: "Legal Services",
      description: "Rigorous legal frameworks to protect your interests. From complex contract negotiations to dispute resolution and intellectual property protection.",
      Icon: Scale
    },
    {
      title: "Project Management",
      description: "Elite oversight of your critical initiatives. We align resources, manage risks, and ensure timely, on-budget delivery of complex corporate projects.",
      Icon: Briefcase
    },
    {
      title: "Property & Real Estate Brokerage",
      description: "Exclusive access to premium commercial and residential real estate globally. We facilitate acquisitions, leasing, and portfolio management.",
      Icon: Home
    },
    {
      title: "Startup Advice & Trading",
      description: "Strategic guidance for emerging enterprises. We assist with capitalization strategies, market positioning, and setting up international trading operations.",
      Icon: Lightbulb
    }
  ];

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
            <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Comprehensive, world-class consulting solutions designed to secure your competitive advantage and accelerate global growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 relative">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard 
                key={service.title}
                title={service.title}
                description={service.description}
                Icon={service.Icon}
                delay={index * 0.1}
                href={`/services#${service.title.toLowerCase().replace(/\s+/g, '-')}`}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}