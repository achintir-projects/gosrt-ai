"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Search, Filter, Globe, Shield, FileText, Calendar, CheckCircle, AlertCircle, Loader2, Code, Play } from "lucide-react"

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
  trust_tier?: 'T0' | 'T1' | 'T2'
  last_sync?: string
  sync_sla?: string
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

export function KnowledgeObjectsBrowser() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDomain, setSelectedDomain] = useState("all")
  const [selectedJurisdiction, setSelectedJurisdiction] = useState("all")
  const [selectedConfidence, setSelectedConfidence] = useState("all")
  const [knowledgeObjects, setKnowledgeObjects] = useState<KnowledgeObject[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [summary, setSummary] = useState<any>(null)
  const [compilingKO, setCompilingKO] = useState<string | null>(null)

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
      console.error('Error fetching data:', err)
      setError('Network error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleCompileToDSL = async (ko: KnowledgeObject) => {
    setCompilingKO(ko.ko_id)
    try {
      const response = await fetch('/api/ko-to-dsl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ko }),
      })
      
      const result = await response.json()
      
      if (result.success) {
        // Auto-create decision bundle
        await fetch('/api/create-bundle', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ 
            dslRule: result.dslRule,
            knowledgeObject: ko 
          }),
        })
        
        // Show success message or navigate to DSL editor
        alert(`Successfully compiled ${ko.title} to DSL and created Decision Bundle`)
      } else {
        alert(`Failed to compile: ${result.error}`)
      }
    } catch (err) {
      alert('Network error during compilation')
    } finally {
      setCompilingKO(null)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading Knowledge Objects from Airtable...</p>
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

  // Extract unique domains, jurisdictions, and confidence levels from real data
  const allDomains = knowledgeObjects.length > 0 ? Array.from(new Set(knowledgeObjects.map(ko => ko.domain))) : []
  const allJurisdictions = knowledgeObjects.length > 0 ? Array.from(new Set(knowledgeObjects.flatMap(ko => ko.jurisdiction))) : []
  const allConfidenceLevels = knowledgeObjects.length > 0 ? Array.from(new Set(knowledgeObjects.map(ko => ko.confidence))) : []

  // Default options for when data is loading or empty
  const defaultDomains = ["RegTech", "Payments", "Insurance", "Digital Banking", "Crypto"]
  const defaultJurisdictions = ["United States", "United Kingdom", "Germany", "Singapore", "Australia"]
  const defaultConfidenceLevels = ["HIGH", "MEDIUM", "LOW"] // Changed to uppercase to match API

  const domains = ["all", ...(allDomains.length > 0 ? allDomains : defaultDomains)]
  const jurisdictions = ["all", ...(allJurisdictions.length > 0 ? allJurisdictions : defaultJurisdictions)]
  const confidenceLevels = ["all", ...(allConfidenceLevels.length > 0 ? allConfidenceLevels : defaultConfidenceLevels)]

  const filteredKOs = knowledgeObjects.filter(ko => {
    const matchesSearch = ko.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ko.ko_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ko.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesDomain = selectedDomain === "all" || ko.domain === selectedDomain
    const matchesJurisdiction = selectedJurisdiction === "all" || ko.jurisdiction.some(jurisdiction => jurisdiction === selectedJurisdiction)
    const matchesConfidence = selectedConfidence === "all" || ko.confidence.toUpperCase() === selectedConfidence.toUpperCase()

    return matchesSearch && matchesDomain && matchesJurisdiction && matchesConfidence
  })

  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case "HIGH": return "bg-green-100 text-green-800"
      case "MEDIUM": return "bg-yellow-100 text-yellow-800"
      case "LOW": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    return status === "validated" ? 
      <CheckCircle className="h-4 w-4 text-green-600" /> : 
      <AlertCircle className="h-4 w-4 text-yellow-600" />
  }

  const getTrustTierColor = (tier?: string) => {
    switch (tier) {
      case "T0": return "bg-red-100 text-red-800 border-red-200"
      case "T1": return "bg-blue-100 text-blue-800 border-blue-200"
      case "T2": return "bg-green-100 text-green-800 border-green-200"
      default: return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getTrustTierDescription = (tier?: string) => {
    switch (tier) {
      case "T0": return "Official Gazette"
      case "T1": return "Regulatory Agency"
      case "T2": return "Law Firm"
      default: return "Unknown"
    }
  }

  const getSyncStatusColor = (lastSync?: string, syncSla?: string) => {
    if (!lastSync) return "text-gray-500"
    
    const lastSyncTime = new Date(lastSync).getTime()
    const now = Date.now()
    const hoursSinceSync = (now - lastSyncTime) / (1000 * 60 * 60)
    
    if (hoursSinceSync < 24) return "text-green-600"
    if (hoursSinceSync < 48) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Knowledge Objects Registry</h2>
            <p className="text-muted-foreground">Browse and search regulatory knowledge objects</p>
          </div>
          <Badge variant="outline" className="px-3 py-1">
            <FileText className="w-3 h-3 mr-1" />
            {filteredKOs.length} Objects
          </Badge>
        </div>
        <Separator />
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Search & Filter
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search KOs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            {/* Simple test select */}
            <select 
              value={selectedDomain} 
              onChange={(e) => setSelectedDomain(e.target.value)}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="all">All Domains</option>
              {domains.filter(d => d !== "all").map((domain) => (
                <option key={domain} value={domain}>{domain}</option>
              ))}
            </select>
            <select 
              value={selectedJurisdiction} 
              onChange={(e) => setSelectedJurisdiction(e.target.value)}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="all">All Jurisdictions</option>
              {jurisdictions.filter(j => j !== "all").map((jurisdiction) => (
                <option key={jurisdiction} value={jurisdiction}>{jurisdiction}</option>
              ))}
            </select>
            <select 
              value={selectedConfidence} 
              onChange={(e) => setSelectedConfidence(e.target.value)}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="all">All Confidence Levels</option>
              {confidenceLevels.filter(c => c !== "all").map((confidence) => (
                <option key={confidence} value={confidence}>{confidence}</option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Knowledge Objects Table */}
      <Card>
        <CardHeader>
          <CardTitle>Knowledge Objects</CardTitle>
          <CardDescription>Regulatory knowledge objects with provenance and confidence scoring</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Domain</TableHead>
                  <TableHead>Jurisdiction</TableHead>
                  <TableHead>Trust Tier</TableHead>
                  <TableHead>Sync Status</TableHead>
                  <TableHead>Confidence</TableHead>
                  <TableHead>Publisher</TableHead>
                  <TableHead>Effective Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredKOs.map((ko) => (
                  <TableRow key={ko.ko_id}>
                    <TableCell className="font-mono text-sm">{ko.ko_id}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{ko.title}</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {ko.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{ko.domain}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {ko.jurisdiction.map((jurisdiction) => (
                          <Badge key={jurisdiction} variant="outline" className="text-xs">
                            {jurisdiction}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      {ko.trust_tier && (
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${getTrustTierColor(ko.trust_tier)}`}
                          title={getTrustTierDescription(ko.trust_tier)}
                        >
                          {ko.trust_tier}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      {ko.last_sync && (
                        <div className="flex items-center gap-1">
                          <div className={`w-2 h-2 rounded-full ${
                            getSyncStatusColor(ko.last_sync, ko.sync_sla).includes('green') ? 'bg-green-500' :
                            getSyncStatusColor(ko.last_sync, ko.sync_sla).includes('yellow') ? 'bg-yellow-500' : 'bg-red-500'
                          }`} />
                          <span className={`text-xs ${getSyncStatusColor(ko.last_sync, ko.sync_sla)}`}>
                            {new Date(ko.last_sync).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge className={getConfidenceColor(ko.confidence)}>
                        {ko.confidence}
                      </Badge>
                    </TableCell>
                    <TableCell>{ko.publisher}</TableCell>
                    <TableCell>{ko.effective_date}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {getStatusIcon(ko.status)}
                        <span className="text-sm">{ko.status}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleCompileToDSL(ko)}
                          disabled={compilingKO === ko.ko_id}
                        >
                          {compilingKO === ko.ko_id ? (
                            <>
                              <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                              Compiling
                            </>
                          ) : (
                            <>
                              <Code className="w-3 h-3 mr-1" />
                              Compile
                            </>
                          )}
                        </Button>
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total KOs</p>
                <p className="text-2xl font-bold">{summary?.totalEntries || knowledgeObjects.length}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">High Confidence</p>
                <p className="text-2xl font-bold">
                  {summary?.highConfidence || knowledgeObjects.filter(ko => ko.confidence === "HIGH").length}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Jurisdictions</p>
                <p className="text-2xl font-bold">{summary?.countries || allJurisdictions.length}</p>
              </div>
              <Globe className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Categories</p>
                <p className="text-2xl font-bold">{summary?.categories || Array.from(new Set(knowledgeObjects.map(ko => ko.category))).length}</p>
              </div>
              <Shield className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}