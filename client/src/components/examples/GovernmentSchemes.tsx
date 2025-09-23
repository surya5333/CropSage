import GovernmentSchemes from '../GovernmentSchemes';

export default function GovernmentSchemesExample() {
  const sampleProfile = {
    location: "Punjab",
    farmSize: "2.5 acres",
    primaryCrops: ["Wheat", "Rice"],
    category: "small" as const
  };

  return (
    <div className="w-full p-4">
      <GovernmentSchemes 
        farmerProfile={sampleProfile}
        onApplyScheme={(id) => console.log("Apply for scheme:", id)}
        onViewDetails={(id) => console.log("View scheme details:", id)}
      />
    </div>
  );
}