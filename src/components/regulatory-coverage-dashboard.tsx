"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { 
  Globe, 
  MapPin, 
  Shield, 
  BarChart3, 
  TrendingUp, 
  CheckCircle, 
  AlertCircle,
  Database,
  FileText,
  Search,
  Filter,
  Calendar,
  Users,
  Loader2
} from "lucide-react"

interface CountryCoverage {
  code: string
  name: string
  region: string
  coverage: number
  totalKOs: number
  highConfidenceKOs: number
  lastUpdate: string
  categories: CategoryCoverage[]
}

interface CategoryCoverage {
  name: string
  coverage: number
  koCount: number
}

interface RegionalSummary {
  region: string
  countries: number
  totalKOs: number
  avgCoverage: number
  topCountries: string[]
}

interface KnowledgeObject {
  ko_id: string
  title: string
  jurisdiction: string[]
  domain: string
  category: string
  confidence: string
  publisher: string
  effective_date: string
  status: string
  tags: string[]
  country_code?: string
  region?: string
  source_uri?: string
}

interface AirtableResponse {
  success: boolean
  data: {
    knowledgeObjects: KnowledgeObject[]
    summary: {
      totalEntries: number
      countries: number
      categories: number
      highConfidence: number
      mediumConfidence: number
      lowConfidence: number
      regions: string[]
    }
  }
  error?: string
}

