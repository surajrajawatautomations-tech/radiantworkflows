import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, MessageCircle, Calendar, ArrowRight } from "lucide-react";

const contactMethods = [
  {
    icon: Calendar,
    title: "Book Consultation",
    description: "30-minute free strategy session",
    action: "Schedule Call",
    primary: true
  }
];

export default function Contact() {
  const handleContactMethod = (method: string) => {
    console.log(`${method} contact method clicked`);
    if (method === "Book Consultation" || method === "Schedule Call") {
      window.open("https://calendly.com/surajrajawat1/new-meeting", "_blank");
    } else if (method === "Email Us") {
      window.location.href = "mailto:contact@radiantworkflows.com";
    }
  };

  return (
    <section id="contact" className="py-24 bg-radiant-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-contact-title">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Ready to Transform Your Business?
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-testid="text-contact-subtitle">
            Let's discuss how AI can revolutionize your operations. Choose your preferred way to get started.
          </p>
        </div>

        {/* Primary CTA */}
        <div className="max-w-lg mx-auto text-center">
          <div className="bg-card/30 border-border/20 rounded-lg p-12 ring-1 ring-blue-400/30">
            <div className="inline-flex p-6 rounded-lg mb-6 bg-blue-400/10">
              <Calendar className="w-12 h-12 text-blue-300" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4" data-testid="text-contact-cta-title">
              Book Your Free Consultation
            </h3>
            <p className="text-gray-400 mb-8 text-lg leading-relaxed" data-testid="text-contact-cta-description">
              30-minute strategy session to discuss your AI automation needs and explore how we can transform your business.
            </p>
            <Button 
              size="lg"
              onClick={() => handleContactMethod('Book Consultation')}
              className="bg-white text-black hover:bg-gray-100 font-semibold px-8 py-4 text-lg"
              data-testid="button-contact-primary-cta"
            >
              Schedule Your Call
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 text-sm" data-testid="text-contact-bottom-info">
            No commitment required • Free 30-minute consultation • Immediate scheduling
          </p>
        </div>
      </div>
    </section>
  );
}