import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CONTACT_INFO } from "@shared/schema";
import { Phone, MapPin, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <div className="flex-1 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-16">
            <h1 className="font-heading text-4xl font-bold text-secondary mb-4">Get in Touch</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Have questions about our products or bulk orders? We'd love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Contact Info Card */}
            <div className="bg-secondary text-white rounded-3xl p-8 md:p-12 shadow-xl overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
              <div className="relative z-10">
                <h3 className="font-heading text-2xl font-bold mb-8">Contact Information</h3>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-6">
                    <div className="bg-white/10 p-4 rounded-xl">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-white/60 mb-1 font-medium tracking-wide uppercase">Phone</p>
                      <a href={`tel:${CONTACT_INFO.phone1}`} className="block text-xl font-bold hover:text-primary transition-colors">
                        +91 {CONTACT_INFO.phone1}
                      </a>
                      <a href={`tel:${CONTACT_INFO.phone2}`} className="block text-xl font-bold hover:text-primary transition-colors">
                        +91 {CONTACT_INFO.phone2}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-6">
                    <div className="bg-white/10 p-4 rounded-xl">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-white/60 mb-1 font-medium tracking-wide uppercase">Address</p>
                      <p className="text-xl font-medium leading-relaxed">
                        {CONTACT_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6">
                    <div className="bg-white/10 p-4 rounded-xl">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-white/60 mb-1 font-medium tracking-wide uppercase">Email</p>
                      <a href="mailto:contact@dmadhes warantex.com" className="text-xl font-medium hover:text-primary transition-colors">
                        contact@example.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-border">
              <h3 className="font-heading text-2xl font-bold text-secondary mb-6">Send us a Message</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">First Name</label>
                    <Input placeholder="John" className="h-12 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Last Name</label>
                    <Input placeholder="Doe" className="h-12 rounded-xl" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Email Address</label>
                  <Input type="email" placeholder="john@example.com" className="h-12 rounded-xl" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Message</label>
                  <Textarea placeholder="How can we help you?" className="min-h-[150px] rounded-xl resize-none" />
                </div>

                <Button className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-lg font-semibold shadow-lg shadow-primary/25">
                  Send Message <Send className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
