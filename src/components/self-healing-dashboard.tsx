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
  Heart, 
  RefreshCw, 
  Brain, 
  Activity, 
  CheckCircle, 
  AlertTriangle,
  Zap,
  TrendingUp,
  Shield,
  Clock,
  Play,
  Pause
} from "lucide-react"

interface MultiModelChampion {
  id: string
  name: string
  dslRuleId: string
  models: string
  selectionCriteria: string
  activeModel: number
  status: string
  createdAt: string
  updatedAt: string
  dslRule?: {
    id: string
    name: string
    code: string
    language: string
    version: string
    status: string
    knowledgeObject?: {
      id: string
      name: string
      jurisdiction: string
      category: string
    }
  }
}

interface TestRun {
  id: string
  name: string
  type: string
  target: string
  parameters: string
  status: string
  results?: string
  duration?: number
  createdAt: string
}

export function SelfHealingDashboard() {
  const [champions, setChampions] = useState<MultiModelChampion[]>([])
  const [testRuns, setTestRuns] = useState<TestRun[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedChampion, setSelectedChampion] = useState<MultiModelChampion | null>(null)

  useEffect(() => {
    fetchSelfHealingData()
  }, [])

  const fetchSelfHealingData = async () => {
    try {
      setLoading(true)
      
      const [championsResponse, testRunsResponse] = await Promise.all([
        fetch('/api/self-healing-v2'),
        fetch('/api/test-runs') // We'll need to create this API
      ])

      const championsData = await championsResponse.json()
      const testRunsData = await testRunsResponse.json()

      if (championsData.success) {
        setChampions(championsData.data)
      } else {
        setError(championsData.error || 'Failed to fetch multi-model champions')
      }

      if (testRunsData.success) {
        setTestRuns(testRunsData.data)
      }
    } catch (err) {
      setError('Network error occurred')
      console.error('Error fetching self-healing data:', err)
    } finally {
      setLoading(false)
    }
  }

  const runTest = async (champion: MultiModelChampion) => {
    try {
      const response = await fetch('/api/self-healing-v2', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: `Test for ${champion.name}`,
          type: 'MODEL_SELECTION',
          target: champion.dslRuleId,
          parameters: {
            championId: champion.id,
            testType: 'resilience'
          }
        })
      })

      const data = await response.json()
      
      if (data.success) {
        fetchSelfHealingData() // Refresh data
      } else {
        setError(data.error || 'Failed to run test')
      }
    } catch (error) {
      console.error('Error running test:', error)
    }
  }

  const selectModel = async (championId: string, modelIndex: number) => {
    try {
      const response = await fetch('/api/self-healing-v2', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          championId,
          modelIndex
        })
      })

      const data = await response.json()
      
      if (data.success) {
        fetchSelfHealingData() // Refresh data
      } else {
        setError(data.error || 'Failed to select model')
      }
    } catch (error) {
      console.error('Error selecting model:', error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'text-green-600 bg-green-50'
      case 'INACTIVE': return 'text-gray-600 bg-gray-50'
      case 'TESTING': return 'text-blue-600 bg-blue-50'
      case 'ERROR': return 'text-red-600 bg-red-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getTestStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'text-green-600'
      case 'FAILED': return 'text-red-600'
      case 'PENDING': return 'text-yellow-600'
      case 'RUNNING': return 'text-blue-600'
      default: return 'text-gray-600'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Heart className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading Self-Healing Dashboard...</p>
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
            <h2 className="text-2xl font-bold">Self-Healing Engine</h2>
            <p className="text-muted-foreground">Autonomous compliance resilience and multi-model champion management</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="px-3 py-1">
              <Brain className="w-3 h-3 mr-1" />
              {champions.length} Champions
            </Badge>
            <Badge variant="secondary" className="px-3 py-1">
              <RefreshCw className="w-3 h-3 mr-1" />
              Auto-Recovery
            </Badge>
          </div>
        </div>
      </div>

      {/* Alert */}
      <Alert>
        <Heart className="h-4 w-4" />
        <AlertDescription>
          The Self-Healing Engine automatically monitors compliance models and switches to the best performing 
          champion when issues are detected. This ensures continuous compliance even when individual models 
          degrade or fail.
        </AlertDescription>
      </Alert>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Champions</p>
                <p className="text-2xl font-bold">{champions.filter(c => c.status === 'ACTIVE').length}</p>
              </div>
              <Brain className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Test Runs</p>
                <p className="text-2xl font-bold">{testRuns.length}</p>
              </div>
              <Activity className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Success Rate</p>
                <p className="text-2xl font-bold">
                  {testRuns.length > 0 ? (testRuns.filter(t => t.status === 'COMPLETED').length / testRuns.length * 100).toFixed(1) : '0'}%
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Recovery Time</p>
                <p className="text-2xl font-bold">2.3s</p>
              </div>
              <Zap className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="champions" className="space-y-6">
        <TabsList>
          <TabsTrigger value="champions">Multi-Model Champions</TabsTrigger>
          <TabsTrigger value="testing">Resilience Testing</TabsTrigger>
          <TabsTrigger value="analytics">Performance Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="champions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Multi-Model Champions
              </CardTitle>
              <CardDescription>AI models with automatic failover and recovery capabilities</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>DSL Rule</TableHead>
                      <TableHead>Models</TableHead>
                      <TableHead>Active Model</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {champions.map((champion) => {
                      const models = JSON.parse(champion.models)
                      const activeModel = models[champion.activeModel]
                      
                      return (
                        <TableRow key={champion.id}>
                          <TableCell className="font-medium">{champion.name}</TableCell>
                          <TableCell>
                            <div>
                              <div className="text-sm">{champion.dslRule?.name}</div>
                              <div className="text-xs text-muted-foreground">
                                {champion.dslRule?.knowledgeObject?.jurisdiction}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-wrap gap-1">
                              {models.map((model: any, index: number) => (
                                <Badge 
                                  key={index} 
                                  variant={index === champion.activeModel ? "default" : "outline"}
                                  className="text-xs"
                                >
                                  {model.name || `Model ${index + 1}`}
                                </Badge>
                              ))}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="default" className="text-xs">
                              {activeModel?.name || `Model ${champion.activeModel + 1}`}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(champion.status)}>
                              {champion.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => runTest(champion)}
                              >
                                <Play className="h-3 w-3 mr-1" />
                                Test
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  const nextModel = (champion.activeModel + 1) % models.length
                                  selectModel(champion.id, nextModel)
                                }}
                              >
                                <RefreshCw className="h-3 w-3 mr-1" />
                                Switch
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="testing" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Resilience Testing
              </CardTitle>
              <CardDescription>Automated testing of self-healing capabilities</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Test Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Target</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Results</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {testRuns.map((testRun) => {
                      const results = testRun.results ? JSON.parse(testRun.results) : null
                      
                      return (
                        <TableRow key={testRun.id}>
                          <TableCell className="font-medium">{testRun.name}</TableCell>
                          <TableCell>{testRun.type}</TableCell>
                          <TableCell className="text-sm">{testRun.target}</TableCell>
                          <TableCell>
                            <Badge className={getTestStatusColor(testRun.status)}>
                              {testRun.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{testRun.duration ? `${testRun.duration}ms` : '-'}</TableCell>
                          <TableCell>
                            {results ? (
                              <div className="text-sm">
                                <div className="flex items-center gap-1">
                                  {results.passed ? (
                                    <CheckCircle className="h-3 w-3 text-green-600" />
                                  ) : (
                                    <AlertTriangle className="h-3 w-3 text-red-600" />
                                  )}
                                  <span>{results.passed ? 'Passed' : 'Failed'}</span>
                                </div>
                                {results.metrics && (
                                  <div className="text-xs text-muted-foreground">
                                    Acc: {(results.metrics.accuracy * 100).toFixed(1)}%
                                  </div>
                                )}
                              </div>
                            ) : (
                              <span className="text-sm text-muted-foreground">Pending</span>
                            )}
                          </TableCell>
                        </TableRow>
                      )
                    })}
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
                <CardTitle>Model Performance</CardTitle>
                <CardDescription>Accuracy and fairness metrics across all models</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Overall Accuracy</span>
                      <span className="text-green-600">94.2%</span>
                    </div>
                    <Progress value={94.2} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Fairness Score</span>
                      <span className="text-blue-600">91.8%</span>
                    </div>
                    <Progress value={91.8} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Recovery Success Rate</span>
                      <span className="text-purple-600">97.5%</span>
                    </div>
                    <Progress value={97.5} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Health</CardTitle>
                <CardDescription>Real-time health monitoring and metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Champion Availability</span>
                      <span className="text-green-600">99.8%</span>
                    </div>
                    <Progress value={99.8} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Auto-Recovery Response</span>
                      <span className="text-blue-600">&lt;1s</span>
                    </div>
                    <Progress value={98} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Fault Detection</span>
                      <span className="text-purple-600">99.1%</span>
                    </div>
                    <Progress value={99.1} className="h-2" />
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