import { motion } from "framer-motion";
import { Linkedin, Twitter, Mail } from "lucide-react";

const team = [
  {
    name: "Alexander Muhzin",
    role: "Founder & Managing Director",
    bio: "With over 25 years of global corporate strategy experience, Alexander leads the firm's vision and elite client advisory.",
    imagePlaceholder: "AM"
  },
  {
    name: "Sarah Chen",
    role: "Head of Global Expansion",
    bio: "Specializing in cross-border M&A and jurisdictional analysis across Asian and European markets.",
    imagePlaceholder: "SC"
  },
  {
    name: "Marcus Sterling",
    role: "Chief Legal Counsel",
    bio: "Former partner at a top-tier international law firm, overseeing all legal frameworks and compliance.",
    imagePlaceholder: "MS"
  },
  {
    name: "Elena Rodriguez",
    role: "Director of Real Estate",
    bio: "Expert in prime commercial acquisitions and ultra-luxury property portfolios for high-net-worth clients.",
    imagePlaceholder: "ER"
  },
  {
    name: "James Thorne",
    role: "Head of Project Management",
    bio: "Master orchestrator of complex corporate structuring projects with a flawless execution record.",
    imagePlaceholder: "JT"
  },
  {
    name: "Aisha Rahman",
    role: "Startup Advisory Lead",
    bio: "Guiding the next generation of unicorns from seed stage to global operational scale.",
    imagePlaceholder: "AR"
  }
];

export default function Team() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="pt-32 pb-20 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background" />
        <div className="container px-4 md:px-6 mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Our <span className="text-primary">Experts</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Meet the brilliant minds behind Muhzin Associates. A curated collective of global strategists, legal scholars, and industry veterans.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 relative">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-card rounded-3xl border border-border overflow-hidden hover:border-primary/50 transition-all duration-300"
              >
                <div className="aspect-[4/3] bg-secondary/50 flex items-center justify-center relative overflow-hidden">
                  {/* Subtle pattern background for portrait placeholder */}
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.2) 1px, transparent 0)', backgroundSize: '24px 24px' }} />
                  <span className="font-serif text-6xl text-primary/30 group-hover:scale-110 transition-transform duration-500">{member.imagePlaceholder}</span>
                  
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-90" />
                </div>
                
                <div className="p-8 relative z-10 bg-card">
                  <h3 className="font-serif text-2xl font-bold mb-1 group-hover:text-primary transition-colors">{member.name}</h3>
                  <p className="text-sm text-primary font-medium mb-4 uppercase tracking-wider">{member.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {member.bio}
                  </p>
                  
                  <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                    <button className="text-muted-foreground hover:text-primary transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </button>
                    <button className="text-muted-foreground hover:text-primary transition-colors">
                      <Twitter className="w-5 h-5" />
                    </button>
                    <button className="text-muted-foreground hover:text-primary transition-colors">
                      <Mail className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}