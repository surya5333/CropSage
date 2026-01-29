import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Globe, 
  Wifi, 
  WifiOff, 
  User, 
  Settings,
  Menu,
  X
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface HeaderProps {
  isOnline?: boolean;
  currentLanguage?: string;
  userRole?: "farmer" | "admin";
  userName?: string;
  onNavigate?: (view: string) => void;
}

export default function Header({ 
  isOnline = true, 
  currentLanguage = "English",
  userRole = "farmer",
  userName = "John Farmer",
  onNavigate
}: HeaderProps) {
  const [language, setLanguage] = useState(currentLanguage);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const languages = [
    { code: "en", name: "English" },
    { code: "hi", name: "हिंदी" },
    { code: "ta", name: "தமிழ்" },
    { code: "te", name: "తెలుగు" },
    { code: "bn", name: "বাংলা" }
  ];

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    console.log(`Language changed to: ${lang}`);
  };

  const handleNavigation = (view: string) => {
    console.log(`Navigate to: ${view}`);
    if (onNavigate) {
      onNavigate(view as any);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo and Brand */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <span className="text-sm font-bold">Cs</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-semibold">CropSage AI(VanVeda)</h1>
            <p className="text-xs text-muted-foreground">Smart Agriculture</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Button variant="ghost" data-testid="nav-dashboard" onClick={() => handleNavigation('dashboard')}>
            Dashboard
          </Button>
          <Button variant="ghost" data-testid="nav-recommendations" onClick={() => handleNavigation('recommendations')}>
            Recommendations
          </Button>
          <Button variant="ghost" data-testid="nav-irrigation" onClick={() => handleNavigation('irrigation')}>
            Irrigation
          </Button>
          <Button variant="ghost" data-testid="nav-disease-detection" onClick={() => handleNavigation('disease')}>
            Disease Detection
          </Button>
          <Button variant="ghost" data-testid="nav-community" onClick={() => handleNavigation('community')}>
            Community
          </Button>
          <Button variant="ghost" data-testid="nav-schemes" onClick={() => handleNavigation('schemes')}>
            Schemes
          </Button>
          {userRole === "admin" && (
            <Button variant="ghost" data-testid="nav-admin" onClick={() => handleNavigation('admin')}>
              Admin Panel
            </Button>
          )}
        </nav>

        {/* Status and Controls */}
        <div className="flex items-center gap-3">
          {/* Connection Status */}
          <Badge 
            variant={isOnline ? "default" : "destructive"} 
            className="hidden sm:flex items-center gap-1"
            data-testid="status-connection"
          >
            {isOnline ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
            {isOnline ? "Online" : "Offline"}
          </Badge>

          {/* Language Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" data-testid="button-language">
                <Globe className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">{language}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {languages.map((lang) => (
                <DropdownMenuItem 
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.name)}
                  data-testid={`lang-${lang.code}`}
                >
                  {lang.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" data-testid="button-user-menu">
                <User className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">{userName}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem data-testid="menu-profile">
                <User className="h-4 w-4 mr-2" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem data-testid="menu-settings">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem data-testid="menu-logout">
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile Menu Toggle */}
          <Button
            variant="outline"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t bg-background p-4">
          <nav className="flex flex-col gap-2">
            <Button variant="ghost" className="justify-start" data-testid="nav-mobile-dashboard" onClick={() => { handleNavigation('dashboard'); setIsMobileMenuOpen(false); }}>
              Dashboard
            </Button>
            <Button variant="ghost" className="justify-start" data-testid="nav-mobile-recommendations" onClick={() => { handleNavigation('recommendations'); setIsMobileMenuOpen(false); }}>
              Recommendations
            </Button>
            <Button variant="ghost" className="justify-start" data-testid="nav-mobile-irrigation" onClick={() => { handleNavigation('irrigation'); setIsMobileMenuOpen(false); }}>
              Irrigation Control
            </Button>
            <Button variant="ghost" className="justify-start" data-testid="nav-mobile-disease" onClick={() => { handleNavigation('disease'); setIsMobileMenuOpen(false); }}>
              Disease Detection
            </Button>
            <Button variant="ghost" className="justify-start" data-testid="nav-mobile-community" onClick={() => { handleNavigation('community'); setIsMobileMenuOpen(false); }}>
              Community
            </Button>
            <Button variant="ghost" className="justify-start" data-testid="nav-mobile-schemes" onClick={() => { handleNavigation('schemes'); setIsMobileMenuOpen(false); }}>
              Government Schemes
            </Button>
            {userRole === "admin" && (
              <Button variant="ghost" className="justify-start" data-testid="nav-mobile-admin" onClick={() => { handleNavigation('admin'); setIsMobileMenuOpen(false); }}>
                Admin Panel
              </Button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
