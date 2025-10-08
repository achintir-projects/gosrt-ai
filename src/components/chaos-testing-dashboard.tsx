"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  RefreshCw,
  Zap,
  Activity,
  Network,
  Database,
  Bug,
  Heart,
  TrendingDown,
  TrendingUp,
  Play,
  Pause,
  RotateCcw
} from "lucide-react"

interface ChaosTest {
  id: string
  name: string
  type: 'network' | 'data' | 'service' | 'resource'
  description: string
  status: 'idle' | 'running' | 'completed' | 'failed'
  severity: 'low' | 'medium' | 'high' | 'critical'
  duration: number
  impact: string
  lastRun?: string
  result?: 'passed' | 'failed' | 'degraded'
  metrics: {
    successRate: number
    responseTime: number
    errorRate: number
  }
}

interface SelfHealingEvent {
  id: string
  timestamp: string
  trigger: string
  action: string
  status: 'triggered' | 'executing' | 'completed' | 'failed'
  description: string
  impact: string
  resolution?: string
}

interface FraudTest {
  id: string
  name: string
  category: 'AML' | 'KYC' | 'Fraud' | 'Sanctions'
  description: string
  status: 'pending' | 'running' | 'completed'
  lastRun: string
  result: 'passed' | 'failed' | 'detected'
  confidence: number
  mutations: string[]
}

