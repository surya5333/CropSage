import WeatherWidget from '../WeatherWidget';

export default function WeatherWidgetExample() {
  return (
    <div className="max-w-md mx-auto p-4">
      <WeatherWidget 
        location="Pune, Maharashtra"
        onLocationChange={(location) => console.log("Location changed to:", location)}
        onRefresh={() => console.log("Weather data refreshed")}
      />
    </div>
  );
}