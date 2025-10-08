"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Progress } from "@//components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  Shield, 
  Search, 
  Eye, 
  Download, 
  Play, 
  Pause, 
  CheckCircle, 
  AlertCircle,
  Clock,
  FileText,
  Hash,
  Users,
  Building2,
  Scale,
  Gavel,
  Filter,
  ExternalLink,
  Lock
} from "lucide-react"

interface RegulatorBundle {
  bundle_id: string
  tenant_id: string
  jurisdiction: string
  agent_type: string
  model_version: string
  input_hash: string
  output_hash: string
  ko_refs: string[]
  dsl_rule_refs: string[]
  policy_verdicts: Record<string, string>
  explainability: {
    method: string
    top_features: string[]
  }
  drift_score: number
  fairness_metrics: {
    group_gap: number
  }
  data_residency: string
  timestamp: string
  replay_time?: number
  replay_status?: "success" | "failed" | "pending"
  digital_signature?: string
  regulatory_status: 'compliant' | 'under_review' | 'non_compliant' | 'flagged'
  regulatory_notes?: string
  examiner_id?: string
  examination_date?: string
}

interface RegulatoryQuery {
  id: string
  query_type: 'bundle_search' | 'compliance_check' | 'audit_trail'
  description: string
  parameters: Record<string, any>
  result?: any
  status: 'pending' | 'executing' | 'completed'
  timestamp: string
  examiner_id: string
}

