import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bot, Zap, Globe, ArrowRight, CheckCircle } from "lucide-react";

const services = [
  {
    icon: Bot,
    title: "AI Automations",
    description: "Streamline repetitive tasks and boost efficiency with intelligent automation solutions tailored to your business workflows.",
    features: [
      "Customer support automation",
      "Data processing & analysis", 
      "Email & communication flows",
      "Inventory management systems"
    ],
    ideal: "Local Businesses & Startups"
  },
  {
    icon: Zap,
    title: "AI Agents",
    description: "Deploy smart agents that work 24/7 to handle customer interactions, lead qualification, and business operations.",
    features: [
      "Lead qualification & nurturing",
      "Customer service chatbots",
      "Sales funnel optimization",
      "Appointment scheduling"
    ],
    ideal: "Coaching & Consulting"
  },
  {
    icon: Globe,
    title: "AI-Powered Websites",
    description: "Modern, intelligent websites with AI-driven features that engage visitors and convert them into customers.",
    features: [
      "Personalized user experiences",
      "AI-powered content generation",
      "Smart recommendation engines",
      "Conversion optimization"
    ],
    ideal: "Creative Agencies"
  }
];

export default function Services() {
  const handleLearnMore = (serviceName: string) => {
    console.log(`Learn more about ${serviceName} clicked`);
    // In a real app, this would navigate to a detailed service page
  };

  const scrollToContact = () => {
    console.log('Scrolling to contact section');
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-services-title">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Our Services
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto" data-testid="text-services-subtitle">
            We specialize in three core areas of AI implementation, each designed to transform different aspects of your business operations.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={service.title} 
                className="bg-card/50 border-border/20 hover:bg-card/70 transition-all duration-300 group hover-elevate"
                data-testid={`card-service-${index}`}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                      <IconComponent className="w-6 h-6 text-blue-300" />
                    </div>
                    <span className="text-sm text-gray-400 px-3 py-1 rounded-full bg-white/5" data-testid={`text-service-ideal-${index}`}>
                      {service.ideal}
                    </span>
                  </div>
                  <CardTitle className="text-xl font-semibold text-white" data-testid={`text-service-title-${index}`}>
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-gray-300" data-testid={`text-service-description-${index}`}>
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={feature} className="flex items-center text-gray-300">
                        <CheckCircle className="w-4 h-4 mr-3 text-green-400 flex-shrink-0" />
                        <span className="text-sm" data-testid={`text-service-feature-${index}-${featureIndex}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    variant="outline"
                    onClick={() => handleLearnMore(service.title)}
                    className="w-full border-white/20 text-white hover:bg-white/10 group"
                    data-testid={`button-service-learn-more-${index}`}
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg"
              onClick={scrollToContact}
              className="bg-white text-black hover:bg-gray-100 font-semibold px-8 py-4"
              data-testid="button-services-cta"
            >
              Get Your Custom Solution
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={scrollToContact}
              className="border-white/20 text-white hover:bg-white/10 px-8 py-4"
              data-testid="button-services-consultation"
            >
              Free Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}