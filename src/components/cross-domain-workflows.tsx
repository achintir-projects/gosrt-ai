"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  GitBranch, 
  Play, 
  Pause, 
  CheckCircle, 
  XCircle, 
  Clock,
  Users,
  Shield,
  TrendingUp,
  Zap,
  ArrowRight,
  Plus,
  Settings
} from "lucide-react"

interface WorkflowStep {
  id: string
  name: string
  agentType: string
  domain: string
  status: 'pending' | 'running' | 'completed' | 'failed'
  output?: any
  error?: string
  duration?: number
}

interface CrossDomainWorkflow {
  id: string
  name: string
  description: string
  domains: string[]
  agentPacks: string[]
  steps: WorkflowStep[]
  status: 'draft' | 'running' | 'completed' | 'failed'
  createdAt: string
  lastExecuted?: string
  successRate: number
}

interface WorkflowExecution {
  id: string
  workflowId: string
  startTime: string
  endTime?: string
  status: 'running' | 'completed' | 'failed'
  steps: WorkflowStep[]
  result?: any
  error?: string
}

export function CrossDomainWorkflows() {
  const [workflows, setWorkflows] = useState<CrossDomainWorkflow[]>([])
  const [executions, setExecutions] = useState<WorkflowExecution[]>([])
  const [selectedWorkflow, setSelectedWorkflow] = useState<CrossDomainWorkflow | null>(null)
  const [loading, setLoading] = useState(true)
  const [executing, setExecuting] = useState<string[]>([])
  const [isCreating, setIsCreating] = useState(false)
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [newWorkflow, setNewWorkflow] = useState({
    name: '',
    description: '',
    domains: [] as string[],
    agentPacks: [] as string[]
  })

  const availableDomains = [
    'Digital Assets',
    'Payments', 
    'ESG',
    'Banking',
    'HealthTech',
    'Insurance'
  ]

  const availableAgentPacks = [
    'Digital Assets/Crypto',
    'Payments',
    'ESG',
    'Commercial Banking',
    'HealthTech',
    'Insurance'
  ]

  useEffect(() => {
    fetchWorkflows()
  }, [])

  const fetchWorkflows = async () => {
    try {
      setLoading(true)
      
      // Mock cross-domain workflows
      const mockWorkflows: CrossDomainWorkflow[] = [
        {
          id: 'wf_crypto_payments',
          name: 'Crypto + Payments Travel Rule',
          description: 'Cross-border remittance with Travel Rule enforcement combining crypto and payments agents',
          domains: ['Digital Assets', 'Payments'],
          agentPacks: ['Digital Assets/Crypto', 'Payments'],
          steps: [
            {
              id: 'step_1',
              name: 'Transaction Risk Assessment',
              agentType: 'RISK_AGENT',
              domain: 'Payments',
              status: 'pending'
            },
            {
              id: 'step_2',
              name: 'Travel Rule Verification',
              agentType: 'TRAVEL_RULE_AGENT',
              domain: 'Digital Assets',
              status: 'pending'
            },
            {
              id: 'step_3',
              name: 'Compliance Decision',
              agentType: 'COMPLIANCE_AGENT',
              domain: 'Regulatory Compliance',
              status: 'pending'
            }
          ],
          status: 'draft',
          createdAt: '2025-06-23T10:00:00Z',
          successRate: 95.5
        },
        {
          id: 'wf_esg_banking',
          name: 'ESG + Banking Green Loans',
          description: 'Green loan origination with EU taxonomy validation combining ESG and banking agents',
          domains: ['ESG', 'Banking'],
          agentPacks: ['ESG', 'Commercial Banking'],
          steps: [
            {
              id: 'step_1',
              name: 'Project ESG Assessment',
              agentType: 'ESG_ASSESSMENT_AGENT',
              domain: 'ESG',
              status: 'pending'
            },
            {
              id: 'step_2',
              name: 'EU Taxonomy Validation',
              agentType: 'TAXONOMY_AGENT',
              domain: 'ESG',
              status: 'pending'
            },
            {
              id: 'step_3',
              name: 'Loan Eligibility Check',
              agentType: 'CREDIT_AGENT',
              domain: 'Banking',
              status: 'pending'
            },
            {
              id: 'step_4',
              name: 'Regulatory Compliance',
              agentType: 'COMPLIANCE_AGENT',
              domain: 'Regulatory Compliance',
              status: 'pending'
            }
          ],
          status: 'draft',
          createdAt: '2025-06-23T11:00:00Z',
          successRate: 92.3
        },
        {
          id: 'wf_health_insurance',
          name: 'Health + Insurance PHI Claims',
          description: 'PHI claims disclosure validation combining health and insurance agents under HIPAA + DHA',
          domains: ['HealthTech', 'Insurance'],
          agentPacks: ['HealthTech', 'Insurance'],
          steps: [
            {
              id: 'step_1',
              name: 'PHI Data Classification',
              agentType: 'HIPAA_AGENT',
              domain: 'HealthTech',
              status: 'pending'
            },
            {
              id: 'step_2',
              name: 'Consent Verification',
              agentType: 'CONSENT_AGENT',
              domain: 'HealthTech',
              status: 'pending'
            },
            {
              id: 'step_3',
              name: 'Claims Validation',
              agentType: 'CLAIMS_AGENT',
              domain: 'Insurance',
              status: 'pending'
            },
            {
              id: 'step_4',
              name: 'Regulatory Compliance',
              agentType: 'DHA_AGENT',
              domain: 'Insurance',
              status: 'pending'
            }
          ],
          status: 'draft',
          createdAt: '2025-06-23T12:00:00Z',
          successRate: 89.7
        }
      ]
      
      setWorkflows(mockWorkflows)
      
      // Mock executions
      const mockExecutions: WorkflowExecution[] = [
        {
          id: 'exec_1',
          workflowId: 'wf_crypto_payments',
          startTime: '2025-06-23T10:30:00Z',
          endTime: '2025-06-23T10:32:00Z',
          status: 'completed',
          steps: [
            {
              id: 'step_1',
              name: 'Transaction Risk Assessment',
              agentType: 'RISK_AGENT',
              domain: 'Payments',
              status: 'completed',
              duration: 1.2
            },
            {
              id: 'step_2',
              name: 'Travel Rule Verification',
              agentType: 'TRAVEL_RULE_AGENT',
              domain: 'Digital Assets',
              status: 'completed',
              duration: 0.8
            },
            {
              id: 'step_3',
              name: 'Compliance Decision',
              agentType: 'COMPLIANCE_AGENT',
              domain: 'Regulatory Compliance',
              status: 'completed',
              duration: 0.5
            }
          ],
          result: { decision: 'APPROVED', confidence: 0.95 }
        }
      ]
      
      setExecutions(mockExecutions)
    } catch (error) {
      console.error('Error fetching workflows:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleExecuteWorkflow = async (workflowId: string) => {
    setExecuting(prev => [...prev, workflowId])
    try {
      // Simulate workflow execution
      await new Promise(resolve => setTimeout(resolve, 5000))
      
      // Update workflow status
      setWorkflows(prev => prev.map(wf => 
        wf.id === workflowId 
          ? { ...wf, status: 'completed' as const, lastExecuted: new Date().toISOString() }
          : wf
      ))
      
      // Add new execution
      const newExecution: WorkflowExecution = {
        id: `exec_${executions.length + 1}`,
        workflowId,
        startTime: new Date().toISOString(),
        endTime: new Date(Date.now() + 5000).toISOString(),
        status: 'completed',
        steps: workflows.find(wf => wf.id === workflowId)?.steps.map(step => ({
          ...step,
          status: 'completed' as const,
          duration: Math.random() * 2 + 0.5
        })) || [],
        result: { decision: 'COMPLETED', confidence: 0.95 }
      }
      
      setExecutions(prev => [...prev, newExecution])
    } catch (error) {
      console.error('Error executing workflow:', error)
    } finally {
      setExecuting(prev => prev.filter(id => id !== workflowId))
    }
  }

  const handleCreateWorkflow = async () => {
    if (!newWorkflow.name || !newWorkflow.description || newWorkflow.domains.length === 0) {
      alert('Please fill in all required fields and select at least one domain.')
      return
    }

    setIsCreating(true)
    try {
      // Generate workflow steps based on selected domains and agent packs
      const steps: WorkflowStep[] = []
      
      // Add basic steps for each domain
      newWorkflow.domains.forEach((domain, index) => {
        steps.push({
          id: `step_${index + 1}`,
          name: `${domain} Assessment`,
          agentType: `${domain.toUpperCase().replace(' ', '_')}_AGENT`,
          domain,
          status: 'pending'
        })
      })
      
      // Add compliance step
      steps.push({
        id: `step_${steps.length + 1}`,
        name: 'Regulatory Compliance',
        agentType: 'COMPLIANCE_AGENT',
        domain: 'Regulatory Compliance',
        status: 'pending'
      })

      const workflow: CrossDomainWorkflow = {
        id: `wf_${Date.now()}`,
        name: newWorkflow.name,
        description: newWorkflow.description,
        domains: newWorkflow.domains,
        agentPacks: newWorkflow.agentPacks,
        steps,
        status: 'draft',
        createdAt: new Date().toISOString(),
        successRate: 90.0
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setWorkflows(prev => [...prev, workflow])
      setShowCreateDialog(false)
      setNewWorkflow({
        name: '',
        description: '',
        domains: [],
        agentPacks: []
      })
      
      alert(`Workflow "${workflow.name}" created successfully!\n\nThe workflow has been added to your workflow list and is ready for execution.`)
    } catch (error) {
      console.error('Error creating workflow:', error)
      alert('Failed to create workflow. Please try again.')
    } finally {
      setIsCreating(false)
    }
  }

  const handleDomainToggle = (domain: string) => {
    setNewWorkflow(prev => ({
      ...prev,
      domains: prev.domains.includes(domain)
        ? prev.domains.filter(d => d !== domain)
        : [...prev.domains, domain]
    }))
  }

  const handleAgentPackToggle = (agentPack: string) => {
    setNewWorkflow(prev => ({
      ...prev,
      agentPacks: prev.agentPacks.includes(agentPack)
        ? prev.agentPacks.filter(ap => ap !== agentPack)
        : [...prev.agentPacks, agentPack]
    }))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600'
      case 'running': return 'text-yellow-600'
      case 'failed': return 'text-red-600'
      case 'pending': return 'text-gray-600'
      default: return 'text-gray-600'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4" />
      case 'running': return <Clock className="h-4 w-4 animate-spin" />
      case 'failed': return <XCircle className="h-4 w-4" />
      case 'pending': return <Clock className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  const getDomainColor = (domain: string) => {
    switch (domain) {
      case 'Digital Assets': return 'text-purple-600 bg-purple-50'
      case 'Payments': return 'text-blue-600 bg-blue-50'
      case 'ESG': return 'text-green-600 bg-green-50'
      case 'Banking': return 'text-orange-600 bg-orange-50'
      case 'HealthTech': return 'text-red-600 bg-red-50'
      case 'Insurance': return 'text-indigo-600 bg-indigo-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <GitBranch className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading cross-domain workflows...</p>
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
            <h2 className="text-2xl font-bold">Cross-Domain Agent Flows</h2>
            <p className="text-muted-foreground">Workflows combining multiple agent packs for complex regulatory scenarios</p>
          </div>
          <div className="flex items-center space-x-2">
            <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Workflow
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create New Cross-Domain Workflow</DialogTitle>
                  <DialogDescription>
                    Define a workflow that combines multiple agent packs for complex regulatory scenarios
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Workflow Name *</label>
                    <Input
                      placeholder="Enter workflow name"
                      value={newWorkflow.name}
                      onChange={(e) => setNewWorkflow(prev => ({ ...prev, name: e.target.value }))}
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium">Description *</label>
                    <Textarea
                      placeholder="Describe what this workflow does"
                      value={newWorkflow.description}
                      onChange={(e) => setNewWorkflow(prev => ({ ...prev, description: e.target.value }))}
                      className="mt-1"
                      rows={3}
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium">Domains *</label>
                    <p className="text-xs text-muted-foreground mb-2">Select at least one domain</p>
                    <div className="flex flex-wrap gap-2">
                      {availableDomains.map(domain => (
                        <Button
                          key={domain}
                          variant={newWorkflow.domains.includes(domain) ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleDomainToggle(domain)}
                        >
                          {domain}
                        </Button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium">Agent Packs (Optional)</label>
                    <p className="text-xs text-muted-foreground mb-2">Select agent packs to include</p>
                    <div className="flex flex-wrap gap-2">
                      {availableAgentPacks.map(agentPack => (
                        <Button
                          key={agentPack}
                          variant={newWorkflow.agentPacks.includes(agentPack) ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleAgentPackToggle(agentPack)}
                        >
                          {agentPack}
                        </Button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex justify-end space-x-2 pt-4">
                    <Button 
                      variant="outline" 
                      onClick={() => setShowCreateDialog(false)}
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={handleCreateWorkflow}
                      disabled={!newWorkflow.name || !newWorkflow.description || newWorkflow.domains.length === 0 || isCreating}
                    >
                      {isCreating ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                          Creating...
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 mr-2" />
                          Create Workflow
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
            <Badge variant="outline" className="px-3 py-1">
              <GitBranch className="w-3 h-3 mr-1" />
              3 Active Flows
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
                <p className="text-sm text-muted-foreground">Total Workflows</p>
                <p className="text-2xl font-bold">{workflows.length}</p>
              </div>
              <GitBranch className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Success Rate</p>
                <p className="text-2xl font-bold">
                  {workflows.length > 0 ? Math.round(workflows.reduce((acc, wf) => acc + wf.successRate, 0) / workflows.length) : 0}%
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Executions</p>
                <p className="text-2xl font-bold">{executing.length}</p>
              </div>
              <Zap className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Domain Coverage</p>
                <p className="text-2xl font-bold">6</p>
              </div>
              <Shield className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="workflows" className="space-y-6">
        <TabsList>
          <TabsTrigger value="workflows">Workflows</TabsTrigger>
          <TabsTrigger value="executions">Executions</TabsTrigger>
          <TabsTrigger value="orchestrator">Orchestrator</TabsTrigger>
        </TabsList>

        <TabsContent value="workflows" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Workflow List */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Cross-Domain Workflows</CardTitle>
                <CardDescription>Available multi-agent workflows</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[500px]">
                  <div className="space-y-3">
                    {workflows.map((workflow) => (
                      <div
                        key={workflow.id}
                        className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                          selectedWorkflow?.id === workflow.id
                            ? "bg-primary/10 border-primary"
                            : "hover:bg-muted/50"
                        }`}
                        onClick={() => setSelectedWorkflow(workflow)}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-sm">{workflow.name}</h4>
                          <Badge variant={workflow.status === 'completed' ? 'default' : 'outline'}>
                            {workflow.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">{workflow.description}</p>
                        <div className="flex flex-wrap gap-1 mb-2">
                          {workflow.domains.map((domain) => (
                            <Badge key={domain} variant="outline" className={`text-xs ${getDomainColor(domain)}`}>
                              {domain}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>Success Rate: {workflow.successRate}%</span>
                          <span>{workflow.steps.length} steps</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Workflow Details */}
            <div className="space-y-4">
              {selectedWorkflow ? (
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <GitBranch className="h-5 w-5" />
                          {selectedWorkflow.name}
                        </CardTitle>
                        <CardDescription>{selectedWorkflow.description}</CardDescription>
                      </div>
                      <Button 
                        onClick={() => handleExecuteWorkflow(selectedWorkflow.id)}
                        disabled={executing.includes(selectedWorkflow.id)}
                      >
                        {executing.includes(selectedWorkflow.id) ? (
                          <>
                            <Pause className="w-4 h-4 mr-2" />
                            Executing
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4 mr-2" />
                            Execute
                          </>
                        )}
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium">Domains</label>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {selectedWorkflow.domains.map((domain) => (
                            <Badge key={domain} variant="outline" className={getDomainColor(domain)}>
                              {domain}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium">Agent Packs</label>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {selectedWorkflow.agentPacks.map((pack) => (
                            <Badge key={pack} variant="secondary" className="text-xs">
                              {pack}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium">Workflow Steps</label>
                        <div className="mt-2 space-y-2">
                          {selectedWorkflow.steps.map((step, index) => (
                            <div key={step.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                              <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium">
                                  {index + 1}
                                </div>
                                <ArrowRight className="h-4 w-4 text-muted-foreground" />
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium">{step.name}</p>
                                <p className="text-xs text-muted-foreground">{step.agentType} • {step.domain}</p>
                              </div>
                              <div className="flex items-center gap-1">
                                {getStatusIcon(step.status)}
                                <span className={`text-xs ${getStatusColor(step.status)}`}>
                                  {step.status}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium">Success Rate</label>
                          <div className="flex items-center gap-2 mt-1">
                            <Progress value={selectedWorkflow.successRate} className="flex-1 h-2" />
                            <span className="text-sm font-medium">{selectedWorkflow.successRate}%</span>
                          </div>
                        </div>
                        <div>
                          <label className="text-sm font-medium">Created</label>
                          <p className="text-sm text-muted-foreground">
                            {new Date(selectedWorkflow.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="flex items-center justify-center h-96">
                    <div className="text-center">
                      <GitBranch className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <p className="text-lg font-medium">Select a Workflow</p>
                      <p className="text-muted-foreground">Choose a workflow to view details and execute</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="executions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Workflow Executions
              </CardTitle>
              <CardDescription>History of workflow executions and results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {executions.map((execution) => (
                  <Card key={execution.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(execution.status)}
                          <span className="font-medium">{execution.workflowId}</span>
                          <Badge variant="outline">{execution.id}</Badge>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{new Date(execution.startTime).toLocaleString()}</span>
                          {execution.endTime && (
                            <span>- {new Date(execution.endTime).toLocaleString()}</span>
                          )}
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Execution Steps</label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {execution.steps.map((step, index) => (
                            <div key={step.id} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium">{step.name}</span>
                                {step.duration && (
                                  <span className="text-xs text-muted-foreground">
                                    {step.duration.toFixed(1)}s
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-1">
                                {getStatusIcon(step.status)}
                                <span className={`text-xs ${getStatusColor(step.status)}`}>
                                  {step.status}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {execution.result && (
                        <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                          <p className="text-sm font-medium text-green-800">Execution Result</p>
                          <p className="text-xs text-green-700">
                            {JSON.stringify(execution.result, null, 2)}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orchestrator" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Workflow Orchestrator
              </CardTitle>
              <CardDescription>Real-time monitoring and management of workflow execution</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Orchestrator Status</label>
                  <div className="space-y-2 mt-2">
                    <div className="flex justify-between">
                      <span>Active Workflows</span>
                      <span className="text-green-600">{executing.length}</span>
                    </div>
                    <Progress value={executing.length > 0 ? 75 : 100} className="h-2" />
                    <div className="flex justify-between">
                      <span>Queue Length</span>
                      <span className="text-green-600">0</span>
                    </div>
                    <Progress value={100} className="h-2" />
                    <div className="flex justify-between">
                      <span>Success Rate</span>
                      <span className="text-green-600">94.2%</span>
                    </div>
                    <Progress value={94.2} className="h-2" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">System Resources</label>
                  <div className="space-y-2 mt-2">
                    <div className="flex justify-between">
                      <span>CPU Usage</span>
                      <span className="text-yellow-600">45%</span>
                    </div>
                    <Progress value={45} className="h-2" />
                    <div className="flex justify-between">
                      <span>Memory Usage</span>
                      <span className="text-green-600">32%</span>
                    </div>
                    <Progress value={32} className="h-2" />
                    <div className="flex justify-between">
                      <span>Network I/O</span>
                      <span className="text-green-600">18%</span>
                    </div>
                    <Progress value={18} className="h-2" />
                  </div>
                </div>
              </div>
              
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="font-medium text-green-800">Orchestrator Status: Healthy</span>
                </div>
                <p className="text-sm text-green-700">
                  All workflow orchestrators are functioning normally. Cross-domain agent coordination is operating within optimal parameters.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}