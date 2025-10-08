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
  Shield, 
  Users, 
  TrendingUp, 
  Award, 
  AlertTriangle, 
  CheckCircle, 
  Star,
  Network,
  Search,
  Filter,
  Zap,
  Globe,
  Activity,
  Hash,
  CreditCard
} from "lucide-react"

interface RiskSignal {
  id: string
  signalType: 'FRAUD' | 'AML' | 'COMPLIANCE_VIOLATION'
  category: string
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  confidence: number
  dataHash: string
  metadata: string
  contributorId: string
  verified: boolean
  verificationCount: number
  createdAt: string
  updatedAt: string
}

interface ContributorProfile {
  id: string
  name: string
  organization?: string
  tier: 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM' | 'DIAMOND'
  reputationScore: number
  signalsContributed: number
  verificationAccuracy: number
  status: 'ACTIVE' | 'SUSPENDED' | 'VERIFIED'
  createdAt: string
  updatedAt: string
}

interface IncentiveLedger {
  id: string
  contributorId: string
  type: 'SIGNAL_BONUS' | 'VERIFICATION_REWARD' | 'MONTHLY_BONUS'
  amount: number
  description: string
  referenceId?: string
  createdAt: string
}

export function RiskExchangeDashboard() {
  const [riskSignals, setRiskSignals] = useState<RiskSignal[]>([])
  const [contributors, setContributors] = useState<ContributorProfile[]>([])
  const [incentives, setIncentives] = useState<IncentiveLedger[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSignalType, setSelectedSignalType] = useState("all")
  const [selectedTier, setSelectedTier] = useState("all")

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch risk signals
      const signalsResponse = await fetch('/api/risk-exchange')
      const signalsData = await signalsResponse.json()
      if (signalsData.success) {
        setRiskSignals(signalsData.signals || [])
      }
      
      // Fetch contributors
      const contributorsResponse = await fetch('/api/risk-exchange?tier=DIAMOND')
      const diamondData = await contributorsResponse.json()
      
      const allContributors: ContributorProfile[] = []
      for (const tier of ['BRONZE', 'SILVER', 'GOLD', 'PLATINUM', 'DIAMOND']) {
        const tierResponse = await fetch(`/api/risk-exchange?tier=${tier}`)
        const tierData = await tierResponse.json()
        if (tierData.success && tierData.contributors) {
          allContributors.push(...tierData.contributors)
        }
      }
      setContributors(allContributors)
      
      // Fetch incentives (mock data)
      setIncentives([
        {
          id: 'incentive-001',
          contributorId: 'bank-of-america',
          type: 'SIGNAL_BONUS' as const,
          amount: 100,
          description: 'Bonus for high-confidence fraud signal',
          referenceId: 'risk-signal-001',
          createdAt: '2025-06-23T10:15:00Z'
        },
        {
          id: 'incentive-002',
          contributorId: 'hsbc',
          type: 'VERIFICATION_REWARD' as const,
          amount: 50,
          description: 'Reward for verifying AML signal',
          referenceId: 'risk-signal-002',
          createdAt: '2025-06-23T11:20:00Z'
        }
      ])
    } catch (error) {
      console.error('Error fetching risk exchange data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmitSignal = async () => {
    try {
      const signalData = {
        signalType: 'FRAUD',
        category: 'ACCOUNT_TAKEOVER',
        severity: 'HIGH',
        confidence: 0.9,
        metadata: {
          jurisdiction: 'US',
          attack_vector: 'credential_stuffing',
          affected_accounts: 50
        },
        contributorId: 'demo-contributor'
      }

      const response = await fetch('/api/risk-exchange', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'submit-signal', signalData }),
      })
      
      const result = await response.json()
      
      if (result.success) {
        alert(`Successfully submitted risk signal`)
        fetchData()
      } else {
        alert(`Failed to submit signal: ${result.error}`)
      }
    } catch (error) {
      alert('Network error during signal submission')
    }
  }

  const handleVerifySignal = async (signalId: string) => {
    try {
      const response = await fetch('/api/risk-exchange', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          action: 'verify-signal', 
          signalId,
          verifierId: 'system-verifier'
        }),
      })
      
      const result = await response.json()
      
      if (result.success) {
        alert(`Successfully verified risk signal`)
        fetchData()
      } else {
        alert(`Failed to verify signal: ${result.error}`)
      }
    } catch (error) {
      alert('Network error during signal verification')
    }
  }

  const getSignalTypeColor = (type: string) => {
    switch (type) {
      case 'FRAUD': return 'text-red-600 bg-red-50'
      case 'AML': return 'text-orange-600 bg-orange-50'
      case 'COMPLIANCE_VIOLATION': return 'text-purple-600 bg-purple-50'
      default: return 'text-gray-600 bg-gray-50'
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

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'BRONZE': return 'text-amber-600 bg-amber-50'
      case 'SILVER': return 'text-gray-600 bg-gray-50'
      case 'GOLD': return 'text-yellow-600 bg-yellow-50'
      case 'PLATINUM': return 'text-blue-100 bg-blue-50'
      case 'DIAMOND': return 'text-purple-100 bg-purple-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'DIAMOND': return '💎'
      case 'PLATINUM': return '🥈'
      case 'GOLD': return '🥇'
      case 'SILVER': return '🥉'
      case 'BRONZE': return '🏅'
      default: return '⭐'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Network className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading Risk Exchange Dashboard...</p>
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
            <h2 className="text-2xl font-bold">Federated Risk Exchange</h2>
            <p className="text-muted-foreground">Network effects engine for anonymous risk signal sharing</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="px-3 py-1">
              <Shield className="w-3 h-3 mr-1" />
              {riskSignals.length} Signals
            </Badge>
            <Badge variant="outline" className="px-3 py-1">
              <Users className="w-3 h-3 mr-1" />
              {contributors.length} Contributors
            </Badge>
            <Badge variant="outline" className="px-3 py-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              Network Active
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
                <p className="text-sm text-muted-foreground">Total Signals</p>
                <p className="text-2xl font-bold">{riskSignals.length}</p>
              </div>
              <Activity className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Verified Signals</p>
                <p className="text-2xl font-bold">
                  {riskSignals.filter(s => s.verified).length}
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
                <p className="text-sm text-muted-foreground">Diamond Contributors</p>
                <p className="text-2xl font-bold">
                  {contributors.filter(c => c.tier === 'DIAMOND').length}
                </p>
              </div>
              <Star className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Reputation</p>
                <p className="text-2xl font-bold">
                  {contributors.length > 0 
                    ? (contributors.reduce((acc, c) => acc + c.reputationScore, 0) / contributors.length).toFixed(1)
                    : '0.0'
                  }
                </p>
              </div>
              <Award className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="signals" className="space-y-6">
        <TabsList>
          <TabsTrigger value="signals">Risk Signals</TabsTrigger>
          <TabsTrigger value="contributors">Contributors</TabsTrigger>
          <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
          <TabsTrigger value="incentives">Incentives</TabsTrigger>
        </TabsList>

        <TabsContent value="signals" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Risk Signals Feed
              </CardTitle>
              <CardDescription>Real-time anonymous risk signal sharing across the network</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Filters and Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        placeholder="Search signals..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    <Select value={selectedSignalType} onValueChange={setSelectedSignalType}>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="FRAUD">Fraud</SelectItem>
                        <SelectItem value="AML">AML</SelectItem>
                        <SelectItem value="COMPLIANCE_VIOLATION">Compliance Violation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={handleSubmitSignal}>
                    <Zap className="w-4 h-4 mr-2" />
                    Submit Signal
                  </Button>
                </div>

                {/* Signals Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {riskSignals
                    .filter(signal => 
                      signal.category.toLowerCase().includes(searchTerm.toLowerCase()) &&
                      (selectedSignalType === "all" || signal.signalType === selectedSignalType)
                    )
                    .map((signal) => (
                      <Card key={signal.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <h3 className="font-semibold text-sm">{signal.category.replace('_', ' ')}</h3>
                              <div className="flex items-center gap-1 mt-1">
                                <Badge className={`text-xs ${getSignalTypeColor(signal.signalType)}`}>
                                  {signal.signalType}
                                </Badge>
                                <Badge className={`text-xs ${getSeverityColor(signal.severity)}`}>
                                  {signal.severity}
                                </Badge>
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              {signal.verified ? (
                                <CheckCircle className="w-4 h-4 text-green-600" />
                              ) : (
                                <AlertTriangle className="w-4 h-4 text-yellow-600" />
                              )}
                            </div>
                          </div>
                          
                          <div className="text-xs text-muted-foreground mb-2">
                            <div className="flex items-center gap-1">
                              <Hash className="w-3 h-3" />
                              <span className="font-mono">{signal.dataHash.substring(0, 16)}...</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                            <span>by {signal.contributorId}</span>
                            <span>{signal.verificationCount} verifications</span>
                          </div>
                          
                          <div className="mb-3">
                            <div className="flex items-center justify-between text-xs mb-1">
                              <span>Confidence</span>
                              <span>{(signal.confidence * 100).toFixed(0)}%</span>
                            </div>
                            <Progress value={signal.confidence * 100} className="h-2" />
                          </div>
                          
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="w-full"
                            onClick={() => handleVerifySignal(signal.id)}
                            disabled={signal.verified}
                          >
                            {signal.verified ? 'Verified' : 'Verify Signal'}
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </div>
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
              <CardDescription>Banks, insurers, and financial institutions sharing risk signals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Filters */}
                <div className="flex items-center space-x-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search contributors..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={selectedTier} onValueChange={setSelectedTier}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Select tier" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Tiers</SelectItem>
                      <SelectItem value="BRONZE">Bronze</SelectItem>
                      <SelectItem value="SILVER">Silver</SelectItem>
                      <SelectItem value="GOLD">Gold</SelectItem>
                      <SelectItem value="PLATINUM">Platinum</SelectItem>
                      <SelectItem value="DIAMOND">Diamond</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Contributors Table */}
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Contributor</TableHead>
                        <TableHead>Tier</TableHead>
                        <TableHead>Reputation</TableHead>
                        <TableHead>Signals</TableHead>
                        <TableHead>Accuracy</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {contributors
                        .filter(contributor => 
                          contributor.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
                          (selectedTier === "all" || contributor.tier === selectedTier)
                        )
                        .map((contributor) => (
                          <TableRow key={contributor.id}>
                            <TableCell>
                              <div>
                                <p className="font-medium">{contributor.name}</p>
                                <p className="text-sm text-muted-foreground">{contributor.organization}</p>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge className={getTierColor(contributor.tier)}>
                                <span className="mr-1">{getTierIcon(contributor.tier)}</span>
                                {contributor.tier}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Progress value={contributor.reputationScore} className="h-2 w-16" />
                                <span className="text-sm">{contributor.reputationScore.toFixed(1)}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <span className="text-sm">{contributor.signalsContributed}</span>
                            </TableCell>
                            <TableCell>
                              <span className="text-sm">{(contributor.verificationAccuracy * 100).toFixed(0)}%</span>
                            </TableCell>
                            <TableCell>
                              <Badge variant={contributor.status === 'VERIFIED' ? 'default' : 'outline'}>
                                {contributor.status}
                              </Badge>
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

        <TabsContent value="leaderboard" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Contributor Leaderboard
              </CardTitle>
              <CardDescription>Top contributors ranked by reputation and impact</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {contributors
                  .sort((a, b) => b.reputationScore - a.reputationScore)
                  .slice(0, 10)
                  .map((contributor, index) => (
                    <div key={contributor.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="font-semibold">{contributor.name}</h3>
                          <p className="text-sm text-muted-foreground">{contributor.organization}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <p className="text-sm font-medium">{contributor.reputationScore.toFixed(1)}</p>
                          <p className="text-xs text-muted-foreground">Reputation</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm font-medium">{contributor.signalsContributed}</p>
                          <p className="text-xs text-muted-foreground">Signals</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm font-medium">{(contributor.verificationAccuracy * 100).toFixed(0)}%</p>
                          <p className="text-xs text-muted-foreground">Accuracy</p>
                        </div>
                        <Badge className={getTierColor(contributor.tier)}>
                          {getTierIcon(contributor.tier)} {contributor.tier}
                        </Badge>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="incentives" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Incentive Ledger
              </CardTitle>
              <CardDescription>Track rewards, bonuses, and credit allocations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {incentives.map((incentive) => {
                  const contributor = contributors.find(c => c.id === incentive.contributorId)
                  return (
                    <div key={incentive.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-100 text-green-800">
                          <Award className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{incentive.description}</h3>
                          <p className="text-sm text-muted-foreground">
                            {contributor?.name} • {new Date(incentive.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Badge variant="outline">{incentive.type.replace('_', ' ')}</Badge>
                        <Badge className="bg-green-100 text-green-800">
                          +{incentive.amount} credits
                        </Badge>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}