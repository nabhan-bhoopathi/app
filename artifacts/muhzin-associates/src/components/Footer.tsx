import { Link } from "wouter";
import { Building2, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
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
              Clarity, Growth, and Victory for Your Journey. Elite international business consulting helping entrepreneurs, investors, and corporations succeed globally.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
              <Building2 className="w-4 h-4" />
              Established in 2002
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-foreground">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors text-sm">Home</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors text-sm">About Us</Link></li>
              <li><Link href="/services" className="text-muted-foreground hover:text-primary transition-colors text-sm">Services</Link></li>
              <li><Link href="/team" className="text-muted-foreground hover:text-primary transition-colors text-sm">Our Team</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-foreground">Services</h4>
            <ul className="space-y-4">
              <li className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">Corporate Services</li>
              <li className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">Foreign & Global Expansion</li>
              <li className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">Legal Advisory</li>
              <li className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">Real Estate Brokerage</li>
              <li className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">Startup Guidance</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-foreground">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground text-sm">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>Global Headquarters<br/>Dubai, United Arab Emirates</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground text-sm">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:info@muhzinassociates.com" className="hover:text-primary transition-colors">info@muhzinassociates.com</a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground text-sm">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:+971000000000" className="hover:text-primary transition-colors">+971 00 000 0000</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} Muhzin Associates. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}