export function RegulatoryCoverageDashboard() {
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null)
  const [knowledgeObjects, setKnowledgeObjects] = useState<KnowledgeObject[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [summary, setSummary] = useState<any>(null)

  useEffect(() => {
    fetchAirtableData()
  }, [])

  const fetchAirtableData = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/airtable')
      const data: AirtableResponse = await response.json()
      
      if (data.success) {
        setKnowledgeObjects(data.data.knowledgeObjects)
        setSummary(data.data.summary)
      } else {
        setError(data.error || 'Failed to fetch data')
      }
    } catch (err) {
      setError('Network error occurred')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading Regulatory Coverage Data...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <AlertCircle className="h-8 w-8 text-red-600 mx-auto mb-4" />
          <p className="text-red-600 mb-2">Error loading data</p>
          <p className="text-muted-foreground mb-4">{error}</p>
          <Button onClick={fetchAirtableData}>Retry</Button>
        </div>
      </div>
    )
  }

  // Process knowledge objects to create country coverage data
  const countryCoverageMap = new Map<string, CountryCoverage>()
  
  knowledgeObjects.forEach(ko => {
    ko.jurisdiction.forEach(country => {
      const countryCode = ko.country_code || 'XX'
      if (!countryCoverageMap.has(country)) {
        countryCoverageMap.set(country, {
          code: countryCode,
          name: country,
          region: ko.region || 'Other',
          coverage: 0,
          totalKOs: 0,
          highConfidenceKOs: 0,
          lastUpdate: ko.effective_date,
          categories: []
        })
      }
      
      const coverage = countryCoverageMap.get(country)!
      coverage.totalKOs++
      if (ko.confidence === 'HIGH') {
        coverage.highConfidenceKOs++
      }
      
      // Update category coverage
      const existingCategory = coverage.categories.find(cat => cat.name === ko.category)
      if (existingCategory) {
        existingCategory.koCount++
      } else {
        coverage.categories.push({
          name: ko.category,
          coverage: 100, // Default to 100% for now
          koCount: 1
        })
      }
    })
  })

  // Calculate coverage percentages
  const countryCoverage: CountryCoverage[] = Array.from(countryCoverageMap.values()).map(country => {
    const coverage = Math.min(100, (country.highConfidenceKOs / country.totalKOs) * 100)
    return {
      ...country,
      coverage
    }
  })

  // Generate regional summaries
  const regionMap = new Map<string, RegionalSummary>()
  countryCoverage.forEach(country => {
    if (!regionMap.has(country.region)) {
      regionMap.set(country.region, {
        region: country.region,
        countries: 0,
        totalKOs: 0,
        avgCoverage: 0,
        topCountries: []
      })
    }
    
    const region = regionMap.get(country.region)!
    region.countries++
    region.totalKOs += country.totalKOs
    region.topCountries.push(country.name)
  })

  const regionalSummaries: RegionalSummary[] = Array.from(regionMap.values()).map(region => ({
    ...region,
    avgCoverage: region.totalKOs > 0 ? 
      countryCoverage.filter(c => c.region === region.region)
        .reduce((acc, c) => acc + c.coverage, 0) / region.countries : 0
  }))

  // Get unique categories and regions from real data
  const allCategories = Array.from(new Set(knowledgeObjects.map(ko => ko.category)))
  const allRegions = Array.from(new Set(knowledgeObjects.map(ko => ko.region || 'Other')))

  const categories = ["all", ...allCategories]
  const regions = ["all", ...allRegions]

  // Debug logging
  console.log('Available categories:', allCategories)
  console.log('Available regions:', allRegions)
  console.log('Total countries before filtering:', countryCoverage.length)

  const filteredCountries = countryCoverage.filter(country => {
    const matchesRegion = selectedRegion === "all" || country.region === selectedRegion
    const matchesCategory = selectedCategory === "all" || 
      country.categories.some(cat => cat.name === selectedCategory)
    
    // Debug logging
    console.log(`Filtering country: ${country.name}`, {
      region: country.region,
      selectedRegion,
      matchesRegion,
      categories: country.categories.map(cat => cat.name),
      selectedCategory,
      matchesCategory,
      willInclude: matchesRegion && matchesCategory
    })
    
    return matchesRegion && matchesCategory
  })

  // Debug logging
  console.log('Total countries after filtering:', filteredCountries.length)

  const getCoverageColor = (coverage: number) => {
    if (coverage >= 98) return "text-green-600"
    if (coverage >= 95) return "text-yellow-600"
    return "text-red-600"
  }

  const getCoverageBadgeColor = (coverage: number) => {
    if (coverage >= 98) return "bg-green-100 text-green-800"
    if (coverage >= 95) return "bg-yellow-100 text-yellow-800"
    return "bg-red-100 text-red-800"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Regulatory Coverage Dashboard</h2>
            <p className="text-muted-foreground">Global regulatory coverage across 52 countries and 9+ categories</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="px-3 py-1">
              <Globe className="w-3 h-3 mr-1" />
              52 Countries
            </Badge>
            <Badge variant="secondary" className="px-3 py-1">
              <Database className="w-3 h-3 mr-1" />
              500+ KOs
            </Badge>
          </div>
        </div>
        <Separator />
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger>
                <SelectValue placeholder="Select region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                {regions.slice(1).map(region => (
                  <SelectItem key={region} value={region}>{region}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.slice(1).map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Global Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Countries</p>
                <p className="text-2xl font-bold">{summary?.countries || countryCoverage.length}</p>
              </div>
              <Globe className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Coverage</p>
                <p className="text-2xl font-bold">
                  {countryCoverage.length > 0 ? 
                    (countryCoverage.reduce((acc, c) => acc + c.coverage, 0) / countryCoverage.length).toFixed(1) + '%' : 
                    '0%'
                  }
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">High Confidence KOs</p>
                <p className="text-2xl font-bold">{summary?.highConfidence || 0}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Regions</p>
                <p className="text-2xl font-bold">{summary?.regions?.length || regionalSummaries.length}</p>
              </div>
              <MapPin className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="countries" className="space-y-6">
        <TabsList>
          <TabsTrigger value="countries">Countries</TabsTrigger>
          <TabsTrigger value="regions">Regions</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="countries" className="space-y-6">
          {/* Country Coverage Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCountries.map((country) => (
              <Card 
                key={country.code} 
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedCountry === country.code ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => setSelectedCountry(selectedCountry === country.code ? null : country.code)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-sm">{country.name}</CardTitle>
                      <Badge className={`text-xs ${getCoverageBadgeColor(country.coverage)}`}>
                        {country.coverage.toFixed(1)}%
                      </Badge>
                    </div>
                    <div className="text-2xl">{getCountryFlag(country.code)}</div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Coverage</span>
                      <span className={`font-medium ${getCoverageColor(country.coverage)}`}>
                        {country.coverage.toFixed(1)}%
                      </span>
                    </div>
                    <Progress value={country.coverage} className="h-2" />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Knowledge Objects</span>
                      <span className="font-medium">{country.totalKOs}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>High Confidence</span>
                      <span className="font-medium text-green-600">{country.highConfidenceKOs}</span>
                    </div>
                  </div>

                  <div className="text-xs text-muted-foreground">
                    Last update: {country.lastUpdate}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Country Detail View */}
          {selectedCountry && (
            <Card>
              <CardHeader>
                <CardTitle>
                  {countryCoverage.find(c => c.code === selectedCountry)?.name} - Detailed Coverage
                </CardTitle>
              </CardHeader>
              <CardContent>
                {(() => {
                  const country = countryCoverage.find(c => c.code === selectedCountry)
                  if (!country) return null
                  
                  return (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <Card>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-sm text-muted-foreground">Total Coverage</p>
                                <p className={`text-2xl font-bold ${getCoverageColor(country.coverage)}`}>
                                  {country.coverage.toFixed(1)}%
                                </p>
                              </div>
                              <BarChart3 className="h-8 w-8 text-blue-600" />
                            </div>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-sm text-muted-foreground">Total KOs</p>
                                <p className="text-2xl font-bold">{country.totalKOs}</p>
                              </div>
                              <Database className="h-8 w-8 text-green-600" />
                            </div>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-sm text-muted-foreground">High Confidence</p>
                                <p className="text-2xl font-bold">{country.highConfidenceKOs}</p>
                              </div>
                              <CheckCircle className="h-8 w-8 text-green-600" />
                            </div>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-sm text-muted-foreground">Categories</p>
                                <p className="text-2xl font-bold">{country.categories.length}</p>
                              </div>
                              <FileText className="h-8 w-8 text-purple-600" />
                            </div>
                          </CardContent>
                        </Card>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold mb-4">Category Breakdown</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {country.categories.map((category) => (
                            <Card key={category.name}>
                              <CardContent className="p-4">
                                <div className="space-y-2">
                                  <div className="flex justify-between items-center">
                                    <span className="font-medium">{category.name}</span>
                                    <Badge className={`text-xs ${getCoverageBadgeColor(category.coverage)}`}>
                                      {category.coverage.toFixed(1)}%
                                    </Badge>
                                  </div>
                                  <Progress value={category.coverage} className="h-2" />
                                  <div className="flex justify-between text-xs text-muted-foreground">
                                    <span>{category.koCount} KOs</span>
                                    <span>{category.coverage >= 95 ? "Complete" : "Partial"}</span>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                })()}
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="regions" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {regionalSummaries.map((region) => (
              <Card key={region.region}>
                <CardHeader>
                  <CardTitle className="text-lg">{region.region}</CardTitle>
                  <CardDescription>{region.countries} countries</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Avg Coverage</span>
                      <span className={`font-medium ${getCoverageColor(region.avgCoverage)}`}>
                        {region.avgCoverage.toFixed(1)}%
                      </span>
                    </div>
                    <Progress value={region.avgCoverage} className="h-2" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Total KOs</span>
                      <span className="font-medium">{region.totalKOs}</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium mb-2">Top Countries</p>
                    <div className="space-y-1">
                      {region.topCountries.slice(0, 3).map((country, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-primary rounded-full" />
                          <span>{country}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="categories" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.slice(1).map((category) => {
              const categoryCountries = countryCoverage.filter(country => 
                country.categories.some(cat => cat.name === category)
              )
              const avgCoverage = categoryCountries.reduce((acc, country) => {
                const catCoverage = country.categories.find(cat => cat.name === category)?.coverage || 0
                return acc + catCoverage
              }, 0) / categoryCountries.length

              return (
                <Card key={category}>
                  <CardHeader>
                    <CardTitle className="text-lg">{category}</CardTitle>
                    <CardDescription>{categoryCountries.length} countries</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Avg Coverage</span>
                        <span className={`font-medium ${getCoverageColor(avgCoverage)}`}>
                          {avgCoverage.toFixed(1)}%
                        </span>
                      </div>
                      <Progress value={avgCoverage} className="h-2" />
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Countries with Coverage</p>
                      <ScrollArea className="h-[100px]">
                        <div className="space-y-1">
                          {categoryCountries.slice(0, 5).map((country) => {
                            const catCoverage = country.categories.find(cat => cat.name === category)
                            return (
                              <div key={country.code} className="flex justify-between text-sm">
                                <span>{country.name}</span>
                                <Badge className={`text-xs ${getCoverageBadgeColor(catCoverage?.coverage || 0)}`}>
                                  {catCoverage?.coverage.toFixed(1)}%
                                </Badge>
                              </div>
                            )
                          })}
                        </div>
                      </ScrollArea>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Coverage Growth Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  <BarChart3 className="h-12 w-12" />
                  <span className="ml-2">Coverage Growth Chart</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Recent Updates
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-64">
                  <div className="space-y-3">
                    {countryCoverage.slice(0, 5).map((country) => (
                      <div key={country.code} className="flex items-center justify-between p-3 border rounded">
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{getCountryFlag(country.code)}</span>
                          <div>
                            <p className="font-medium">{country.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {country.totalKOs} KOs updated
                            </p>
                          </div>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {country.lastUpdate}
                        </span>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Helper function to get country flags
function getCountryFlag(code: string): string {
  const flags: Record<string, string> = {
    "DE": "🇩🇪",
    "FR": "🇫🇷",
    "UK": "🇬🇧",
    "US": "🇺🇸",
    "AE": "🇦🇪",
    "SG": "🇸🇬",
    "AT": "🇦🇹",
    "CH": "🇨🇭",
    "DK": "🇩🇰",
    "NO": "🇳🇴",
    "FI": "🇫🇮",
    "SE": "🇸🇪",
    "NL": "🇳🇱",
    "IE": "🇮🇪",
    "ES": "🇪🇸",
    "IT": "🇮🇹",
    "PT": "🇵🇹",
    "GR": "🇬🇷",
    "BE": "🇧🇪",
    "LU": "🇱🇺",
    "PL": "🇵🇱",
    "CZ": "🇨🇿",
    "HU": "🇭🇺",
    "RO": "🇷🇴",
    "BG": "🇧🇬",
    "HR": "🇭🇷",
    "SI": "🇸🇮",
    "SK": "🇸🇰",
    "EE": "🇪🇪",
    "LV": "🇱🇻",
    "LT": "🇱🇹",
    "JP": "🇯🇵",
    "AU": "🇦🇺",
    "IN": "🇮🇳",
    "KR": "🇰🇷",
    "HK": "🇭🇰",
    "CN": "🇨🇳",
    "MY": "🇲🇾",
    "TH": "🇹🇭",
    "ID": "🇮🇩",
    "PH": "🇵🇭",
    "VN": "🇻🇳",
    "TW": "🇹🇼",
    "NZ": "🇳🇿",
    "CA": "🇨🇦",
    "MX": "🇲🇽",
    "BR": "🇧🇷",
    "AR": "🇦🇷",
    "CL": "🇨🇱",
    "CO": "🇨🇴",
    "PE": "🇵🇪",
    "VE": "🇻🇪",
    "ZA": "🇿🇦",
    "EG": "🇪🇬",
    "SA": "🇸🇦",
    "IL": "🇮🇱",
    "TR": "🇹🇷",
    "NG": "🇳🇬",
    "KE": "🇰🇪",
    "MA": "🇲🇦",
    "GH": "🇬🇭"
  }
  return flags[code] || "🏳️"
}