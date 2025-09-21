import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap, Bot } from "lucide-react";

export default function Hero() {
  const scrollToContact = () => {
    console.log('Scrolling to contact section');
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    console.log('Scrolling to services section');
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen bg-radiant-gradient flex items-center justify-center relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-white rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-white rounded-full animate-pulse delay-500"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
            <Sparkles className="w-4 h-4 mr-2 text-blue-300" />
            <span className="text-sm text-gray-300" data-testid="text-hero-badge">
              Transform Your Business with AI
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white" data-testid="text-hero-title">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              AI Automations &<br />
              Growth Solutions
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed" data-testid="text-hero-subtitle">
            We deliver intelligent automations, AI agents, and cutting-edge websites that transform how local businesses, coaches, and creative agencies operate and grow.
          </p>

          {/* Feature highlights */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center text-gray-300">
              <Bot className="w-5 h-5 mr-2 text-blue-300" />
              <span data-testid="text-hero-feature-1">AI Automations</span>
            </div>
            <div className="flex items-center text-gray-300">
              <Zap className="w-5 h-5 mr-2 text-blue-300" />
              <span data-testid="text-hero-feature-2">Smart Agents</span>
            </div>
            <div className="flex items-center text-gray-300">
              <Sparkles className="w-5 h-5 mr-2 text-blue-300" />
              <span data-testid="text-hero-feature-3">AI-Powered Websites</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={scrollToContact}
              className="bg-white text-black hover:bg-gray-100 font-semibold px-8 py-4 text-lg group"
              data-testid="button-hero-primary-cta"
            >
              Start Your AI Transformation
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={scrollToServices}
              className="border-white/20 text-white hover:bg-white/10 px-8 py-4 text-lg backdrop-blur-sm"
              data-testid="button-hero-secondary-cta"
            >
              Explore Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}