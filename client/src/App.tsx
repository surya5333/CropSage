import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { ThemeProvider } from "@/components/ThemeProvider";
import ThemeToggle from "@/components/ThemeToggle";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FarmerDashboard from "@/components/FarmerDashboard";
import FarmerRegistration from "@/components/FarmerRegistration";
import DiseaseDetection from "@/components/DiseaseDetection";
import CommunityHub from "@/components/CommunityHub";
import GovernmentSchemes from "@/components/GovernmentSchemes";
import AdminPanel from "@/components/AdminPanel";
import NotFound from "@/pages/not-found";
import RecommendationsPage from "@/components/RecommendationsPage";
import IrrigationControl from "@/components/IrrigationControl";

type ViewMode = "landing" | "register" | "dashboard" | "disease" | "community" | "schemes" | "admin" | "recommendations" | "irrigation";

function CropWiseApp() {
  const [currentView, setCurrentView] = useState<ViewMode>("landing");
  const [userRole, setUserRole] = useState<"farmer" | "admin" | null>(null);
  const [isOnline, setIsOnline] = useState(true);

  const handleGetStarted = () => {
    setCurrentView("register");
  };

  const handleRegistration = (data: any) => {
    console.log("Farmer registered:", data);
    setUserRole("farmer");
    setCurrentView("dashboard");
  };

  const handleLogin = () => {
    setUserRole("farmer");
    setCurrentView("dashboard");
  };

  const handleAdminAccess = () => {
    setUserRole("admin");
    setCurrentView("admin");
  };

  const handleDiseaseDetection = () => {
    setCurrentView("disease");
  };

  const handleCommunity = () => {
    setCurrentView("community");
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case "landing":
        return (
          <div className="min-h-screen">
            <HeroSection 
              onGetStarted={handleGetStarted}
              onWatchDemo={() => console.log("Demo video opened")}
            />
            
            {/* Demo Access Buttons */}
            <div className="container px-4 py-8">
              <div className="text-center space-y-4">
                <h2 className="text-2xl font-bold">Explore the Platform</h2>
                <p className="text-muted-foreground mb-6">
                  Try different features of the CropWise AI platform
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button onClick={() => setCurrentView("register")}>
                    Farmer Registration
                  </Button>
                  <Button variant="outline" onClick={() => setCurrentView("dashboard")}>
                    Farmer Dashboard
                  </Button>
                  <Button variant="outline" onClick={() => setCurrentView("disease")}>
                    Disease Detection
                  </Button>
                  <Button variant="outline" onClick={() => setCurrentView("community")}>
                    Community Hub
                  </Button>
                  <Button variant="outline" onClick={() => setCurrentView("schemes")}>
                    Government Schemes
                  </Button>
                  <Button variant="outline" onClick={handleAdminAccess}>
                    Admin Panel
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );

      case "register":
        return (
          <div className="min-h-screen bg-muted/30 py-8">
            <div className="container px-4">
              <FarmerRegistration 
                onRegister={handleRegistration}
                onLogin={handleLogin}
              />
            </div>
          </div>
        );

      case "dashboard":
        return (
          <div className="min-h-screen bg-background">
            <div className="container px-4 py-6">
              <FarmerDashboard 
                onViewAllRecommendations={() => console.log("View all recommendations")}
                onTakeDiseasePhoto={handleDiseaseDetection}
              />
            </div>
          </div>
        );

      case "disease":
        return (
          <div className="min-h-screen bg-muted/30 py-8">
            <div className="container px-4">
              <DiseaseDetection />
            </div>
          </div>
        );

      case "community":
        return (
          <div className="min-h-screen bg-background">
            <div className="container px-4 py-6">
              <CommunityHub 
                onCreatePost={(data) => console.log("New community post:", data)}
                onLikePost={(id) => console.log("Liked post:", id)}
                onReplyToPost={(id, reply) => console.log("Reply to post:", id, reply)}
              />
            </div>
          </div>
        );

      case "schemes":
        return (
          <div className="min-h-screen bg-background">
            <div className="container px-4 py-6">
              <GovernmentSchemes 
                onApplyScheme={(id) => console.log("Apply for scheme:", id)}
                onViewDetails={(id) => console.log("View scheme details:", id)}
              />
            </div>
          </div>
        );

      case "admin":
        return (
          <div className="min-h-screen bg-background">
            <div className="container px-4 py-6">
              <AdminPanel 
                onViewFarmer={(id) => console.log("View farmer:", id)}
                onExportData={() => console.log("Export data")}
              />
            </div>
          </div>
        );

      case "recommendations":
        return (
          <div className="min-h-screen bg-background">
            <div className="container px-4 py-6">
              <RecommendationsPage />
            </div>
          </div>
        );

      case "irrigation":
        return (
          <div className="min-h-screen bg-background">
            <div className="container px-4 py-6">
              <IrrigationControl />
            </div>
          </div>
        );

      default:
        return <NotFound />;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header - shown on all pages except landing */}
      {currentView !== "landing" && (
        <Header 
          isOnline={isOnline}
          currentLanguage="English"
          userRole={userRole || "farmer"}
          userName={userRole === "admin" ? "Admin User" : "राज पटेल"}
          onNavigate={(v) => setCurrentView(v as ViewMode)}
        />
      )}

      {/* Theme Toggle - fixed position */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      {/* Navigation for demo purposes */}
      {currentView !== "landing" && (
        <div className="fixed bottom-4 left-4 z-50">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setCurrentView("landing")}
          >
            ← Back to Home
          </Button>
        </div>
      )}

      {/* Main Content */}
      <main>
        {renderCurrentView()}
      </main>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={CropWiseApp} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider defaultTheme="light" storageKey="cropwise-theme">
          <Toaster />
          <Router />
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
