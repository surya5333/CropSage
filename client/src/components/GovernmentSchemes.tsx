import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Building2, 
  IndianRupee, 
  Calendar, 
  MapPin,
  Users,
  FileText,
  ExternalLink,
  Search,
  Filter,
  CheckCircle,
  Clock,
  AlertCircle,
  Leaf,
  Tractor,
  Droplets,
  Zap
} from "lucide-react";

interface GovernmentScheme {
  id: string;
  name: string;
  localName: string;
  description: string;
  benefits: string[];
  eligibility: string[];
  subsidy: string;
  maxAmount: string;
  deadline: string;
  state: string;
  category: "subsidy" | "loan" | "insurance" | "equipment" | "training";
  targetCrops: string[];
  status: "active" | "upcoming" | "closing-soon";
  applicationProcess: string[];
  documentsRequired: string[];
  eligibilityMatch: number;
}

interface GovernmentSchemesProps {
  farmerProfile?: {
    location: string;
    farmSize: string;
    primaryCrops: string[];
    category: "small" | "marginal" | "large";
  };
  onApplyScheme?: (schemeId: string) => void;
  onViewDetails?: (schemeId: string) => void;
}

export default function GovernmentSchemes({ 
  farmerProfile,
  onApplyScheme,
  onViewDetails 
}: GovernmentSchemesProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedState, setSelectedState] = useState<string>("all");

  // Default farmer profile for demo
  const defaultProfile = {
    location: "Maharashtra",
    farmSize: "3.5 acres",
    primaryCrops: ["Cotton", "Wheat"],
    category: "small" as const
  };

  const currentProfile = farmerProfile || defaultProfile;

  const schemes: GovernmentScheme[] = [
    {
      id: "pmkisan",
      name: "PM-KISAN Samman Nidhi",
      localName: "पीएम-किसान सम्मान निधि",
      description: "Income support scheme providing ₹6,000 annually to eligible farmer families",
      benefits: [
        "Direct cash transfer of ₹6,000 per year",
        "Payment in three installments of ₹2,000 each",
        "No application fee required"
      ],
      eligibility: [
        "Small and marginal farmers",
        "Own cultivable land",
        "Valid Aadhaar card",
        "Bank account linked with Aadhaar"
      ],
      subsidy: "100% Central Grant",
      maxAmount: "₹6,000 per year",
      deadline: "Ongoing enrollment",
      state: "All India",
      category: "subsidy",
      targetCrops: ["All crops"],
      status: "active",
      applicationProcess: [
        "Visit PM-KISAN portal or CSC",
        "Fill application with land records",
        "Submit required documents",
        "Verification by local authorities"
      ],
      documentsRequired: ["Aadhaar card", "Bank account details", "Land ownership papers"],
      eligibilityMatch: 95
    },
    {
      id: "pmfby",
      name: "Pradhan Mantri Fasal Bima Yojana",
      localName: "प्रधानमंत्री फसल बीमा योजना",
      description: "Crop insurance scheme protecting farmers against crop losses due to natural calamities",
      benefits: [
        "Premium subsidy up to 85%",
        "Coverage for pre-sowing to post-harvest losses",
        "Quick settlement of claims",
        "Use of technology for claim assessment"
      ],
      eligibility: [
        "All farmers growing notified crops",
        "Both loanee and non-loanee farmers eligible",
        "Must have insurable interest in the crop"
      ],
      subsidy: "Central: 50%, State: 35%",
      maxAmount: "Sum insured as per crop",
      deadline: "Before sowing season",
      state: "All India",
      category: "insurance",
      targetCrops: ["Cotton", "Wheat", "Rice", "Sugarcane"],
      status: "active",
      applicationProcess: [
        "Contact nearest bank or insurance company",
        "Fill application form with crop details",
        "Pay farmer's share of premium",
        "Receive insurance certificate"
      ],
      documentsRequired: ["Aadhaar card", "Bank account", "Land records", "Sowing certificate"],
      eligibilityMatch: 88
    },
    {
      id: "smam",
      name: "Sub Mission on Agricultural Mechanization",
      localName: "कृषि यंत्रीकरण पर उप मिशन",
      description: "Financial assistance for purchase of agricultural machinery and equipment",
      benefits: [
        "Subsidy up to 50% on machinery",
        "Priority to women farmers and SC/ST",
        "Custom hiring centers support",
        "Training on machinery operation"
      ],
      eligibility: [
        "Individual farmers with minimum land holding",
        "Farmer Producer Organizations",
        "Self Help Groups",
        "Cooperative societies"
      ],
      subsidy: "25-50% of machinery cost",
      maxAmount: "₹1.25 lakh per beneficiary",
      deadline: "31st March 2024",
      state: "Maharashtra",
      category: "equipment",
      targetCrops: ["Cotton", "Wheat", "Rice"],
      status: "closing-soon",
      applicationProcess: [
        "Apply through state agriculture department portal",
        "Select machinery from approved list",
        "Document verification",
        "Purchase machinery and claim subsidy"
      ],
      documentsRequired: ["Land records", "Aadhaar card", "Bank account", "Machinery quotation"],
      eligibilityMatch: 82
    },
    {
      id: "pmksy",
      name: "Pradhan Mantri Krishi Sinchayee Yojana",
      localName: "प्रधानमंत्री कृषि सिंचाई योजना",
      description: "Irrigation scheme to improve water use efficiency and expand irrigated area",
      benefits: [
        "Subsidy on drip and sprinkler irrigation",
        "Water harvesting structures support",
        "Micro irrigation system installation",
        "Technical support and training"
      ],
      eligibility: [
        "All categories of farmers",
        "Minimum 0.5 acre land holding",
        "Valid water source available",
        "Commitment to adopt water-efficient practices"
      ],
      subsidy: "55% for general, 75% for SC/ST",
      maxAmount: "₹1.5 lakh per hectare",
      deadline: "Rolling basis",
      state: "All India",
      category: "equipment",
      targetCrops: ["Cotton", "Vegetables", "Fruits"],
      status: "active",
      applicationProcess: [
        "Apply at district collector office",
        "Technical verification of land",
        "Approve irrigation plan",
        "Install system and receive subsidy"
      ],
      documentsRequired: ["Land documents", "Water source certificate", "Bank account", "Aadhaar"],
      eligibilityMatch: 78
    },
    {
      id: "atma",
      name: "Agricultural Technology Management Agency",
      localName: "कृषि प्रौद्योगिकी प्रबंधन एजेंसी",
      description: "Extension services and farmer training programs for modern agricultural practices",
      benefits: [
        "Free training on latest farming techniques",
        "Demonstration plots for new varieties",
        "Exposure visits to progressive farms",
        "Input support for demonstrations"
      ],
      eligibility: [
        "All farmers in the district",
        "Farmer Interest Groups",
        "Progressive farmers",
        "Women farmers get priority"
      ],
      subsidy: "100% funded program",
      maxAmount: "Free training programs",
      deadline: "Year-round enrollment",
      state: "All India",
      category: "training",
      targetCrops: ["All crops"],
      status: "active",
      applicationProcess: [
        "Contact local Agriculture Extension Officer",
        "Register for training programs",
        "Attend sessions and demonstrations",
        "Receive certificates"
      ],
      documentsRequired: ["Farmer registration", "Aadhaar card"],
      eligibilityMatch: 75
    }
  ];

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "subsidy", label: "Subsidies" },
    { value: "loan", label: "Loans" },
    { value: "insurance", label: "Insurance" },
    { value: "equipment", label: "Equipment" },
    { value: "training", label: "Training" }
  ];

  const states = [
    { value: "all", label: "All States" },
    { value: "Maharashtra", label: "Maharashtra" },
    { value: "Punjab", label: "Punjab" },
    { value: "Gujarat", label: "Gujarat" },
    { value: "Uttar Pradesh", label: "Uttar Pradesh" },
    { value: "All India", label: "All India" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "upcoming": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "closing-soon": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active": return <CheckCircle className="h-4 w-4" />;
      case "upcoming": return <Clock className="h-4 w-4" />;
      case "closing-soon": return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "subsidy": return <IndianRupee className="h-4 w-4" />;
      case "loan": return <Building2 className="h-4 w-4" />;
      case "insurance": return <FileText className="h-4 w-4" />;
      case "equipment": return <Tractor className="h-4 w-4" />;
      case "training": return <Users className="h-4 w-4" />;
      default: return <Leaf className="h-4 w-4" />;
    }
  };

  const filteredSchemes = schemes.filter(scheme => {
    const matchesSearch = scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         scheme.localName.includes(searchTerm) ||
                         scheme.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || scheme.category === selectedCategory;
    const matchesState = selectedState === "all" || scheme.state === selectedState || scheme.state === "All India";
    return matchesSearch && matchesCategory && matchesState;
  });

  const sortedSchemes = filteredSchemes.sort((a, b) => b.eligibilityMatch - a.eligibilityMatch);

  const handleApplyScheme = (schemeId: string) => {
    if (onApplyScheme) {
      onApplyScheme(schemeId);
    } else {
      console.log(`Apply for scheme: ${schemeId}`);
    }
  };

  const handleViewDetails = (schemeId: string) => {
    if (onViewDetails) {
      onViewDetails(schemeId);
    } else {
      console.log(`View details for scheme: ${schemeId}`);
    }
  };

  return (
    <div className="w-full space-y-6" data-testid="government-schemes">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-primary" />
            Government Scheme Recommender
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Discover government schemes, subsidies, and support programs tailored for your farming needs
          </p>
        </CardHeader>
      </Card>

      {/* Farmer Profile Summary */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span>{currentProfile.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Leaf className="h-4 w-4 text-muted-foreground" />
              <span>{currentProfile.farmSize}</span>
            </div>
            <div className="flex items-center gap-2">
              <Tractor className="h-4 w-4 text-muted-foreground" />
              <span>{currentProfile.category} farmer</span>
            </div>
            <div className="flex gap-1">
              {currentProfile.primaryCrops.map(crop => (
                <Badge key={crop} variant="secondary" className="text-xs">
                  {crop}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search schemes by name, category, or benefits..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-schemes"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="sm:w-48" data-testid="select-category">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedState} onValueChange={setSelectedState}>
                <SelectTrigger className="sm:w-48" data-testid="select-state">
                  <SelectValue placeholder="State" />
                </SelectTrigger>
                <SelectContent>
                  {states.map(state => (
                    <SelectItem key={state.value} value={state.value}>
                      {state.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Schemes List */}
      <div className="space-y-4">
        {sortedSchemes.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8">
              <Building2 className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground">No schemes found matching your criteria</p>
            </CardContent>
          </Card>
        ) : (
          sortedSchemes.map((scheme) => (
            <Card key={scheme.id} className="hover-elevate" data-testid={`scheme-card-${scheme.id}`}>
              <CardContent className="p-6">
                {/* Scheme Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        {getCategoryIcon(scheme.category)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg" data-testid={`scheme-name-${scheme.id}`}>
                          {scheme.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">{scheme.localName}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <Badge 
                      className={`${getStatusColor(scheme.status)} flex items-center gap-1`}
                      data-testid={`status-${scheme.id}`}
                    >
                      {getStatusIcon(scheme.status)}
                      <span className="capitalize">{scheme.status.replace('-', ' ')}</span>
                    </Badge>
                    <div className="text-right">
                      <p className="text-sm font-medium text-primary">
                        {scheme.eligibilityMatch}% Match
                      </p>
                      <p className="text-xs text-muted-foreground">Eligibility</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4" data-testid={`description-${scheme.id}`}>
                  {scheme.description}
                </p>

                {/* Key Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <IndianRupee className="h-4 w-4 text-green-600" />
                    <div>
                      <p className="text-xs text-muted-foreground">Max Amount</p>
                      <p className="text-sm font-medium">{scheme.maxAmount}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-blue-600" />
                    <div>
                      <p className="text-xs text-muted-foreground">Deadline</p>
                      <p className="text-sm font-medium">{scheme.deadline}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-purple-600" />
                    <div>
                      <p className="text-xs text-muted-foreground">Coverage</p>
                      <p className="text-sm font-medium">{scheme.state}</p>
                    </div>
                  </div>
                </div>

                {/* Benefits */}
                <div className="mb-4">
                  <h4 className="font-medium mb-2">Key Benefits:</h4>
                  <ul className="text-sm space-y-1">
                    {scheme.benefits.slice(0, 3).map((benefit, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="h-3 w-3 text-green-600 mt-1 flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Target Crops */}
                <div className="mb-4">
                  <h4 className="font-medium mb-2">Applicable Crops:</h4>
                  <div className="flex flex-wrap gap-1">
                    {scheme.targetCrops.map(crop => (
                      <Badge key={crop} variant="outline" className="text-xs">
                        {crop}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t">
                  <Button 
                    onClick={() => handleApplyScheme(scheme.id)}
                    className="flex-1"
                    data-testid={`button-apply-${scheme.id}`}
                  >
                    Apply Now
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => handleViewDetails(scheme.id)}
                    data-testid={`button-details-${scheme.id}`}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card data-testid="stat-total-schemes">
          <CardContent className="p-4 text-center">
            <Building2 className="h-8 w-8 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold">{schemes.length}</p>
            <p className="text-sm text-muted-foreground">Total Schemes</p>
          </CardContent>
        </Card>

        <Card data-testid="stat-active-schemes">
          <CardContent className="p-4 text-center">
            <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-500" />
            <p className="text-2xl font-bold">{schemes.filter(s => s.status === "active").length}</p>
            <p className="text-sm text-muted-foreground">Active Schemes</p>
          </CardContent>
        </Card>

        <Card data-testid="stat-eligible-schemes">
          <CardContent className="p-4 text-center">
            <Users className="h-8 w-8 mx-auto mb-2 text-blue-500" />
            <p className="text-2xl font-bold">{schemes.filter(s => s.eligibilityMatch > 75).length}</p>
            <p className="text-sm text-muted-foreground">High Match</p>
          </CardContent>
        </Card>

        <Card data-testid="stat-max-benefit">
          <CardContent className="p-4 text-center">
            <IndianRupee className="h-8 w-8 mx-auto mb-2 text-chart-1" />
            <p className="text-2xl font-bold">₹6L+</p>
            <p className="text-sm text-muted-foreground">Potential Benefits</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}