import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  User, 
  MapPin, 
  Calendar, 
  TrendingUp,
  Leaf,
  AlertCircle,
  CheckCircle,
  Clock,
  BarChart3,
  Camera,
  Brain
} from "lucide-react";
import CropRecommendationCard from "./CropRecommendationCard";
import WeatherWidget from "./WeatherWidget";
import AIAssistant from "./AIAssistant";

interface FarmerProfile {
  name: string;
  localName: string;
  farmLocation: string;
  farmSize: string;
  primaryCrops: string[];
  experience: string;
  profileImage?: string;
}

interface DashboardStats {
  totalRecommendations: number;
  successfulHarvests: number;
  currentSeason: string;
  nextPlantingDate: string;
}

interface FarmerDashboardProps {
  profile?: FarmerProfile;
  onViewAllRecommendations?: () => void;
  onTakeDiseasePhoto?: () => void;
}

export default function FarmerDashboard({ 
  profile,
  onViewAllRecommendations,
  onTakeDiseasePhoto 
}: FarmerDashboardProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "recommendations" | "activities">("overview");
  
  // Mock data for demo
  const defaultProfile: FarmerProfile = {
    name: "Rajesh Patel",
    localName: "રાજેશ પટેલ",
    farmLocation: "Anand, Gujarat",
    farmSize: "5.2 acres",
    primaryCrops: ["Cotton", "Wheat", "Sugarcane"],
    experience: "12 years"
  };

  const stats: DashboardStats = {
    totalRecommendations: 15,
    successfulHarvests: 8,
    currentSeason: "Rabi",
    nextPlantingDate: "Nov 15, 2024"
  };

  const currentProfile = profile || defaultProfile;

  const recentActivities = [
    {
      id: 1,
      type: "recommendation",
      title: "New crop recommendation received",
      description: "Wheat variety HD-2967 recommended for your soil",
      time: "2 hours ago",
      icon: Brain,
      status: "new"
    },
    {
      id: 2,
      type: "disease",
      title: "Disease detected in tomato plants",
      description: "Late blight detected - treatment recommended",
      time: "1 day ago",
      icon: AlertCircle,
      status: "warning"
    },
    {
      id: 3,
      type: "weather",
      title: "Weather alert issued",
      description: "Heavy rainfall expected this week",
      time: "2 days ago",
      icon: Clock,
      status: "info"
    },
    {
      id: 4,
      type: "harvest",
      title: "Harvest completed successfully",
      description: "Cotton harvest yield: 2.8 tons/acre",
      time: "1 week ago",
      icon: CheckCircle,
      status: "success"
    }
  ];

  const sampleRecommendations = [
    {
      id: "wheat-001",
      name: "Winter Wheat",
      localName: "શિયાળુ ઘઉં",
      confidence: 92,
      expectedYield: "2.5 tons/acre",
      marketPrice: "₹25,000/ton",
      plantingTime: "October - November",
      waterRequirement: "Medium",
      soilType: "Clay Loam",
      profitability: "high" as const,
      reasons: [
        "Soil pH perfectly matches wheat requirements",
        "Expected rainfall aligns with crop needs"
      ]
    },
    {
      id: "cotton-001",
      name: "BT Cotton",
      localName: "બીટી કપાસ",
      confidence: 88,
      expectedYield: "1.8 tons/acre",
      marketPrice: "₹55,000/ton",
      plantingTime: "May - June",
      waterRequirement: "High",
      soilType: "Black Cotton",
      profitability: "high" as const,
      reasons: [
        "High market demand in your region",
        "Resistant to common pests"
      ]
    }
  ];

  const getActivityIcon = (type: string, status: string) => {
    const iconProps = "h-4 w-4";
    switch (type) {
      case "recommendation": return <Brain className={`${iconProps} text-blue-500`} />;
      case "disease": return <AlertCircle className={`${iconProps} text-red-500`} />;
      case "weather": return <Clock className={`${iconProps} text-orange-500`} />;
      case "harvest": return <CheckCircle className={`${iconProps} text-green-500`} />;
      default: return <Clock className={`${iconProps} text-gray-500`} />;
    }
  };

  const handleViewAllRecommendations = () => {
    if (onViewAllRecommendations) {
      onViewAllRecommendations();
    } else {
      console.log("Navigate to all recommendations");
    }
  };

  const handleTakeDiseasePhoto = () => {
    if (onTakeDiseasePhoto) {
      onTakeDiseasePhoto();
    } else {
      console.log("Open disease detection camera");
    }
  };

  return (
    <div className="w-full space-y-6" data-testid="farmer-dashboard">
      {/* Farmer Profile Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="h-8 w-8 text-primary" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold" data-testid="farmer-name">
                {currentProfile.name}
              </h2>
              <p className="text-muted-foreground" data-testid="farmer-local-name">
                {currentProfile.localName}
              </p>
              <div className="flex flex-wrap gap-4 mt-2 text-sm">
                <div className="flex items-center gap-1 min-w-0">
                  <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <span data-testid="farm-location" className="truncate">{currentProfile.farmLocation}</span>
                </div>
                <div className="flex items-center gap-1 min-w-0">
                  <BarChart3 className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <span data-testid="farm-size" className="truncate">{currentProfile.farmSize}</span>
                </div>
                <div className="flex items-center gap-1 min-w-0">
                  <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <span data-testid="experience" className="truncate">{currentProfile.experience} experience</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                onClick={handleTakeDiseasePhoto}
                data-testid="button-quick-scan"
              >
                <Camera className="h-4 w-4 mr-2" />
                Quick Scan
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dashboard Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card data-testid="stat-recommendations">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Recommendations</p>
                <p className="text-2xl font-bold">{stats.totalRecommendations}</p>
              </div>
              <Brain className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="stat-harvests">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Successful Harvests</p>
                <p className="text-2xl font-bold">{stats.successfulHarvests}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="stat-season">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Current Season</p>
                <p className="text-2xl font-bold">{stats.currentSeason}</p>
              </div>
              <Leaf className="h-8 w-8 text-chart-1" />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="stat-next-planting">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Next Planting</p>
                <p className="text-lg font-bold">{stats.nextPlantingDate}</p>
              </div>
              <Calendar className="h-8 w-8 text-chart-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Recommendations and Activities */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tab Navigation */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex gap-2">
                <Button
                  variant={activeTab === "overview" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveTab("overview")}
                  data-testid="tab-overview"
                >
                  Overview
                </Button>
                <Button
                  variant={activeTab === "recommendations" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveTab("recommendations")}
                  data-testid="tab-recommendations"
                >
                  Recommendations
                </Button>
                <Button
                  variant={activeTab === "activities" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveTab("activities")}
                  data-testid="tab-activities"
                >
                  Activities
                </Button>
              </div>
            </CardHeader>

            <CardContent>
              {activeTab === "overview" && (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">AI Assistant</h3>
                    <AIAssistant className="mb-4" />
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Primary Crops</h3>
                    <div className="flex flex-wrap gap-2">
                      {currentProfile.primaryCrops.map((crop) => (
                        <Badge key={crop} variant="secondary" data-testid={`crop-${crop.toLowerCase()}`} className="truncate max-w-[120px]">
                          {crop}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">Season Progress</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Rabi Season 2024</span>
                        <span>65% Complete</span>
                      </div>
                      <Progress value={65} className="h-2" />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-3">Recent Activities</h3>
                    <div className="space-y-3">
                      {recentActivities.slice(0, 3).map((activity) => (
                        <div 
                          key={activity.id} 
                          className="flex items-start gap-3 p-3 rounded-lg hover-elevate"
                          data-testid={`activity-${activity.id}`}
                        >
                          <div className="mt-1">
                            {getActivityIcon(activity.type, activity.status)}
                          </div>
                          <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{activity.title}</p>
                          <p className="text-xs text-muted-foreground truncate">{activity.description}</p>
                          <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                        </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "recommendations" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold">Latest Recommendations</h3>
                    <Button variant="outline" size="sm" onClick={handleViewAllRecommendations}>
                      View All
                    </Button>
                  </div>
                  <div className="space-y-4">
                    {sampleRecommendations.map((rec) => (
                      <CropRecommendationCard key={rec.id} recommendation={rec} />
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "activities" && (
                <div className="space-y-4">
                  <h3 className="font-semibold">All Activities</h3>
                  <div className="space-y-3">
                    {recentActivities.map((activity) => (
                      <div 
                        key={activity.id} 
                        className="flex items-start gap-3 p-3 rounded-lg hover-elevate"
                        data-testid={`full-activity-${activity.id}`}
                      >
                        <div className="mt-1">
                          {getActivityIcon(activity.type, activity.status)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{activity.title}</p>
                          <p className="text-xs text-muted-foreground truncate">{activity.description}</p>
                          <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Weather Widget */}
        <div>
          <WeatherWidget location={currentProfile.farmLocation} />
        </div>
      </div>
    </div>
  );
}