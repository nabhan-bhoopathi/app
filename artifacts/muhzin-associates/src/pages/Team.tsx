import { motion } from "framer-motion";
import { Mail } from "lucide-react";

const team = [
  {
    name: "N. Aboobacker Haji",
    role: "Guiding Factor",
    bio: "The foundational vision behind Muhzin Associates. His decades of wisdom and strategic clarity have shaped the firm's culture of integrity and outcome-focused advisory.",
    initials: "NH"
  },
  {
    name: "Mrs. Rejimol",
    role: "CEO",
    bio: "Leading the firm's daily operations and client engagements with precision and calm authority. She ensures every engagement meets the highest standard of execution.",
    initials: "RE"
  },
  {
    name: "Muhzin Malakuzhiyil",
    role: "Chairman",
    bio: "The driving force of Muhzin Associates. As Chairman, Muhzin sets the strategic direction and maintains the firm's commitment to clarity, trust, and global excellence.",
    initials: "MM"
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
            <p className="text-primary text-sm font-medium uppercase tracking-widest mb-4">Our Team</p>
            <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Expert leadership<br />driving <span className="text-primary">clarity.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Our team brings decades of experience in corporate advisory and strategic growth, ensuring your interests are always prioritized.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 relative">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid md:grid-cols-3 gap-10 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="group relative bg-card rounded-3xl border border-border overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5"
              >
                <div className="aspect-square bg-gradient-to-br from-secondary to-background flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(201,168,76,0.3) 1px, transparent 0)', backgroundSize: '24px 24px' }} />
                  <span className="font-serif text-7xl font-bold text-primary/20 group-hover:text-primary/30 group-hover:scale-110 transition-all duration-500 select-none">
                    {member.initials}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-80" />
                </div>

                <div className="p-8 relative z-10">
                  <h3 className="font-serif text-2xl font-bold mb-1 group-hover:text-primary transition-colors">{member.name}</h3>
                  <p className="text-sm text-primary font-medium mb-4 uppercase tracking-wider">{member.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {member.bio}
                  </p>

                  <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                    <button
                      data-testid={`button-email-${member.initials.toLowerCase()}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label={`Email ${member.name}`}
                    >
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
