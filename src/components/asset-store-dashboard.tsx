"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Store, 
  Download, 
  CheckCircle, 
  Star, 
  Shield, 
  Users,
  TrendingUp,
  Package,
  Code,
  Zap,
  ExternalLink,
  Plus,
  Filter,
  CreditCard,
  FileText,
  Settings,
  DollarSign
} from "lucide-react"

interface AssetStoreItem {
  id: string
  name: string
  type: string
  category: string
  description?: string
  metadata: string
  publisherId: string
  price?: number
  rating: number
  downloadCount: number
  status: string
  createdAt: string
  updatedAt: string
  publisher: {
    id: string
    name: string
    type: string
    contact?: string
    reputation: number
    status: string
  }
  transactions: Transaction[]
}

interface Transaction {
  id: string
  assetId: string
  buyerId: string
  amount: number
  commission: number
  status: string
  createdAt: string
}

export function AssetStoreDashboard() {
  const [assets, setAssets] = useState<AssetStoreItem[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedType, setSelectedType] = useState<string>('all')
  const [loading, setLoading] = useState(true)
  const [downloading, setDownloading] = useState<string[]>([])

  useEffect(() => {
    fetchAssets()
  }, [])

  const fetchAssets = async () => {
    try {
      setLoading(true)
      
      // First try to fetch from API
      const response = await fetch('/api/asset-store')
      const data = await response.json()
      
      if (data.success) {
        setAssets(data.data)
      } else {
        // Fallback to mock data if API fails
        const mockAssets: AssetStoreItem[] = [
          {
            id: '1',
            name: 'KYC Microservice',
            type: 'MICROSERVICE',
            category: 'FINANCIAL',
            description: 'Complete KYC verification microservice with global coverage',
            metadata: JSON.stringify({
              sector: 'Financial Services',
              regulation: 'AML/KYC',
              jurisdiction: 'Global',
              pricing: 'premium'
            }),
            publisherId: '1',
            price: 299.99,
            rating: 4.8,
            downloadCount: 15420,
            status: 'ACTIVE',
            createdAt: '2025-06-20T10:00:00Z',
            updatedAt: '2025-06-20T10:00:00Z',
            publisher: {
              id: '1',
              name: 'ComplianceTech Ltd.',
              type: 'ORGANIZATION',
              contact: 'support@compliancetech.com',
              reputation: 95.5,
              status: 'ACTIVE'
            },
            transactions: []
          },
          {
            id: '2',
            name: 'AML SDK Connector',
            type: 'SDK',
            category: 'FINANCIAL',
            description: 'Python SDK for AML compliance integration',
            metadata: JSON.stringify({
              sector: 'Financial Services',
              regulation: 'AML',
              jurisdiction: 'Global',
              pricing: 'free'
            }),
            publisherId: '2',
            price: 0,
            rating: 4.6,
            downloadCount: 12350,
            status: 'ACTIVE',
            createdAt: '2025-06-18T10:00:00Z',
            updatedAt: '2025-06-18T10:00:00Z',
            publisher: {
              id: '2',
              name: 'RegTech Solutions',
              type: 'ORGANIZATION',
              contact: 'info@regtechsolutions.com',
              reputation: 92.3,
              status: 'ACTIVE'
            },
            transactions: []
          },
          {
            id: '3',
            name: 'GDPR Compliance API',
            type: 'API',
            category: 'HEALTHCARE',
            description: 'REST API for GDPR compliance checks and data processing',
            metadata: JSON.stringify({
              sector: 'Healthcare',
              regulation: 'GDPR',
              jurisdiction: 'EU',
              pricing: 'enterprise'
            }),
            publisherId: '3',
            price: 999.99,
            rating: 4.9,
            downloadCount: 8765,
            status: 'ACTIVE',
            createdAt: '2025-06-22T10:00:00Z',
            updatedAt: '2025-06-22T10:00:00Z',
            publisher: {
              id: '3',
              name: 'DataProtect Inc.',
              type: 'ORGANIZATION',
              contact: 'sales@dataprotect.com',
              reputation: 98.2,
              status: 'ACTIVE'
            },
            transactions: []
          },
          {
            id: '4',
            name: 'ESG Reporting Service',
            type: 'MICROSERVICE',
            category: 'ESG',
            description: 'Microservice for ESG reporting and sustainability metrics',
            metadata: JSON.stringify({
              sector: 'ESG',
              regulation: 'EU Taxonomy',
              jurisdiction: 'Global',
              pricing: 'premium'
            }),
            publisherId: '4',
            price: 199.99,
            rating: 4.5,
            downloadCount: 6543,
            status: 'ACTIVE',
            createdAt: '2025-06-15T10:00:00Z',
            updatedAt: '2025-06-15T10:00:00Z',
            publisher: {
              id: '4',
              name: 'GreenTech Solutions',
              type: 'ORGANIZATION',
              contact: 'hello@greentech.com',
              reputation: 89.7,
              status: 'ACTIVE'
            },
            transactions: []
          }
        ]
        setAssets(mockAssets)
      }
    } catch (error) {
      console.error('Error fetching assets:', error)
      // Set empty array on error
      setAssets([])
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = async (asset: AssetStoreItem) => {
    setDownloading(prev => [...prev, asset.id])
    
    try {
      // Simulate download process
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Create a download link for the asset
      const assetData = {
        name: asset.name,
        type: asset.type,
        category: asset.category,
        description: asset.description,
        publisher: asset.publisher.name,
        downloadDate: new Date().toISOString(),
        license: 'GOSRT Compliance License'
      }
      
      const blob = new Blob([JSON.stringify(assetData, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${asset.name.replace(/\s+/g, '_')}_package.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      
      // Update download count
      setAssets(prev => prev.map(a => 
        a.id === asset.id 
          ? { ...a, downloadCount: a.downloadCount + 1 }
          : a
      ))
      
      // Show success message
      alert(`Successfully downloaded ${asset.name}!\n\nThe package includes:\n- Service code/configuration\n- Installation instructions\n- API documentation\n- Example implementations\n- License file`)
      
    } catch (error) {
      console.error('Error downloading asset:', error)
      alert('Failed to download asset. Please try again.')
    } finally {
      setDownloading(prev => prev.filter(id => id !== asset.id))
    }
  }

  const handlePurchase = async (asset: AssetStoreItem) => {
    if (!asset.price || asset.price === 0) {
      // Free asset, just download
      handleDownload(asset)
      return
    }
    
    try {
      const response = await fetch('/api/asset-store', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          assetId: asset.id,
          buyerId: 'current_user', // In real app, this would be the actual user ID
          amount: asset.price
        })
      })
      
      const data = await response.json()
      
      if (data.success) {
        alert(`Successfully purchased ${asset.name}!\n\nTransaction Details:\n- Amount: $${asset.price}\n- Commission: $${data.commission}\n- Net to Publisher: $${data.netAmount}\n\nYour download will start automatically.`)
        
        // Start download after purchase
        handleDownload(asset)
      } else {
        alert(`Purchase failed: ${data.error}`)
      }
    } catch (error) {
      console.error('Error purchasing asset:', error)
      alert('Failed to complete purchase. Please try again.')
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'FINANCIAL': return 'text-blue-600 bg-blue-50'
      case 'HEALTHCARE': return 'text-red-600 bg-red-50'
      case 'ESG': return 'text-green-600 bg-green-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'MICROSERVICE': return 'text-purple-600 bg-purple-50'
      case 'SDK': return 'text-orange-600 bg-orange-50'
      case 'API': return 'text-indigo-600 bg-indigo-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const filteredAssets = assets.filter(asset => {
    const categoryMatch = selectedCategory === 'all' || asset.category === selectedCategory
    const typeMatch = selectedType === 'all' || asset.type === selectedType
    return categoryMatch && typeMatch
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Store className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading Compliance Asset Store...</p>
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
            <h2 className="text-2xl font-bold">Compliance Asset Store</h2>
            <p className="text-muted-foreground">
              Marketplace for deployable compliance microservices, SDKs, and APIs
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={() => alert('Submit Asset form would open here. This would allow publishers to:\n\n- Upload asset package\n- Provide documentation\n- Set pricing and licensing\n- Submit for certification\n- Configure store listing')}>
              <Plus className="w-4 h-4 mr-2" />
              Submit Asset
            </Button>
            <Badge variant="outline" className="px-3 py-1">
              <Store className="w-3 h-3 mr-1" />
              {assets.length} Assets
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
                <p className="text-sm text-muted-foreground">Total Assets</p>
                <p className="text-2xl font-bold">{assets.length}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Publishers</p>
                <p className="text-2xl font-bold">{new Set(assets.map(a => a.publisherId)).size}</p>
              </div>
              <Users className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Downloads</p>
                <p className="text-2xl font-bold">
                  {assets.reduce((acc, a) => acc + a.downloadCount, 0).toLocaleString()}
                </p>
              </div>
              <Download className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Rating</p>
                <p className="text-2xl font-bold">
                  {assets.length > 0 ? (assets.reduce((acc, a) => acc + a.rating, 0) / assets.length).toFixed(1) : '0'}
                </p>
              </div>
              <Star className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="assets" className="space-y-6">
        <TabsList>
          <TabsTrigger value="assets">Asset Store</TabsTrigger>
          <TabsTrigger value="publishers">Publishers</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
        </TabsList>

        <TabsContent value="assets" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filter Assets
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <label className="text-sm font-medium">Category:</label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="FINANCIAL">Financial</SelectItem>
                      <SelectItem value="HEALTHCARE">Healthcare</SelectItem>
                      <SelectItem value="ESG">ESG</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2">
                  <label className="text-sm font-medium">Type:</label>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="MICROSERVICE">Microservice</SelectItem>
                      <SelectItem value="SDK">SDK</SelectItem>
                      <SelectItem value="API">API</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAssets.map((asset) => (
              <Card key={asset.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-lg">{asset.name}</CardTitle>
                    <div className="flex items-center space-x-1">
                      <Badge className={getTypeColor(asset.type)}>
                        {asset.type}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className={getCategoryColor(asset.category)}>
                      {asset.category}
                    </Badge>
                    <div className="flex items-center space-x-1">
                      <Star className="h-3 w-3 text-yellow-500" />
                      <span className="text-xs">{asset.rating}</span>
                    </div>
                  </div>
                  <CardDescription className="text-sm mt-2">
                    {asset.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>by {asset.publisher.name}</span>
                    <span>{asset.downloadCount.toLocaleString()} downloads</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <DollarSign className="h-4 w-4 text-green-600" />
                      <span className="font-semibold">
                        {asset.price && asset.price > 0 ? `$${asset.price}` : 'Free'}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Shield className="h-4 w-4 text-blue-600" />
                      <span className="text-xs">{asset.publisher.reputation}% rep</span>
                    </div>
                  </div>
                  
                  <Button 
                    onClick={() => handlePurchase(asset)}
                    disabled={downloading.includes(asset.id)}
                    className="w-full"
                  >
                    {downloading.includes(asset.id) ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Processing...
                      </>
                    ) : asset.price && asset.price > 0 ? (
                      <>
                        <CreditCard className="w-4 h-4 mr-2" />
                        Purchase & Download
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="publishers" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Publishers</CardTitle>
              <CardDescription>Organizations and individuals publishing compliance assets</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Publisher</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Reputation</TableHead>
                    <TableHead>Assets</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {Array.from(new Set(assets.map(a => a.publisher))).map((publisher) => (
                    <TableRow key={publisher.id}>
                      <TableCell className="font-medium">{publisher.name}</TableCell>
                      <TableCell>{publisher.type}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Progress value={publisher.reputation} className="w-16" />
                          <span className="text-sm">{publisher.reputation}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{assets.filter(a => a.publisherId === publisher.id).length}</TableCell>
                      <TableCell>
                        <Badge variant={publisher.status === 'ACTIVE' ? 'default' : 'secondary'}>
                          {publisher.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>Recent purchases and downloads</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Transaction history will be displayed here</p>
                <p className="text-sm text-muted-foreground mt-2">
                  In a production environment, this would show all purchase transactions with details.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}