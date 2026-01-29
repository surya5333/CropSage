import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Users, 
  Brain, 
  Activity, 
  TrendingUp,
  Search,
  Filter,
  Download,
  Eye,
  Settings,
  Bell,
  MapPin,
  Leaf
} from "lucide-react";

interface FarmerData {
  id: string;
  name: string;
  location: string;
  farmSize: string;
  primaryCrops: string[];
  lastActive: string;
  recommendations: number;
  status: "active" | "inactive";
}

interface AdminPanelProps {
  onViewFarmer?: (farmerId: string) => void;
  onExportData?: () => void;
}

export default function AdminPanel({ onViewFarmer, onExportData }: AdminPanelProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<"all" | "active" | "inactive">("all");

  // Mock admin data
  const stats = {
    totalFarmers: 1247,
    activeToday: 342,
    totalRecommendations: 5834,
    avgAccuracy: 94.2
  };

  const farmers: FarmerData[] = [
    {
      id: "1",
      name: "Rajesh kumar",
      location: "Anantapur, Andhra pradesh",
      farmSize: "5.2 acres",
      primaryCrops: ["Cotton", "Wheat"],
      lastActive: "2 hours ago",
      recommendations: 15,
      status: "active"
    },
    {
      id: "2", 
      name: "Priya Sharma",
      location: "Jaipur, Rajasthan",
      farmSize: "3.5 acres",
      primaryCrops: ["Bajra", "Mustard"],
      lastActive: "1 day ago",
      recommendations: 12,
      status: "active"
    },
    {
      id: "3",
      name: "Kumar Singh",
      location: "Patna, Bihar",
      farmSize: "2.8 acres",
      primaryCrops: ["Rice", "Wheat"],
      lastActive: "3 days ago",
      recommendations: 8,
      status: "inactive"
    },
    {
      id: "4",
      name: "Meera Devi",
      location: "Nashik, Maharashtra",
      farmSize: "4.1 acres",
      primaryCrops: ["Grapes", "Onion"],
      lastActive: "5 hours ago",
      recommendations: 22,
      status: "active"
    }
  ];

  const filteredFarmers = farmers.filter(farmer => {
    const matchesSearch = farmer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         farmer.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === "all" || farmer.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const handleViewFarmer = (farmerId: string) => {
    if (onViewFarmer) {
      onViewFarmer(farmerId);
    } else {
      console.log(`View farmer details: ${farmerId}`);
    }
  };

  const handleExportData = () => {
    if (onExportData) {
      onExportData();
    } else {
      console.log("Export farmer data");
    }
  };

  return (
    <div className="w-full space-y-6" data-testid="admin-panel">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage farmers and monitor system performance</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExportData} data-testid="button-export">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button variant="outline" data-testid="button-settings">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card data-testid="stat-total-farmers">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Farmers</p>
                <p className="text-2xl font-bold">{stats.totalFarmers.toLocaleString()}</p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="stat-active-today">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Today</p>
                <p className="text-2xl font-bold">{stats.activeToday}</p>
              </div>
              <Activity className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="stat-recommendations">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Recommendations</p>
                <p className="text-2xl font-bold">{stats.totalRecommendations.toLocaleString()}</p>
              </div>
              <Brain className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="stat-accuracy">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Accuracy</p>
                <p className="text-2xl font-bold">{stats.avgAccuracy}%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-chart-1" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Farmers Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Farmer Management
          </CardTitle>
          
          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search farmers by name or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-farmers"
              />
            </div>
            
            <div className="flex gap-2">
              <Button
                variant={selectedFilter === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedFilter("all")}
                data-testid="filter-all"
              >
                All
              </Button>
              <Button
                variant={selectedFilter === "active" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedFilter("active")}
                data-testid="filter-active"
              >
                Active
              </Button>
              <Button
                variant={selectedFilter === "inactive" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedFilter("inactive")}
                data-testid="filter-inactive"
              >
                Inactive
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="space-y-4">
            {filteredFarmers.map((farmer) => (
              <div 
                key={farmer.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg border hover-elevate"
                data-testid={`farmer-row-${farmer.id}`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium" data-testid={`farmer-name-${farmer.id}`}>
                        {farmer.name}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{farmer.location}</span>
                        <span>•</span>
                        <span>{farmer.farmSize}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-2">
                    {farmer.primaryCrops.map((crop) => (
                      <Badge key={crop} variant="secondary" className="text-xs">
                        <Leaf className="h-3 w-3 mr-1" />
                        {crop}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>Last active: {farmer.lastActive}</span>
                    <span>Recommendations: {farmer.recommendations}</span>
                    <Badge 
                      variant={farmer.status === "active" ? "default" : "secondary"}
                      data-testid={`status-${farmer.id}`}
                    >
                      {farmer.status}
                    </Badge>
                  </div>
                </div>
                
                <div className="flex gap-2 mt-3 sm:mt-0">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleViewFarmer(farmer.id)}
                    data-testid={`button-view-${farmer.id}`}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    data-testid={`button-notify-${farmer.id}`}
                  >
                    <Bell className="h-4 w-4 mr-1" />
                    Notify
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          {filteredFarmers.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No farmers found matching your criteria</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* System Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            System Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800">
              <Bell className="h-4 w-4 text-yellow-600" />
              <div className="flex-1">
                <p className="text-sm font-medium">Weather Alert</p>
                <p className="text-xs text-muted-foreground">Heavy rainfall expected in Maharashtra region</p>
              </div>
              <Badge variant="secondary">2 hours ago</Badge>
            </div>
            
            <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
              <Activity className="h-4 w-4 text-blue-600" />
              <div className="flex-1">
                <p className="text-sm font-medium">Model Update</p>
                <p className="text-xs text-muted-foreground">Disease detection model updated with 95.2% accuracy</p>
              </div>
              <Badge variant="secondary">1 day ago</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}