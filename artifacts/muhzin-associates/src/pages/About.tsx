import { motion } from "framer-motion";
import { ShieldCheck, Target, Eye, Building2 } from "lucide-react";

export default function About() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        <div className="container px-4 md:px-6 mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Our <span className="text-primary">Legacy</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Since 2002, Muhzin Associates has been the quiet force behind global business victories, orchestrating success for the world's most ambitious enterprises.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-card border-y border-border relative">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">A Foundation Built on Trust and Expertise.</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Over two decades ago, Muhzin Associates emerged with a clear purpose: to navigate the complexities of international business for our clients. We recognized that true global expansion required more than just capital; it demanded strategic foresight, impeccable legal frameworks, and deep jurisdictional knowledge.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Today, we stand as a premier consultancy, bridging the gap between ambition and reality. From nascent startups to multinational corporations, our bespoke solutions ensure our clients not only enter new markets but dominate them.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square rounded-3xl bg-secondary/30 border border-border p-8 flex items-center justify-center overflow-hidden"
            >
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '32px 32px' }} />
              <Building2 className="w-48 h-48 text-primary/20" />
              <div className="absolute bottom-10 left-10 right-10 bg-card/80 backdrop-blur-md border border-primary/20 p-6 rounded-2xl">
                <p className="font-serif text-xl font-semibold text-primary mb-2">2002</p>
                <p className="text-sm text-muted-foreground">The year our journey began, setting a new standard in corporate consulting.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values & Mission */}
      <section className="py-32 relative">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0 }}
              className="bg-card border border-border p-10 rounded-3xl hover:border-primary/50 transition-colors"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 text-primary">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To empower businesses with clarity and strategic direction, transforming complex global challenges into streamlined, actionable paths to growth and profitability.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-card border border-border p-10 rounded-3xl hover:border-primary/50 transition-colors"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 text-primary">
                <Eye className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the world's most trusted advisory firm, recognized for our unwavering integrity, elite expertise, and ability to architect sustainable corporate empires.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-card border border-border p-10 rounded-3xl hover:border-primary/50 transition-colors"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 text-primary">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4">Core Values</h3>
              <p className="text-muted-foreground leading-relaxed">
                Integrity in every interaction. Excellence in execution. Confidentiality as a cornerstone. Innovation in strategy. Dedication to our clients' ultimate victory.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}