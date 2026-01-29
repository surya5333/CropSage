import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import CropRecommendationCard from "./CropRecommendationCard";
import { Brain, Filter, Search, TrendingUp, Calendar } from "lucide-react";

interface CropRecommendation {
  id: string;
  name: string;
  localName: string;
  confidence: number;
  expectedYield: string;
  marketPrice: string;
  plantingTime: string;
  waterRequirement: string;
  soilType: string;
  profitability: "high" | "medium" | "low";
  reasons: string[];
  image?: string;
}

export default function RecommendationsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [profitabilityFilter, setProfitabilityFilter] = useState<"all" | "high" | "medium" | "low">("all");
  const [seasonFilter, setSeasonFilter] = useState<"all" | "rabi" | "kharif" | "zaid">("all");

  // Mock data for recommendations
  const allRecommendations: CropRecommendation[] = [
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
      profitability: "high",
      reasons: [
        "Soil pH perfectly matches wheat requirements",
        "Expected rainfall aligns with crop needs",
        "High market demand in your region"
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
      profitability: "high",
      reasons: [
        "High market demand in your region",
        "Resistant to common pests",
        "Suitable for your soil type"
      ]
    },
    {
      id: "rice-001",
      name: "Basmati Rice",
      localName: "બાસમતી ભાત",
      confidence: 85,
      expectedYield: "2.2 tons/acre",
      marketPrice: "₹35,000/ton",
      plantingTime: "June - July",
      waterRequirement: "High",
      soilType: "Clay Loam",
      profitability: "medium",
      reasons: [
        "Premium variety with export potential",
        "Good water availability in your area"
      ]
    },
    {
      id: "mustard-001",
      name: "Mustard",
      localName: "રાઈ",
      confidence: 90,
      expectedYield: "1.5 tons/acre",
      marketPrice: "₹45,000/ton",
      plantingTime: "October - November",
      waterRequirement: "Low",
      soilType: "Sandy Loam",
      profitability: "high",
      reasons: [
        "Low water requirement suits your area",
        "High oil content variety",
        "Good market price"
      ]
    },
    {
      id: "sugarcane-001",
      name: "Sugarcane",
      localName: "શેરડી",
      confidence: 82,
      expectedYield: "35 tons/acre",
      marketPrice: "₹3,000/ton",
      plantingTime: "February - March",
      waterRequirement: "High",
      soilType: "Alluvial",
      profitability: "medium",
      reasons: [
        "Long duration crop with steady returns",
        "Government support price available"
      ]
    },
    {
      id: "turmeric-001",
      name: "Turmeric",
      localName: "હળદર",
      confidence: 87,
      expectedYield: "8 tons/acre",
      marketPrice: "₹8,000/ton",
      plantingTime: "May - June",
      waterRequirement: "Medium",
      soilType: "Red Loam",
      profitability: "high",
      reasons: [
        "Medicinal properties increase demand",
        "Good storage life",
        "Organic farming potential"
      ]
    }
  ];

  // Filter recommendations based on search and filters
  const filteredRecommendations = allRecommendations.filter(rec => {
    const matchesSearch = rec.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rec.localName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesProfitability = profitabilityFilter === "all" || rec.profitability === profitabilityFilter;
    
    // Simple season mapping based on planting time
    const getSeason = (plantingTime: string) => {
      if (plantingTime.includes("October") || plantingTime.includes("November")) return "rabi";
      if (plantingTime.includes("June") || plantingTime.includes("July")) return "kharif";
      if (plantingTime.includes("February") || plantingTime.includes("March")) return "zaid";
      return "all";
    };
    
    const matchesSeason = seasonFilter === "all" || getSeason(rec.plantingTime) === seasonFilter;
    
    return matchesSearch && matchesProfitability && matchesSeason;
  });

  const getTotalRecommendations = () => allRecommendations.length;
  const getHighConfidenceCount = () => allRecommendations.filter(rec => rec.confidence >= 85).length;
  const getHighProfitabilityCount = () => allRecommendations.filter(rec => rec.profitability === "high").length;

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold flex items-center gap-3 break-words">
            <Brain className="h-8 w-8 text-primary flex-shrink-0" />
            AI Crop Recommendations
          </h1>
          <p className="text-muted-foreground mt-2 break-words">
            Personalized crop suggestions based on your soil, climate, and market conditions
          </p>
        </div>
        
        <div className="flex gap-2 flex-shrink-0">
          <Badge variant="outline" className="bg-green-50">
            <TrendingUp className="h-3 w-3 mr-1 flex-shrink-0" />
            {getHighConfidenceCount()} High Confidence
          </Badge>
          <Badge variant="outline" className="bg-blue-50">
            <Calendar className="h-3 w-3 mr-1 flex-shrink-0" />
            {getTotalRecommendations()} Total
          </Badge>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Recommendations</p>
                <p className="text-2xl font-bold">{getTotalRecommendations()}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Brain className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">High Confidence</p>
                <p className="text-2xl font-bold">{getHighConfidenceCount()}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">High Profitability</p>
                <p className="text-2xl font-bold">{getHighProfitabilityCount()}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <Search className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              <Input
                placeholder="Search crops by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-sm"
              />
            </div>
            
            <div className="flex gap-2 flex-shrink-0">
              <Select value={profitabilityFilter} onValueChange={(value: any) => setProfitabilityFilter(value)}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Profitability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>

              <Select value={seasonFilter} onValueChange={(value: any) => setSeasonFilter(value)}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Season" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Seasons</SelectItem>
                  <SelectItem value="rabi">Rabi</SelectItem>
                  <SelectItem value="kharif">Kharif</SelectItem>
                  <SelectItem value="zaid">Zaid</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            Recommended Crops ({filteredRecommendations.length})
          </h2>
          {filteredRecommendations.length > 0 && (
            <Badge variant="outline" className="bg-green-50">
              AI Powered Recommendations
            </Badge>
          )}
        </div>

        {filteredRecommendations.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Brain className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Recommendations Found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search terms or filters to see more recommendations.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecommendations.map((recommendation) => (
              <CropRecommendationCard
                key={recommendation.id}
                recommendation={recommendation}
                onViewDetails={(cropId) => console.log(`View details for crop: ${cropId}`)}
                onSaveForLater={(cropId) => console.log(`Save crop for later: ${cropId}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}