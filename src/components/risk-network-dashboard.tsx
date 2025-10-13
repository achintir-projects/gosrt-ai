"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  Network, 
  Shield, 
  Users, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Hash,
  Eye,
  Plus,
  Filter
} from "lucide-react"

interface RiskSignal {
  id: string
  signalType: string
  category: string
  severity: string
  confidence: number
  dataHash: string
  metadata: any
  contributorId: string
  verified: boolean
  verificationCount: number
  createdAt: string
  updatedAt: string
  contributor?: {
    id: string
    name: string
    organization?: string
    tier: string
    reputationScore: number
  }
  zkProofAttachments?: any[]
  contributions?: any[]
}

interface ContributorProfile {
  id: string
  name: string
  organization?: string
  tier: string
  reputationScore: number
  signalsContributed: number
  verificationAccuracy: number
  status: string
}

export function RiskNetworkDashboard() {
  const [signals, setSignals] = useState<RiskSignal[]>([])
  const [contributors, setContributors] = useState<ContributorProfile[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedSignal, setSelectedSignal] = useState<RiskSignal | null>(null)

  useEffect(() => {
    fetchRiskNetworkData()
  }, [])

  const fetchRiskNetworkData = async () => {
    try {
      setLoading(true)
      
      const [signalsResponse, contributorsResponse] = await Promise.all([
        fetch('/api/risk-network-v2'),
        fetch('/api/contributors') // We'll need to create this API
      ])

      const signalsData = await signalsResponse.json()
      const contributorsData = await contributorsResponse.json()

      if (signalsData.success) {
        setSignals(signalsData.data)
      } else {
        setError(signalsData.error || 'Failed to fetch risk signals')
      }

      if (contributorsData.success) {
        setContributors(contributorsData.data)
      }
    } catch (err) {
      setError('Network error occurred')
      console.error('Error fetching risk network data:', err)
    } finally {
      setLoading(false)
    }
  }

  const verifySignal = async (signalId: string) => {
    try {
      const response = await fetch(`/api/risk-network-v2/${signalId}/verify`, {
        method: 'POST'
      })
      
      if (response.ok) {
        fetchRiskNetworkData() // Refresh data
      }
    } catch (error) {
      console.error('Error verifying signal:', error)
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'LOW': return 'text-green-600 bg-green-50'
      case 'MEDIUM': return 'text-yellow-600 bg-yellow-50'
      case 'HIGH': return 'text-orange-600 bg-orange-50'
      case 'CRITICAL': return 'text-red-600 bg-red-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getSignalTypeIcon = (signalType: string) => {
    switch (signalType) {
      case 'FRAUD': return <AlertTriangle className="h-4 w-4" />
      case 'AML': return <Shield className="h-4 w-4" />
      case 'COMPLIANCE_VIOLATION': return <Hash className="h-4 w-4" />
      default: return <Network className="h-4 w-4" />
    }
  }

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'BRONZE': return 'text-amber-600 bg-amber-50'
      case 'SILVER': return 'text-gray-600 bg-gray-50'
      case 'GOLD': return 'text-yellow-600 bg-yellow-50'
      case 'PLATINUM': return 'text-blue-600 bg-blue-50'
      case 'DIAMOND': return 'text-purple-600 bg-purple-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Network className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading Risk Network...</p>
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
            <h2 className="text-2xl font-bold">Federated Risk Network</h2>
            <p className="text-muted-foreground">Privacy-preserving risk intelligence sharing across regulated institutions</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="px-3 py-1">
              <Network className="w-3 h-3 mr-1" />
              {signals.length} Signals
            </Badge>
            <Badge variant="secondary" className="px-3 py-1">
              <Users className="w-3 h-3 mr-1" />
              {contributors.length} Contributors
            </Badge>
          </div>
        </div>
      </div>

      {/* Alert */}
      <Alert>
        <Shield className="h-4 w-4" />
        <AlertDescription>
          This federated network allows institutions to share risk signals while preserving data privacy through 
          zero-knowledge proofs and differential privacy techniques. All signals are verified and weighted by 
          contributor reputation.
        </AlertDescription>
      </Alert>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Signals</p>
                <p className="text-2xl font-bold">{signals.length}</p>
              </div>
              <Network className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Verified Signals</p>
                <p className="text-2xl font-bold">{signals.filter(s => s.verified).length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">High Severity</p>
                <p className="text-2xl font-bold">{signals.filter(s => s.severity === 'HIGH' || s.severity === 'CRITICAL').length}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Confidence</p>
                <p className="text-2xl font-bold">
                  {signals.length > 0 ? (signals.reduce((acc, s) => acc + s.confidence, 0) / signals.length * 100).toFixed(1) : '0'}%
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="signals" className="space-y-6">
        <TabsList>
          <TabsTrigger value="signals">Risk Signals</TabsTrigger>
          <TabsTrigger value="contributors">Contributors</TabsTrigger>
          <TabsTrigger value="analytics">Network Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="signals" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Network className="h-5 w-5" />
                Risk Signals Feed
              </CardTitle>
              <CardDescription>Real-time risk signals from network contributors</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Type</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Confidence</TableHead>
                      <TableHead>Contributor</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {signals.map((signal) => (
                      <TableRow key={signal.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getSignalTypeIcon(signal.signalType)}
                            <span className="text-sm">{signal.signalType}</span>
                          </div>
                        </TableCell>
                        <TableCell>{signal.category}</TableCell>
                        <TableCell>
                          <Badge className={getSeverityColor(signal.severity)}>
                            {signal.severity}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={signal.confidence * 100} className="h-2 w-16" />
                            <span className="text-sm">{(signal.confidence * 100).toFixed(0)}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {signal.contributor?.name || 'Unknown'}
                            <div className="text-xs text-muted-foreground">
                              {signal.contributor?.organization}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            {signal.verified ? (
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            ) : (
                              <Clock className="h-4 w-4 text-yellow-600" />
                            )}
                            <span className="text-xs">
                              {signal.verificationCount} verifications
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => verifySignal(signal.id)}
                            disabled={signal.verified}
                          >
                            {signal.verified ? 'Verified' : 'Verify'}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contributors" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Network Contributors
              </CardTitle>
              <CardDescription>Organizations contributing to the risk network</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Contributor</TableHead>
                      <TableHead>Organization</TableHead>
                      <TableHead>Tier</TableHead>
                      <TableHead>Reputation</TableHead>
                      <TableHead>Signals</TableHead>
                      <TableHead>Accuracy</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {contributors.map((contributor) => (
                      <TableRow key={contributor.id}>
                        <TableCell className="font-medium">{contributor.name}</TableCell>
                        <TableCell>{contributor.organization || 'N/A'}</TableCell>
                        <TableCell>
                          <Badge className={getTierColor(contributor.tier)}>
                            {contributor.tier}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={contributor.reputationScore} className="h-2 w-16" />
                            <span className="text-sm">{contributor.reputationScore.toFixed(0)}</span>
                          </div>
                        </TableCell>
                        <TableCell>{contributor.signalsContributed}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={contributor.verificationAccuracy * 100} className="h-2 w-16" />
                            <span className="text-sm">{(contributor.verificationAccuracy * 100).toFixed(0)}%</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Signal Distribution</CardTitle>
                <CardDescription>Breakdown by signal type and severity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {['FRAUD', 'AML', 'COMPLIANCE_VIOLATION'].map((type) => {
                    const typeSignals = signals.filter(s => s.signalType === type)
                    return (
                      <div key={type} className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm font-medium">{type}</span>
                          <span className="text-sm text-muted-foreground">{typeSignals.length} signals</span>
                        </div>
                        <Progress value={(typeSignals.length / signals.length) * 100} className="h-2" />
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Network Health</CardTitle>
                <CardDescription>Overall network performance metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Signal Verification Rate</span>
                      <span className="text-green-600">
                        {((signals.filter(s => s.verified).length / signals.length) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <Progress value={(signals.filter(s => s.verified).length / signals.length) * 100} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Network Coverage</span>
                      <span className="text-blue-600">87%</span>
                    </div>
                    <Progress value={87} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Data Freshness</span>
                      <span className="text-purple-600">94%</span>
                    </div>
                    <Progress value={94} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}