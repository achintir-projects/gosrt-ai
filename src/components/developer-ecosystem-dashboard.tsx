"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Download, 
  Code, 
  Package, 
  Users, 
  Star, 
  ExternalLink, 
  Play, 
  CheckCircle, 
  AlertCircle, 
  Clock,
  Search,
  Filter,
  Shield,
  Globe,
  Zap
} from "lucide-react"

interface SDKPackage {
  id: string
  name: string
  version: string
  language: 'PYTHON' | 'JAVASCRIPT' | 'JAVA'
  description?: string
  packageData: string
  documentation: string
  status: 'ACTIVE' | 'DEPRECATED' | 'BETA'
  downloadCount: number
  createdAt: string
  updatedAt: string
}

interface MarketplaceAsset {
  id: string
  name: string
  type: 'DSL_RULE' | 'AGENT_PACK' | 'COMPLIANCE_ASSET'
  description?: string
  assetData: string
  price?: number
  creatorId: string
  rating: number
  downloadCount: number
  status: 'ACTIVE' | 'REVIEW' | 'SUSPENDED'
  createdAt: string
  updatedAt: string
}

interface SandboxSession {
  id: string
  name: string
  regulatorId: string
  description?: string
  testData: string
  status: 'ACTIVE' | 'COMPLETED' | 'FAILED'
  results?: string
  coSigned: boolean
  createdAt: string
  updatedAt: string
}

