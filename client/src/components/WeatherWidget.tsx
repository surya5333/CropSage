import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Cloud, 
  Sun, 
  CloudRain, 
  Wind, 
  Droplets, 
  Thermometer,
  Eye,
  AlertTriangle,
  MapPin,
  RefreshCw
} from "lucide-react";

interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  rainfall: number;
  visibility: number;
  uvIndex: number;
  forecast: {
    day: string;
    high: number;
    low: number;
    condition: string;
    rainChance: number;
  }[];
  alerts: {
    type: "warning" | "advisory";
    message: string;
  }[];
}

interface WeatherWidgetProps {
  location?: string;
  onLocationChange?: (location: string) => void;
  onRefresh?: () => void;
}

export default function WeatherWidget({ 
  location = "Maharashtra, India",
  onLocationChange,
  onRefresh 
}: WeatherWidgetProps) {
  const [isLoading, setIsLoading] = useState(false);
  
  // Mock weather data for demo
  const [weatherData] = useState<WeatherData>({
    location: location,
    temperature: 28,
    condition: "Partly Cloudy",
    humidity: 65,
    windSpeed: 12,
    rainfall: 2.3,
    visibility: 8,
    uvIndex: 7,
    forecast: [
      { day: "Today", high: 32, low: 24, condition: "Sunny", rainChance: 10 },
      { day: "Tomorrow", high: 29, low: 22, condition: "Cloudy", rainChance: 40 },
      { day: "Wed", high: 26, low: 20, condition: "Rain", rainChance: 80 },
      { day: "Thu", high: 27, low: 21, condition: "Partly Cloudy", rainChance: 30 },
      { day: "Fri", high: 30, low: 23, condition: "Sunny", rainChance: 5 }
    ],
    alerts: [
      {
        type: "warning",
        message: "Heavy rainfall expected Wednesday. Consider delaying planting activities."
      },
      {
        type: "advisory", 
        message: "High UV index forecasted. Protect crops from excessive sun exposure."
      }
    ]
  });

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "sunny": return <Sun className="h-6 w-6 text-yellow-500" />;
      case "cloudy":
      case "partly cloudy": return <Cloud className="h-6 w-6 text-gray-500" />;
      case "rain": return <CloudRain className="h-6 w-6 text-blue-500" />;
      default: return <Sun className="h-6 w-6 text-yellow-500" />;
    }
  };

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (onRefresh) {
        onRefresh();
      } else {
        console.log("Weather data refreshed");
      }
    }, 1000);
  };

  return (
    <Card className="w-full" data-testid="weather-widget">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between min-w-0">
          <CardTitle className="flex items-center gap-2 min-w-0">
            <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
            <span className="truncate">Weather Forecast</span>
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRefresh}
            disabled={isLoading}
            data-testid="button-refresh-weather"
            className="flex-shrink-0"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
        <p className="text-sm text-muted-foreground truncate" data-testid="weather-location">
          {weatherData.location}
        </p>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Current Weather */}
        <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
          <div className="flex items-center gap-3">
            {getWeatherIcon(weatherData.condition)}
            <div>
              <div className="text-2xl font-bold" data-testid="current-temperature">
                {weatherData.temperature}°C
              </div>
              <div className="text-sm text-muted-foreground" data-testid="current-condition">
                {weatherData.condition}
              </div>
            </div>
          </div>
        </div>

        {/* Weather Details Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2" data-testid="humidity-info">
            <Droplets className="h-4 w-4 text-blue-500" />
            <div>
              <p className="text-xs text-muted-foreground">Humidity</p>
              <p className="text-sm font-medium">{weatherData.humidity}%</p>
            </div>
          </div>

          <div className="flex items-center gap-2" data-testid="wind-info">
            <Wind className="h-4 w-4 text-gray-500" />
            <div>
              <p className="text-xs text-muted-foreground">Wind</p>
              <p className="text-sm font-medium">{weatherData.windSpeed} km/h</p>
            </div>
          </div>

          <div className="flex items-center gap-2" data-testid="rainfall-info">
            <CloudRain className="h-4 w-4 text-blue-600" />
            <div>
              <p className="text-xs text-muted-foreground">Rainfall</p>
              <p className="text-sm font-medium">{weatherData.rainfall} mm</p>
            </div>
          </div>

          <div className="flex items-center gap-2" data-testid="visibility-info">
            <Eye className="h-4 w-4 text-purple-500" />
            <div>
              <p className="text-xs text-muted-foreground">Visibility</p>
              <p className="text-sm font-medium">{weatherData.visibility} km</p>
            </div>
          </div>
        </div>

        {/* 5-Day Forecast */}
        <div>
          <h4 className="font-medium mb-3">5-Day Forecast</h4>
          <div className="space-y-2">
            {weatherData.forecast.map((day, index) => (
              <div 
                key={index} 
                className="flex items-center justify-between p-3 rounded-lg hover-elevate min-w-0"
                data-testid={`forecast-day-${index}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {getWeatherIcon(day.condition)}
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{day.day}</p>
                    <p className="text-xs text-muted-foreground truncate">{day.condition}</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-medium">
                    {day.high}°/{day.low}°
                  </p>
                  <p className="text-xs text-blue-600">{day.rainChance}% rain</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weather Alerts */}
        {weatherData.alerts.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium">Agricultural Alerts</h4>
            {weatherData.alerts.map((alert, index) => (
              <Badge
                key={index}
                variant={alert.type === "warning" ? "destructive" : "secondary"}
                className="w-full justify-start p-3 h-auto text-left min-w-0"
                data-testid={`weather-alert-${index}`}
              >
                <AlertTriangle className="h-4 w-4 mr-2 flex-shrink-0" />
                <span className="text-sm truncate">{alert.message}</span>
              </Badge>
            ))}
          </div>
        )}

        {/* Agricultural Advice */}
        <div className="border-t pt-4">
          <h4 className="font-medium mb-2">Today's Farming Advice</h4>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>• Good day for irrigation - humidity levels optimal</p>
            <p>• Consider covering sensitive crops from afternoon sun</p>
            <p>• Wind conditions favorable for pesticide application</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}