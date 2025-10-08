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
  Plus,
  Upload,
  Download,
  Loader2
} from "lucide-react"

interface RegulatorProfile {
  id: string
  name: string
  type: string
  jurisdiction: string
  contact?: string
  permissions: string
  isActive: boolean
  createdAt: string
  updatedAt: string
  coSignatures: RegulatorCoSignature[]
  sandboxSessions: RegulatorSandboxSession[]
  certifications: Certification[]
}

interface RegulatorCoSignature {
  id: string
  regulatorId: string
  dslRuleId: string
  signature: string
  timestamp: string
  status: string
  comments?: string
  createdAt: string
  regulator: RegulatorProfile
  dslRule: {
    id: string
    name: string
    description?: string
    code: string
    language: string
    version: string
    status: string
    knowledgeObjectId: string
    createdAt: string
    updatedAt: string
    knowledgeObject: {
      id: string
      name: string
      description?: string
      type: string
      source: string
      content: string
      version: string
      jurisdiction: string
      category: string
      trustTier: string
      status: string
      createdAt: string
      updatedAt: string
    }
  }
}

interface RegulatorSandboxSession {
  id: string
  regulatorId: string
  name: string
  description?: string
  testData: string
  status: string
  results?: string
  pushedRules?: string
  createdAt: string
  updatedAt: string
  regulator: RegulatorProfile
}

interface Certification {
  id: string
  regulatorId: string
  dslRuleId: string
  level: string
  status: string
  validFrom: string
  validTo?: string
  metadata?: string
  createdAt: string
  updatedAt: string
  regulator: RegulatorProfile
  dslRule: {
    id: string
    name: string
    description?: string
    code: string
    language: string
    version: string
    status: string
    knowledgeObjectId: string
    createdAt: string
    updatedAt: string
    knowledgeObject: {
      id: string
      name: string
      description?: string
      type: string
      source: string
      content: string
      version: string
      jurisdiction: string
      category: string
      trustTier: string
      status: string
      createdAt: string
      updatedAt: string
    }
  }
}

