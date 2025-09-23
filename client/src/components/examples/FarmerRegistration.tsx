import FarmerRegistration from '../FarmerRegistration';

export default function FarmerRegistrationExample() {
  return (
    <div className="w-full p-4">
      <FarmerRegistration 
        onRegister={(data) => console.log("Farmer registered:", data)}
        onLogin={() => console.log("Login successful")}
      />
    </div>
  );
}