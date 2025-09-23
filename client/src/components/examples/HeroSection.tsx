import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return (
    <div className="w-full">
      <HeroSection 
        onGetStarted={() => console.log("Navigate to farmer registration")}
        onWatchDemo={() => console.log("Open demo video modal")}
      />
    </div>
  );
}