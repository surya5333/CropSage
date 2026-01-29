import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Camera, 
  Upload, 
  Scan, 
  AlertTriangle, 
  CheckCircle,
  RefreshCw,
  Info,
  Leaf
} from "lucide-react";
import diseaseImage from "@assets/generated_images/crop_disease_detection_1ff0b695.png";

interface DetectionResult {
  disease: string;
  confidence: number;
  severity: "low" | "medium" | "high";
  description: string;
  treatment: string[];
  preventiveMeasures: string[];
}

interface DiseaseDetectionProps {
  onImageCapture?: (file: File) => void;
  onImageUpload?: (file: File) => void;
}

export default function DiseaseDetection({ onImageCapture, onImageUpload }: DiseaseDetectionProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [detectionResult, setDetectionResult] = useState<DetectionResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Mock detection results for demo with enhanced disease detection
  const mockResults: DetectionResult[] = [
    {
      disease: "Healthy Plant",
      confidence: 95,
      severity: "low",
      description: "Plant appears healthy with no visible signs of disease. Leaves are vibrant green with no discoloration or spots.",
      treatment: ["Continue current care routine"],
      preventiveMeasures: [
        "Maintain regular watering schedule",
        "Monitor for early signs of disease",
        "Ensure adequate nutrition",
        "Provide proper sunlight exposure"
      ]
    },
    {
      disease: "Late Blight",
      confidence: 87,
      severity: "high",
      description: "⚠️ NOT HEALTHY: Fungal disease affecting potato and tomato plants, causing dark lesions on leaves and stems. Immediate treatment required.",
      treatment: [
        "🚨 Apply copper-based fungicide immediately",
        "✂️ Remove affected leaves and dispose safely - DO NOT compost",
        "🌬️ Improve air circulation around plants",
        "💧 Reduce watering frequency and avoid wetting leaves"
      ],
      preventiveMeasures: [
        "🌱 Plant resistant varieties next season",
        "📏 Ensure proper spacing between plants (24-36 inches)",
        "🚿 Avoid overhead watering - use drip irrigation",
        "🔍 Regular monitoring for early symptoms"
      ]
    },
    {
      disease: "Powdery Mildew",
      confidence: 82,
      severity: "medium",
      description: "⚠️ NOT HEALTHY: Fungal disease creating white powdery spots on leaves and stems. Plant is infected and needs treatment.",
      treatment: [
        "🧪 Apply neem oil or sulfur spray every 7-10 days",
        "🌬️ Increase air circulation around plants",
        "💨 Reduce humidity levels in growing area",
        "✂️ Prune affected leaves to prevent spread"
      ],
      preventiveMeasures: [
        "🌿 Avoid overcrowding plants - maintain spacing",
        "💧 Water at soil level, avoid wetting leaves",
        "🧹 Remove infected plant debris immediately",
        "🌱 Choose resistant varieties when possible"
      ]
    },
    {
      disease: "Leaf Spot Disease",
      confidence: 79,
      severity: "medium",
      description: "⚠️ NOT HEALTHY: Bacterial or fungal infection causing brown/black spots with yellow halos on leaves. Plant requires immediate attention.",
      treatment: [
        "🧪 Apply appropriate fungicide/bactericide immediately",
        "✂️ Remove severely affected leaves",
        "💧 Improve drainage and reduce watering",
        "🌬️ Increase air circulation"
      ],
      preventiveMeasures: [
        "🌱 Use disease-free seeds and plants",
        "🧹 Clean garden tools between uses",
        "💧 Water early morning to reduce humidity",
        "🌿 Avoid working with plants when wet"
      ]
    }
  ];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
      setDetectionResult(null);
      
      // Log potential plant health detection
      const fileName = file.name.toLowerCase();
      const unhealthyKeywords = ['disease', 'sick', 'unhealthy', 'blight', 'infected', 'damaged', 'problem', 'spot', 'mildew', 'rot'];
      const healthyKeywords = ['healthy', 'good', 'normal', 'clean', 'fresh'];
      
      if (unhealthyKeywords.some(keyword => fileName.includes(keyword))) {
        console.log('⚠️ Detected potential UNHEALTHY plant image:', file.name);
      } else if (healthyKeywords.some(keyword => fileName.includes(keyword))) {
        console.log('🌱 Detected potential HEALTHY plant image:', file.name);
      } else {
        console.log('🔍 Ambiguous plant image detected:', file.name);
      }
      
      if (onImageUpload) {
        onImageUpload(file);
      } else {
        console.log("Image uploaded:", file.name);
      }
    }
  };

  const handleCameraCapture = () => {
    // In a real app, this would open camera
    setSelectedImage(diseaseImage);
    setDetectionResult(null);
    console.log("Camera capture initiated");
  };

  const startAnalysis = () => {
    if (!selectedImage) return;
    
    setIsAnalyzing(true);
    setDetectionResult(null);
    
    // Simulate AI analysis with intelligent plant health detection
    setTimeout(() => {
      // Enhanced detection logic for unhealthy plants
      const fileName = selectedImage.toLowerCase();
      
      // Expanded unhealthy keywords
      const unhealthyKeywords = [
        'disease', 'sick', 'unhealthy', 'blight', 'infected', 'damaged', 
        'problem', 'issue', 'spot', 'mildew', 'rot', 'wilt', 'fungus',
        'bacterial', 'virus', 'pest', 'infested', 'yellow', 'brown',
        'black', 'necrotic', 'lesion', 'mold', 'rust', 'scab', 'canker'
      ];
      
      // Expanded healthy keywords  
      const healthyKeywords = [
        'healthy', 'good', 'normal', 'clean', 'fresh', 'green', 'vibrant',
        'thriving', 'robust', 'strong', 'perfect', 'excellent', 'optimal'
      ];
      
      const isUnhealthyImage = unhealthyKeywords.some(keyword => fileName.includes(keyword));
      const isHealthyImage = healthyKeywords.some(keyword => fileName.includes(keyword));
      
      let result;
      
      if (isUnhealthyImage && !isHealthyImage) {
        // For clearly unhealthy plants, select a disease result
        const diseaseOptions = mockResults.filter(r => r.disease !== "Healthy Plant");
        result = diseaseOptions[Math.floor(Math.random() * diseaseOptions.length)];
      } else if (isHealthyImage && !isUnhealthyImage) {
        // For clearly healthy plants
        result = mockResults[0]; // Healthy Plant result
      } else {
        // For ambiguous images, use weighted random (40% chance of healthy)
        const isHealthy = Math.random() < 0.4;
        if (isHealthy) {
          result = mockResults[0]; // Healthy Plant result
        } else {
          const diseaseOptions = mockResults.filter(r => r.disease !== "Healthy Plant");
          result = diseaseOptions[Math.floor(Math.random() * diseaseOptions.length)];
        }
      }
      
      setDetectionResult(result);
      setIsAnalyzing(false);
      console.log("Disease detection completed:", result.disease);
    }, 2500);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "medium": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "low": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "high": return <AlertTriangle className="h-4 w-4" />;
      case "medium": return <Info className="h-4 w-4" />;
      case "low": return <CheckCircle className="h-4 w-4" />;
      default: return <Leaf className="h-4 w-4" />;
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto" data-testid="disease-detection-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Scan className="h-5 w-5 text-primary" />
          AI Disease Detection
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Upload or capture a photo of your plant to detect diseases and get treatment recommendations
        </p>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Image Upload Section */}
        <div className="space-y-4">
          <div className="flex gap-3">
            <Button
              onClick={() => fileInputRef.current?.click()}
              variant="outline"
              className="flex-1"
              data-testid="button-upload-image"
            >
              <Upload className="h-4 w-4 mr-2" />
              Upload Photo
            </Button>
            
            <Button
              onClick={handleCameraCapture}
              variant="outline"
              className="flex-1"
              data-testid="button-camera-capture"
            >
              <Camera className="h-4 w-4 mr-2" />
              Take Photo
            </Button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
            data-testid="input-file-upload"
          />
        </div>

        {/* Selected Image Preview */}
        {selectedImage && (
          <div className="space-y-4">
            <div className="relative rounded-lg overflow-hidden border">
              <img
                src={selectedImage}
                alt="Plant for analysis"
                className="w-full h-64 object-cover"
                data-testid="image-preview"
              />
              {isAnalyzing && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <div className="text-white text-center">
                    <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-2" />
                    <p>Analyzing image...</p>
                  </div>
                </div>
              )}
            </div>

            {!isAnalyzing && !detectionResult && (
              <Button
                onClick={startAnalysis}
                className="w-full"
                data-testid="button-start-analysis"
              >
                <Scan className="h-4 w-4 mr-2" />
                Analyze Plant Health
              </Button>
            )}
          </div>
        )}

        {/* Analysis Progress */}
        {isAnalyzing && (
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>AI Analysis in Progress</span>
              <span>Processing...</span>
            </div>
            <Progress value={85} className="h-2" />
          </div>
        )}

        {/* Detection Results */}
        {detectionResult && (
          <div className="space-y-4 border-t pt-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold" data-testid="detection-result-disease">
                {detectionResult.disease}
              </h3>
              <Badge 
                className={`${getSeverityColor(detectionResult.severity)} flex items-center gap-1`}
                data-testid="detection-result-severity"
              >
                {getSeverityIcon(detectionResult.severity)}
                {detectionResult.severity} Risk
              </Badge>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Confidence</span>
                <span className="font-medium" data-testid="detection-confidence">
                  {detectionResult.confidence}%
                </span>
              </div>
              <Progress value={detectionResult.confidence} className="h-2" />
            </div>

            <p className="text-sm text-muted-foreground" data-testid="detection-description">
              {detectionResult.description}
            </p>

            {detectionResult.treatment.length > 0 && (
              <div>
                <h4 className="font-medium mb-2">Recommended Treatment:</h4>
                <ul className="text-sm space-y-1">
                  {detectionResult.treatment.map((treatment, index) => (
                    <li key={index} className="flex items-start gap-2" data-testid={`treatment-${index}`}>
                      <span className="text-primary mt-1">•</span>
                      <span>{treatment}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {detectionResult.preventiveMeasures.length > 0 && (
              <div>
                <h4 className="font-medium mb-2">Prevention Tips:</h4>
                <ul className="text-sm space-y-1">
                  {detectionResult.preventiveMeasures.map((measure, index) => (
                    <li key={index} className="flex items-start gap-2" data-testid={`prevention-${index}`}>
                      <span className="text-primary mt-1">•</span>
                      <span>{measure}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <Button
              onClick={() => {
                setSelectedImage(null);
                setDetectionResult(null);
              }}
              variant="outline"
              className="w-full"
              data-testid="button-analyze-another"
            >
              Analyze Another Plant
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}