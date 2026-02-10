import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CONTACT_INFO } from "@shared/schema";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <div className="relative py-24 bg-secondary text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-poster.jpg')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h1 className="font-heading text-5xl font-bold mb-6">Our Legacy</h1>
          <p className="text-xl text-white/90">Weaving traditions since establishment.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="prose prose-lg mx-auto text-foreground/80">
          <h2 className="font-heading text-3xl font-bold text-secondary mb-6">Who We Are</h2>
          <p className="mb-6">
            Welcome to <strong>{CONTACT_INFO.brandName}</strong>, located in the textile hub of {CONTACT_INFO.address}. 
            We are dedicated to manufacturing premium quality check lungies that combine traditional weaving techniques with modern quality standards.
          </p>
          <p className="mb-6">
            Our mission is simple: to provide our customers with durable, comfortable, and stylish lungies that stand the test of time. 
            Every piece of fabric that leaves our facility undergoes rigorous quality checks to ensure perfection.
          </p>

          <div className="grid md:grid-cols-2 gap-8 my-12">
            <div className="bg-muted p-8 rounded-2xl">
              <h3 className="font-heading text-xl font-bold text-primary mb-4">Quality Assurance</h3>
              <p>
                We source the finest yarns and employ skilled artisans to create lungies that are soft on the skin yet durable for daily wear.
              </p>
            </div>
            <div className="bg-muted p-8 rounded-2xl">
              <h3 className="font-heading text-xl font-bold text-primary mb-4">Customer Satisfaction</h3>
              <p>
                Your comfort is our priority. We take pride in our long-standing relationships with customers across the region.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
