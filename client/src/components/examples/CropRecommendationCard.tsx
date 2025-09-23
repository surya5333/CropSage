import CropRecommendationCard from '../CropRecommendationCard';

export default function CropRecommendationCardExample() {
  const sampleRecommendation = {
    id: "wheat-001",
    name: "Winter Wheat",
    localName: "गेहूं (Gehu)",
    confidence: 92,
    expectedYield: "2.5 tons/acre",
    marketPrice: "₹25,000/ton",
    plantingTime: "October - November",
    waterRequirement: "Medium",
    soilType: "Clay Loam",
    profitability: "high" as const,
    reasons: [
      "Soil pH perfectly matches wheat requirements",
      "Expected rainfall aligns with crop needs",
      "High market demand in your region"
    ]
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <CropRecommendationCard 
        recommendation={sampleRecommendation}
        onViewDetails={(id) => console.log(`View details for: ${id}`)}
        onSaveForLater={(id) => console.log(`Save for later: ${id}`)}
      />
    </div>
  );
}