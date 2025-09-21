import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, Award, Users, Lightbulb, Calendar } from "lucide-react";

const achievements = [
  { icon: Award, label: "AI Innovation", description: "Pioneering AI solutions for businesses" },
  { icon: Users, label: "Client Success", description: "Dedicated to measurable results" },
  { icon: Lightbulb, label: "Strategic Vision", description: "Future-focused technology approach" }
];

const expertise = [
  "Machine Learning & AI",
  "Business Process Automation", 
  "Web Development",
  "Strategic Consulting",
  "Digital Transformation",
  "Growth Strategy"
];

export default function About() {
  const handleContact = (method: string) => {
    console.log(`Contact via ${method} clicked`);
    if (method === "Schedule") {
      window.open("https://calendly.com/surajrajawat1/new-meeting", "_blank");
    } else if (method === "Email") {
      window.location.href = "mailto:contact@radiantworkflows.com";
    }
  };

  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-about-title">
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Meet Suraj Rajawat
              </span>
            </h2>
            
            <div className="space-y-6">
              <p className="text-xl text-gray-300 leading-relaxed" data-testid="text-about-intro">
                Founder and AI strategist passionate about transforming businesses through intelligent automation and cutting-edge technology solutions.
              </p>
              
              <p className="text-gray-400 leading-relaxed" data-testid="text-about-description">
                With a deep understanding of both technology and business operations, Suraj specializes in bridging the gap between complex AI capabilities and practical business applications. His mission is to make advanced AI accessible and profitable for local businesses, coaches, consultants, and creative agencies.
              </p>

              <p className="text-gray-400 leading-relaxed" data-testid="text-about-philosophy">
                "Every business deserves to leverage the power of AI, not just tech giants. I'm here to make that vision a reality through custom solutions that actually deliver results."
              </p>
            </div>

            {/* Contact CTAs */}
            <div className="mt-8">
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  onClick={() => handleContact('Schedule')}
                  className="bg-white text-black hover:bg-gray-100 font-semibold flex-1"
                  data-testid="button-about-schedule-call"
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  Book Free Consultation
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  onClick={() => handleContact('Email')}
                  className="border-white/20 text-white hover:bg-white/10 flex-1"
                  data-testid="button-about-send-email"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  Send Email
                </Button>
              </div>
            </div>

            {/* Expertise Tags */}
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-white mb-4" data-testid="text-about-expertise-title">Core Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {expertise.map((skill, index) => (
                  <Badge 
                    key={skill} 
                    variant="secondary" 
                    className="bg-white/5 text-gray-300 border-white/10"
                    data-testid={`badge-expertise-${index}`}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column - Visual Elements */}
          <div className="space-y-6">
            {/* Achievement Cards */}
            <div className="space-y-4">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon;
                return (
                  <Card 
                    key={achievement.label} 
                    className="bg-card/30 border-border/20 hover-elevate"
                    data-testid={`card-achievement-${index}`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-white/5">
                          <IconComponent className="w-5 h-5 text-blue-300" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white mb-1" data-testid={`text-achievement-label-${index}`}>
                            {achievement.label}
                          </h4>
                          <p className="text-sm text-gray-400" data-testid={`text-achievement-description-${index}`}>
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Mission Statement Card */}
            <Card className="bg-gradient-to-br from-white/5 to-white/10 border-white/20">
              <CardContent className="p-8 text-center">
                <h3 className="text-lg font-semibold text-white mb-3" data-testid="text-about-mission-title">
                  Mission
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed" data-testid="text-about-mission">
                  To democratize AI technology by creating practical, results-driven solutions that help businesses thrive in the digital age.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}