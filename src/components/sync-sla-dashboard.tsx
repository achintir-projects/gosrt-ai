"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  RefreshCw, 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertTriangle,
  Shield,
  Globe,
  Activity,
  Zap
} from "lucide-react"

interface RegulatoryFeed {
  id: string
  name: string
  type: 'FATF' | 'ESMA' | 'SEC' | 'CBUAE' | 'MAS' | 'FCA'
  url: string
  lastSync: string
  status: 'active' | 'error' | 'syncing'
  trustTier: 'T0' | 'T1' | 'T2'
  updateFrequency: string
  coverage: string[]
}

interface SyncSLAMetrics {
  totalFeeds: number
  activeFeeds: number
  syncingFeeds: number
  errorFeeds: number
  avgSyncTime: number
  slaCompliance: number
  freshnessScore: number
}

export function SyncSLADashboard() {
  const [feeds, setFeeds] = useState<RegulatoryFeed[]>([])
  const [metrics, setMetrics] = useState<SyncSLAMetrics | null>(null)
  const [loading, setLoading] = useState(true)
  const [syncing, setSyncing] = useState<string[]>([])

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch regulatory feeds
      const response = await fetch('/api/regulatory-fetcher')
      const data = await response.json()
      
      if (data.success) {
        setFeeds(data.feeds)
        
        // Calculate metrics
        const activeFeeds = data.feeds.filter((feed: RegulatoryFeed) => feed.status === 'active').length
        const syncingFeeds = data.feeds.filter((feed: RegulatoryFeed) => feed.status === 'syncing').length
        const errorFeeds = data.feeds.filter((feed: RegulatoryFeed) => feed.status === 'error').length
        
        setMetrics({
          totalFeeds: data.feeds.length,
          activeFeeds,
          syncingFeeds,
          errorFeeds,
          avgSyncTime: 2.5, // Mock average sync time in seconds
          slaCompliance: 95.2, // Mock SLA compliance percentage
          freshnessScore: 98.7 // Mock freshness score
        })
      }
    } catch (error) {
      console.error('Error fetching sync SLA data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSyncFeed = async (feedId: string) => {
    setSyncing(prev => [...prev, feedId])
    try {
      const response = await fetch('/api/regulatory-fetcher', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'sync', feedId })
      })
      
      const result = await response.json()
      
      if (result.success) {
        setFeeds(result.feeds)
      } else {
        alert(`Failed to sync feed: ${result.error}`)
      }
    } catch (error) {
      alert('Network error during feed sync')
    } finally {
      setSyncing(prev => prev.filter(id => id !== feedId))
    }
  }

  const handleSyncAll = async () => {
    setSyncing(feeds.map(feed => feed.id))
    try {
      const response = await fetch('/api/regulatory-fetcher', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'sync_all' })
      })
      
      const result = await response.json()
      
      if (result.success) {
        setFeeds(result.feeds)
      } else {
        alert(`Failed to sync all feeds: ${result.error}`)
      }
    } catch (error) {
      alert('Network error during sync all')
    } finally {
      setSyncing([])
    }
  }

  const getFeedTypeColor = (type: string) => {
    switch (type) {
      case 'FATF': return 'text-red-600 bg-red-50'
      case 'ESMA': return 'text-blue-600 bg-blue-50'
      case 'SEC': return 'text-green-600 bg-green-50'
      case 'CBUAE': return 'text-purple-600 bg-purple-50'
      case 'MAS': return 'text-orange-600 bg-orange-50'
      case 'FCA': return 'text-indigo-600 bg-indigo-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600'
      case 'syncing': return 'text-yellow-600'
      case 'error': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />
      case 'syncing': return <RefreshCw className="h-4 w-4 animate-spin" />
      case 'error': return <XCircle className="h-4 w-4" />
      default: return <AlertTriangle className="h-4 w-4" />
    }
  }

  const getTrustTierColor = (tier: string) => {
    switch (tier) {
      case 'T0': return 'bg-red-100 text-red-800 border-red-200'
      case 'T1': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'T2': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading regulatory feeds...</p>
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
            <h2 className="text-2xl font-bold">Regulatory Sync SLA Dashboard</h2>
            <p className="text-muted-foreground">Real-time monitoring of regulatory feed synchronization</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button onClick={handleSyncAll} disabled={syncing.length > 0}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Sync All Feeds
            </Button>
            <Badge variant="outline" className="px-3 py-1">
              <Shield className="w-3 h-3 mr-1" />
              SLA Managed
            </Badge>
          </div>
        </div>
      </div>

      {/* Metrics */}
      {metrics && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Feeds</p>
                  <p className="text-2xl font-bold">{metrics.activeFeeds}/{metrics.totalFeeds}</p>
                </div>
                <Activity className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">SLA Compliance</p>
                  <p className="text-2xl font-bold">{metrics.slaCompliance}%</p>
                </div>
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Freshness Score</p>
                  <p className="text-2xl font-bold">{metrics.freshnessScore}%</p>
                </div>
                <Zap className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg Sync Time</p>
                  <p className="text-2xl font-bold">{metrics.avgSyncTime}s</p>
                </div>
                <Clock className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Main Content */}
      <Tabs defaultValue="feeds" className="space-y-6">
        <TabsList>
          <TabsTrigger value="feeds">Regulatory Feeds</TabsTrigger>
          <TabsTrigger value="sla">SLA Monitoring</TabsTrigger>
          <TabsTrigger value="trust-tiers">Trust Tiers</TabsTrigger>
        </TabsList>

        <TabsContent value="feeds" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Regulatory Feeds Status
              </CardTitle>
              <CardDescription>Live regulatory data feeds with sync status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Trust Tier</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Sync</TableHead>
                      <TableHead>Frequency</TableHead>
                      <TableHead>Coverage</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {feeds.map((feed) => (
                      <TableRow key={feed.id}>
                        <TableCell className="font-medium">{feed.name}</TableCell>
                        <TableCell>
                          <Badge className={getFeedTypeColor(feed.type)}>
                            {feed.type}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getTrustTierColor(feed.trustTier)}>
                            {feed.trustTier}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            {getStatusIcon(feed.status)}
                            <span className={`text-sm ${getStatusColor(feed.status)}`}>
                              {feed.status}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-muted-foreground">
                            {new Date(feed.lastSync).toLocaleString()}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-muted-foreground">{feed.updateFrequency}</span>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {feed.coverage.slice(0, 2).map((item) => (
                              <Badge key={item} variant="outline" className="text-xs">
                                {item}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleSyncFeed(feed.id)}
                            disabled={syncing.includes(feed.id)}
                          >
                            {syncing.includes(feed.id) ? (
                              <RefreshCw className="h-3 w-3 animate-spin" />
                            ) : (
                              <RefreshCw className="h-3 w-3" />
                            )}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sla" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                SLA Compliance Monitoring
              </CardTitle>
              <CardDescription>Service Level Agreement metrics and compliance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Overall SLA Compliance</label>
                  <div className="space-y-2 mt-2">
                    <div className="flex justify-between">
                      <span>Feed Availability</span>
                      <span className="text-green-600">98.5%</span>
                    </div>
                    <Progress value={98.5} className="h-2" />
                    <div className="flex justify-between">
                      <span>Sync Freshness</span>
                      <span className="text-green-600">96.2%</span>
                    </div>
                    <Progress value={96.2} className="h-2" />
                    <div className="flex justify-between">
                      <span>Data Quality</span>
                      <span className="text-yellow-600">91.8%</span>
                    </div>
                    <Progress value={91.8} className="h-2" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Recent Incidents</label>
                  <div className="space-y-2 mt-2">
                    <div className="p-2 bg-red-50 border border-red-200 rounded">
                      <p className="text-sm font-medium text-red-800">ESMA Feed Delay</p>
                      <p className="text-xs text-red-600">2 hours ago - Resolved</p>
                    </div>
                    <div className="p-2 bg-yellow-50 border border-yellow-200 rounded">
                      <p className="text-sm font-medium text-yellow-800">MAS Feed Quality</p>
                      <p className="text-xs text-yellow-600">5 hours ago - Monitoring</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="font-medium text-green-800">SLA Status: Healthy</span>
                </div>
                <p className="text-sm text-green-700">
                  All regulatory feeds are operating within SLA parameters. System is meeting all service level agreements.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trust-tiers" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Trust Tier Classification
              </CardTitle>
              <CardDescription>Regulatory source trust levels and classification</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">T0 - Official Gazette</h4>
                        <Badge className="bg-red-100 text-red-800">T0</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Highest trust level, direct from regulatory authorities
                      </p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Feeds:</span>
                          <span>{feeds.filter(f => f.trustTier === 'T0').length}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Coverage:</span>
                          <span>100%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">T1 - Regulatory Agency</h4>
                        <Badge className="bg-blue-100 text-blue-800">T1</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Official publications from regulatory bodies
                      </p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Feeds:</span>
                          <span>{feeds.filter(f => f.trustTier === 'T1').length}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Coverage:</span>
                          <span>98%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">T2 - Law Firm</h4>
                        <Badge className="bg-green-100 text-green-800">T2</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Interpretations and analysis from legal professionals
                      </p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Feeds:</span>
                          <span>{feeds.filter(f => f.trustTier === 'T2').length}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Coverage:</span>
                          <span>85%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="h-5 w-5 text-blue-600" />
                    <span className="font-medium text-blue-800">Trust Framework Active</span>
                  </div>
                  <p className="text-sm text-blue-700">
                    All regulatory sources are classified according to trust tier framework. T0 sources receive priority processing.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}