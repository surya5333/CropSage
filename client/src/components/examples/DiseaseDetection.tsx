import DiseaseDetection from '../DiseaseDetection';

export default function DiseaseDetectionExample() {
  return (
    <div className="w-full p-4">
      <DiseaseDetection 
        onImageCapture={(file) => console.log("Camera captured:", file.name)}
        onImageUpload={(file) => console.log("Image uploaded:", file.name)}
      />
    </div>
  );
}