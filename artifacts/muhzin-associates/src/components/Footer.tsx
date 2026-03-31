import { Link } from "wouter";
import { Building2, Mail, MapPin, MessageCircle, ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-card border-t border-border pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl font-bold tracking-tight">
                Muhzin <span className="text-primary">Associates</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Premium corporate guidance. High-trust advisory for corporate setup, legal clarity, and growth decisions — delivered with minimal noise and maximum rigor.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
              <Building2 className="w-4 h-4" />
              Established in 2002
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-foreground">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors text-sm">About</Link></li>
              <li><Link href="/services" className="text-muted-foreground hover:text-primary transition-colors text-sm">Services</Link></li>
              <li><Link href="/team" className="text-muted-foreground hover:text-primary transition-colors text-sm">Team</Link></li>
              <li><Link href="/#testimonials" className="text-muted-foreground hover:text-primary transition-colors text-sm">Testimonials</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors text-sm">Contact form</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-foreground">Services</h4>
            <ul className="space-y-4">
              <li className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">Corporate Services</li>
              <li className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">Foreign &amp; Global Services</li>
              <li className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">Legal Services</li>
              <li className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">Real Estate &amp; Brokerage</li>
              <li className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">Startup Advice &amp; Trading</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-foreground">Get in touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground text-sm">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Wayanad Rd, Kunnamangalam,<br />Kerala 683571</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground text-sm">
                <MessageCircle className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:+919846555556" className="hover:text-primary transition-colors">
                  098465 55556
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground text-sm">
                <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0" />
                <a href="https://wa.me/971555449285" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  +971 55 544 9285 (UAE)
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground text-sm">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:info@muhzinassociates.com" className="hover:text-primary transition-colors">
                  info@muhzinassociates.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} Muhzin Associates. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Terms of Service</a>
            <button
              data-testid="button-back-to-top"
              onClick={scrollToTop}
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              Back to top
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