export function DeveloperEcosystemDashboard() {
  const [sdkPackages, setSdkPackages] = useState<SDKPackage[]>([])
  const [marketplaceAssets, setMarketplaceAssets] = useState<MarketplaceAsset[]>([])
  const [sandboxSessions, setSandboxSessions] = useState<SandboxSession[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedLanguage, setSelectedLanguage] = useState("all")
  const [selectedType, setSelectedType] = useState("all")

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch SDK packages
      const sdkResponse = await fetch('/api/sdk')
      const sdkData = await sdkResponse.json()
      if (sdkData.success) {
        setSdkPackages(sdkData.sdks || [])
      }
      
      // Fetch marketplace assets
      const marketplaceResponse = await fetch('/api/marketplace')
      const marketplaceData = await marketplaceResponse.json()
      if (marketplaceData.success) {
        setMarketplaceAssets(marketplaceData.assets || [])
      }
      
      // Fetch sandbox sessions
      const sandboxResponse = await fetch('/api/sandbox')
      const sandboxData = await sandboxResponse.json()
      if (sandboxData.success) {
        setSandboxSessions(sandboxData.sessions || [])
      }
    } catch (error) {
      console.error('Error fetching developer ecosystem data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadSDK = async (sdkId: string) => {
    try {
      const response = await fetch('/api/sdk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'download', sdkId }),
      })
      
      const result = await response.json()
      
      if (result.success) {
        // Create download link
        const blob = new Blob([result.sdk.packageData], { type: 'text/plain' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${result.sdk.name.toLowerCase().replace(/\s+/g, '-')}-${result.sdk.version}.txt`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
        
        alert(`Successfully downloaded ${result.sdk.name}`)
      } else {
        alert(`Failed to download SDK: ${result.error}`)
      }
    } catch (error) {
      alert('Network error during SDK download')
    }
  }

  const handleDownloadAsset = async (assetId: string) => {
    try {
      const response = await fetch('/api/marketplace', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'download', assetId }),
      })
      
      const result = await response.json()
      
      if (result.success) {
        // Create download link
        const blob = new Blob([result.asset.assetData], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${result.asset.name.toLowerCase().replace(/\s+/g, '-')}.json`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
        
        alert(`Successfully downloaded ${result.asset.name}`)
      } else {
        alert(`Failed to download asset: ${result.error}`)
      }
    } catch (error) {
      alert('Network error during asset download')
    }
  }

  const handleExecuteSandbox = async (sessionId: string) => {
    try {
      const response = await fetch('/api/sandbox', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'execute', sessionId }),
      })
      
      const result = await response.json()
      
      if (result.success) {
        alert(`Successfully executed sandbox session: ${result.session.name}`)
        // Refresh data
        fetchData()
      } else {
        alert(`Failed to execute sandbox: ${result.error}`)
      }
    } catch (error) {
      alert('Network error during sandbox execution')
    }
  }

  const getLanguageColor = (language: string) => {
    switch (language) {
      case 'PYTHON': return 'text-blue-600 bg-blue-50'
      case 'JAVASCRIPT': return 'text-yellow-600 bg-yellow-50'
      case 'JAVA': return 'text-red-600 bg-red-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getAssetTypeColor = (type: string) => {
    switch (type) {
      case 'DSL_RULE': return 'text-purple-600 bg-purple-50'
      case 'AGENT_PACK': return 'text-green-600 bg-green-50'
      case 'COMPLIANCE_ASSET': return 'text-orange-600 bg-orange-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'text-green-600'
      case 'COMPLETED': return 'text-green-600'
      case 'BETA': return 'text-yellow-600'
      case 'REVIEW': return 'text-yellow-600'
      case 'FAILED': return 'text-red-600'
      case 'SUSPENDED': return 'text-red-600'
      case 'DEPRECATED': return 'text-gray-600'
      default: return 'text-gray-600'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ACTIVE':
      case 'COMPLETED':
        return <CheckCircle className="h-4 w-4" />
      case 'FAILED':
        return <AlertCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Package className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading Developer Ecosystem...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Developer Ecosystem</h2>
            <p className="text-muted-foreground">SDKs, Marketplace, and Regulatory Sandbox</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="px-3 py-1">
              <Code className="w-3 h-3 mr-1" />
              {sdkPackages.length} SDKs
            </Badge>
            <Badge variant="outline" className="px-3 py-1">
              <Package className="w-3 h-3 mr-1" />
              {marketplaceAssets.length} Assets
            </Badge>
            <Badge variant="outline" className="px-3 py-1">
              <Shield className="w-3 h-3 mr-1" />
              {sandboxSessions.length} Sessions
            </Badge>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total SDK Downloads</p>
                <p className="text-2xl font-bold">
                  {sdkPackages.reduce((acc, sdk) => acc + sdk.downloadCount, 0).toLocaleString()}
                </p>
              </div>
              <Download className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Assets</p>
                <p className="text-2xl font-bold">
                  {marketplaceAssets.filter(asset => asset.status === 'ACTIVE').length}
                </p>
              </div>
              <Package className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Co-Signed Sessions</p>
                <p className="text-2xl font-bold">
                  {sandboxSessions.filter(session => session.coSigned).length}
                </p>
              </div>
              <Shield className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Asset Rating</p>
                <p className="text-2xl font-bold">
                  {marketplaceAssets.length > 0 
                    ? (marketplaceAssets.reduce((acc, asset) => acc + asset.rating, 0) / marketplaceAssets.length).toFixed(1)
                    : '0.0'
                  }
                </p>
              </div>
              <Star className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="sdks" className="space-y-6">
        <TabsList>
          <TabsTrigger value="sdks">SDK Packages</TabsTrigger>
          <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
          <TabsTrigger value="sandbox">Regulator Sandbox</TabsTrigger>
        </TabsList>

        <TabsContent value="sdks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5" />
                SDK Packages
              </CardTitle>
              <CardDescription>Download SDK stubs for Python, JavaScript/TypeScript, and Java</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Filters */}
                <div className="flex items-center space-x-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search SDKs..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Languages</SelectItem>
                      <SelectItem value="PYTHON">Python</SelectItem>
                      <SelectItem value="JAVASCRIPT">JavaScript</SelectItem>
                      <SelectItem value="JAVA">Java</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* SDK Table */}
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Language</TableHead>
                        <TableHead>Version</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Downloads</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sdkPackages
                        .filter(sdk => 
                          sdk.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
                          (selectedLanguage === "all" || sdk.language === selectedLanguage)
                        )
                        .map((sdk) => (
                          <TableRow key={sdk.id}>
                            <TableCell>
                              <div>
                                <p className="font-medium">{sdk.name}</p>
                                <p className="text-sm text-muted-foreground">{sdk.description}</p>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge className={getLanguageColor(sdk.language)}>
                                {sdk.language}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline">{sdk.version}</Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1">
                                {getStatusIcon(sdk.status)}
                                <span className={`text-sm ${getStatusColor(sdk.status)}`}>
                                  {sdk.status}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <span className="text-sm text-muted-foreground">
                                {sdk.downloadCount.toLocaleString()}
                              </span>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => handleDownloadSDK(sdk.id)}
                                >
                                  <Download className="w-3 h-3 mr-1" />
                                  Download
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <ExternalLink className="w-3 h-3" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="marketplace" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Compliance Asset Marketplace
              </CardTitle>
              <CardDescription>Discover, download, and test compliance assets</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Filters */}
                <div className="flex items-center space-x-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search assets..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="DSL_RULE">DSL Rules</SelectItem>
                      <SelectItem value="AGENT_PACK">Agent Packs</SelectItem>
                      <SelectItem value="COMPLIANCE_ASSET">Compliance Assets</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Assets Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {marketplaceAssets
                    .filter(asset => 
                      asset.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
                      (selectedType === "all" || asset.type === selectedType)
                    )
                    .map((asset) => (
                      <Card key={asset.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <h3 className="font-semibold text-sm">{asset.name}</h3>
                              <Badge className={`text-xs ${getAssetTypeColor(asset.type)} mt-1`}>
                                {asset.type.replace('_', ' ')}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 text-yellow-500 fill-current" />
                              <span className="text-xs">{asset.rating.toFixed(1)}</span>
                            </div>
                          </div>
                          
                          <p className="text-xs text-muted-foreground mb-3">
                            {asset.description}
                          </p>
                          
                          <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                            <span>by {asset.creatorId}</span>
                            <span>{asset.downloadCount} downloads</span>
                          </div>
                          
                          {asset.price && (
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-sm font-medium">${asset.price} credits</span>
                            </div>
                          )}
                          
                          <div className="flex items-center gap-2">
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="flex-1"
                              onClick={() => handleDownloadAsset(asset.id)}
                            >
                              <Download className="w-3 h-3 mr-1" />
                              Get
                            </Button>
                            <Button variant="ghost" size="sm">
                              <ExternalLink className="w-3 h-3" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sandbox" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Regulator Sandbox
              </CardTitle>
              <CardDescription>Testing environment for regulators with co-signing capabilities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Sessions Table */}
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Regulator</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Co-Signed</TableHead>
                        <TableHead>Created</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sandboxSessions.map((session) => (
                        <TableRow key={session.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{session.name}</p>
                              <p className="text-sm text-muted-foreground">{session.description}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{session.regulatorId}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              {getStatusIcon(session.status)}
                              <span className={`text-sm ${getStatusColor(session.status)}`}>
                                {session.status}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            {session.coSigned ? (
                              <Badge className="bg-green-100 text-green-800">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Yes
                              </Badge>
                            ) : (
                              <Badge variant="outline">No</Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <span className="text-sm text-muted-foreground">
                              {new Date(session.createdAt).toLocaleDateString()}
                            </span>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {session.status === 'ACTIVE' && (
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => handleExecuteSandbox(session.id)}
                                >
                                  <Play className="w-3 h-3 mr-1" />
                                  Execute
                                </Button>
                              )}
                              {session.status === 'COMPLETED' && (
                                <Button variant="ghost" size="sm">
                                  View Results
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}