export function ChaosTestingDashboard() {
  const [chaosTests, setChaosTests] = useState<ChaosTest[]>([])
  const [healingEvents, setHealingEvents] = useState<SelfHealingEvent[]>([])
  const [fraudTests, setFraudTests] = useState<FraudTest[]>([])
  const [loading, setLoading] = useState(true)
  const [runningTests, setRunningTests] = useState<string[]>([])
  const [systemHealth, setSystemHealth] = useState({
    overall: 95.2,
    availability: 99.8,
    performance: 92.1,
    reliability: 93.7
  })

  useEffect(() => {
    fetchTestData()
  }, [])

  const fetchTestData = async () => {
    try {
      setLoading(true)
      
      // Mock chaos tests
      const mockChaosTests: ChaosTest[] = [
        {
          id: 'network_latency',
          name: 'Network Latency Injection',
          type: 'network',
          description: 'Inject 500ms network latency to test timeout handling',
          status: 'idle',
          severity: 'medium',
          duration: 300,
          impact: 'API response times',
          lastRun: '2025-06-23T08:00:00Z',
          result: 'passed',
          metrics: {
            successRate: 98.5,
            responseTime: 520,
            errorRate: 1.5
          }
        },
        {
          id: 'database_failure',
          name: 'Database Connection Failure',
          type: 'data',
          description: 'Simulate database connection drops to test failover',
          status: 'idle',
          severity: 'high',
          duration: 120,
          impact: 'Data persistence',
          lastRun: '2025-06-23T07:30:00Z',
          result: 'passed',
          metrics: {
            successRate: 95.2,
            responseTime: 850,
            errorRate: 4.8
          }
        },
        {
          id: 'service_crash',
          name: 'Service Instance Crash',
          type: 'service',
          description: 'Terminate service instances to test auto-recovery',
          status: 'idle',
          severity: 'critical',
          duration: 60,
          impact: 'Service availability',
          lastRun: '2025-06-23T06:00:00Z',
          result: 'degraded',
          metrics: {
            successRate: 88.7,
            responseTime: 1200,
            errorRate: 11.3
          }
        },
        {
          id: 'memory_exhaustion',
          name: 'Memory Exhaustion',
          type: 'resource',
          description: 'Consume system memory to test OOM handling',
          status: 'idle',
          severity: 'high',
          duration: 180,
          impact: 'System stability',
          lastRun: '2025-06-23T05:00:00Z',
          result: 'passed',
          metrics: {
            successRate: 91.3,
            responseTime: 950,
            errorRate: 8.7
          }
        }
      ]
      
      // Mock self-healing events
      const mockHealingEvents: SelfHealingEvent[] = [
        {
          id: 'heal_1',
          timestamp: '2025-06-23T09:15:00Z',
          trigger: 'Database connection failure detected',
          action: 'Failover to standby database',
          status: 'completed',
          description: 'Primary database became unresponsive, automatic failover initiated',
          impact: 'Minimal service interruption',
          resolution: 'Service restored within 30 seconds'
        },
        {
          id: 'heal_2',
          timestamp: '2025-06-23T08:45:00Z',
          trigger: 'API response time degradation',
          action: 'Scale additional service instances',
          status: 'completed',
          description: 'Response times exceeded SLA, auto-scaling triggered',
          impact: 'Temporary performance degradation',
          resolution: 'Performance restored within 2 minutes'
        },
        {
          id: 'heal_3',
          timestamp: '2025-06-23T08:20:00Z',
          trigger: 'Memory usage threshold exceeded',
          action: 'Restart affected service instances',
          status: 'completed',
          description: 'Memory usage reached 85%, service restart initiated',
          impact: 'Brief service interruption',
          resolution: 'Service restored with normal memory usage'
        }
      ]
      
      // Mock fraud tests
      const mockFraudTests: FraudTest[] = [
        {
          id: 'aml_evasion_1',
          name: 'AML Evasion Pattern 1',
          category: 'AML',
          description: 'Test structuring techniques to evade transaction monitoring',
          status: 'completed',
          lastRun: '2025-06-23T10:00:00Z',
          result: 'detected',
          confidence: 0.92,
          mutations: ['Transaction structuring', 'Smurfing', 'Layering']
        },
        {
          id: 'kyc_synthetic_1',
          name: 'KYC Synthetic Identity',
          category: 'KYC',
          description: 'Test synthetic identity creation using fabricated documents',
          status: 'completed',
          lastRun: '2025-06-23T09:30:00Z',
          result: 'detected',
          confidence: 0.87,
          mutations: ['Document forgery', 'Identity synthesis', 'Biometric spoofing']
        },
        {
          id: 'fraud_chargeback_1',
          name: 'Fraudulent Chargeback Pattern',
          category: 'Fraud',
          description: 'Test friendly fraud and chargeback abuse patterns',
          status: 'completed',
          lastRun: '2025-06-23T09:00:00Z',
          result: 'passed',
          confidence: 0.95,
          mutations: ['Chargeback fraud', 'Friendly fraud', 'Dispute patterns']
        },
        {
          id: 'sanctions_evasion_1',
          name: 'Sanctions Evasion Test',
          category: 'Sanctions',
          description: 'Test sanctions screening evasion techniques',
          status: 'completed',
          lastRun: '2025-06-23T08:30:00Z',
          result: 'detected',
          confidence: 0.89,
          mutations: ['Name variation', 'Entity obfuscation', 'Jurisdiction hopping']
        }
      ]
      
      setChaosTests(mockChaosTests)
      setHealingEvents(mockHealingEvents)
      setFraudTests(mockFraudTests)
    } catch (error) {
      console.error('Error fetching test data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRunChaosTest = async (testId: string) => {
    setRunningTests(prev => [...prev, testId])
    try {
      // Simulate test execution
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Update test status
      setChaosTests(prev => prev.map(test => 
        test.id === testId 
          ? { 
              ...test, 
              status: 'completed' as const,
              lastRun: new Date().toISOString(),
              result: Math.random() > 0.3 ? 'passed' as const : 'failed' as const
            }
          : test
      ))
      
      // Update system health based on test results
      setSystemHealth(prev => ({
        overall: Math.max(80, prev.overall - Math.random() * 5),
        availability: Math.max(90, prev.availability - Math.random() * 3),
        performance: Math.max(85, prev.performance - Math.random() * 7),
        reliability: Math.max(88, prev.reliability - Math.random() * 4)
      }))
    } catch (error) {
      console.error('Error running chaos test:', error)
    } finally {
      setRunningTests(prev => prev.filter(id => id !== testId))
    }
  }

  const handleRunAllTests = async () => {
    try {
      // Add all chaos tests to running state
      const allTestIds = chaosTests.map(test => test.id)
      setRunningTests(prev => [...prev, ...allTestIds])
      
      // Simulate running all tests
      await new Promise(resolve => setTimeout(resolve, 5000))
      
      // Update all chaos test statuses
      setChaosTests(prev => prev.map(test => ({
        ...test,
        status: 'completed' as const,
        lastRun: new Date().toISOString(),
        result: Math.random() > 0.3 ? 'passed' as const : 'failed' as const
      })))
      
      // Also run fraud tests
      await handleRunAllFraudTests()
      
      // Update system health
      setSystemHealth({
        overall: 90 + Math.random() * 10,
        availability: 95 + Math.random() * 5,
        performance: 88 + Math.random() * 12,
        reliability: 90 + Math.random() * 10
      })
      
      alert('All tests completed! Check results in each section.')
    } catch (error) {
      console.error('Error running all tests:', error)
    } finally {
      setRunningTests([])
    }
  }

  const handleRunAllFraudTests = async () => {
    try {
      // Simulate fraud test execution
      await new Promise(resolve => setTimeout(resolve, 5000))
      
      // Update fraud test statuses
      setFraudTests(prev => prev.map(test => ({
        ...test,
        status: 'completed' as const,
        lastRun: new Date().toISOString(),
        result: Math.random() > 0.2 ? 'detected' as const : 'passed' as const
      })))
    } catch (error) {
      console.error('Error running fraud tests:', error)
    }
  }

  const getTestTypeColor = (type: string) => {
    switch (type) {
      case 'network': return 'text-blue-600 bg-blue-50'
      case 'data': return 'text-green-600 bg-green-50'
      case 'service': return 'text-red-600 bg-red-50'
      case 'resource': return 'text-orange-600 bg-orange-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'text-green-600 bg-green-50'
      case 'medium': return 'text-yellow-600 bg-yellow-50'
      case 'high': return 'text-orange-600 bg-orange-50'
      case 'critical': return 'text-red-600 bg-red-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600'
      case 'failed': return 'text-red-600'
      case 'running': return 'text-yellow-600'
      case 'degraded': return 'text-orange-600'
      default: return 'text-gray-600'
    }
  }

  const getResultColor = (result: string) => {
    switch (result) {
      case 'passed': return 'text-green-600 bg-green-50'
      case 'failed': return 'text-red-600 bg-red-50'
      case 'degraded': return 'text-yellow-600 bg-yellow-50'
      case 'detected': return 'text-orange-600 bg-orange-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading chaos testing dashboard...</p>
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
            <h2 className="text-2xl font-bold">Chaos Testing & Self-Healing</h2>
            <p className="text-muted-foreground">Resilience testing, fraud detection, and automated recovery</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={handleRunAllTests}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Run All Tests
            </Button>
            <Badge variant="outline" className="px-3 py-1">
              <Shield className="w-3 h-3 mr-1" />
              Resilience Active
            </Badge>
          </div>
        </div>
      </div>

      {/* System Health Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5" />
            System Health & Resilience
          </CardTitle>
          <CardDescription>Real-time system health metrics and resilience indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium">Overall Health</label>
              <div className="flex items-center gap-2 mt-1">
                <Progress value={systemHealth.overall} className="flex-1 h-2" />
                <span className="text-sm font-medium">{systemHealth.overall.toFixed(1)}%</span>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Availability</label>
              <div className="flex items-center gap-2 mt-1">
                <Progress value={systemHealth.availability} className="flex-1 h-2" />
                <span className="text-sm font-medium">{systemHealth.availability.toFixed(1)}%</span>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Performance</label>
              <div className="flex items-center gap-2 mt-1">
                <Progress value={systemHealth.performance} className="flex-1 h-2" />
                <span className="text-sm font-medium">{systemHealth.performance.toFixed(1)}%</span>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Reliability</label>
              <div className="flex items-center gap-2 mt-1">
                <Progress value={systemHealth.reliability} className="flex-1 h-2" />
                <span className="text-sm font-medium">{systemHealth.reliability.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <Tabs defaultValue="chaos" className="space-y-6">
        <TabsList>
          <TabsTrigger value="chaos">Chaos Testing</TabsTrigger>
          <TabsTrigger value="healing">Self-Healing</TabsTrigger>
          <TabsTrigger value="fraud">Fraud Detection</TabsTrigger>
          <TabsTrigger value="redteam">Red Team</TabsTrigger>
        </TabsList>

        <TabsContent value="chaos" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Chaos Engineering Tests
              </CardTitle>
              <CardDescription>Controlled failure injection to test system resilience</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {chaosTests.map((test) => (
                  <Card key={test.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">{test.name}</h4>
                        <div className="flex items-center gap-1">
                          <Badge className={getTestTypeColor(test.type)}>{test.type}</Badge>
                          <Badge className={getSeverityColor(test.severity)}>{test.severity}</Badge>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{test.description}</p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Duration:</span>
                          <span>{test.duration}s</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Impact:</span>
                          <span>{test.impact}</span>
                        </div>
                        {test.lastRun && (
                          <div className="flex justify-between text-sm">
                            <span>Last Run:</span>
                            <span>{new Date(test.lastRun).toLocaleString()}</span>
                          </div>
                        )}
                        {test.result && (
                          <div className="flex justify-between text-sm">
                            <span>Result:</span>
                            <Badge className={getResultColor(test.result)}>{test.result}</Badge>
                          </div>
                        )}
                      </div>
                      <Button 
                        className="w-full mt-3" 
                        size="sm"
                        onClick={() => handleRunChaosTest(test.id)}
                        disabled={runningTests.includes(test.id)}
                      >
                        {runningTests.includes(test.id) ? (
                          <>
                            <Pause className="w-4 h-4 mr-2" />
                            Running
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4 mr-2" />
                            Run Test
                          </>
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="healing" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5" />
                Self-Healing Events
              </CardTitle>
              <CardDescription>Automated recovery actions and system healing events</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {healingEvents.map((event) => (
                  <Card key={event.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="font-medium">{event.trigger}</span>
                        </div>
                        <Badge variant="outline">{event.status}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{event.description}</p>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Action:</span>
                          <p className="text-muted-foreground">{event.action}</p>
                        </div>
                        <div>
                          <span className="font-medium">Impact:</span>
                          <p className="text-muted-foreground">{event.impact}</p>
                        </div>
                        <div>
                          <span className="font-medium">Timestamp:</span>
                          <p className="text-muted-foreground">{new Date(event.timestamp).toLocaleString()}</p>
                        </div>
                        {event.resolution && (
                          <div>
                            <span className="font-medium">Resolution:</span>
                            <p className="text-muted-foreground">{event.resolution}</p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fraud" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Fraud Detection Tests
              </CardTitle>
              <CardDescription>Adversarial testing for AML, KYC, and fraud detection systems</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Automated fraud pattern testing with mutation analysis
                  </p>
                </div>
                <Button onClick={handleRunAllFraudTests} size="sm">
                  <Play className="w-4 h-4 mr-2" />
                  Run All Tests
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {fraudTests.map((test) => (
                  <Card key={test.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">{test.name}</h4>
                        <div className="flex items-center gap-1">
                          <Badge className={getTestTypeColor(test.category)}>{test.category}</Badge>
                          <Badge className={getResultColor(test.result)}>{test.result}</Badge>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{test.description}</p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Confidence:</span>
                          <span>{(test.confidence * 100).toFixed(1)}%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Last Run:</span>
                          <span>{new Date(test.lastRun).toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="font-medium">Mutations:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {test.mutations.map((mutation, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {mutation}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="redteam" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Red Team Operations
              </CardTitle>
              <CardDescription>Adversarial simulation and security testing</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Red team operations simulate real-world attacks to test system defenses. 
                  All tests are conducted in a controlled environment with proper authorization.
                </AlertDescription>
              </Alert>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <h4 className="font-medium mb-2">Penetration Testing</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Simulated attacks on system vulnerabilities and defenses
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Last Test:</span>
                        <span>2025-06-23</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Vulnerabilities Found:</span>
                        <span className="text-red-600">3</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Critical Issues:</span>
                        <span className="text-red-600">1</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4">
                    <h4 className="font-medium mb-2">Social Engineering</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Testing human factors and social engineering defenses
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Phishing Tests:</span>
                        <span>5</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Detection Rate:</span>
                        <span className="text-green-600">92%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Employee Awareness:</span>
                        <span className="text-green-600">High</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4">
                    <h4 className="font-medium mb-2">DDoS Simulation</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Distributed denial of service resistance testing
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Max Requests/sec:</span>
                        <span>50,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Service Uptime:</span>
                        <span className="text-green-600">99.9%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Response Time:</span>
                        <span className="text-green-600">&lt;100ms</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4">
                    <h4 className="font-medium mb-2">Data Breach Simulation</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Testing data protection and breach response procedures
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Data Access Attempts:</span>
                        <span>1,247</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Blocked Attempts:</span>
                        <span className="text-green-600">1,247</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Breach Detected:</span>
                        <span className="text-green-600">0</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="font-medium text-green-800">Security Posture: Strong</span>
                </div>
                <p className="text-sm text-green-700">
                  System demonstrates strong resistance to adversarial attacks. All critical security controls are functioning properly.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}