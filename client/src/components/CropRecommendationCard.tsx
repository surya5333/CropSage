import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Leaf, 
  TrendingUp, 
  DollarSign, 
  Calendar,
  Droplets,
  Thermometer,
  Eye,
  Heart
} from "lucide-react";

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

interface CropRecommendationCardProps {
  recommendation: CropRecommendation;
  onViewDetails?: (cropId: string) => void;
  onSaveForLater?: (cropId: string) => void;
}

export default function CropRecommendationCard({ 
  recommendation, 
  onViewDetails,
  onSaveForLater 
}: CropRecommendationCardProps) {
  const [isSaved, setIsSaved] = useState(false);

  const getProfitabilityColor = (profitability: string) => {
    switch (profitability) {
      case "high": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "medium": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "low": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const handleViewDetails = () => {
    if (onViewDetails) {
      onViewDetails(recommendation.id);
    } else {
      console.log(`View details for crop: ${recommendation.name}`);
    }
  };

  const handleSaveForLater = () => {
    setIsSaved(!isSaved);
    if (onSaveForLater) {
      onSaveForLater(recommendation.id);
    } else {
      console.log(`${isSaved ? 'Unsaved' : 'Saved'} crop: ${recommendation.name}`);
    }
  };

  return (
    <Card className="hover-elevate" data-testid={`crop-card-${recommendation.id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Leaf className="h-6 w-6 text-primary" />
            </div>
            <div className="min-w-0">
              <CardTitle className="text-lg truncate" data-testid={`crop-name-${recommendation.id}`}>
                {recommendation.name}
              </CardTitle>
              <p className="text-sm text-muted-foreground truncate">{recommendation.localName}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSaveForLater}
            data-testid={`button-save-${recommendation.id}`}
            className="flex-shrink-0"
          >
            <Heart className={`h-4 w-4 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Confidence Score */}
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span>AI Confidence</span>
            <span className="font-medium">{recommendation.confidence}%</span>
          </div>
          <Progress value={recommendation.confidence} className="h-2" />
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <TrendingUp className="h-4 w-4 text-chart-1 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Expected Yield</p>
              <p className="text-sm font-medium truncate" data-testid={`yield-${recommendation.id}`}>
                {recommendation.expectedYield}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 min-w-0">
            <DollarSign className="h-4 w-4 text-chart-2 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Market Price</p>
              <p className="text-sm font-medium truncate" data-testid={`price-${recommendation.id}`}>
                {recommendation.marketPrice}
              </p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm min-w-0">
            <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            <span className="truncate">Plant: {recommendation.plantingTime}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm min-w-0">
            <Droplets className="h-4 w-4 text-blue-500 flex-shrink-0" />
            <span className="truncate">Water: {recommendation.waterRequirement}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm min-w-0">
            <Thermometer className="h-4 w-4 text-orange-500 flex-shrink-0" />
            <span className="truncate">Soil: {recommendation.soilType}</span>
          </div>
        </div>

        {/* Profitability Badge */}
        <div className="flex items-center justify-between">
          <Badge 
            className={getProfitabilityColor(recommendation.profitability)}
            data-testid={`profitability-${recommendation.id}`}
          >
            {recommendation.profitability.charAt(0).toUpperCase() + recommendation.profitability.slice(1)} Profit
          </Badge>
        </div>

        {/* Reasons */}
        <div>
          <p className="text-sm font-medium mb-2">Why recommended:</p>
          <ul className="text-sm text-muted-foreground space-y-1">
            {recommendation.reasons.slice(0, 2).map((reason, index) => (
              <li key={index} className="flex items-start gap-2 min-w-0">
                <span className="text-primary mt-1 flex-shrink-0">•</span>
                <span className="truncate">{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button 
            className="flex-1" 
            onClick={handleViewDetails}
            data-testid={`button-view-details-${recommendation.id}`}
          >
            <Eye className="h-4 w-4 mr-2" />
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}