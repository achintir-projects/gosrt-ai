"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { 
  Users, 
  Play, 
  Pause, 
  Settings, 
  BarChart3, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Zap,
  Shield,
  Globe,
  Database,
  TrendingUp,
  FileText
} from "lucide-react"
import { AgentConfigurationPanel } from "./agent-configuration-panel"
import { SimpleConfigPanel } from "./simple-config-panel"
import { AlternativeConfigPanel } from "./alternative-config-panel"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, AreaChart, Area } from "recharts"

interface AgentPack {
  id: string
  name: string
  status: "active" | "inactive" | "beta" | "error"
  icon: string
  description: string
  domains: number
  agents: Agent[]
  lastExecution?: string
  successRate: number
  avgExecutionTime: number
  totalExecutions: number
}

interface Agent {
  id: string
  name: string
  type: string
  status: "running" | "stopped" | "error"
  lastExecution: string
  executionCount: number
  successRate: number
}

interface Execution {
  id: string
  agentName: string
  timestamp: string
  duration: number
  status: "success" | "failed" | "running"
  input?: string
  output?: string
}

export function AgentPackOverview() {
  const [selectedPack, setSelectedPack] = useState<AgentPack | null>(null)
  const [activeTab, setActiveTab] = useState("overview")
  const [agentStatuses, setAgentStatuses] = useState<{[key: string]: string}>({})
  const [configPanelOpen, setConfigPanelOpen] = useState(false)
  const [configTarget, setConfigTarget] = useState<{ type: 'pack' | 'agent', data: any } | null>(null)

  // Debug effect to monitor state changes
  useEffect(() => {
    console.log("=== STATE CHANGE DEBUG ===")
    console.log("configPanelOpen:", configPanelOpen)
    console.log("configTarget:", configTarget)
    console.log("selectedPack:", selectedPack?.name)
  }, [configPanelOpen, configTarget, selectedPack])

  const handleConfigure = (pack: AgentPack) => {
    console.log("=== HANDLE CONFIGURE CALLED ===")
    console.log("Pack:", pack)
    alert(`Configuration triggered for ${pack.name}! Check console for details.`)
    
    // Convert AgentPack to PackConfig format
    const packConfig = {
      id: pack.id,
      name: pack.name,
      status: pack.status,
      globalTimeout: 30,
      maxConcurrentAgents: 5,
      loggingLevel: "info" as const,
      alertEnabled: true,
      alertEmail: "alerts@example.com",
      agents: pack.agents.map(agent => ({
        id: agent.id,
        name: agent.name,
        type: agent.type,
        status: agent.status,
        executionThreshold: 5000,
        successRateThreshold: 95,
        timeout: 30,
        retryCount: 3,
        enabled: agent.status === "running",
        description: `${agent.type} agent for ${pack.name}`,
        parameters: {
          priority: "medium",
          schedule: "realtime"
        }
      }))
    }
    console.log("Pack config created:", packConfig)
    console.log("About to set config target...")
    
    setConfigTarget({ type: 'pack', data: packConfig })
    console.log("Config target set, about to open panel...")
    
    setConfigPanelOpen(true)
    console.log("Panel should now be open. State values:", {
      configPanelOpen: true,
      configTarget: { type: 'pack', data: packConfig }
    })
  }

  const handleRunPause = (pack: AgentPack) => {
    const newStatus: AgentPack['status'] = pack.status === "active" ? "inactive" : "active"
    alert(`${pack.name} would be ${newStatus === "active" ? "started" : "paused"}. This would trigger the agent workflow.`)
    
    // Update the pack status in local state
    const updatedPack = { ...pack, status: newStatus }
    setSelectedPack(updatedPack)
  }

  const handleAgentRun = (agent: Agent) => {
    const newStatus = agent.status === "running" ? "stopped" : "running"
    alert(`${agent.name} would be ${newStatus === "running" ? "started" : "stopped"}. This would execute the individual agent.`)
    
    // Update agent status in local state
    if (selectedPack) {
      const updatedAgents = selectedPack.agents.map(a => 
        a.id === agent.id ? { ...a, status: newStatus as Agent['status'] } : a
      )
      const updatedPack = { ...selectedPack, agents: updatedAgents }
      setSelectedPack(updatedPack)
    }
  }

  const handleAgentConfigure = (agent: Agent) => {
    console.log("=== HANDLE AGENT CONFIGURE CALLED ===")
    console.log("Agent:", agent)
    alert(`Agent configuration triggered for ${agent.name}! Check console for details.`)
    
    // Convert Agent to AgentConfig format
    const agentConfig = {
      id: agent.id,
      name: agent.name,
      type: agent.type,
      status: agent.status,
      executionThreshold: 5000,
      successRateThreshold: 95,
      timeout: 30,
      retryCount: 3,
      enabled: agent.status === "running",
      description: `${agent.type} agent`,
      parameters: {
        priority: "medium",
        schedule: "realtime"
      }
    }
    console.log("Agent config created:", agentConfig)
    console.log("About to set config target...")
    
    setConfigTarget({ type: 'agent', data: agentConfig })
    console.log("Config target set, about to open panel...")
    
    setConfigPanelOpen(true)
    console.log("Panel should now be open. State values:", {
      configPanelOpen: true,
      configTarget: { type: 'agent', data: agentConfig }
    })
  }

  // Quick Actions handlers
  const handleStartAllPacks = () => {
    // Update all packs to active status
    const updatedPacks = agentPacks.map(pack => ({ ...pack, status: "active" as const }))
    // Update selected pack if it exists
    if (selectedPack) {
      const updatedSelectedPack = updatedPacks.find(p => p.id === selectedPack.id)
      if (updatedSelectedPack) {
        setSelectedPack(updatedSelectedPack)
      }
    }
    // Show success message
    alert("All agent packs have been started successfully!")
  }

  const handlePauseAllPacks = () => {
    // Update all packs to inactive status
    const updatedPacks = agentPacks.map(pack => ({ ...pack, status: "inactive" as const }))
    // Update selected pack if it exists
    if (selectedPack) {
      const updatedSelectedPack = updatedPacks.find(p => p.id === selectedPack.id)
      if (updatedSelectedPack) {
        setSelectedPack(updatedSelectedPack)
      }
    }
    // Show success message
    alert("All agent packs have been paused successfully!")
  }

  const handleGlobalSettings = () => {
    alert("Global Settings panel would open here. This would include system-wide configurations, thresholds, and parameters for all agent packs.")
  }

  const handleExportLogs = () => {
    // Simulate log export
    const logData = {
      timestamp: new Date().toISOString(),
      packs: agentPacks.map(pack => ({
        name: pack.name,
        status: pack.status,
        agents: pack.agents.map(agent => ({
          name: agent.name,
          status: agent.status,
          lastExecution: agent.lastExecution,
          executionCount: agent.executionCount,
          successRate: agent.successRate
        }))
      }))
    }
    
    // Create and download the log file
    const blob = new Blob([JSON.stringify(logData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `agent-packs-logs-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    
    alert("Agent pack logs have been exported successfully!")
  }

  const handleConfigSave = (config: any) => {
    // Handle configuration save
    console.log("Configuration saved:", config)
    // Here you would typically update the agentPacks state or call an API
    alert("Configuration saved successfully!")
  }

  // Mock agent packs
  const agentPacks: AgentPack[] = [
    {
      id: "1",
      name: "Commercial Banking",
      status: "active",
      icon: "🏦",
      description: "Onboarding/KYC, Credit Risk, Loan Origination, Fraud Detection, Customer Service",
      domains: 5,
      agents: [
        { id: "1", name: "KYC Agent", type: "Onboarding", status: "running", lastExecution: "2025-06-23T10:30:00Z", executionCount: 1250, successRate: 98.5 },
        { id: "2", name: "Credit Risk Agent", type: "Risk Assessment", status: "running", lastExecution: "2025-06-23T10:25:00Z", executionCount: 890, successRate: 97.2 },
        { id: "3", name: "Loan Origination Agent", type: "Processing", status: "running", lastExecution: "2025-06-23T10:20:00Z", executionCount: 567, successRate: 99.1 },
        { id: "4", name: "Fraud Detection Agent", type: "Security", status: "running", lastExecution: "2025-06-23T10:15:00Z", executionCount: 2340, successRate: 96.8 },
        { id: "5", name: "Customer Service Agent", type: "Support", status: "stopped", lastExecution: "2025-06-23T09:45:00Z", executionCount: 445, successRate: 99.5 }
      ],
      lastExecution: "2025-06-23T10:30:00Z",
      successRate: 98.2,
      avgExecutionTime: 2.3,
      totalExecutions: 5492
    },
    {
      id: "2",
      name: "Payments",
      status: "active",
      icon: "💳",
      description: "Payment Routing, Payment Fraud, Cross-Border (ISO20022), Sanctions/PEP",
      domains: 4,
      agents: [
        { id: "6", name: "Payment Routing Agent", type: "Processing", status: "running", lastExecution: "2025-06-23T10:32:00Z", executionCount: 8900, successRate: 99.8 },
        { id: "7", name: "Payment Fraud Agent", type: "Security", status: "running", lastExecution: "2025-06-23T10:31:00Z", executionCount: 3450, successRate: 97.9 },
        { id: "8", name: "Cross-Border Agent", type: "Processing", status: "running", lastExecution: "2025-06-23T10:28:00Z", executionCount: 1234, successRate: 98.1 },
        { id: "9", name: "Sanctions Agent", type: "Compliance", status: "running", lastExecution: "2025-06-23T10:25:00Z", executionCount: 5678, successRate: 99.9 }
      ],
      lastExecution: "2025-06-23T10:32:00Z",
      successRate: 98.9,
      avgExecutionTime: 1.8,
      totalExecutions: 19262
    },
    {
      id: "3",
      name: "Insurance",
      status: "active",
      icon: "🛡️",
      description: "Underwriting, Claims, Insurance Fraud, Product Recommendation",
      domains: 4,
      agents: [
        { id: "10", name: "Underwriting Agent", type: "Assessment", status: "running", lastExecution: "2025-06-23T10:29:00Z", executionCount: 678, successRate: 97.5 },
        { id: "11", name: "Claims Agent", type: "Processing", status: "running", lastExecution: "2025-06-23T10:26:00Z", executionCount: 890, successRate: 98.2 },
        { id: "12", name: "Insurance Fraud Agent", type: "Security", status: "running", lastExecution: "2025-06-23T10:23:00Z", executionCount: 456, successRate: 95.8 },
        { id: "13", name: "Product Recommendation Agent", type: "Advisory", status: "stopped", lastExecution: "2025-06-23T09:30:00Z", executionCount: 234, successRate: 96.7 }
      ],
      lastExecution: "2025-06-23T10:29:00Z",
      successRate: 97.1,
      avgExecutionTime: 3.1,
      totalExecutions: 2258
    },
    {
      id: "4",
      name: "Wealth",
      status: "active",
      icon: "💰",
      description: "Robo-Advisor, Financial Planning, Market Research",
      domains: 3,
      agents: [
        { id: "14", name: "Robo-Advisor Agent", type: "Advisory", status: "running", lastExecution: "2025-06-23T10:31:00Z", executionCount: 1234, successRate: 98.9 },
        { id: "15", name: "Financial Planning Agent", type: "Planning", status: "running", lastExecution: "2025-06-23T10:27:00Z", executionCount: 567, successRate: 97.8 },
        { id: "16", name: "Market Research Agent", type: "Research", status: "running", lastExecution: "2025-06-23T10:24:00Z", executionCount: 890, successRate: 99.2 }
      ],
      lastExecution: "2025-06-23T10:31:00Z",
      successRate: 98.6,
      avgExecutionTime: 4.2,
      totalExecutions: 2691
    },
    {
      id: "5",
      name: "Regulatory Compliance",
      status: "active",
      icon: "⚖️",
      description: "AML monitor, Reporting (SARs/STRs), Privacy (GDPR/CCPA), Data retention",
      domains: 4,
      agents: [
        { id: "17", name: "AML Monitor Agent", type: "Monitoring", status: "running", lastExecution: "2025-06-23T10:33:00Z", executionCount: 3456, successRate: 99.1 },
        { id: "18", name: "Reporting Agent", type: "Reporting", status: "running", lastExecution: "2025-06-23T10:30:00Z", executionCount: 123, successRate: 100.0 },
        { id: "19", name: "Privacy Agent", type: "Compliance", status: "running", lastExecution: "2025-06-23T10:27:00Z", executionCount: 789, successRate: 98.7 },
        { id: "20", name: "Data Retention Agent", type: "Compliance", status: "running", lastExecution: "2025-06-23T10:24:00Z", executionCount: 456, successRate: 99.8 }
      ],
      lastExecution: "2025-06-23T10:33:00Z",
      successRate: 99.4,
      avgExecutionTime: 2.1,
      totalExecutions: 4824
    },
    {
      id: "6",
      name: "Digital Assets/Crypto",
      status: "beta",
      icon: "₿",
      description: "VASP KYC/AML, Travel Rule, Token Classification, Custody/Reserve, On-chain AML, DeFi Risk",
      domains: 6,
      agents: [
        { id: "21", name: "VASP KYC/AML Agent", type: "Compliance", status: "running", lastExecution: "2025-06-23T10:32:00Z", executionCount: 234, successRate: 97.8 },
        { id: "22", name: "Travel Rule Agent", type: "Compliance", status: "running", lastExecution: "2025-06-23T10:29:00Z", executionCount: 567, successRate: 98.2 },
        { id: "23", name: "Token Classification Agent", type: "Analysis", status: "running", lastExecution: "2025-06-23T10:26:00Z", executionCount: 890, successRate: 96.5 },
        { id: "24", name: "Custody/Reserve Agent", type: "Verification", status: "stopped", lastExecution: "2025-06-23T09:45:00Z", executionCount: 123, successRate: 95.2 },
        { id: "25", name: "On-chain AML Agent", type: "Security", status: "running", lastExecution: "2025-06-23T10:23:00Z", executionCount: 456, successRate: 94.8 },
        { id: "26", name: "DeFi Risk Agent", type: "Risk Assessment", status: "error", lastExecution: "2025-06-23T10:20:00Z", executionCount: 78, successRate: 89.1 }
      ],
      lastExecution: "2025-06-23T10:32:00Z",
      successRate: 95.3,
      avgExecutionTime: 5.8,
      totalExecutions: 2348
    },
    {
      id: "7",
      name: "HealthTech",
      status: "active",
      icon: "🏥",
      description: "HIPAA/PHI access, GDPR-Health, DHA UAE; consented processing, audit trails",
      domains: 3,
      agents: [
        { id: "27", name: "HIPAA Access Agent", type: "Compliance", status: "running", lastExecution: "2025-06-23T10:31:00Z", executionCount: 1234, successRate: 99.7 },
        { id: "28", name: "GDPR Health Agent", type: "Compliance", status: "running", lastExecution: "2025-06-23T10:28:00Z", executionCount: 567, successRate: 98.9 },
        { id: "29", name: "Consent Agent", type: "Verification", status: "running", lastExecution: "2025-06-23T10:25:00Z", executionCount: 890, successRate: 99.5 }
      ],
      lastExecution: "2025-06-23T10:31:00Z",
      successRate: 99.4,
      avgExecutionTime: 1.9,
      totalExecutions: 2691
    },
    {
      id: "8",
      name: "ESG",
      status: "active",
      icon: "🌱",
      description: "EU Taxonomy, TCFD/SASB/GRI/CSRD/SFDR; attestations, supply-chain traceability",
      domains: 4,
      agents: [
        { id: "30", name: "EU Taxonomy Agent", type: "Classification", status: "running", lastExecution: "2025-06-23T10:30:00Z", executionCount: 456, successRate: 97.8 },
        { id: "31", name: "TCFD Agent", type: "Reporting", status: "running", lastExecution: "2025-06-23T10:27:00Z", executionCount: 234, successRate: 98.2 },
        { id: "32", name: "ESG Attestation Agent", type: "Verification", status: "running", lastExecution: "2025-06-23T10:24:00Z", executionCount: 123, successRate: 99.1 },
        { id: "33", name: "Supply Chain Agent", type: "Traceability", status: "stopped", lastExecution: "2025-06-23T09:30:00Z", executionCount: 67, successRate: 96.5 }
      ],
      lastExecution: "2025-06-23T10:30:00Z",
      successRate: 97.9,
      avgExecutionTime: 3.4,
      totalExecutions: 880
    }
  ]

  // Mock performance data for charts
  const generatePerformanceData = (pack: AgentPack) => {
    const days = 30
    const data = []
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      
      // Generate realistic success rate data with some variation
      const baseSuccessRate = pack.successRate
      const variation = (Math.random() - 0.5) * 10 // ±5% variation
      const successRate = Math.max(80, Math.min(100, baseSuccessRate + variation))
      
      // Generate realistic execution time data
      const baseExecutionTime = pack.avgExecutionTime
      const timeVariation = (Math.random() - 0.5) * baseExecutionTime * 0.4 // ±20% variation
      const executionTime = Math.max(0.5, baseExecutionTime + timeVariation)
      
      data.push({
        date: date.toISOString().split('T')[0],
        successRate: Math.round(successRate * 10) / 10,
        executionTime: Math.round(executionTime * 100) / 100,
        timestamp: date.getTime()
      })
    }
    
    return data
  }

  const chartConfig = {
    successRate: {
      label: "Success Rate",
      color: "hsl(var(--chart-1))",
    },
    executionTime: {
      label: "Execution Time",
      color: "hsl(var(--chart-2))",
    },
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
      case "running":
        return "bg-green-100 text-green-800"
      case "beta":
        return "bg-yellow-100 text-yellow-800"
      case "inactive":
      case "stopped":
        return "bg-gray-100 text-gray-800"
      case "error":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
      case "running":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "beta":
        return <AlertCircle className="h-4 w-4 text-yellow-600" />
      case "inactive":
      case "stopped":
        return <Clock className="h-4 w-4 text-gray-600" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Agent Pack Management</h2>
            <p className="text-muted-foreground">Configure and monitor domain-specific agent workflows</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="px-3 py-1">
              <Users className="w-3 h-3 mr-1" />
              8 Packs Active
            </Badge>
            <Badge variant="secondary" className="px-3 py-1">
              <Zap className="w-3 h-3 mr-1" />
              Live
            </Badge>
            {/* Debug Test Button */}
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                console.log("=== TEST CONFIG BUTTON CLICKED ===")
                console.log("Agent packs available:", agentPacks.length)
                if (agentPacks.length > 0) {
                  console.log("Testing with first pack:", agentPacks[0].name)
                  handleConfigure(agentPacks[0])
                } else {
                  console.log("No agent packs available!")
                  alert("No agent packs available for testing!")
                }
              }}
            >
              Test Config
            </Button>
          </div>
        </div>
        <Separator />
      </div>

      {/* Agent Packs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {agentPacks.map((pack) => (
          <Card 
            key={pack.id} 
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedPack?.id === pack.id ? "ring-2 ring-primary" : ""
            }`}
            onClick={() => setSelectedPack(pack)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{pack.icon}</span>
                  <div>
                    <CardTitle className="text-sm">{pack.name}</CardTitle>
                    <Badge className={`text-xs ${getStatusColor(pack.status)}`}>
                      {pack.status}
                    </Badge>
                  </div>
                </div>
                {getStatusIcon(pack.status)}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground line-clamp-2">
                {pack.description}
              </p>
              
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span>Success Rate</span>
                  <span className="font-medium">{pack.successRate.toFixed(1)}%</span>
                </div>
                <Progress value={pack.successRate} className="h-1" />
              </div>

              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{pack.domains} domains</span>
                <span>{pack.agents.length} agents</span>
              </div>

              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{pack.totalExecutions} executions</span>
                <span>{pack.avgExecutionTime}s avg</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Selected Pack Details */}
      {selectedPack && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{selectedPack.icon}</span>
                <div>
                  <CardTitle className="flex items-center gap-2">
                    {selectedPack.name}
                    <Badge className={getStatusColor(selectedPack.status)}>
                      {selectedPack.status}
                    </Badge>
                  </CardTitle>
                  <CardDescription>{selectedPack.description}</CardDescription>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handleConfigure(selectedPack)}
                  className="bg-blue-50 hover:bg-blue-100 border-blue-200"
                >
                  <Settings className="w-4 h-4 mr-1" />
                  Configure Pack
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleRunPause(selectedPack)}>
                  {selectedPack.status === "active" ? (
                    <>
                      <Pause className="w-4 h-4 mr-1" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-1" />
                      Start
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="agents">Agents</TabsTrigger>
                <TabsTrigger value="performance">Performance</TabsTrigger>
                <TabsTrigger value="logs">Activity Logs</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Success Rate</p>
                          <p className="text-2xl font-bold">{selectedPack.successRate.toFixed(1)}%</p>
                        </div>
                        <CheckCircle className="h-8 w-8 text-green-600" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Total Executions</p>
                          <p className="text-2xl font-bold">{selectedPack.totalExecutions.toLocaleString()}</p>
                        </div>
                        <BarChart3 className="h-8 w-8 text-blue-600" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Avg Time</p>
                          <p className="text-2xl font-bold">{selectedPack.avgExecutionTime}s</p>
                        </div>
                        <Clock className="h-8 w-8 text-yellow-600" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Active Agents</p>
                          <p className="text-2xl font-bold">
                            {selectedPack.agents.filter(a => a.status === "running").length}
                          </p>
                        </div>
                        <Users className="h-8 w-8 text-purple-600" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ScrollArea className="h-[200px]">
                        <div className="space-y-2">
                          {selectedPack.agents.slice(0, 5).map((agent) => (
                            <div key={agent.id} className="flex items-center justify-between p-2 border rounded">
                              <div className="flex items-center gap-2">
                                {getStatusIcon(agent.status)}
                                <span className="text-sm font-medium">{agent.name}</span>
                              </div>
                              <span className="text-xs text-muted-foreground">
                                {new Date(agent.lastExecution).toLocaleTimeString()}
                              </span>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Pack Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <label className="text-sm font-medium">Domains Covered</label>
                        <p className="text-sm text-muted-foreground">{selectedPack.domains} regulatory domains</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Total Agents</label>
                        <p className="text-sm text-muted-foreground">{selectedPack.agents.length} specialized agents</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Last Execution</label>
                        <p className="text-sm text-muted-foreground">
                          {selectedPack.lastExecution ? new Date(selectedPack.lastExecution).toLocaleString() : "Never"}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="agents" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {selectedPack.agents.map((agent) => (
                    <Card key={agent.id}>
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-sm">{agent.name}</CardTitle>
                          {getStatusIcon(agent.status)}
                        </div>
                        <CardDescription className="text-xs">{agent.type}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center justify-between">
                          <Badge className={`text-xs ${getStatusColor(agent.status)}`}>
                            {agent.status}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {agent.executionCount} executions
                          </span>
                        </div>
                        
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Success Rate</span>
                            <span className="font-medium">{agent.successRate.toFixed(1)}%</span>
                          </div>
                          <Progress value={agent.successRate} className="h-1" />
                        </div>

                        <div className="text-xs text-muted-foreground">
                          Last: {new Date(agent.lastExecution).toLocaleTimeString()}
                        </div>

                        <div className="flex gap-1">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1"
                            onClick={() => handleAgentRun(agent)}
                          >
                            <Play className="w-3 h-3 mr-1" />
                            Run
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleAgentConfigure(agent)}
                          >
                            <Settings className="w-3 h-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="performance" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Success Rate Trend</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {selectedPack && (
                        <ChartContainer config={chartConfig} className="h-64">
                          <LineChart data={generatePerformanceData(selectedPack)}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                              dataKey="date" 
                              tick={{ fontSize: 12 }}
                              tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            />
                            <YAxis 
                              domain={[80, 100]} 
                              tick={{ fontSize: 12 }}
                              tickFormatter={(value) => `${value}%`}
                            />
                            <ChartTooltip 
                              content={<ChartTooltipContent />}
                              labelFormatter={(label) => new Date(label).toLocaleDateString()}
                            />
                            <Line 
                              type="monotone" 
                              dataKey="successRate" 
                              stroke="var(--color-successRate)" 
                              strokeWidth={2}
                              dot={{ r: 4 }}
                              activeDot={{ r: 6 }}
                            />
                          </LineChart>
                        </ChartContainer>
                      )}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Execution Time Trend</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {selectedPack && (
                        <ChartContainer config={chartConfig} className="h-64">
                          <AreaChart data={generatePerformanceData(selectedPack)}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis 
                              dataKey="date" 
                              tick={{ fontSize: 12 }}
                              tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            />
                            <YAxis 
                              tick={{ fontSize: 12 }}
                              tickFormatter={(value) => `${value}s`}
                            />
                            <ChartTooltip 
                              content={<ChartTooltipContent />}
                              labelFormatter={(label) => new Date(label).toLocaleDateString()}
                            />
                            <Area 
                              type="monotone" 
                              dataKey="executionTime" 
                              stroke="var(--color-executionTime)" 
                              fill="var(--color-executionTime)"
                              fillOpacity={0.3}
                              strokeWidth={2}
                            />
                          </AreaChart>
                        </ChartContainer>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="logs" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Recent Activity Logs</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-[400px]">
                      <div className="space-y-2">
                        {selectedPack.agents.map((agent) => (
                          <div key={agent.id} className="flex items-center justify-between p-3 border rounded">
                            <div className="flex items-center gap-3">
                              {getStatusIcon(agent.status)}
                              <div>
                                <p className="text-sm font-medium">{agent.name}</p>
                                <p className="text-xs text-muted-foreground">{agent.type}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-muted-foreground">
                                {new Date(agent.lastExecution).toLocaleString()}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {agent.executionCount} executions
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}

      {/* System Overview */}
      {!selectedPack && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                System Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Total Agent Packs</span>
                  <span className="font-medium">{agentPacks.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Active Packs</span>
                  <span className="font-medium text-green-600">
                    {agentPacks.filter(p => p.status === "active").length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Beta Packs</span>
                  <span className="font-medium text-yellow-600">
                    {agentPacks.filter(p => p.status === "beta").length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Total Agents</span>
                  <span className="font-medium">
                    {agentPacks.reduce((acc, p) => acc + p.agents.length, 0)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Performance Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Avg Success Rate</span>
                  <span className="font-medium">
                    {(
                      agentPacks.reduce((acc, p) => acc + p.successRate, 0) / agentPacks.length
                    ).toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Total Executions</span>
                  <span className="font-medium">
                    {agentPacks.reduce((acc, p) => acc + p.totalExecutions, 0).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Avg Execution Time</span>
                  <span className="font-medium">
                    {(
                      agentPacks.reduce((acc, p) => acc + p.avgExecutionTime, 0) / agentPacks.length
                    ).toFixed(1)}s
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" onClick={handleStartAllPacks}>
                <Play className="w-4 h-4 mr-2" />
                Start All Packs
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={handlePauseAllPacks}>
                <Pause className="w-4 h-4 mr-2" />
                Pause All Packs
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={handleGlobalSettings}>
                <Settings className="w-4 h-4 mr-2" />
                Global Settings
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={handleExportLogs}>
                <FileText className="w-4 h-4 mr-2" />
                Export Logs
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Configuration Panel */}
      <div>
        {console.log("=== ABOUT TO RENDER CONFIGURATION PANEL ===")}
        {console.log("Props being passed:", {
          pack: configTarget?.type === 'pack' ? configTarget.data.name : null,
          agent: configTarget?.type === 'agent' ? configTarget.data.name : null,
          open: configPanelOpen
        })}
      </div>
      <AlternativeConfigPanel
        pack={configTarget?.type === 'pack' ? configTarget.data : null}
        agent={configTarget?.type === 'agent' ? configTarget.data : null}
        open={configPanelOpen}
        onOpenChange={setConfigPanelOpen}
        onSave={handleConfigSave}
      />
      {/* Keep other panels for testing */}
      <SimpleConfigPanel
        pack={configTarget?.type === 'pack' ? configTarget.data : null}
        agent={configTarget?.type === 'agent' ? configTarget.data : null}
        open={false} // Temporarily disabled
        onOpenChange={setConfigPanelOpen}
        onSave={handleConfigSave}
      />
      <AgentConfigurationPanel
        pack={configTarget?.type === 'pack' ? configTarget.data : null}
        agent={configTarget?.type === 'agent' ? configTarget.data : null}
        open={false} // Temporarily disabled
        onOpenChange={setConfigPanelOpen}
        onSave={handleConfigSave}
      />
      <div>
        {console.log("=== CONFIGURATION PANEL RENDERED ===")}
      </div>
    </div>
  )
}