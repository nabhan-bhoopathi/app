import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/ServiceCard";
import { Building2, Globe, Scale, Lightbulb, TrendingUp, ShieldCheck, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

function Counter({ end, suffix = "", duration = 2 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      
      // Easing out function
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    // Only start animating when component mounts
    requestAnimationFrame(animate);
  }, [end, duration]);

  return <span className="tabular-nums">{count}{suffix}</span>;
}

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Abstract background gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        
        {/* Grain overlay for texture */}
        <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />

        <div className="container px-4 md:px-6 relative z-10 mx-auto text-center mt-10 md:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 backdrop-blur border border-border text-sm text-muted-foreground mb-8"
          >
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span>Trusted Global Consultants Since 2002</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground max-w-5xl mx-auto leading-[1.1] mb-8"
          >
            Clarity, Growth, and <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#E5C870]">Victory</span> for Your Journey
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Elite international business consulting for entrepreneurs, investors, and corporations. We architect success through strategic insight and global expertise.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" className="w-full sm:w-auto h-14 px-8 bg-gradient-to-r from-primary to-[#E5C870] hover:from-primary/90 hover:to-primary text-primary-foreground rounded-2xl text-lg font-medium shadow-[0_0_40px_-10px_rgba(201,168,76,0.5)] transition-all hover:scale-105" asChild>
              <Link href="/contact">Schedule a Consultation <ArrowRight className="ml-2 w-5 h-5" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 rounded-2xl text-lg font-medium border-border hover:bg-secondary/50 transition-all hover:text-primary" asChild>
              <Link href="/services">Explore Services</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-card border-y border-border relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-border/50 text-center">
            <div className="flex flex-col items-center">
              <span className="font-serif text-4xl md:text-5xl font-bold text-primary mb-2">
                <Counter end={999} suffix="+" />
              </span>
              <span className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-wider">Global Clients</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-serif text-4xl md:text-5xl font-bold text-primary mb-2">
                <Counter end={999} suffix="+" />
              </span>
              <span className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-wider">Businesses Formed</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-serif text-4xl md:text-5xl font-bold text-primary mb-2">
                <Counter end={20} suffix="+" />
              </span>
              <span className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-wider">Years Experience</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-serif text-4xl md:text-5xl font-bold text-primary mb-2">
                <Counter end={50} suffix="+" />
              </span>
              <span className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-wider">Countries Reached</span>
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
                {/* Fallback pattern if no image */}
                <div className="absolute inset-0 bg-gradient-to-br from-card to-background flex items-center justify-center">
                  <div className="w-full h-full opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '32px 32px' }} />
                  <Building2 className="w-32 h-32 text-primary/20 absolute" />
                </div>
                {/* Frame border */}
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
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Mastering the Art of Global Enterprise.</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Muhzin Associates was founded on a singular vision: to demystify global expansion and provide a secure, strategic foundation for ambitious enterprises. 
              </p>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                From intricate legal frameworks to real estate acquisitions, we act as the quiet force behind your most significant victories. Our elite network spans continents, ensuring your business has the jurisdiction and structural integrity to thrive anywhere in the world.
              </p>
              <Button variant="outline" size="lg" className="rounded-2xl h-14 px-8 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all group" asChild>
                <Link href="/about">
                  Read Our Story
                  <ArrowRight className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid Preview */}
      <section className="py-32 bg-card relative">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Our Expertise</h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive consulting services tailored for the complexities of modern international business.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard 
              title="Corporate Services"
              description="End-to-end company formation, restructuring, and corporate governance to ensure compliance and operational efficiency."
              Icon={Building2}
              delay={0}
            />
            <ServiceCard 
              title="Global Expansion"
              description="Strategic entry into foreign markets. We handle jurisdictional analysis, licensing, and local partnerships."
              Icon={Globe}
              delay={0.1}
            />
            <ServiceCard 
              title="Legal Advisory"
              description="Protecting your interests with rigorous legal frameworks, contract negotiation, and dispute resolution."
              Icon={Scale}
              delay={0.2}
            />
          </div>

          <div className="mt-16 text-center">
            <Button className="rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground text-foreground px-8 py-6 transition-all shadow-sm group" asChild>
              <Link href="/services">
                View All Services
                <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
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
            
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 relative z-10">Ready to Elevate Your Business?</h2>
            <p className="text-xl text-muted-foreground mb-10 relative z-10 max-w-2xl mx-auto">
              Partner with Muhzin Associates and secure the competitive advantage your enterprise demands.
            </p>
            <Button size="lg" className="h-16 px-10 bg-gradient-to-r from-primary to-[#E5C870] hover:from-primary/90 hover:to-primary text-primary-foreground rounded-2xl text-xl font-medium shadow-xl hover:shadow-primary/20 transition-all hover:scale-105 relative z-10" asChild>
              <Link href="/contact">Contact Our Experts</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}