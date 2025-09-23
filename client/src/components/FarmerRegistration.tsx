import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { 
  User, 
  MapPin, 
  Phone, 
  Globe,
  Leaf,
  BarChart3,
  Calendar,
  ArrowRight,
  Camera
} from "lucide-react";

interface FarmerRegistrationProps {
  onRegister?: (data: FarmerFormData) => void;
  onLogin?: () => void;
}

interface FarmerFormData {
  name: string;
  localName: string;
  phone: string;
  location: string;
  farmSize: string;
  primaryCrops: string[];
  experience: string;
  language: string;
  soilType: string;
}

export default function FarmerRegistration({ onRegister, onLogin }: FarmerRegistrationProps) {
  const [isLogin, setIsLogin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<FarmerFormData>({
    name: "",
    localName: "",
    phone: "",
    location: "",
    farmSize: "",
    primaryCrops: [],
    experience: "",
    language: "english",
    soilType: ""
  });

  const languages = [
    { value: "english", label: "English" },
    { value: "hindi", label: "हिंदी (Hindi)" },
    { value: "gujarati", label: "ગુજરાતી (Gujarati)" },
    { value: "marathi", label: "मराठी (Marathi)" },
    { value: "tamil", label: "தமிழ் (Tamil)" },
    { value: "telugu", label: "తెలుగు (Telugu)" },
    { value: "bengali", label: "বাংলা (Bengali)" }
  ];

  const cropOptions = [
    "Rice", "Wheat", "Cotton", "Sugarcane", "Corn", "Soybeans", 
    "Bajra", "Jowar", "Mustard", "Gram", "Tomato", "Onion", "Potato"
  ];

  const soilTypes = [
    { value: "clay", label: "Clay Soil" },
    { value: "sandy", label: "Sandy Soil" },
    { value: "loam", label: "Loam Soil" },
    { value: "silt", label: "Silt Soil" },
    { value: "black", label: "Black Cotton Soil" },
    { value: "red", label: "Red Soil" }
  ];

  const handleInputChange = (field: keyof FarmerFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCropToggle = (crop: string) => {
    setFormData(prev => ({
      ...prev,
      primaryCrops: prev.primaryCrops.includes(crop)
        ? prev.primaryCrops.filter(c => c !== crop)
        : [...prev.primaryCrops, crop]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      if (onRegister) {
        onRegister(formData);
      } else {
        console.log("Farmer registration:", formData);
      }
    }, 1500);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      if (onLogin) {
        onLogin();
      } else {
        console.log("Farmer login successful");
      }
    }, 1000);
  };

  if (isLogin) {
    return (
      <Card className="w-full max-w-md mx-auto" data-testid="login-form">
        <CardHeader>
          <CardTitle className="text-center flex items-center justify-center gap-2">
            <User className="h-5 w-5 text-primary" />
            Login to CropWise AI
          </CardTitle>
          <p className="text-sm text-muted-foreground text-center">
            Welcome back! Sign in to your account
          </p>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <Label htmlFor="login-phone">Phone Number</Label>
              <Input
                id="login-phone"
                type="tel"
                placeholder="+91 98765 43210"
                required
                data-testid="input-login-phone"
              />
            </div>
            
            <div>
              <Label htmlFor="login-otp">OTP</Label>
              <Input
                id="login-otp"
                type="text"
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                data-testid="input-login-otp"
              />
            </div>
            
            <Button 
              type="submit" 
              className="w-full" 
              disabled={isLoading}
              data-testid="button-login-submit"
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </Button>
            
            <Button 
              type="button" 
              variant="ghost" 
              className="w-full"
              onClick={() => setIsLogin(false)}
              data-testid="button-switch-to-register"
            >
              Don't have an account? Register
            </Button>
          </form>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto" data-testid="registration-form">
      <CardHeader>
        <CardTitle className="text-center flex items-center justify-center gap-2">
          <Leaf className="h-5 w-5 text-primary" />
          Join CropWise AI
        </CardTitle>
        <p className="text-sm text-muted-foreground text-center">
          Create your farmer profile to get personalized crop recommendations
        </p>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <User className="h-4 w-4" />
              Personal Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  placeholder="Enter your full name"
                  required
                  data-testid="input-name"
                />
              </div>
              
              <div>
                <Label htmlFor="localName">Name in Local Language</Label>
                <Input
                  id="localName"
                  value={formData.localName}
                  onChange={(e) => handleInputChange("localName", e.target.value)}
                  placeholder="स्थानीय भाषा में नाम"
                  data-testid="input-local-name"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  placeholder="+91 98765 43210"
                  required
                  data-testid="input-phone"
                />
              </div>
              
              <div>
                <Label htmlFor="language">Preferred Language *</Label>
                <Select 
                  value={formData.language} 
                  onValueChange={(value) => handleInputChange("language", value)}
                >
                  <SelectTrigger data-testid="select-language">
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((lang) => (
                      <SelectItem key={lang.value} value={lang.value}>
                        {lang.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Farm Information */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Farm Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="location">Farm Location *</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => handleInputChange("location", e.target.value)}
                  placeholder="Village, District, State"
                  required
                  data-testid="input-location"
                />
              </div>
              
              <div>
                <Label htmlFor="farmSize">Farm Size *</Label>
                <Input
                  id="farmSize"
                  value={formData.farmSize}
                  onChange={(e) => handleInputChange("farmSize", e.target.value)}
                  placeholder="e.g., 2.5 acres"
                  required
                  data-testid="input-farm-size"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="soilType">Soil Type</Label>
                <Select 
                  value={formData.soilType} 
                  onValueChange={(value) => handleInputChange("soilType", value)}
                >
                  <SelectTrigger data-testid="select-soil-type">
                    <SelectValue placeholder="Select soil type" />
                  </SelectTrigger>
                  <SelectContent>
                    {soilTypes.map((soil) => (
                      <SelectItem key={soil.value} value={soil.value}>
                        {soil.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="experience">Farming Experience</Label>
                <Input
                  id="experience"
                  value={formData.experience}
                  onChange={(e) => handleInputChange("experience", e.target.value)}
                  placeholder="e.g., 5 years"
                  data-testid="input-experience"
                />
              </div>
            </div>
          </div>

          {/* Crop Selection */}
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Leaf className="h-4 w-4" />
              Primary Crops
            </h3>
            <p className="text-sm text-muted-foreground">
              Select the crops you currently grow (choose multiple)
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {cropOptions.map((crop) => (
                <Badge
                  key={crop}
                  variant={formData.primaryCrops.includes(crop) ? "default" : "outline"}
                  className="cursor-pointer justify-center p-2 hover-elevate"
                  onClick={() => handleCropToggle(crop)}
                  data-testid={`crop-${crop.toLowerCase()}`}
                >
                  {crop}
                </Badge>
              ))}
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex flex-col gap-3 pt-4">
            <Button 
              type="submit" 
              className="w-full" 
              disabled={isLoading}
              data-testid="button-register-submit"
            >
              {isLoading ? "Creating Account..." : "Create Account"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            
            <Button 
              type="button" 
              variant="ghost" 
              className="w-full"
              onClick={() => setIsLogin(true)}
              data-testid="button-switch-to-login"
            >
              Already have an account? Login
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}