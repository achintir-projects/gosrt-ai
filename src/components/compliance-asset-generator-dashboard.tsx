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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { 
  Cpu, 
  Box, 
  Code, 
  Server, 
  Download, 
  Play, 
  CheckCircle, 
  AlertCircle,
  Database,
  FileText,
  Settings,
  Rocket,
  Copy,
  Eye,
  Loader2
} from "lucide-react"

interface ComplianceAsset {
  id: string
  name: string
  type: string
  sourceDSL: string
  generatedConfig: string
  template: string
  status: string
  createdAt: string
  updatedAt: string
  generatedServices: GeneratedService[]
}

interface GeneratedService {
  id: string
  assetId: string
  name: string
  serviceType: string
  dockerfile: string
  endpoints: string
  sdkStubs: string
  status: string
  createdAt: string
  updatedAt: string
  deploymentRecords: DeploymentRecord[]
}

interface DeploymentRecord {
  id: string
  serviceId: string
  environment: string
  status: string
  deploymentUrl?: string
  logs?: string
  metrics?: string
  createdAt: string
}

interface DSLRule {
  id: string
  name: string
  description?: string
  code: string
  language: string
  version: string
  status: string
  compiledAt?: string
  knowledgeObjectId: string
  createdAt: string
  updatedAt: string
}

