"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Globe, 
  Search, 
  Filter, 
  ArrowRight,
  Presentation,
  TrendingUp,
  Shield,
  Users,
  Clock,
  MapPin,
  Star
} from "lucide-react"
import { useRouter } from "next/navigation"

interface CountryPitch {
  id: string
  country: string
  region: string
  title: string
  subtitle: string
  status: "published" | "draft" | "in-development"
  regulatoryDomains: number
  currentSystems: number
  gosrtEnhancements: number
  lastUpdated: string
  estimatedValue: string
  keyMetrics: {
    efficiencyImprovement: string
    timeToImplementation: string
    stakeholderCount: number
  }
  description: string
}

export default function CountryPitchesPage() {
  const [pitches, setPitches] = useState<CountryPitch[]>([])
  const [filteredPitches, setFilteredPitches] = useState<CountryPitch[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const router = useRouter()

  useEffect(() => {
    // Load country pitches data
    const loadPitches = async () => {
      try {
        // Simulated data - in real implementation, this would come from API
        const mockPitches: CountryPitch[] = [
          {
            id: "nigeria",
            country: "Nigeria",
            region: "Africa",
            title: "GOSRT AI: Regulatory Compliance Augmentation",
            subtitle: "Transforming Regulatory Technology Through Intelligent Enhancement",
            status: "published",
            regulatoryDomains: 7,
            currentSystems: 7,
            gosrtEnhancements: 7,
            lastUpdated: "2025-10-15",
            estimatedValue: "$2.5B",
            keyMetrics: {
              efficiencyImprovement: "70-90%",
              timeToImplementation: "8 months",
              stakeholderCount: 8
            },
            description: "Comprehensive regulatory transformation covering CBN, SEC, NAICOM, and NIBSS systems with AI-powered compliance automation."
          },
          {
            id: "ghana",
            country: "Ghana",
            region: "Africa",
            title: "GOSRT AI: Banking Regulatory Enhancement",
            subtitle: "Modernizing Ghana's Financial Regulatory Framework",
            status: "published",
            regulatoryDomains: 5,
            currentSystems: 5,
            gosrtEnhancements: 5,
            lastUpdated: "2025-10-12",
            estimatedValue: "$1.8B",
            keyMetrics: {
              efficiencyImprovement: "65-85%",
              timeToImplementation: "6 months",
              stakeholderCount: 6
            },
            description: "Enhancing Bank of Ghana's regulatory systems with intelligent compliance monitoring and automated reporting."
          },
          {
            id: "kenya",
            country: "Kenya",
            region: "Africa",
            title: "GOSRT AI: Fintech Regulatory Revolution",
            subtitle: "Empowering Kenya's Digital Financial Services",
            status: "draft",
            regulatoryDomains: 6,
            currentSystems: 6,
            gosrtEnhancements: 6,
            lastUpdated: "2025-10-10",
            estimatedValue: "$2.1B",
            keyMetrics: {
              efficiencyImprovement: "75-90%",
              timeToImplementation: "7 months",
              stakeholderCount: 7
            },
            description: "Transforming Central Bank of Kenya's regulatory framework for the digital age with AI-powered compliance."
          },
          {
            id: "south-africa",
            country: "South Africa",
            region: "Africa",
            title: "GOSRT AI: Comprehensive Financial Regulation",
            subtitle: "Advanced Regulatory Technology for South Africa",
            status: "in-development",
            regulatoryDomains: 8,
            currentSystems: 8,
            gosrtEnhancements: 8,
            lastUpdated: "2025-10-08",
            estimatedValue: "$3.2B",
            keyMetrics: {
              efficiencyImprovement: "80-95%",
              timeToImplementation: "9 months",
              stakeholderCount: 10
            },
            description: "Comprehensive regulatory transformation covering SARB, FSCA, and all major financial regulators."
          },
          {
            id: "uae",
            country: "United Arab Emirates",
            region: "Middle East",
            title: "GOSRT AI: Digital Regulatory Excellence",
            subtitle: "Smart Regulatory Framework for UAE",
            status: "published",
            regulatoryDomains: 6,
            currentSystems: 6,
            gosrtEnhancements: 6,
            lastUpdated: "2025-10-14",
            estimatedValue: "$4.5B",
            keyMetrics: {
              efficiencyImprovement: "85-95%",
              timeToImplementation: "5 months",
              stakeholderCount: 9
            },
            description: "Advanced regulatory technology for UAE's financial free zones and central bank systems."
          },
          {
            id: "singapore",
            country: "Singapore",
            region: "Asia",
            title: "GOSRT AI: Regulatory Innovation Hub",
            subtitle: "Next-Gen Regulatory Technology for Singapore",
            status: "draft",
            regulatoryDomains: 7,
            currentSystems: 7,
            gosrtEnhancements: 7,
            lastUpdated: "2025-10-11",
            estimatedValue: "$3.8B",
            keyMetrics: {
              efficiencyImprovement: "85-95%",
              timeToImplementation: "6 months",
              stakeholderCount: 8
            },
            description: "Enhancing MAS regulatory framework with cutting-edge AI and automation capabilities."
          },
          {
            id: "uk",
            country: "United Kingdom",
            region: "Europe",
            title: "GOSRT AI: Post-Brexit Regulatory Innovation",
            subtitle: "Modernizing UK's Financial Regulatory Landscape",
            status: "in-development",
            regulatoryDomains: 9,
            currentSystems: 9,
            gosrtEnhancements: 9,
            lastUpdated: "2025-10-09",
            estimatedValue: "$5.2B",
            keyMetrics: {
              efficiencyImprovement: "75-90%",
              timeToImplementation: "10 months",
              stakeholderCount: 12
            },
            description: "Comprehensive regulatory transformation for FCA, PRA, and Bank of England systems."
          },
          {
            id: "brazil",
            country: "Brazil",
            region: "South America",
            title: "GOSRT AI: Financial Regulatory Modernization",
            subtitle: "Transforming Brazil's Financial Regulation",
            status: "published",
            regulatoryDomains: 8,
            currentSystems: 8,
            gosrtEnhancements: 8,
            lastUpdated: "2025-10-13",
            estimatedValue: "$4.1B",
            keyMetrics: {
              efficiencyImprovement: "70-85%",
              timeToImplementation: "8 months",
              stakeholderCount: 11
            },
            description: "Modernizing Central Bank of Brazil and CVM regulatory systems with AI-powered compliance."
          }
        ]
        
        setPitches(mockPitches)
        setFilteredPitches(mockPitches)
      } catch (error) {
        console.error('Error loading country pitches:', error)
      } finally {
        setLoading(false)
      }
    }

    loadPitches()
  }, [])

  useEffect(() => {
    // Filter pitches based on search and filters
    let filtered = pitches

    if (searchTerm) {
      filtered = filtered.filter(pitch => 
        pitch.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pitch.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pitch.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedRegion !== "all") {
      filtered = filtered.filter(pitch => pitch.region === selectedRegion)
    }

    if (selectedStatus !== "all") {
      filtered = filtered.filter(pitch => pitch.status === selectedStatus)
    }

    setFilteredPitches(filtered)
  }, [pitches, searchTerm, selectedRegion, selectedStatus])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-800"
      case "draft":
        return "bg-yellow-100 text-yellow-800"
      case "in-development":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "published":
        return <Star className="w-4 h-4" />
      case "draft":
        return <Clock className="w-4 h-4" />
      case "in-development":
        return <TrendingUp className="w-4 h-4" />
      default:
        return <Shield className="w-4 h-4" />
    }
  }

  const regions = Array.from(new Set(pitches.map(pitch => pitch.region)))

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Globe className="w-16 h-16 text-primary mx-auto mb-4 animate-pulse" />
          <h2 className="text-xl font-semibold">Loading Country Pitches...</h2>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => router.back()}
                className="flex items-center gap-2"
              >
                <ArrowRight className="w-4 h-4 rotate-180" />
                Back
              </Button>
              
              <div>
                <h1 className="text-3xl font-bold">Country Regulatory Pitches</h1>
                <p className="text-muted-foreground">Explore GOSRT AI regulatory transformation proposals by country</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="px-3 py-1">
                <Globe className="w-3 h-3 mr-1" />
                {pitches.length} Countries
              </Badge>
              <Badge variant="secondary" className="px-3 py-1">
                <Presentation className="w-3 h-3 mr-1" />
                {pitches.filter(p => p.status === "published").length} Published
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search countries, titles, or descriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                {regions.map(region => (
                  <SelectItem key={region} value={region}>{region}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="in-development">In Development</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Countries</p>
                  <p className="text-2xl font-bold">{pitches.length}</p>
                </div>
                <Globe className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Published</p>
                  <p className="text-2xl font-bold">{pitches.filter(p => p.status === "published").length}</p>
                </div>
                <Star className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">In Development</p>
                  <p className="text-2xl font-bold">{pitches.filter(p => p.status === "in-development").length}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Value</p>
                  <p className="text-2xl font-bold">
                    ${pitches.reduce((sum, pitch) => sum + parseFloat(pitch.estimatedValue.replace('$', '').replace('B', '')), 0)}B
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Country Pitches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPitches.map((pitch) => (
            <Card key={pitch.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <MapPin className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{pitch.country}</CardTitle>
                      <CardDescription className="text-sm">{pitch.region}</CardDescription>
                    </div>
                  </div>
                  <Badge className={getStatusColor(pitch.status)}>
                    {getStatusIcon(pitch.status)}
                    <span className="ml-1 capitalize">{pitch.status.replace('-', ' ')}</span>
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-sm mb-1">{pitch.title}</h3>
                  <p className="text-xs text-muted-foreground mb-3">{pitch.subtitle}</p>
                  <p className="text-xs text-muted-foreground line-clamp-2">{pitch.description}</p>
                </div>
                
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2 bg-muted rounded">
                    <div className="text-xs font-medium">{pitch.regulatoryDomains}</div>
                    <div className="text-xs text-muted-foreground">Domains</div>
                  </div>
                  <div className="p-2 bg-muted rounded">
                    <div className="text-xs font-medium">{pitch.currentSystems}</div>
                    <div className="text-xs text-muted-foreground">Systems</div>
                  </div>
                  <div className="p-2 bg-muted rounded">
                    <div className="text-xs font-medium">{pitch.keyMetrics.stakeholderCount}</div>
                    <div className="text-xs text-muted-foreground">Stakeholders</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{pitch.lastUpdated}</span>
                  <span className="font-semibold text-primary">{pitch.estimatedValue}</span>
                </div>
                
                <Button 
                  className="w-full mt-4 group-hover:bg-primary/90 transition-colors"
                  onClick={() => router.push(`/${pitch.id}-pitch`)}
                >
                  <Presentation className="w-4 h-4 mr-2" />
                  View Pitch
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredPitches.length === 0 && (
          <div className="text-center py-12">
            <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No country pitches found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  )
}