export function RegulatorCoCreationDashboard() {
  const [regulators, setRegulators] = useState<RegulatorProfile[]>([])
  const [coSignatures, setCoSignatures] = useState<RegulatorCoSignature[]>([])
  const [sandboxSessions, setSandboxSessions] = useState<RegulatorSandboxSession[]>([])
  const [certifications, setCertifications] = useState<Certification[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedRegulator, setSelectedRegulator] = useState<RegulatorProfile | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [newRegulator, setNewRegulator] = useState({
    name: '',
    type: 'CENTRAL_BANK',
    jurisdiction: '',
    contact: '',
    permissions: '{}'
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [regulatorsResponse, coSignaturesResponse, sandboxResponse, certificationsResponse] = await Promise.all([
        fetch('/api/regulators'),
        fetch('/api/governance/cosign'),
        fetch('/api/regulator-sandbox-v2'),
        fetch('/api/certifications')
      ])

      const regulatorsData = await regulatorsResponse.json()
      const coSignaturesData = await coSignaturesResponse.json()
      const sandboxData = await sandboxResponse.json()
      const certificationsData = await certificationsResponse.json()

      if (regulatorsData.success) {
        setRegulators(regulatorsData.data)
      }

      if (coSignaturesData.success) {
        setCoSignatures(coSignaturesData.data)
      }

      if (sandboxData.success) {
        setSandboxSessions(sandboxData.data)
      }

      if (certificationsData.success) {
        setCertifications(certificationsData.data)
      }
    } catch (err) {
      setError('Network error occurred')
    } finally {
      setLoading(false)
    }
  }

  const createRegulator = async () => {
    try {
      setIsCreating(true)
      const response = await fetch('/api/regulators', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newRegulator)
      })

      const data = await response.json()
      
      if (data.success) {
        setRegulators(prev => [...prev, data.data])
        setNewRegulator({
          name: '',
          type: 'CENTRAL_BANK',
          jurisdiction: '',
          contact: '',
          permissions: '{}'
        })
      } else {
        setError(data.error || 'Failed to create regulator')
      }
    } catch (err) {
      setError('Network error occurred')
    } finally {
      setIsCreating(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'VERIFIED': return 'text-green-600'
      case 'PENDING': return 'text-yellow-600'
      case 'REJECTED': return 'text-red-600'
      case 'COMPLETED': return 'text-green-600'
      case 'ACTIVE': return 'text-blue-600'
      default: return 'text-gray-600'
    }
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'VERIFIED': return 'bg-green-100 text-green-800'
      case 'PENDING': return 'bg-yellow-100 text-yellow-800'
      case 'REJECTED': return 'bg-red-100 text-red-800'
      case 'COMPLETED': return 'bg-green-100 text-green-800'
      case 'ACTIVE': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading Regulator Co-Creation Layer...</p>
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
            <h2 className="text-2xl font-bold">Regulator Co-Creation Layer</h2>
            <p className="text-muted-foreground">
              Direct regulator participation in publishing, testing, and certifying compliance rules
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="px-3 py-1">
              <Shield className="w-3 h-3 mr-1" />
              Enterprise Grade
            </Badge>
            <Badge variant="secondary" className="px-3 py-1">
              <Scale className="w-3 h-3 mr-1" />
              Regulator Aligned
            </Badge>
          </div>
        </div>
        <Separator />
      </div>

      {/* Create New Regulator Dialog */}
      <Dialog>
        <DialogTrigger asChild>
          <Button className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Create Regulator Profile
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create Regulator Profile</DialogTitle>
            <DialogDescription>
              Add a new regulator to the co-creation ecosystem
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Regulator Name</label>
              <input
                type="text"
                className="w-full mt-1 px-3 py-2 border rounded-md"
                placeholder="Enter regulator name"
                value={newRegulator.name}
                onChange={(e) => setNewRegulator(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Regulator Type</label>
              <Select value={newRegulator.type} onValueChange={(value) => setNewRegulator(prev => ({ ...prev, type: value }))}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select regulator type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CENTRAL_BANK">Central Bank</SelectItem>
                  <SelectItem value="FINANCIAL_REGULATOR">Financial Regulator</SelectItem>
                  <SelectItem value="DATA_PROTECTION">Data Protection Authority</SelectItem>
                  <SelectItem value="SECURITIES_REGULATOR">Securities Regulator</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Jurisdiction</label>
              <input
                type="text"
                className="w-full mt-1 px-3 py-2 border rounded-md"
                placeholder="Enter jurisdiction"
                value={newRegulator.jurisdiction}
                onChange={(e) => setNewRegulator(prev => ({ ...prev, jurisdiction: e.target.value }))}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Contact</label>
              <input
                type="text"
                className="w-full mt-1 px-3 py-2 border rounded-md"
                placeholder="Enter contact information"
                value={newRegulator.contact}
                onChange={(e) => setNewRegulator(prev => ({ ...prev, contact: e.target.value }))}
              />
            </div>
            <Button 
              onClick={createRegulator} 
              disabled={!newRegulator.name || !newRegulator.jurisdiction || isCreating}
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
                  Create Regulator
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
                <p className="text-sm text-muted-foreground">Total Regulators</p>
                <p className="text-2xl font-bold">{regulators.length}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Co-Signatures</p>
                <p className="text-2xl font-bold">{coSignatures.length}</p>
              </div>
              <FileSignature className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Sandbox Sessions</p>
                <p className="text-2xl font-bold">{sandboxSessions.length}</p>
              </div>
              <Upload className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Certifications</p>
                <p className="text-2xl font-bold">{certifications.length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="regulators" className="space-y-6">
        <TabsList>
          <TabsTrigger value="regulators">Regulators</TabsTrigger>
          <TabsTrigger value="cosignatures">Co-Signatures</TabsTrigger>
          <TabsTrigger value="sandbox">Sandbox 2.0</TabsTrigger>
          <TabsTrigger value="certifications">Certifications</TabsTrigger>
        </TabsList>

        <TabsContent value="regulators" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {regulators.map((regulator) => (
              <Card key={regulator.id} className="card-elevated hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-sm">{regulator.name}</CardTitle>
                      <Badge className={`text-xs ${getStatusBadgeColor(regulator.isActive ? 'ACTIVE' : 'INACTIVE')}`}>
                        {regulator.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Badge variant="outline">{regulator.type}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-xs text-muted-foreground">
                    Jurisdiction: {regulator.jurisdiction}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Co-Signatures: {coSignatures.filter(cs => cs.regulatorId === regulator.id).length}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Sandbox Sessions: {sandboxSessions.filter(ss => ss.regulatorId === regulator.id).length}
                  </div>
                  <div className="flex space-x-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => setSelectedRegulator(regulator)}
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      View
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="cosignatures" className="space-y-6">
          <div className="space-y-4">
            {coSignatures.map((coSignature) => (
              <Card key={coSignature.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{coSignature.dslRule.name}</CardTitle>
                      <CardDescription>
                        {coSignature.regulator.name} - {coSignature.dslRule.knowledgeObject.jurisdiction}
                      </CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={getStatusBadgeColor(coSignature.status)}>
                        {coSignature.status}
                      </Badge>
                      {coSignature.dslRule.status === 'ACTIVE' && (
                        <Badge variant="outline">Regulator-Certified</Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">DSL Rule</h4>
                      <ScrollArea className="h-32 w-full border rounded p-2">
                        <pre className="text-xs">{coSignature.dslRule.code}</pre>
                      </ScrollArea>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Signature Details</h4>
                      <div className="space-y-1">
                        <div className="text-xs text-muted-foreground">
                          Timestamp: {new Date(coSignature.timestamp).toLocaleString()}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Regulator: {coSignature.regulator.name}
                        </div>
                        {coSignature.comments && (
                          <div className="text-xs">
                            Comments: {coSignature.comments}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  {coSignature.signature && (
                    <div>
                      <h4 className="font-medium mb-2">Digital Signature</h4>
                      <ScrollArea className="h-16 w-full border rounded p-2">
                        <pre className="text-xs">{coSignature.signature}</pre>
                      </ScrollArea>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="sandbox" className="space-y-6">
          <div className="space-y-4">
            {sandboxSessions.map((session) => (
              <Card key={session.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{session.name}</CardTitle>
                      <CardDescription>
                        {session.regulator.name} - {session.regulator.jurisdiction}
                      </CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={getStatusBadgeColor(session.status)}>
                        {session.status}
                      </Badge>
                      {session.pushedRules && (
                        <Badge variant="outline">Rules Pushed</Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Session Details</h4>
                      <div className="space-y-1">
                        <div className="text-sm">Description: {session.description || 'No description'}</div>
                        <div className="text-sm">Created: {new Date(session.createdAt).toLocaleDateString()}</div>
                        <div className="text-sm">Last Updated: {new Date(session.updatedAt).toLocaleDateString()}</div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Test Data</h4>
                      <ScrollArea className="h-32 w-full border rounded p-2">
                        <pre className="text-xs">{JSON.stringify(JSON.parse(session.testData), null, 2)}</pre>
                      </ScrollArea>
                    </div>
                  </div>
                  {session.results && (
                    <div>
                      <h4 className="font-medium mb-2">Test Results</h4>
                      <ScrollArea className="h-24 w-full border rounded p-2">
                        <pre className="text-xs">{JSON.stringify(JSON.parse(session.results), null, 2)}</pre>
                      </ScrollArea>
                    </div>
                  )}
                  {session.pushedRules && (
                    <div>
                      <h4 className="font-medium mb-2">Pushed Rules</h4>
                      <ScrollArea className="h-20 w-full border rounded p-2">
                        <pre className="text-xs">{JSON.stringify(JSON.parse(session.pushedRules), null, 2)}</pre>
                      </ScrollArea>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="certifications" className="space-y-6">
          <div className="space-y-4">
            {certifications.map((certification) => (
              <Card key={certification.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{certification.dslRule.name}</CardTitle>
                      <CardDescription>
                        {certification.regulator.name} - {certification.level} Certification
                      </CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={getStatusBadgeColor(certification.status)}>
                        {certification.status}
                      </Badge>
                      <Badge variant="outline">{certification.level}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Certification Details</h4>
                      <div className="space-y-1">
                        <div className="text-sm">Regulator: {certification.regulator.name}</div>
                        <div className="text-sm">Level: {certification.level}</div>
                        <div className="text-sm">Valid From: {new Date(certification.validFrom).toLocaleDateString()}</div>
                        {certification.validTo && (
                          <div className="text-sm">Valid To: {new Date(certification.validTo).toLocaleDateString()}</div>
                        )}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Certified Rule</h4>
                      <div className="space-y-1">
                        <div className="text-sm">Rule: {certification.dslRule.name}</div>
                        <div className="text-sm">Language: {certification.dslRule.language}</div>
                        <div className="text-sm">Status: {certification.dslRule.status}</div>
                      </div>
                    </div>
                  </div>
                  {certification.metadata && (
                    <div>
                      <h4 className="font-medium mb-2">Metadata</h4>
                      <ScrollArea className="h-20 w-full border rounded p-2">
                        <pre className="text-xs">{JSON.stringify(JSON.parse(certification.metadata), null, 2)}</pre>
                      </ScrollArea>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}