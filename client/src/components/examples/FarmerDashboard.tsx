import FarmerDashboard from '../FarmerDashboard';

export default function FarmerDashboardExample() {
  const sampleProfile = {
    name: "Priya Sharma",
    localName: "प्रिया शर्मा",
    farmLocation: "Jaipur, Rajasthan",
    farmSize: "3.5 acres",
    primaryCrops: ["Bajra", "Mustard", "Gram"],
    experience: "8 years"
  };

  return (
    <div className="w-full p-4">
      <FarmerDashboard 
        profile={sampleProfile}
        onViewAllRecommendations={() => console.log("Navigate to all recommendations")}
        onTakeDiseasePhoto={() => console.log("Open disease detection camera")}
      />
    </div>
  );
}