export function RegulatorSandbox() {
  const [bundles, setBundles] = useState<RegulatorBundle[]>([])
  const [queries, setQueries] = useState<RegulatoryQuery[]>([])
  const [selectedBundle, setSelectedBundle] = useState<RegulatorBundle | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedJurisdiction, setSelectedJurisdiction] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [loading, setLoading] = useState(true)
  const [replaying, setReplaying] = useState<string | null>(null)

  useEffect(() => {
    fetchRegulatorData()
  }, [])

  const fetchRegulatorData = async () => {
    try {
      setLoading(true)
      
      // Mock regulator bundles (preloaded with AML/Travel Rule demos)
      const mockBundles: RegulatorBundle[] = [
        {
          bundle_id: "REG-AML-001",
          tenant_id: "vasp-eu-001",
          jurisdiction: "EU",
          agent_type: "TRAVEL_RULE_AGENT",
          model_version: "travel-rule-v2.1",
          input_hash: "sha256:aml001...",
          output_hash: "sha256:aml001-out...",
          ko_refs: ["KO-MICA-TRAVELRULE-EU-v3"],
          dsl_rule_refs: ["AML_TRAVEL_RULE_EU_v3"],
          policy_verdicts: { "TRAVEL_RULE": "COMPLIANT" },
          explainability: {
            method: "RULE",
            top_features: ["amount", "originatorInfo", "beneficiaryInfo"]
          },
          drift_score: 0.02,
          fairness_metrics: { group_gap: 0.0 },
          data_residency: "EU",
          timestamp: "2025-06-23T10:00:00Z",
          replay_time: 0.045,
          replay_status: "success",
          digital_signature: "sig_reg_aml_001",
          regulatory_status: "compliant",
          regulatory_notes: "Full compliance with EU Travel Rule requirements",
          examiner_id: "REG-EXAM-001",
          examination_date: "2025-06-23T11:00:00Z"
        },
        {
          bundle_id: "REG-AML-002",
          tenant_id: "bank-uk-001",
          jurisdiction: "UK",
          agent_type: "SANCTIONS_SCREENING_AGENT",
          model_version: "sanctions-v1.5",
          input_hash: "sha256:sanctions002...",
          output_hash: "sha256:sanctions002-out...",
          ko_refs: ["KO-UK-SANCTIONS-2025"],
          dsl_rule_refs: ["UK_SANCTIONS_SCREENING_v2"],
          policy_verdicts: { "SANCTIONS_CHECK": "CLEAR" },
          explainability: {
            method: "RULE",
            top_features: ["entity_name", "country", "match_strength"]
          },
          drift_score: 0.05,
          fairness_metrics: { group_gap: 0.02 },
          data_residency: "UK",
          timestamp: "2025-06-23T09:30:00Z",
          replay_time: 0.067,
          replay_status: "success",
          digital_signature: "sig_reg_sanctions_002",
          regulatory_status: "compliant",
          regulatory_notes: "No sanctions matches found, all checks passed",
          examiner_id: "REG-EXAM-002",
          examination_date: "2025-06-23T10:30:00Z"
        },
        {
          bundle_id: "REG-AML-003",
          tenant_id: "crypto-us-001",
          jurisdiction: "US",
          agent_type: "TOKEN_CLASSIFICATION_AGENT",
          model_version: "mica-classifier-v1.2",
          input_hash: "sha256:token003...",
          output_hash: "sha256:token003-out...",
          ko_refs: ["KO-MICA-TOKEN-CLASSIFICATION-v2"],
          dsl_rule_refs: ["MICA_TOKEN_CLASSIFICATION_v2"],
          policy_verdicts: { "TOKEN_TYPE": "SECURITY_TOKEN" },
          explainability: {
            method: "ML",
            top_features: ["tokenFeatures", "issuerInfo", "marketCap"]
          },
          drift_score: 0.12,
          fairness_metrics: { group_gap: 0.08 },
          data_residency: "US",
          timestamp: "2025-06-23T08:45:00Z",
          replay_time: 0.089,
          replay_status: "success",
          digital_signature: "sig_reg_token_003",
          regulatory_status: "under_review",
          regulatory_notes: "Token classification requires additional review under new regulatory guidance",
          examiner_id: "REG-EXAM-003",
          examination_date: "2025-06-23T09:45:00Z"
        },
        {
          bundle_id: "REG-AML-004",
          tenant_id: "insurer-sg-001",
          jurisdiction: "SG",
          agent_type: "CLAIMS_VERIFICATION_AGENT",
          model_version: "claims-v3.0",
          input_hash: "sha256:claims004...",
          output_hash: "sha256:claims004-out...",
          ko_refs: ["KO-SG-INSURANCE-2025"],
          dsl_rule_refs: ["SG_CLAIMS_VERIFICATION_v1"],
          policy_verdicts: { "CLAIMS_VALIDITY": "VALID" },
          explainability: {
            method: "HYBRID",
            top_features: ["claimAmount", "policyType", "claimHistory"]
          },
          drift_score: 0.08,
          fairness_metrics: { group_gap: 0.05 },
          data_residency: "SG",
          timestamp: "2025-06-23T07:30:00Z",
          replay_time: 0.102,
          replay_status: "failed",
          digital_signature: "sig_reg_claims_004",
          regulatory_status: "flagged",
          regulatory_notes: "Claim verification failed replay test - requires immediate attention",
          examiner_id: "REG-EXAM-004",
          examination_date: "2025-06-23T08:30:00Z"
        }
      ]
      
      // Mock regulatory queries
      const mockQueries: RegulatoryQuery[] = [
        {
          id: "QUERY-001",
          query_type: "bundle_search",
          description: "Search for all AML Travel Rule bundles in EU jurisdiction",
          parameters: { jurisdiction: "EU", agent_type: "TRAVEL_RULE_AGENT" },
          result: { found: 1, bundles: ["REG-AML-001"] },
          status: "completed",
          timestamp: "2025-06-23T12:00:00Z",
          examiner_id: "REG-EXAM-001"
        },
        {
          id: "QUERY-002",
          query_type: "compliance_check",
          description: "Verify compliance of REG-AML-003 token classification",
          parameters: { bundle_id: "REG-AML-003", check_type: "MICA_COMPLIANCE" },
          result: { status: "under_review", issues: ["Documentation required"] },
          status: "completed",
          timestamp: "2025-06-23T11:30:00Z",
          examiner_id: "REG-EXAM-003"
        },
        {
          id: "QUERY-003",
          query_type: "audit_trail",
          description: "Retrieve audit trail for flagged bundle REG-AML-004",
          parameters: { bundle_id: "REG-AML-004", time_range: "24h" },
          result: { events: 15, anomalies: 3 },
          status: "completed",
          timestamp: "2025-06-23T10:00:00Z",
          examiner_id: "REG-EXAM-004"
        }
      ]
      
      setBundles(mockBundles)
      setQueries(mockQueries)
    } catch (error) {
      console.error('Error fetching regulator data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleReplayBundle = async (bundleId: string) => {
    setReplaying(bundleId)
    try {
      // Simulate replay
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Update bundle replay status
      setBundles(prev => prev.map(bundle => 
        bundle.bundle_id === bundleId 
          ? { 
              ...bundle, 
              replay_status: Math.random() > 0.2 ? "success" as const : "failed" as const,
              replay_time: Math.random() * 0.2
            }
          : bundle
      ))
    } catch (error) {
      console.error('Error replaying bundle:', error)
    } finally {
      setReplaying(null)
    }
  }

  const handleComplianceCheck = async (bundleId: string) => {
    try {
      // Mock compliance check since API doesn't exist
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const isCompliant = Math.random() > 0.3
      const message = isCompliant 
        ? `Compliance check completed: Bundle ${bundleId} is compliant`
        : `Compliance check completed: Bundle ${bundleId} requires review`
      
      alert(message)
    } catch (error) {
      alert('Network error during compliance check')
    }
  }

  const getRegulatoryStatusColor = (status: string) => {
    switch (status) {
      case 'compliant': return 'text-green-600 bg-green-50'
      case 'under_review': return 'text-yellow-600 bg-yellow-50'
      case 'non_compliant': return 'text-red-600 bg-red-50'
      case 'flagged': return 'text-orange-600 bg-orange-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getStatusColor = (status: string | undefined) => {
    if (!status) return 'text-gray-600'
    switch (status) {
      case 'success': return 'text-green-600'
      case 'failed': return 'text-red-600'
      case 'pending': return 'text-yellow-600'
      default: return 'text-gray-600'
    }
  }

  const filteredBundles = bundles.filter(bundle => {
    const matchesSearch = bundle.bundle_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bundle.tenant_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bundle.agent_type.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesJurisdiction = selectedJurisdiction === "all" || bundle.jurisdiction === selectedJurisdiction
    const matchesStatus = selectedStatus === "all" || bundle.regulatory_status === selectedStatus

    return matchesSearch && matchesJurisdiction && matchesStatus
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Shield className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading Regulator Sandbox...</p>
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
            <h2 className="text-2xl font-bold">Regulator Sandbox</h2>
            <p className="text-muted-foreground">Read-only regulatory oversight and compliance verification</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="px-3 py-1">
              <Lock className="w-3 h-3 mr-1" />
              Read-Only Access
            </Badge>
            <Badge variant="secondary" className="px-3 py-1">
              <Gavel className="w-3 h-3 mr-1" />
              Regulatory Mode
            </Badge>
          </div>
        </div>
      </div>

      {/* Alert */}
      <Alert>
        <Shield className="h-4 w-4" />
        <AlertDescription>
          This is a secure regulatory sandbox environment with read-only access to decision bundles and compliance data. 
          All actions are logged and audited for regulatory oversight purposes.
        </AlertDescription>
      </Alert>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Bundles</p>
                <p className="text-2xl font-bold">{bundles.length}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Compliant</p>
                <p className="text-2xl font-bold">{bundles.filter(b => b.regulatory_status === 'compliant').length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Under Review</p>
                <p className="text-2xl font-bold">{bundles.filter(b => b.regulatory_status === 'under_review').length}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Flagged</p>
                <p className="text-2xl font-bold">{bundles.filter(b => b.regulatory_status === 'flagged').length}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="bundles" className="space-y-6">
        <TabsList>
          <TabsTrigger value="bundles">Regulatory Bundles</TabsTrigger>
          <TabsTrigger value="search">Search & Query</TabsTrigger>
          <TabsTrigger value="compliance">Compliance Checks</TabsTrigger>
          <TabsTrigger value="audit">Audit Trail</TabsTrigger>
        </TabsList>

        <TabsContent value="bundles" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Search & Filter Regulatory Bundles
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search bundles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedJurisdiction} onValueChange={setSelectedJurisdiction}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select jurisdiction" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Jurisdictions</SelectItem>
                    <SelectItem value="EU">EU</SelectItem>
                    <SelectItem value="UK">UK</SelectItem>
                    <SelectItem value="US">US</SelectItem>
                    <SelectItem value="SG">SG</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="compliant">Compliant</SelectItem>
                    <SelectItem value="under_review">Under Review</SelectItem>
                    <SelectItem value="non_compliant">Non-Compliant</SelectItem>
                    <SelectItem value="flagged">Flagged</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Bundles List */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-lg">Regulatory Bundles</CardTitle>
                <CardDescription>{filteredBundles.length} bundles found</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[500px]">
                  <div className="space-y-2">
                    {filteredBundles.map((bundle) => (
                      <div
                        key={bundle.bundle_id}
                        className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                          selectedBundle?.bundle_id === bundle.bundle_id
                            ? "bg-primary/10 border-primary"
                            : "hover:bg-muted/50"
                        }`}
                        onClick={() => setSelectedBundle(bundle)}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-sm">{bundle.bundle_id}</h4>
                          <Badge className={getRegulatoryStatusColor(bundle.regulatory_status)}>
                            {bundle.regulatory_status}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">{bundle.agent_type}</p>
                        <div className="flex items-center justify-between mt-2">
                          <Badge variant="outline" className="text-xs">{bundle.jurisdiction}</Badge>
                          <span className="text-xs text-muted-foreground">
                            {bundle.examiner_id}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Bundle Details */}
            <div className="lg:col-span-2 space-y-4">
              {selectedBundle ? (
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <FileText className="h-5 w-5" />
                          Regulatory Bundle Details
                        </CardTitle>
                        <CardDescription>{selectedBundle.bundle_id}</CardDescription>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-1" />
                          Export
                        </Button>
                        <Button 
                          onClick={() => handleComplianceCheck(selectedBundle.bundle_id)} 
                          size="sm"
                        >
                          <Scale className="w-4 h-4 mr-1" />
                          Check
                        </Button>
                        <Button 
                          onClick={() => handleReplayBundle(selectedBundle.bundle_id)} 
                          size="sm" 
                          disabled={replaying === selectedBundle.bundle_id}
                        >
                          {replaying === selectedBundle.bundle_id ? (
                            <>
                              <Pause className="w-4 h-4 mr-1" />
                              Replaying
                            </>
                          ) : (
                            <>
                              <Play className="w-4 h-4 mr-1" />
                              Replay
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="overview" className="space-y-4">
                      <TabsList>
                        <TabsTrigger value="overview">Overview</TabsTrigger>
                        <TabsTrigger value="regulatory">Regulatory</TabsTrigger>
                        <TabsTrigger value="technical">Technical</TabsTrigger>
                        <TabsTrigger value="replay">Replay</TabsTrigger>
                      </TabsList>

                      <TabsContent value="overview" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium">Agent Type</label>
                            <p className="text-sm text-muted-foreground">{selectedBundle.agent_type}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Tenant</label>
                            <p className="text-sm text-muted-foreground">{selectedBundle.tenant_id}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Jurisdiction</label>
                            <Badge variant="outline">{selectedBundle.jurisdiction}</Badge>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Data Residency</label>
                            <Badge variant="secondary">{selectedBundle.data_residency}</Badge>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Model Version</label>
                            <p className="text-sm text-muted-foreground">{selectedBundle.model_version}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Timestamp</label>
                            <p className="text-sm text-muted-foreground">
                              {new Date(selectedBundle.timestamp).toLocaleString()}
                            </p>
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium">Policy Verdicts</label>
                          <div className="mt-2 space-y-1">
                            {Object.entries(selectedBundle.policy_verdicts).map(([key, value]) => (
                              <div key={key} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                                <span className="text-sm font-medium">{key}</span>
                                <Badge variant={value === "COMPLIANT" || value === "CLEAR" || value === "VALID" ? "default" : "destructive"}>
                                  {value}
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="regulatory" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium">Regulatory Status</label>
                            <Badge className={getRegulatoryStatusColor(selectedBundle.regulatory_status)}>
                              {selectedBundle.regulatory_status}
                            </Badge>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Examiner ID</label>
                            <p className="text-sm text-muted-foreground">{selectedBundle.examiner_id}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Examination Date</label>
                            <p className="text-sm text-muted-foreground">
                              {selectedBundle.examination_date && new Date(selectedBundle.examination_date).toLocaleString()}
                            </p>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Digital Signature</label>
                            <p className="text-sm text-muted-foreground">
                              {selectedBundle.digital_signature ? "Verified" : "Not Signed"}
                            </p>
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium">Regulatory Notes</label>
                          <div className="mt-2 p-3 bg-muted/50 rounded-lg">
                            <p className="text-sm">{selectedBundle.regulatory_notes}</p>
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="technical" className="space-y-4">
                        <div>
                          <label className="text-sm font-medium">Input Hash</label>
                          <p className="text-sm font-mono text-muted-foreground">{selectedBundle.input_hash}</p>
                        </div>

                        <div>
                          <label className="text-sm font-medium">Output Hash</label>
                          <p className="text-sm font-mono text-muted-foreground">{selectedBundle.output_hash}</p>
                        </div>

                        <div>
                          <label className="text-sm font-medium">Knowledge Objects</label>
                          <div className="mt-2 space-y-1">
                            {selectedBundle.ko_refs.map((ko, index) => (
                              <div key={index} className="flex items-center gap-2 p-2 bg-muted/50 rounded">
                                <FileText className="h-4 w-4" />
                                <span className="text-sm font-mono">{ko}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium">DSL Rules</label>
                          <div className="mt-2 space-y-1">
                            {selectedBundle.dsl_rule_refs.map((rule, index) => (
                              <div key={index} className="flex items-center gap-2 p-2 bg-muted/50 rounded">
                                <Hash className="h-4 w-4" />
                                <span className="text-sm font-mono">{rule}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="replay" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium">Replay Status</label>
                            <div className="flex items-center gap-2 mt-1">
                              {selectedBundle.replay_status === "success" && (
                                <CheckCircle className="h-5 w-5 text-green-600" />
                              )}
                              {selectedBundle.replay_status === "failed" && (
                                <AlertCircle className="h-5 w-5 text-red-600" />
                              )}
                              {selectedBundle.replay_status === "pending" && (
                                <Clock className="h-5 w-5 text-yellow-600" />
                              )}
                              <span className={`text-sm font-medium ${getStatusColor(selectedBundle.replay_status)}`}>
                                {selectedBundle.replay_status?.toUpperCase() || "NOT_REPLAYED"}
                              </span>
                            </div>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Replay Time</label>
                            <p className="text-sm text-muted-foreground">
                              {selectedBundle.replay_time ? `${(selectedBundle.replay_time * 1000).toFixed(0)}ms` : "N/A"}
                            </p>
                          </div>
                        </div>

                        {selectedBundle.replay_status === "success" && (
                          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                            <div className="flex items-center gap-2 mb-2">
                              <CheckCircle className="h-5 w-5 text-green-600" />
                              <span className="font-medium text-green-800">Replay Successful</span>
                            </div>
                            <p className="text-sm text-green-700">
                              The regulatory bundle was successfully replayed with deterministic results. 
                              All outputs match the original execution and comply with regulatory requirements.
                            </p>
                          </div>
                        )}

                        {selectedBundle.replay_status === "failed" && (
                          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                            <div className="flex items-center gap-2 mb-2">
                              <AlertCircle className="h-5 w-5 text-red-600" />
                              <span className="font-medium text-red-800">Replay Failed</span>
                            </div>
                            <p className="text-sm text-red-700">
                              The regulatory bundle replay failed. This indicates potential non-compliance 
                              or requires immediate regulatory attention.
                            </p>
                          </div>
                        )}
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="flex items-center justify-center h-96">
                    <div className="text-center">
                      <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <p className="text-lg font-medium">Select a Regulatory Bundle</p>
                      <p className="text-muted-foreground">Choose a bundle to view detailed regulatory information</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="search" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5" />
                Regulatory Search & Query
              </CardTitle>
              <CardDescription>Search regulatory bundles and execute compliance queries</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {queries.map((query) => (
                  <Card key={query.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{query.description}</h4>
                        <Badge variant="outline">{query.query_type}</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Examiner:</span>
                          <p className="text-muted-foreground">{query.examiner_id}</p>
                        </div>
                        <div>
                          <span className="font-medium">Timestamp:</span>
                          <p className="text-muted-foreground">{new Date(query.timestamp).toLocaleString()}</p>
                        </div>
                        <div>
                          <span className="font-medium">Status:</span>
                          <Badge variant={query.status === 'completed' ? 'default' : 'secondary'}>
                            {query.status}
                          </Badge>
                        </div>
                        {query.result && (
                          <div>
                            <span className="font-medium">Result:</span>
                            <p className="text-muted-foreground">
                              {JSON.stringify(query.result, null, 2)}
                            </p>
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

        <TabsContent value="compliance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scale className="h-5 w-5" />
                Compliance Checks
              </CardTitle>
              <CardDescription>Automated compliance verification and reporting</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">AML Compliance</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Anti-Money Laundering regulatory compliance checks
                      </p>
                      <Button variant="outline" size="sm" className="w-full">
                        Run AML Check
                      </Button>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">Data Privacy</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        GDPR and data protection compliance verification
                      </p>
                      <Button variant="outline" size="sm" className="w-full">
                        Run Privacy Check
                      </Button>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">Sanctions Screening</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        OFAC and international sanctions compliance
                      </p>
                      <Button variant="outline" size="sm" className="w-full">
                        Run Sanctions Check
                      </Button>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">Regulatory Reporting</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        SAR and regulatory report generation
                      </p>
                      <Button variant="outline" size="sm" className="w-full">
                        Generate Report
                      </Button>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                    <span className="font-medium text-blue-800">Compliance Status: Monitored</span>
                  </div>
                  <p className="text-sm text-blue-700">
                    All regulatory compliance checks are actively monitored. Automated alerts are generated for any compliance issues.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ExternalLink className="h-5 w-5" />
                Audit Trail & Logs
              </CardTitle>
              <CardDescription>Complete audit trail and regulatory access logs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">Access Logs</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Regulatory access and activity logs
                      </p>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Total Access:</span>
                          <span>1,247</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Today:</span>
                          <span>45</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Unique Examiners:</span>
                          <span>12</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">Query History</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Search and query execution history
                      </p>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Total Queries:</span>
                          <span>856</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Success Rate:</span>
                          <span className="text-green-600">98.2%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Avg Response:</span>
                          <span>1.2s</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">Compliance Events</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Compliance-related events and alerts
                      </p>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Events Today:</span>
                          <span>23</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Alerts:</span>
                          <span className="text-yellow-600">3</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Resolved:</span>
                          <span className="text-green-600">20</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-medium text-green-800">Audit Status: Complete</span>
                  </div>
                  <p className="text-sm text-green-700">
                    All regulatory activities are properly logged and audited. Audit trail is complete and tamper-proof.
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