import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Smartphone, 
  Brain, 
  CloudRain, 
  Leaf,
  ArrowRight,
  Play
} from "lucide-react";
import heroImage from "@assets/generated_images/farmers_using_technology_0d649aee.png";

interface HeroSectionProps {
  onGetStarted?: () => void;
  onWatchDemo?: () => void;
}

export default function HeroSection({ onGetStarted, onWatchDemo }: HeroSectionProps) {
  const features = [
    {
      icon: Brain,
      title: "AI Recommendations",
      description: "Smart crop suggestions based on your soil and climate"
    },
    {
      icon: Leaf,
      title: "Disease Detection",
      description: "Instant plant disease identification using camera"
    },
    {
      icon: CloudRain,
      title: "Weather Insights",
      description: "Real-time weather forecasts and agricultural alerts"
    },
    {
      icon: Smartphone,
      title: "Offline Ready",
      description: "Works without internet connection for rural areas"
    }
  ];

  const handleGetStarted = () => {
    if (onGetStarted) {
      onGetStarted();
    } else {
      console.log("Get Started clicked - navigating to registration");
    }
  };

  const handleWatchDemo = () => {
    if (onWatchDemo) {
      onWatchDemo();
    } else {
      console.log("Watch Demo clicked - opening demo video");
    }
  };

  return (
    <section className="relative">
      {/* Hero Background */}
      <div className="relative overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        />
        
        {/* Hero Content */}
        <div className="relative z-10 container px-4 py-24 sm:py-32">
          <div className="max-w-4xl mx-auto text-center text-white">
            <Badge className="mb-4 bg-primary/20 text-white border-white/20" data-testid="badge-ai-powered">
              🌾 AI-Powered Agriculture
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Smart Farming with
              <span className="block text-primary-foreground break-words">CropWise AI</span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto break-words">
              Empower your farming decisions with AI-driven crop recommendations, 
              disease detection, and weather insights. Works offline for rural connectivity.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={handleGetStarted}
                data-testid="button-get-started"
              >
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                onClick={handleWatchDemo}
                data-testid="button-watch-demo"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="container px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover-elevate" data-testid={`feature-card-${index}`}>
              <CardContent className="p-6 text-center">
                <div className="mb-4 mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="border-t bg-muted/30">
        <div className="container px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div data-testid="stat-farmers">
              <div className="text-3xl font-bold text-primary mb-2">10,000+</div>
              <div className="text-muted-foreground">Farmers Helped</div>
            </div>
            <div data-testid="stat-accuracy">
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-muted-foreground">Prediction Accuracy</div>
            </div>
            <div data-testid="stat-crops">
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Crop Varieties</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}