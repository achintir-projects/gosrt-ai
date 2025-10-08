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
  Shield, 
  Users, 
  FileSignature, 
  CheckCircle, 
  AlertCircle,
  Clock,
  User,
  Building,
  Scale,
  FileText,
  Gavel,
  Eye,
  Edit,
  Loader2
} from "lucide-react"

interface GovernanceWorkflow {
  id: string
  name: string
  type: string
  status: string
  priority: string
  requestor: string
  description: string
  payload: string
  approvals?: string
  completedAt?: string
  createdAt: string
  updatedAt: string
}

interface RACIRole {
  id: string
  entityId: string
  entityType: string
  responsible: string
  accountable: string
  consulted?: string
  informed?: string
  effectiveFrom: string
  effectiveTo?: string
  createdAt: string
  updatedAt: string
}

interface RegulatorySignature {
  id: string
  decisionBundleId: string
  regulatorId: string
  signature: string
  timestamp: string
  status: string
  comments?: string
  createdAt: string
  decisionBundle: {
    id: string
    name: string
    description?: string
    decisionData: string
    explanation: string
    confidence: number
    status: string
    hash?: string
    signature?: string
    zkProof?: string
    proofVerified: boolean
    createdAt: string
    updatedAt: string
  }
}

export function GovernanceDashboard() {
  const [workflows, setWorkflows] = useState<GovernanceWorkflow[]>([])
  const [raciRoles, setRaciRoles] = useState<RACIRole[]>([])
  const [regulatorySignatures, setRegulatorySignatures] = useState<RegulatorySignature[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedWorkflow, setSelectedWorkflow] = useState<GovernanceWorkflow | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [newWorkflow, setNewWorkflow] = useState({
    name: '',
    type: 'CAB_APPROVAL',
    priority: 'MEDIUM',
    requestor: '',
    description: '',
    payload: {}
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/governance')
      const data = await response.json()

      if (data.success) {
        setWorkflows(data.data.workflows || [])
        setRaciRoles(data.data.raciRoles || [])
        setRegulatorySignatures(data.data.regulatorySignatures || [])
      } else {
        setError(data.error || 'Failed to fetch governance data')
      }
    } catch (err) {
      setError('Network error occurred')
    } finally {
      setLoading(false)
    }
  }

  const createWorkflow = async () => {
    try {
      setIsCreating(true)
      const response = await fetch('/api/governance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newWorkflow)
      })

      const data = await response.json()
      
      if (data.success) {
        setWorkflows(prev => [...prev, data.data])
        setNewWorkflow({
          name: '',
          type: 'CAB_APPROVAL',
          priority: 'MEDIUM',
          requestor: '',
          description: '',
          payload: {}
        })
      } else {
        setError(data.error || 'Failed to create workflow')
      }
    } catch (err) {
      setError('Network error occurred')
    } finally {
      setIsCreating(false)
    }
  }

  const updateWorkflowStatus = async (workflowId: string, status: string) => {
    try {
      const response = await fetch('/api/governance', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id: workflowId, status })
      })

      const data = await response.json()
      
      if (data.success) {
        fetchData() // Refresh data
      } else {
        setError(data.error || 'Failed to update workflow')
      }
    } catch (err) {
      setError('Network error occurred')
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'text-green-600'
      case 'APPROVED': return 'text-green-600'
      case 'IN_REVIEW': return 'text-blue-600'
      case 'PENDING': return 'text-yellow-600'
      case 'REJECTED': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-green-100 text-green-800'
      case 'APPROVED': return 'bg-green-100 text-green-800'
      case 'IN_REVIEW': return 'bg-blue-100 text-blue-800'
      case 'PENDING': return 'bg-yellow-100 text-yellow-800'
      case 'REJECTED': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'CRITICAL': return 'text-red-600'
      case 'HIGH': return 'text-orange-600'
      case 'MEDIUM': return 'text-yellow-600'
      case 'LOW': return 'text-green-600'
      default: return 'text-gray-600'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading Governance & Standards Layer...</p>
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
            <h2 className="text-2xl font-bold">Governance & Standards Layer</h2>
            <p className="text-muted-foreground">
              CAB approval workflows, RACI role assignments, and regulatory co-signing
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="px-3 py-1">
              <Shield className="w-3 h-3 mr-1" />
              Enterprise Grade
            </Badge>
            <Badge variant="secondary" className="px-3 py-1">
              <Scale className="w-3 h-3 mr-1" />
              Compliant
            </Badge>
          </div>
        </div>
        <Separator />
      </div>

      {/* Create New Workflow Dialog */}
      <Dialog>
        <DialogTrigger asChild>
          <Button className="w-full">
            <Gavel className="w-4 h-4 mr-2" />
            Create Governance Workflow
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create Governance Workflow</DialogTitle>
            <DialogDescription>
              Create a new governance workflow for CAB approval, change request, or compliance review
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Workflow Name</label>
              <input
                type="text"
                className="w-full mt-1 px-3 py-2 border rounded-md"
                placeholder="Enter workflow name"
                value={newWorkflow.name}
                onChange={(e) => setNewWorkflow(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Workflow Type</label>
              <Select value={newWorkflow.type} onValueChange={(value) => setNewWorkflow(prev => ({ ...prev, type: value }))}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select workflow type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CAB_APPROVAL">CAB Approval</SelectItem>
                  <SelectItem value="CHANGE_REQUEST">Change Request</SelectItem>
                  <SelectItem value="COMPLIANCE_REVIEW">Compliance Review</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Priority</label>
              <Select value={newWorkflow.priority} onValueChange={(value) => setNewWorkflow(prev => ({ ...prev, priority: value }))}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="LOW">Low</SelectItem>
                  <SelectItem value="MEDIUM">Medium</SelectItem>
                  <SelectItem value="HIGH">High</SelectItem>
                  <SelectItem value="CRITICAL">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Requestor</label>
              <input
                type="text"
                className="w-full mt-1 px-3 py-2 border rounded-md"
                placeholder="Enter requestor name"
                value={newWorkflow.requestor}
                onChange={(e) => setNewWorkflow(prev => ({ ...prev, requestor: e.target.value }))}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Description</label>
              <textarea
                className="w-full mt-1 px-3 py-2 border rounded-md"
                rows={3}
                placeholder="Enter workflow description"
                value={newWorkflow.description}
                onChange={(e) => setNewWorkflow(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>
            <Button 
              onClick={createWorkflow} 
              disabled={!newWorkflow.name || !newWorkflow.requestor || !newWorkflow.description || isCreating}
              className="w-full"
            >
              {isCreating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Gavel className="w-4 h-4 mr-2" />
                  Create Workflow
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
                <p className="text-sm text-muted-foreground">Total Workflows</p>
                <p className="text-2xl font-bold">{workflows.length}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Review</p>
                <p className="text-2xl font-bold">
                  {workflows.filter(w => w.status === 'PENDING' || w.status === 'IN_REVIEW').length}
                </p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Approved</p>
                <p className="text-2xl font-bold">
                  {workflows.filter(w => w.status === 'APPROVED' || w.status === 'COMPLETED').length}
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
                <p className="text-sm text-muted-foreground">Regulatory Signatures</p>
                <p className="text-2xl font-bold">{regulatorySignatures.length}</p>
              </div>
              <FileSignature className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="workflows" className="space-y-6">
        <TabsList>
          <TabsTrigger value="workflows">Workflows</TabsTrigger>
          <TabsTrigger value="raci">RACI Roles</TabsTrigger>
          <TabsTrigger value="signatures">Regulatory Signatures</TabsTrigger>
          <TabsTrigger value="approvals">Approval Chain</TabsTrigger>
        </TabsList>

        <TabsContent value="workflows" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {workflows.map((workflow) => (
              <Card key={workflow.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-sm">{workflow.name}</CardTitle>
                      <Badge className={`text-xs ${getStatusBadgeColor(workflow.status)}`}>
                        {workflow.status}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Badge className={`text-xs ${getPriorityColor(workflow.priority)}`}>
                        {workflow.priority}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-xs text-muted-foreground">
                    Type: {workflow.type.replace('_', ' ')}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Requestor: {workflow.requestor}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Created: {new Date(workflow.createdAt).toLocaleDateString()}
                  </div>
                  <div className="flex space-x-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => setSelectedWorkflow(workflow)}
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      View
                    </Button>
                    {workflow.status === 'PENDING' && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => updateWorkflowStatus(workflow.id, 'IN_REVIEW')}
                      >
                        <Edit className="w-3 h-3 mr-1" />
                        Review
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="raci" className="space-y-6">
          <div className="space-y-4">
            {raciRoles.map((role) => (
              <Card key={role.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{role.entityType}</CardTitle>
                      <CardDescription>{role.entityId}</CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">RACI</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <h4 className="font-medium text-sm mb-1">Responsible</h4>
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4" />
                        <span className="text-sm">{role.responsible}</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm mb-1">Accountable</h4>
                      <div className="flex items-center space-x-2">
                        <Building className="h-4 w-4" />
                        <span className="text-sm">{role.accountable}</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm mb-1">Consulted</h4>
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span className="text-sm">{role.consulted || 'None'}</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm mb-1">Informed</h4>
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4" />
                        <span className="text-sm">{role.informed || 'None'}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Effective: {new Date(role.effectiveFrom).toLocaleDateString()}
                    {role.effectiveTo && ` to ${new Date(role.effectiveTo).toLocaleDateString()}`}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="signatures" className="space-y-6">
          <div className="space-y-4">
            {regulatorySignatures.map((signature) => (
              <Card key={signature.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">Regulatory Signature</CardTitle>
                      <CardDescription>
                        {signature.regulatorId} - {signature.decisionBundle.name}
                      </CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={getStatusBadgeColor(signature.status)}>
                        {signature.status}
                      </Badge>
                      {signature.decisionBundle.proofVerified && (
                        <Badge variant="outline">ZK Verified</Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Decision Bundle</h4>
                      <p className="text-sm">{signature.decisionBundle.description}</p>
                      <div className="mt-2">
                        <span className="text-xs text-muted-foreground">Confidence: </span>
                        <span className="text-sm font-medium">
                          {(signature.decisionBundle.confidence * 100).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Signature Details</h4>
                      <div className="space-y-1">
                        <div className="text-xs text-muted-foreground">
                          Timestamp: {new Date(signature.timestamp).toLocaleString()}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Regulator: {signature.regulatorId}
                        </div>
                        {signature.comments && (
                          <div className="text-xs">
                            Comments: {signature.comments}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  {signature.decisionBundle.hash && (
                    <div>
                      <h4 className="font-medium mb-2">Hash</h4>
                      <ScrollArea className="h-16 w-full border rounded p-2">
                        <pre className="text-xs">{signature.decisionBundle.hash}</pre>
                      </ScrollArea>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="approvals" className="space-y-6">
          <div className="space-y-4">
            {workflows.filter(w => w.approvals).map((workflow) => (
              <Card key={workflow.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{workflow.name}</CardTitle>
                      <CardDescription>
                        Approval Chain for {workflow.type.replace('_', ' ')}
                      </CardDescription>
                    </div>
                    <Badge className={getStatusBadgeColor(workflow.status)}>
                      {workflow.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Approval Chain</h4>
                    <ScrollArea className="h-32 w-full border rounded p-2">
                      <pre className="text-xs">{JSON.stringify(JSON.parse(workflow.approvals || '{}'), null, 2)}</pre>
                    </ScrollArea>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Workflow Details</h4>
                      <div className="space-y-1">
                        <div className="text-sm">Requestor: {workflow.requestor}</div>
                        <div className="text-sm">Priority: {workflow.priority}</div>
                        <div className="text-sm">Created: {new Date(workflow.createdAt).toLocaleDateString()}</div>
                        {workflow.completedAt && (
                          <div className="text-sm">Completed: {new Date(workflow.completedAt).toLocaleDateString()}</div>
                        )}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Description</h4>
                      <p className="text-sm">{workflow.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}