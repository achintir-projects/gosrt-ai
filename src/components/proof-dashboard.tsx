"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  Shield, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Hash,
  Key,
  Eye,
  RefreshCw,
  AlertTriangle,
  Zap
} from "lucide-react"

interface ZKProof {
  id: string
  bundleId: string
  ruleName: string
  proof: string
  verificationKey: string
  timestamp: string
  isValid: boolean
  verificationStatus: "pending" | "verified" | "failed"
}

interface LogEntry {
  id: string
  bundleHash: string
  timestamp: string
  previousHash: string
  metadata: Record<string, any>
}

export function ProofDashboard() {
  const [proofs, setProofs] = useState<ZKProof[]>([])
  const [logEntries, setLogEntries] = useState<LogEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [verifying, setVerifying] = useState<string | null>(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch proofs (mock data for now)
      const mockProofs: ZKProof[] = [
        {
          id: "proof_1",
          bundleId: "DB-uuid-12345",
          ruleName: "AML_TRAVEL_RULE_EU_v3",
          proof: "zk_proof_abc123...",
          verificationKey: "vk_AML_TRAVEL_RULE_EU_v3_def456",
          timestamp: "2025-06-23T10:05:00Z",
          isValid: true,
          verificationStatus: "verified"
        },
        {
          id: "proof_2",
          bundleId: "DB-uuid-12346",
          ruleName: "BASEL_LCR_v2",
          proof: "zk_proof_def789...",
          verificationKey: "vk_BASEL_LCR_v2_ghi012",
          timestamp: "2025-06-23T09:50:00Z",
          isValid: true,
          verificationStatus: "verified"
        },
        {
          id: "proof_3",
          bundleId: "DB-uuid-12348",
          ruleName: "MICA_TOKEN_CLASSIFICATION_v2",
          proof: "zk_proof_jkl345...",
          verificationKey: "vk_MICA_TOKEN_CLASSIFICATION_v2_mno678",
          timestamp: "2025-06-23T09:20:00Z",
          isValid: false,
          verificationStatus: "failed"
        }
      ]
      
      // Fetch log entries (mock data for now)
      const mockLogEntries: LogEntry[] = [
        {
          id: "log_1",
          bundleHash: "sha256:abc123...",
          timestamp: "2025-06-23T10:00:00Z",
          previousHash: "genesis",
          metadata: { bundleId: "DB-uuid-12345", agent: "TRAVEL_RULE_AGENT" }
        },
        {
          id: "log_2",
          bundleHash: "sha256:def456...",
          timestamp: "2025-06-23T09:45:00Z",
          previousHash: "sha256:abc123...",
          metadata: { bundleId: "DB-uuid-12346", agent: "LCR_AGENT" }
        },
        {
          id: "log_3",
          bundleHash: "sha256:ghi789...",
          timestamp: "2025-06-23T09:30:00Z",
          previousHash: "sha256:def456...",
          metadata: { bundleId: "DB-uuid-12347", agent: "CLAIMS_AGENT" }
        }
      ]
      
      setProofs(mockProofs)
      setLogEntries(mockLogEntries)
    } catch (error) {
      console.error('Error fetching proof dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyProof = async (proofId: string) => {
    setVerifying(proofId)
    try {
      // Simulate proof verification
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setProofs(prev => prev.map(proof => 
        proof.id === proofId 
          ? { 
              ...proof, 
              verificationStatus: Math.random() > 0.2 ? "verified" as const : "failed" as const,
              isValid: Math.random() > 0.2
            }
          : proof
      ))
    } catch (error) {
      console.error('Error verifying proof:', error)
    } finally {
      setVerifying(null)
    }
  }

  const handleGenerateProof = async (bundleId: string) => {
    try {
      const response = await fetch('/api/zk/proof', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          bundleId,
          ruleName: "COMPLIANCE_RULE",
          complianceCheck: "AML_CHECK",
          inputs: { amount: 1500, jurisdiction: "EU" }
        })
      })
      
      const result = await response.json()
      
      if (result.success) {
        // Add new proof to list
        const newProof: ZKProof = {
          id: `proof_${proofs.length + 1}`,
          bundleId,
          ruleName: "COMPLIANCE_RULE",
          proof: result.proof,
          verificationKey: result.verificationKey,
          timestamp: new Date().toISOString(),
          isValid: true,
          verificationStatus: "pending"
        }
        
        setProofs(prev => [...prev, newProof])
      } else {
        alert(`Failed to generate proof: ${result.error}`)
      }
    } catch (error) {
      alert('Network error during proof generation')
    }
  }

  const getVerificationStatusColor = (status: string) => {
    switch (status) {
      case "verified": return "text-green-600"
      case "failed": return "text-red-600"
      case "pending": return "text-yellow-600"
      default: return "text-gray-600"
    }
  }

  const getVerificationStatusIcon = (status: string) => {
    switch (status) {
      case "verified": return <CheckCircle className="h-4 w-4" />
      case "failed": return <XCircle className="h-4 w-4" />
      case "pending": return <Clock className="h-4 w-4" />
      default: return <AlertTriangle className="h-4 w-4" />
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading cryptographic proofs...</p>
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
            <h2 className="text-2xl font-bold">Cryptographic Proof Dashboard</h2>
            <p className="text-muted-foreground">Zero-knowledge proofs and immutable log verification</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="px-3 py-1">
              <Shield className="w-3 h-3 mr-1" />
              ZK Proofs
            </Badge>
            <Badge variant="secondary" className="px-3 py-1">
              <Hash className="w-3 h-3 mr-1" />
              Immutable Log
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
                <p className="text-sm text-muted-foreground">Total Proofs</p>
                <p className="text-2xl font-bold">{proofs.length}</p>
              </div>
              <Shield className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Valid Proofs</p>
                <p className="text-2xl font-bold">{proofs.filter(p => p.isValid).length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Log Entries</p>
                <p className="text-2xl font-bold">{logEntries.length}</p>
              </div>
              <Hash className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Verification Rate</p>
                <p className="text-2xl font-bold">
                  {proofs.length > 0 ? Math.round((proofs.filter(p => p.verificationStatus === "verified").length / proofs.length) * 100) : 0}%
                </p>
              </div>
              <Zap className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="proofs" className="space-y-6">
        <TabsList>
          <TabsTrigger value="proofs">ZK Proofs</TabsTrigger>
          <TabsTrigger value="immutable-log">Immutable Log</TabsTrigger>
          <TabsTrigger value="verification">Real-time Verification</TabsTrigger>
        </TabsList>

        <TabsContent value="proofs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Zero-Knowledge Proofs
              </CardTitle>
              <CardDescription>Cryptographic proofs for compliance rule verification</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Bundle ID</TableHead>
                      <TableHead>Rule Name</TableHead>
                      <TableHead>Proof</TableHead>
                      <TableHead>Verification Key</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {proofs.map((proof) => (
                      <TableRow key={proof.id}>
                        <TableCell className="font-mono text-sm">{proof.id}</TableCell>
                        <TableCell className="font-mono text-sm">{proof.bundleId}</TableCell>
                        <TableCell>{proof.ruleName}</TableCell>
                        <TableCell className="font-mono text-xs">{proof.proof.slice(0, 20)}...</TableCell>
                        <TableCell className="font-mono text-xs">{proof.verificationKey.slice(0, 20)}...</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            {getVerificationStatusIcon(proof.verificationStatus)}
                            <span className={`text-sm ${getVerificationStatusColor(proof.verificationStatus)}`}>
                              {proof.verificationStatus}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleVerifyProof(proof.id)}
                              disabled={verifying === proof.id}
                            >
                              {verifying === proof.id ? (
                                <RefreshCw className="h-3 w-3 animate-spin" />
                              ) : (
                                <Eye className="h-3 w-3" />
                              )}
                            </Button>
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

        <TabsContent value="immutable-log" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Hash className="h-5 w-5" />
                Immutable Log
              </CardTitle>
              <CardDescription>Append-only log of bundle hashes with cryptographic integrity</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                <div className="space-y-3">
                  {logEntries.map((entry, index) => (
                    <Card key={entry.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-sm">{entry.id}</h4>
                          <Badge variant="outline">Index {index + 1}</Badge>
                        </div>
                        <div className="grid grid-cols-1 gap-2 text-sm">
                          <div>
                            <span className="font-medium">Bundle Hash:</span>
                            <p className="font-mono text-xs text-muted-foreground">{entry.bundleHash}</p>
                          </div>
                          <div>
                            <span className="font-medium">Previous Hash:</span>
                            <p className="font-mono text-xs text-muted-foreground">{entry.previousHash}</p>
                          </div>
                          <div>
                            <span className="font-medium">Timestamp:</span>
                            <p className="text-xs text-muted-foreground">{entry.timestamp}</p>
                          </div>
                          <div>
                            <span className="font-medium">Metadata:</span>
                            <p className="text-xs text-muted-foreground">
                              {JSON.stringify(entry.metadata, null, 2)}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verification" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Real-time Verification Status
              </CardTitle>
              <CardDescription>Live monitoring of proof verification and system health</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">System Health</label>
                  <div className="space-y-2 mt-2">
                    <div className="flex justify-between">
                      <span>Proof Generation</span>
                      <span className="text-green-600">100%</span>
                    </div>
                    <Progress value={100} className="h-2" />
                    <div className="flex justify-between">
                      <span>Verification Success Rate</span>
                      <span className="text-green-600">95%</span>
                    </div>
                    <Progress value={95} className="h-2" />
                    <div className="flex justify-between">
                      <span>Log Integrity</span>
                      <span className="text-green-600">100%</span>
                    </div>
                    <Progress value={100} className="h-2" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Recent Activity</label>
                  <div className="space-y-2 mt-2">
                    {proofs.slice(0, 3).map((proof) => (
                      <div key={proof.id} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                        <span className="text-sm">{proof.ruleName}</span>
                        <div className="flex items-center gap-1">
                          {getVerificationStatusIcon(proof.verificationStatus)}
                          <span className={`text-xs ${getVerificationStatusColor(proof.verificationStatus)}`}>
                            {proof.verificationStatus}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="font-medium text-green-800">System Status: Healthy</span>
                </div>
                <p className="text-sm text-green-700">
                  All cryptographic systems are functioning normally. Zero-knowledge proofs are being generated and verified successfully.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}