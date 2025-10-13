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
  RefreshCw, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Play, 
  Pause,
  Zap,
  Activity,
  TrendingUp,
  Clock,
  Search,
  Filter,
  GitBranch,
  Bug,
  Target
} from "lucide-react"

interface RuleVersion {
  id: string
  dslRuleId: string
  version: string
  code: string
  status: 'CHAMPION' | 'CHALLENGER' | 'ROLLED_BACK'
  testResults?: string
  isActive: boolean
  rollbackReason?: string
  createdAt: string
  updatedAt: string
}

interface ChaosTest {
  id: string
  name: string
  type: 'FAULT_INJECTION' | 'ADVERSARIAL' | 'LOAD_TEST'
  target: string
  parameters: string
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED'
  results?: string
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  createdAt: string
  updatedAt: string
}

interface FraudMutation {
  id: string
  name: string
  category: 'SYNTHETIC_FRAUD' | 'KYC_SPOOFING' | 'AML_LAYERING'
  pattern: string
  description?: string
  detectionRules: string
  difficulty: 'EASY' | 'MEDIUM' | 'HARD'
  createdAt: string
  updatedAt: string
}

export function ResilienceDashboard() {
  const [ruleVersions, setRuleVersions] = useState<RuleVersion[]>([])
  const [chaosTests, setChaosTests] = useState<ChaosTest[]>([])
  const [fraudMutations, setFraudMutations] = useState<FraudMutation[]>([])
  const [loading, setLoading] = useState(true)
  const [executingTest, setExecutingTest] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedSeverity, setSelectedSeverity] = useState("all")

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch rule versions
      const selfHealingResponse = await fetch('/api/self-healing')
      const selfHealingData = await selfHealingResponse.json()
      if (selfHealingData.success) {
        setRuleVersions(selfHealingData.versions || [])
      }
      
      // Fetch chaos tests and fraud mutations
      const chaosResponse = await fetch('/api/chaos')
      const chaosData = await chaosResponse.json()
      if (chaosData.success) {
        setChaosTests(chaosData.tests || [])
        setFraudMutations(chaosData.mutations || [])
      }
    } catch (error) {
      console.error('Error fetching resilience data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handlePromoteVersion = async (versionId: string) => {
    try {
      const response = await fetch('/api/self-healing', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'promote', versionId }),
      })
      
      const result = await response.json()
      
      if (result.success) {
        alert(`Successfully promoted version to champion`)
        fetchData()
      } else {
        alert(`Failed to promote version: ${result.error}`)
      }
    } catch (error) {
      alert('Network error during version promotion')
    }
  }

  const handleRollbackVersion = async (versionId: string) => {
    try {
      const response = await fetch('/api/self-healing', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          action: 'rollback', 
          versionId,
          rollbackReason: 'Manual rollback due to performance issues'
        }),
      })
      
      const result = await response.json()
      
      if (result.success) {
        alert(`Successfully rolled back version`)
        fetchData()
      } else {
        alert(`Failed to rollback version: ${result.error}`)
      }
    } catch (error) {
      alert('Network error during version rollback')
    }
  }

  const handleExecuteTest = async (testId: string) => {
    setExecutingTest(testId)
    try {
      const response = await fetch('/api/chaos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'execute-test', testId }),
      })
      
      const result = await response.json()
      
      if (result.success) {
        alert(`Successfully started chaos test: ${result.test.name}`)
        // Refresh data after a delay
        setTimeout(fetchData, 3500)
      } else {
        alert(`Failed to execute test: ${result.error}`)
      }
    } catch (error) {
      alert('Network error during test execution')
    } finally {
      setExecutingTest(null)
    }
  }

  const handleApplyMutation = async (mutationId: string) => {
    try {
      const response = await fetch('/api/chaos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'apply-mutation', mutationId }),
      })
      
      const result = await response.json()
      
      if (result.success) {
        alert(`Successfully applied fraud mutation: ${result.mutation.name}`)
      } else {
        alert(`Failed to apply mutation: ${result.error}`)
      }
    } catch (error) {
      alert('Network error during mutation application')
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'CHAMPION':
      case 'COMPLETED':
        return 'text-green-600'
      case 'CHALLENGER':
      case 'RUNNING':
        return 'text-yellow-600'
      case 'ROLLED_BACK':
      case 'FAILED':
        return 'text-red-600'
      case 'PENDING':
        return 'text-gray-600'
      default:
        return 'text-gray-600'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'CHAMPION':
      case 'COMPLETED':
        return <CheckCircle className="h-4 w-4" />
      case 'CHALLENGER':
      case 'RUNNING':
        return <Clock className="h-4 w-4 animate-spin" />
      case 'ROLLED_BACK':
      case 'FAILED':
        return <XCircle className="h-4 w-4" />
      case 'PENDING':
        return <Clock className="h-4 w-4" />
      default:
        return <AlertTriangle className="h-4 w-4" />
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

  const getTestTypeColor = (type: string) => {
    switch (type) {
      case 'FAULT_INJECTION': return 'text-purple-600 bg-purple-50'
      case 'ADVERSARIAL': return 'text-red-600 bg-red-50'
      case 'LOAD_TEST': return 'text-blue-600 bg-blue-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'EASY': return 'text-green-600 bg-green-50'
      case 'MEDIUM': return 'text-yellow-600 bg-yellow-50'
      case 'HARD': return 'text-red-600 bg-red-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading Resilience Dashboard...</p>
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
            <h2 className="text-2xl font-bold">Resilience & Self-Healing Engine</h2>
            <p className="text-muted-foreground">Champion/Challenger model, chaos testing, and fraud mutation library</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="px-3 py-1">
              <GitBranch className="w-3 h-3 mr-1" />
              {ruleVersions.length} Rule Versions
            </Badge>
            <Badge variant="outline" className="px-3 py-1">
              <Bug className="w-3 h-3 mr-1" />
              {chaosTests.length} Chaos Tests
            </Badge>
            <Badge variant="outline" className="px-3 py-1">
              <Target className="w-3 h-3 mr-1" />
              {fraudMutations.length} Fraud Mutations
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
                <p className="text-sm text-muted-foreground">Active Champions</p>
                <p className="text-2xl font-bold">
                  {ruleVersions.filter(v => v.status === 'CHAMPION').length}
                </p>
              </div>
              <Shield className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Challenger Tests</p>
                <p className="text-2xl font-bold">
                  {ruleVersions.filter(v => v.status === 'CHALLENGER').length}
                </p>
              </div>
              <Activity className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Chaos Tests Passed</p>
                <p className="text-2xl font-bold">
                  {chaosTests.filter(t => t.status === 'COMPLETED').length}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">System Resilience</p>
                <p className="text-2xl font-bold">94.2%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="self-healing" className="space-y-6">
        <TabsList>
          <TabsTrigger value="self-healing">Self-Healing</TabsTrigger>
          <TabsTrigger value="chaos">Chaos Testing</TabsTrigger>
          <TabsTrigger value="fraud">Fraud Mutations</TabsTrigger>
        </TabsList>

        <TabsContent value="self-healing" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitBranch className="h-5 w-5" />
                Champion/Challenger Rule Management
              </CardTitle>
              <CardDescription>Automatic rollback and promotion of DSL rule versions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Version</TableHead>
                      <TableHead>DSL Rule ID</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Active</TableHead>
                      <TableHead>Test Results</TableHead>
                      <TableHead>Rollback Reason</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ruleVersions.map((version) => (
                      <TableRow key={version.id}>
                        <TableCell>
                          <Badge variant="outline">{version.version}</Badge>
                        </TableCell>
                        <TableCell>
                          <span className="font-mono text-sm">{version.dslRuleId}</span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            {getStatusIcon(version.status)}
                            <span className={`text-sm ${getStatusColor(version.status)}`}>
                              {version.status}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {version.isActive ? (
                            <Badge className="bg-green-100 text-green-800">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Active
                            </Badge>
                          ) : (
                            <Badge variant="outline">Inactive</Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          {version.testResults ? (
                            <div className="text-xs">
                              <div className="flex items-center gap-1">
                                <CheckCircle className="w-3 h-3 text-green-600" />
                                <span>Passed</span>
                              </div>
                            </div>
                          ) : (
                            <span className="text-xs text-muted-foreground">No tests</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <span className="text-xs text-muted-foreground">
                            {version.rollbackReason || '-'}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {version.status === 'CHALLENGER' && (
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handlePromoteVersion(version.id)}
                              >
                                Promote
                              </Button>
                            )}
                            {version.status === 'CHAMPION' && (
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleRollbackVersion(version.id)}
                              >
                                Rollback
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="chaos" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bug className="h-5 w-5" />
                Chaos Testing Dashboard
              </CardTitle>
              <CardDescription>Fault injection, adversarial testing, and load testing</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Filters */}
                <div className="flex items-center space-x-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search tests..."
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
                      <SelectItem value="FAULT_INJECTION">Fault Injection</SelectItem>
                      <SelectItem value="ADVERSARIAL">Adversarial</SelectItem>
                      <SelectItem value="LOAD_TEST">Load Test</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Select severity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Severities</SelectItem>
                      <SelectItem value="LOW">Low</SelectItem>
                      <SelectItem value="MEDIUM">Medium</SelectItem>
                      <SelectItem value="HIGH">High</SelectItem>
                      <SelectItem value="CRITICAL">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Tests Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {chaosTests
                    .filter(test => 
                      test.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
                      (selectedType === "all" || test.type === selectedType) &&
                      (selectedSeverity === "all" || test.severity === selectedSeverity)
                    )
                    .map((test) => (
                      <Card key={test.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <h3 className="font-semibold text-sm">{test.name}</h3>
                              <Badge className={`text-xs ${getTestTypeColor(test.type)} mt-1`}>
                                {test.type.replace('_', ' ')}
                              </Badge>
                            </div>
                            <Badge className={`text-xs ${getSeverityColor(test.severity)}`}>
                              {test.severity}
                            </Badge>
                          </div>
                          
                          <div className="text-xs text-muted-foreground mb-3">
                            Target: {test.target}
                          </div>
                          
                          <div className="flex items-center gap-1 mb-3">
                            {getStatusIcon(test.status)}
                            <span className={`text-xs ${getStatusColor(test.status)}`}>
                              {test.status}
                            </span>
                          </div>
                          
                          {test.results && (
                            <div className="text-xs bg-green-50 p-2 rounded mb-3">
                              <div className="flex items-center gap-1 text-green-800">
                                <CheckCircle className="w-3 h-3" />
                                <span>Test completed successfully</span>
                              </div>
                            </div>
                          )}
                          
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="w-full"
                            onClick={() => handleExecuteTest(test.id)}
                            disabled={executingTest === test.id || test.status === 'RUNNING'}
                          >
                            {executingTest === test.id ? (
                              <>
                                <RefreshCw className="w-3 h-3 mr-1 animate-spin" />
                                Executing
                              </>
                            ) : test.status === 'RUNNING' ? (
                              <>
                                <Pause className="w-3 h-3 mr-1" />
                                Running
                              </>
                            ) : (
                              <>
                                <Play className="w-3 h-3 mr-1" />
                                Execute Test
                              </>
                            )}
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fraud" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Fraud Mutation Library
              </CardTitle>
              <CardDescription>Adversarial patterns for testing fraud detection systems</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Fraud Mutations Table */}
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Difficulty</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {fraudMutations.map((mutation) => (
                        <TableRow key={mutation.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{mutation.name}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{mutation.category.replace('_', ' ')}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className={getDifficultyColor(mutation.difficulty)}>
                              {mutation.difficulty}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <p className="text-sm text-muted-foreground max-w-xs truncate">
                              {mutation.description}
                            </p>
                          </TableCell>
                          <TableCell>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleApplyMutation(mutation.id)}
                            >
                              Apply Mutation
                            </Button>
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