export function ComplianceAssetGeneratorDashboard() {
  const [assets, setAssets] = useState<ComplianceAsset[]>([])
  const [dslRules, setDslRules] = useState<DSLRule[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedAsset, setSelectedAsset] = useState<ComplianceAsset | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [newAsset, setNewAsset] = useState({
    name: '',
    type: 'DOCKER_SERVICE',
    sourceDSL: ''
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [assetsResponse, dslRulesResponse] = await Promise.all([
        fetch('/api/asset-generator'),
        fetch('/api/ko-to-dsl')
      ])

      const assetsData = await assetsResponse.json()
      const dslRulesData = await dslRulesResponse.json()

      if (assetsData.success) {
        setAssets(assetsData.data || [])
      } else {
        setError(assetsData.error || 'Failed to fetch assets')
      }

      if (dslRulesData.success) {
        setDslRules(dslRulesData.data || [])
      }
    } catch (err) {
      setError('Network error occurred')
    } finally {
      setLoading(false)
    }
  }

  const createAsset = async () => {
    try {
      setIsCreating(true)
      const selectedRule = dslRules.find(rule => rule.id === newAsset.sourceDSL)
      
      const response = await fetch('/api/asset-generator', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...newAsset,
          dslRule: selectedRule
        })
      })

      const data = await response.json()
      
      if (data.success) {
        setAssets(prev => [...prev, data.data.asset])
        setNewAsset({ name: '', type: 'DOCKER_SERVICE', sourceDSL: '' })
      } else {
        setError(data.error || 'Failed to create asset')
      }
    } catch (err) {
      setError('Network error occurred')
    } finally {
      setIsCreating(false)
    }
  }

  const deployService = async (serviceId: string) => {
    try {
      const response = await fetch(`/api/deploy-service`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ serviceId })
      })

      const data = await response.json()
      
      if (data.success) {
        fetchData() // Refresh data
      } else {
        setError(data.error || 'Failed to deploy service')
      }
    } catch (err) {
      setError('Network error occurred')
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'DEPLOYED': return 'text-green-600'
      case 'DEPLOYING': return 'text-blue-600'
      case 'READY': return 'text-yellow-600'
      case 'FAILED': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'DEPLOYED': return 'bg-green-100 text-green-800'
      case 'DEPLOYING': return 'bg-blue-100 text-blue-800'
      case 'READY': return 'bg-yellow-100 text-yellow-800'
      case 'FAILED': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading Compliance Asset Generator...</p>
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
          <Button onClick={fetchData}>Retry</Button>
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
            <h2 className="text-2xl font-bold">Compliance Asset Generator</h2>
            <p className="text-muted-foreground">
              Generate Dockerized microservices and SDK connectors from DSL rules
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="px-3 py-1">
              <Cpu className="w-3 h-3 mr-1" />
              Auto-Generated
            </Badge>
            <Badge variant="secondary" className="px-3 py-1">
              <Server className="w-3 h-3 mr-1" />
              Production Ready
            </Badge>
          </div>
        </div>
        <Separator />
      </div>

      {/* Create New Asset Dialog */}
      <Dialog>
        <DialogTrigger asChild>
          <Button className="w-full">
            <Box className="w-4 h-4 mr-2" />
            Create New Compliance Asset
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create Compliance Asset</DialogTitle>
            <DialogDescription>
              Generate a Dockerized microservice, SDK connector, or API endpoint from a DSL rule
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Asset Name</label>
              <input
                type="text"
                className="w-full mt-1 px-3 py-2 border rounded-md"
                placeholder="Enter asset name"
                value={newAsset.name}
                onChange={(e) => setNewAsset(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Asset Type</label>
              <Select value={newAsset.type} onValueChange={(value) => setNewAsset(prev => ({ ...prev, type: value }))}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select asset type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="DOCKER_SERVICE">Docker Service</SelectItem>
                  <SelectItem value="SDK_CONNECTOR">SDK Connector</SelectItem>
                  <SelectItem value="API_ENDPOINT">API Endpoint</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Source DSL Rule</label>
              <Select value={newAsset.sourceDSL} onValueChange={(value) => setNewAsset(prev => ({ ...prev, sourceDSL: value }))}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select DSL rule" />
                </SelectTrigger>
                <SelectContent>
                  {dslRules.map((rule) => (
                    <SelectItem key={rule.id} value={rule.id}>
                      {rule.name} ({rule.language})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button 
              onClick={createAsset} 
              disabled={!newAsset.name || !newAsset.sourceDSL || isCreating}
              className="w-full"
            >
              {isCreating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Cpu className="w-4 h-4 mr-2" />
                  Generate Asset
                </>
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Assets</p>
                <p className="text-2xl font-bold">{assets.length}</p>
              </div>
              <Box className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Docker Services</p>
                <p className="text-2xl font-bold">
                  {assets.filter(a => a.type === 'DOCKER_SERVICE').length}
                </p>
              </div>
              <Server className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">SDK Connectors</p>
                <p className="text-2xl font-bold">
                  {assets.filter(a => a.type === 'SDK_CONNECTOR').length}
                </p>
              </div>
              <Code className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Deployed</p>
                <p className="text-2xl font-bold">
                  {assets.reduce((acc, asset) => 
                    acc + asset.generatedServices.filter(s => 
                      s.deploymentRecords.some(d => d.status === 'DEPLOYED')
                    ).length, 0
                  )}
                </p>
              </div>
              <Rocket className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="assets" className="space-y-6">
        <TabsList>
          <TabsTrigger value="assets">Assets</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="deployments">Deployments</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
        </TabsList>

        <TabsContent value="assets" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {assets.map((asset) => (
              <Card key={asset.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-sm">{asset.name}</CardTitle>
                      <Badge className={`text-xs ${getStatusBadgeColor(asset.status)}`}>
                        {asset.status}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-1">
                      {asset.type === 'DOCKER_SERVICE' && <Server className="h-4 w-4" />}
                      {asset.type === 'SDK_CONNECTOR' && <Code className="h-4 w-4" />}
                      {asset.type === 'API_ENDPOINT' && <FileText className="h-4 w-4" />}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-xs text-muted-foreground">
                    Type: {asset.type.replace('_', ' ')}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Services: {asset.generatedServices.length}
                  </div>
                  <div className="flex space-x-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => setSelectedAsset(asset)}
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      View
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => copyToClipboard(asset.template)}
                    >
                      <Copy className="w-3 h-3 mr-1" />
                      Copy
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="services" className="space-y-6">
          <div className="space-y-4">
            {assets.flatMap(asset => 
              asset.generatedServices.map((service) => (
                <Card key={service.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{service.name}</CardTitle>
                        <CardDescription>{service.serviceType}</CardDescription>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusBadgeColor(service.status)}>
                          {service.status}
                        </Badge>
                        <Button 
                          size="sm" 
                          onClick={() => deployService(service.id)}
                          disabled={service.status === 'DEPLOYED'}
                        >
                          <Play className="w-3 h-3 mr-1" />
                          Deploy
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium mb-2">Dockerfile</h4>
                        <ScrollArea className="h-32 w-full border rounded p-2">
                          <pre className="text-xs">{service.dockerfile}</pre>
                        </ScrollArea>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">SDK Stubs</h4>
                        <ScrollArea className="h-32 w-full border rounded p-2">
                          <pre className="text-xs">{service.sdkStubs}</pre>
                        </ScrollArea>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Endpoints</h4>
                      <ScrollArea className="h-24 w-full border rounded p-2">
                        <pre className="text-xs">{service.endpoints}</pre>
                      </ScrollArea>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="deployments" className="space-y-6">
          <div className="space-y-4">
            {assets.flatMap(asset => 
              asset.generatedServices.flatMap(service => 
                service.deploymentRecords.map((deployment) => (
                  <Card key={deployment.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{service.name}</CardTitle>
                          <CardDescription>
                            {deployment.environment} Environment
                          </CardDescription>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getStatusBadgeColor(deployment.status)}>
                            {deployment.status}
                          </Badge>
                          {deployment.deploymentUrl && (
                            <Button size="sm" variant="outline">
                              <Eye className="w-3 h-3 mr-1" />
                              View
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {deployment.logs && (
                        <div>
                          <h4 className="font-medium mb-2">Deployment Logs</h4>
                          <ScrollArea className="h-32 w-full border rounded p-2">
                            <pre className="text-xs">{deployment.logs}</pre>
                          </ScrollArea>
                        </div>
                      )}
                      {deployment.metrics && (
                        <div>
                          <h4 className="font-medium mb-2">Performance Metrics</h4>
                          <ScrollArea className="h-24 w-full border rounded p-2">
                            <pre className="text-xs">{deployment.metrics}</pre>
                          </ScrollArea>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))
              )
            )}
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Server className="h-5 w-5" />
                  Docker Service Template
                </CardTitle>
                <CardDescription>
                  Node.js-based microservice template
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-48 w-full border rounded p-2">
                  <pre className="text-xs">
                    {`FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 8080

CMD ["node", "index.js"]`}
                  </pre>
                </ScrollArea>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="h-5 w-5" />
                  SDK Connector Template
                </CardTitle>
                <CardDescription>
                  JavaScript SDK connector template
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-48 w-full border rounded p-2">
                  <pre className="text-xs">
                    {`class ComplianceSDK {
  constructor(config) {
    this.config = config;
    this.baseUrl = config.baseUrl;
  }

  async validate(data) {
    // Implementation
  }
}`}
                  </pre>
                </ScrollArea>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  API Endpoint Template
                </CardTitle>
                <CardDescription>
                  Express.js API template
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-48 w-full border rounded p-2">
                  <pre className="text-xs">
                    {`const express = require('express');
const app = express();

app.post('/validate', async (req, res) => {
  // Validation logic
});

module.exports = app;`}
                  </pre>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}