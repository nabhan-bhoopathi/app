import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Signup() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg"
      >
        <div className="bg-card border border-border p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          
          <div className="text-center mb-10 relative z-10">
            <h1 className="font-serif text-3xl font-bold mb-2">Request Access</h1>
            <p className="text-muted-foreground text-sm">Apply for an exclusive client portal account</p>
          </div>

          <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">First Name</label>
                <Input placeholder="John" className="bg-background border-border h-12 rounded-xl" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Last Name</label>
                <Input placeholder="Doe" className="bg-background border-border h-12 rounded-xl" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Company Name</label>
              <Input placeholder="Acme Corp" className="bg-background border-border h-12 rounded-xl" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Work Email</label>
              <Input type="email" placeholder="john@acmecorp.com" className="bg-background border-border h-12 rounded-xl" />
            </div>

            <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl text-base font-medium shadow-lg hover:shadow-primary/20 transition-all">
              Submit Request
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-muted-foreground relative z-10">
            Already have an account?{" "}
            <Link href="/login" className="text-primary font-medium hover:underline">
              Sign in
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}