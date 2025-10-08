"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { 
  FileText, 
  Play, 
  Download, 
  Eye, 
  Search, 
  CheckCircle, 
  AlertCircle,
  Clock,
  Shield,
  Hash,
  Users,
  Globe,
  BarChart3,
  Code
} from "lucide-react"

interface DecisionBundle {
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
  provenance?: {
    knowledge_objects: Array<{
      ko_id: string
      title: string
      confidence: string
      publisher: string
      effective_date: string
    }>
    rule_lineage: Array<{
      rule_id: string
      rule_name: string
      compilation_timestamp: string
      status: string
    }>
  }
}

export function DecisionBundlesViewer() {
  const [selectedBundle, setSelectedBundle] = useState<DecisionBundle | null>(null)
  const [isReplaying, setIsReplaying] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedAgent, setSelectedAgent] = useState("all")
  const [selectedJurisdiction, setSelectedJurisdiction] = useState("all")

  // Mock decision bundles
  const decisionBundles: DecisionBundle[] = [
    {
      bundle_id: "DB-uuid-12345",
      tenant_id: "vasp-xyz",
      jurisdiction: "EU",
      agent_type: "TRAVEL_RULE_AGENT",
      model_version: "travel-rule-heuristics-1.2",
      input_hash: "sha256:abc123...",
      output_hash: "sha256:def456...",
      ko_refs: ["KO-MICA-TRAVELRULE-EU-v3"],
      dsl_rule_refs: ["AML_TRAVEL_RULE_EU_v3"],
      policy_verdicts: { "TRAVEL_RULE": "TRIGGERED" },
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
      digital_signature: "sig_dmlthyb34567...",
      provenance: {
        knowledge_objects: [
          {
            ko_id: "KO-MICA-TRAVELRULE-EU-v3",
            title: "MICA Travel Rule Requirements",
            confidence: "HIGH",
            publisher: "EU Official Journal",
            effective_date: "2024-06-30"
          }
        ],
        rule_lineage: [
          {
            rule_id: "AML_TRAVEL_RULE_EU_v3",
            rule_name: "AML Travel Rule EU v3",
            compilation_timestamp: "2025-06-23T09:55:00Z",
            status: "compiled"
          }
        ]
      }
    },
    {
      bundle_id: "DB-uuid-12346",
      tenant_id: "bank-abc",
      jurisdiction: "EU",
      agent_type: "LCR_AGENT",
      model_version: "basel-lcr-2.1",
      input_hash: "sha256:ghi789...",
      output_hash: "sha256:jkl012...",
      ko_refs: ["KO-BASEL-LCR-v2"],
      dsl_rule_refs: ["BASEL_LCR_v2"],
      policy_verdicts: { "LCR": "BELOW_THRESHOLD" },
      explainability: {
        method: "RULE",
        top_features: ["liquidAssets", "totalLiabilities", "lcr"]
      },
      drift_score: 0.15,
      fairness_metrics: { group_gap: 0.1 },
      data_residency: "EU",
      timestamp: "2025-06-23T09:45:00Z",
      replay_time: 0.032,
      replay_status: "success",
      digital_signature: "sig_eiufgh45678...",
      provenance: {
        knowledge_objects: [
          {
            ko_id: "KO-BASEL-LCR-v2",
            title: "Basel III Liquidity Coverage Ratio",
            confidence: "HIGH",
            publisher: "BIS",
            effective_date: "2024-01-01"
          }
        ],
        rule_lineage: [
          {
            rule_id: "BASEL_LCR_v2",
            rule_name: "Basel LCR v2",
            compilation_timestamp: "2025-06-23T09:40:00Z",
            status: "compiled"
          }
        ]
      }
    },
    {
      bundle_id: "DB-uuid-12347",
      tenant_id: "insurer-def",
      jurisdiction: "UK",
      agent_type: "CLAIMS_AGENT",
      model_version: "claims-fraud-3.0",
      input_hash: "sha256:mno345...",
      output_hash: "sha256:pqr678...",
      ko_refs: ["KO-INSURANCE-FRAUD-v1"],
      dsl_rule_refs: ["INSURANCE_FRAUD_DETECTION_v1"],
      policy_verdicts: { "FRAUD_RISK": "HIGH" },
      explainability: {
        method: "ML",
        top_features: ["claimAmount", "claimHistory", "policyType"]
      },
      drift_score: 0.08,
      fairness_metrics: { group_gap: 0.05 },
      data_residency: "UK",
      timestamp: "2025-06-23T09:30:00Z",
      replay_time: 0.128,
      replay_status: "success"
    },
    {
      bundle_id: "DB-uuid-12348",
      tenant_id: "crypto-xyz",
      jurisdiction: "US",
      agent_type: "TOKEN_CLASSIFICATION_AGENT",
      model_version: "mica-classifier-1.0",
      input_hash: "sha256:stu901...",
      output_hash: "sha256:vwx234...",
      ko_refs: ["KO-MICA-TOKEN-CLASSIFICATION-v2"],
      dsl_rule_refs: ["MICA_TOKEN_CLASSIFICATION_v2"],
      policy_verdicts: { "TOKEN_TYPE": "SECURITY_TOKEN" },
      explainability: {
        method: "RULE",
        top_features: ["tokenFeatures", "issuerInfo", "marketCap"]
      },
      drift_score: 0.25,
      fairness_metrics: { group_gap: 0.15 },
      data_residency: "US",
      timestamp: "2025-06-23T09:15:00Z",
      replay_time: 0.067,
      replay_status: "failed"
    }
  ]

  const agentTypes = ["all", "TRAVEL_RULE_AGENT", "LCR_AGENT", "CLAIMS_AGENT", "TOKEN_CLASSIFICATION_AGENT"]
  const jurisdictions = ["all", "EU", "UK", "US", "AE", "SG"]

  const filteredBundles = decisionBundles.filter(bundle => {
    const matchesSearch = bundle.bundle_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bundle.agent_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bundle.tenant_id.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesAgent = selectedAgent === "all" || bundle.agent_type === selectedAgent
    const matchesJurisdiction = selectedJurisdiction === "all" || bundle.jurisdiction === selectedJurisdiction

    return matchesSearch && matchesAgent && matchesJurisdiction
  })

  const handleReplay = async (bundleId: string) => {
    setIsReplaying(true)
    // Simulate replay
    setTimeout(() => {
      setIsReplaying(false)
      // Update bundle replay status
      const bundle = decisionBundles.find(b => b.bundle_id === bundleId)
      if (bundle) {
        setSelectedBundle({
          ...bundle,
          replay_status: Math.random() > 0.2 ? "success" : "failed",
          replay_time: Math.random() * 0.2
        })
      }
    }, 3000)
  }

  const getReplayStatusColor = (status?: string) => {
    switch (status) {
      case "success": return "text-green-600"
      case "failed": return "text-red-600"
      case "pending": return "text-yellow-600"
      default: return "text-gray-600"
    }
  }

  const getDriftScoreColor = (score: number) => {
    if (score < 0.1) return "text-green-600"
    if (score < 0.2) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">DecisionBundles Viewer</h2>
            <p className="text-muted-foreground">Signed, explainable, and auditable decision artifacts</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="px-3 py-1">
              <FileText className="w-3 h-3 mr-1" />
              Open Spec v1.0
            </Badge>
            <Badge variant="secondary" className="px-3 py-1">
              <Shield className="w-3 h-3 mr-1" />
              Signed
            </Badge>
          </div>
        </div>
        <Separator />
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Search & Filter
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
            <Select value={selectedAgent} onValueChange={setSelectedAgent}>
              <SelectTrigger>
                <SelectValue placeholder="Select agent type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Agent Types</SelectItem>
                {agentTypes.slice(1).map(agent => (
                  <SelectItem key={agent} value={agent}>{agent}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedJurisdiction} onValueChange={setSelectedJurisdiction}>
              <SelectTrigger>
                <SelectValue placeholder="Select jurisdiction" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Jurisdictions</SelectItem>
                {jurisdictions.slice(1).map(jurisdiction => (
                  <SelectItem key={jurisdiction} value={jurisdiction}>{jurisdiction}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bundles List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Decision Bundles</CardTitle>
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
                      <div className="flex items-center gap-1">
                        {bundle.replay_status === "success" && (
                          <CheckCircle className="h-3 w-3 text-green-600" />
                        )}
                        {bundle.replay_status === "failed" && (
                          <AlertCircle className="h-3 w-3 text-red-600" />
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">{bundle.agent_type}</p>
                    <div className="flex items-center justify-between mt-2">
                      <Badge variant="outline" className="text-xs">{bundle.jurisdiction}</Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(bundle.timestamp).toLocaleTimeString()}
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
                      Bundle Details
                    </CardTitle>
                    <CardDescription>{selectedBundle.bundle_id}</CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-1" />
                      Export
                    </Button>
                    <Button 
                      onClick={() => handleReplay(selectedBundle.bundle_id)} 
                      size="sm" 
                      disabled={isReplaying}
                    >
                      <Play className="w-4 h-4 mr-1" />
                      {isReplaying ? "Replaying..." : "Replay"}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="overview" className="space-y-4">
                  <TabsList>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="explainability">Explainability</TabsTrigger>
                    <TabsTrigger value="technical">Technical</TabsTrigger>
                    <TabsTrigger value="provenance">Provenance</TabsTrigger>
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
                            <Badge variant={value === "TRIGGERED" || value === "HIGH" ? "destructive" : "default"}>
                              {value}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="explainability" className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Explainability Method</label>
                      <p className="text-sm text-muted-foreground">{selectedBundle.explainability.method}</p>
                    </div>

                    <div>
                      <label className="text-sm font-medium">Top Features</label>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {selectedBundle.explainability.top_features.map((feature, index) => (
                          <Badge key={index} variant="outline">{feature}</Badge>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium">Drift Score</label>
                        <div className="flex items-center gap-2">
                          <Progress value={selectedBundle.drift_score * 100} className="flex-1 h-2" />
                          <span className={`text-sm font-medium ${getDriftScoreColor(selectedBundle.drift_score)}`}>
                            {(selectedBundle.drift_score * 100).toFixed(1)}%
                          </span>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Fairness Gap</label>
                        <div className="flex items-center gap-2">
                          <Progress value={selectedBundle.fairness_metrics.group_gap * 100} className="flex-1 h-2" />
                          <span className={`text-sm font-medium ${getDriftScoreColor(selectedBundle.fairness_metrics.group_gap)}`}>
                            {(selectedBundle.fairness_metrics.group_gap * 100).toFixed(1)}%
                          </span>
                        </div>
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
                            <Code className="h-4 w-4" />
                            <span className="text-sm font-mono">{rule}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="provenance" className="space-y-4">
                    {selectedBundle.provenance ? (
                      <>
                        <div>
                          <label className="text-sm font-medium">Knowledge Object Provenance</label>
                          <div className="mt-2 space-y-2">
                            {selectedBundle.provenance.knowledge_objects.map((ko, index) => (
                              <Card key={index}>
                                <CardContent className="p-4">
                                  <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-medium text-sm">{ko.title}</h4>
                                    <Badge variant="outline">{ko.confidence}</Badge>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                                    <div>
                                      <span className="font-medium">ID:</span> {ko.ko_id}
                                    </div>
                                    <div>
                                      <span className="font-medium">Publisher:</span> {ko.publisher}
                                    </div>
                                    <div className="col-span-2">
                                      <span className="font-medium">Effective Date:</span> {ko.effective_date}
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium">Rule Lineage</label>
                          <div className="mt-2 space-y-2">
                            {selectedBundle.provenance.rule_lineage.map((rule, index) => (
                              <Card key={index}>
                                <CardContent className="p-4">
                                  <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-medium text-sm">{rule.rule_name}</h4>
                                    <Badge variant={rule.status === "compiled" ? "default" : "secondary"}>
                                      {rule.status}
                                    </Badge>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                                    <div>
                                      <span className="font-medium">Rule ID:</span> {rule.rule_id}
                                    </div>
                                    <div>
                                      <span className="font-medium">Compiled:</span> {new Date(rule.compilation_timestamp).toLocaleString()}
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        </div>

                        {selectedBundle.digital_signature && (
                          <div>
                            <label className="text-sm font-medium">Digital Signature</label>
                            <div className="mt-2 p-3 bg-muted/50 rounded-lg">
                              <p className="text-xs font-mono text-muted-foreground break-all">
                                {selectedBundle.digital_signature}
                              </p>
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="text-center py-8">
                        <AlertCircle className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">No provenance information available</p>
                      </div>
                    )}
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
                          <span className={`text-sm font-medium ${getReplayStatusColor(selectedBundle.replay_status)}`}>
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
                          The decision bundle was successfully replayed with deterministic results. 
                          All outputs match the original execution.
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
                          The decision bundle replay failed. This could indicate data drift, 
                          model changes, or missing dependencies.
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
                  <p className="text-lg font-medium">Select a Decision Bundle</p>
                  <p className="text-muted-foreground">Choose a bundle to view detailed information</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Bundles</p>
                <p className="text-2xl font-bold">{decisionBundles.length}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Replay Success</p>
                <p className="text-2xl font-bold">
                  {decisionBundles.filter(b => b.replay_status === "success").length}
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
                <p className="text-sm text-muted-foreground">Avg Replay Time</p>
                <p className="text-2xl font-bold">
                  {(
                    decisionBundles
                      .filter(b => b.replay_time)
                      .reduce((acc, b) => acc + (b.replay_time || 0), 0) / 
                    decisionBundles.filter(b => b.replay_time).length * 1000
                  ).toFixed(0)}ms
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
                <p className="text-sm text-muted-foreground">Low Drift</p>
                <p className="text-2xl font-bold">
                  {decisionBundles.filter(b => b.drift_score < 0.1).length}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}