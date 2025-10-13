"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { 
  Shield, 
  Globe, 
  Code, 
  FileText, 
  Users, 
  BarChart3, 
  Database,
  Zap,
  Lock,
  Search,
  TrendingUp,
  Download,
  CheckCircle,
  ShieldCheck,
  Presentation
} from "lucide-react"
import { KnowledgeObjectsBrowser } from "@/components/knowledge-objects-browser"
import { ComplianceDSLEditor } from "@/components/compliance-dsl-editor"
import { DecisionBundlesViewer } from "@/components/decision-bundles-viewer"
import { AgentPackOverview } from "@/components/agent-pack-overview"
import { RegulatoryCoverageDashboard } from "@/components/regulatory-coverage-dashboard"
import { ProofDashboard } from "@/components/proof-dashboard"
import { SyncSLADashboard } from "@/components/sync-sla-dashboard"
import { CrossDomainWorkflows } from "@/components/cross-domain-workflows"
import { MarketplaceDashboard } from "@/components/marketplace-dashboard"
import { ChaosTestingDashboard } from "@/components/chaos-testing-dashboard"
import { RegulatorSandbox } from "@/components/regulator-sandbox"
import { ComplianceAssetGeneratorDashboard } from "@/components/compliance-asset-generator-dashboard"
import { GovernanceDashboard } from "@/components/governance-dashboard"
import { RegulatorCoCreationDashboard } from "@/components/regulator-co-creation-dashboard"
import { RiskNetworkDashboard } from "@/components/risk-network-dashboard"
import { SelfHealingDashboard } from "@/components/self-healing-dashboard"
import { AssetStoreDashboard } from "@/components/asset-store-dashboard"
import { ElegantModuleCards } from "@/components/elegant-module-cards"
import { ColoredNavigationTabs } from "@/components/colored-navigation-tabs"
import PricingCalculator from "@/components/pricing-calculator"
import ResilienceManagementDashboard from "@/components/resilience-management-dashboard"
import { useRouter, useSearchParams } from "next/navigation"
import { SimpleDialogTest } from "@/components/simple-dialog-test"

export default function Home() {
  const [activeTab, setActiveTab] = useState("overview")
  const router = useRouter()
  const searchParams = useSearchParams()

  // Set active tab from URL parameters on component mount
  useEffect(() => {
    const tabParam = searchParams.get('activeTab')
    if (tabParam) {
      setActiveTab(tabParam)
    }
  }, [searchParams])

  const handleModuleClick = (moduleId: string) => {
    setActiveTab(moduleId)
  }

  const stats = [
    { title: "Countries Covered", value: "71", icon: Globe, color: "text-blue-600" },
    { title: "Regulatory Categories", value: "9", icon: Shield, color: "text-green-600" },
    { title: "Core Modules", value: "20", icon: Code, color: "text-purple-600" },
    { title: "DSL Rules", value: "8,324+", icon: Database, color: "text-orange-600" },
    { title: "Decision Bundles", value: "57,390+", icon: Users, color: "text-red-600" },
    { title: "System Uptime", value: "99.99%", icon: Zap, color: "text-yellow-600" }
  ]

  const agentPacks = [
    { name: "Commercial Banking", status: "Active", domains: 5, icon: "🏦" },
    { name: "Payments", status: "Active", domains: 4, icon: "💳" },
    { name: "Insurance", status: "Active", domains: 4, icon: "🛡️" },
    { name: "Wealth", status: "Active", domains: 3, icon: "💰" },
    { name: "Regulatory Compliance", status: "Active", domains: 4, icon: "⚖️" },
    { name: "Digital Assets/Crypto", status: "Beta", domains: 6, icon: "₿" },
    { name: "HealthTech", status: "Active", domains: 3, icon: "🏥" },
    { name: "ESG", status: "Active", domains: 4, icon: "🌱" }
  ]

  const recentActivity = [
    { action: "KO Updated", entity: "AML_TRAVEL_RULE_EU_v3", time: "2 min ago", status: "success" },
    { action: "DSL Compiled", entity: "Basel_LCR_v2", time: "15 min ago", status: "success" },
    { action: "Bundle Generated", entity: "DB-uuid-12345", time: "1 hour ago", status: "success" },
    { action: "Agent Executed", entity: "Travel_Rule_Agent", time: "2 hours ago", status: "success" },
    { action: "Sync Failed", entity: "CBUAE_Feed", time: "3 hours ago", status: "error" }
  ]

  return (
    <div className="min-h-screen elegant-gradient">
      <div className="container mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">GOSRT</h1>
              <p className="text-xl text-muted-foreground">Global OS for Regulatory Technology</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                onClick={() => router.push('/demo')}
              >
                <Zap className="w-4 h-4 mr-2" />
                View AI Demo
              </Button>
              <Button 
                variant="outline"
                className="px-6 py-3 border-2 border-blue-200 text-blue-700 hover:bg-blue-50 font-semibold shadow-md hover:shadow-lg transition-all"
                onClick={() => router.push('/country-pitches')}
              >
                <Presentation className="w-4 h-4 mr-2" />
                Country Pitches
              </Button>
              <div className="flex items-center space-x-2">
                <Badge variant="outline" className="px-3 py-1 glass-effect">
                  <Lock className="w-3 h-3 mr-1" />
                  Enterprise
                </Badge>
                <Badge variant="secondary" className="px-3 py-1 professional-accent">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  Live
                </Badge>
              </div>
            </div>
          </div>
          <Separator />
          <p className="text-lg text-muted-foreground max-w-3xl">
            Turn every automated decision in regulated industries into signed, explainable, auditable software artifacts—grounded in live regulations across 71 countries and 9 categories with 8,324+ DSL rules and 57,390+ decision bundles.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="card-elevated hover:shadow-lg transition-all">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <div className="w-full">
            <ColoredNavigationTabs activeTab={activeTab} onTabChange={setActiveTab} />
          </div>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* System Health */}
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    System Health
                  </CardTitle>
                  <CardDescription>Real-time system metrics and performance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Rule Freshness</span>
                      <span className="text-green-600">98.2%</span>
                    </div>
                    <Progress value={98.2} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Explainability Coverage</span>
                      <span className="text-green-600">100%</span>
                    </div>
                    <Progress value={100} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Replay SLA</span>
                      <span className="text-green-600">99.99%</span>
                    </div>
                    <Progress value={99.99} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Sync Health</span>
                      <span className="text-yellow-600">97.8%</span>
                    </div>
                    <Progress value={97.8} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Recent Activity
                  </CardTitle>
                  <CardDescription>Latest system events and updates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-center justify-between p-2 rounded-lg border subtle-border">
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full ${
                            activity.status === 'success' ? 'bg-green-500' : 'bg-red-500'
                          }`} />
                          <div>
                            <p className="text-sm font-medium">{activity.action}</p>
                            <p className="text-xs text-muted-foreground">{activity.entity}</p>
                          </div>
                        </div>
                        <span className="text-xs text-muted-foreground">{activity.time}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Elegant Module Cards */}
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900">20 Core Modules</h2>
                <p className="text-gray-600 mt-2">Comprehensive regulatory technology platform with elegant, professional modules</p>
              </div>
              <ElegantModuleCards onModuleClick={handleModuleClick} />
            </div>
          </TabsContent>

          <TabsContent value="knowledge">
            <KnowledgeObjectsBrowser />
          </TabsContent>

          <TabsContent value="dsl">
            <ComplianceDSLEditor />
          </TabsContent>

          <TabsContent value="bundles">
            <DecisionBundlesViewer />
          </TabsContent>

          <TabsContent value="proofs">
            <ProofDashboard />
          </TabsContent>

          <TabsContent value="sync">
            <SyncSLADashboard />
          </TabsContent>

          <TabsContent value="workflows">
            <CrossDomainWorkflows />
          </TabsContent>

          <TabsContent value="marketplace">
            <MarketplaceDashboard />
          </TabsContent>

          <TabsContent value="chaos">
            <ChaosTestingDashboard />
          </TabsContent>

          <TabsContent value="regulator">
            <RegulatorSandbox />
          </TabsContent>

          <TabsContent value="agents">
            <AgentPackOverview />
          </TabsContent>

          <TabsContent value="coverage">
            <RegulatoryCoverageDashboard />
          </TabsContent>

          <TabsContent value="generator">
            <ComplianceAssetGeneratorDashboard />
          </TabsContent>

          <TabsContent value="governance">
            <GovernanceDashboard />
          </TabsContent>

          <TabsContent value="co-creation">
            <RegulatorCoCreationDashboard />
          </TabsContent>

          <TabsContent value="glassbox">
            <div className="flex items-center justify-center h-64">
              <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-xl border shadow-lg">
                <h3 className="text-lg font-semibold mb-2">GOSRT AI Standard v1.0</h3>
                <p className="text-muted-foreground mb-4">Open specification and SDK documentation portal</p>
                <Button className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md hover:shadow-lg transition-all" onClick={() => window.open('/spec/gosrt-ai-standard-v1.json', '_blank')}>
                  <FileText className="w-4 h-4 mr-2" />
                  View Specification
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="asset-store">
            <AssetStoreDashboard />
          </TabsContent>

          <TabsContent value="risk-network">
            <RiskNetworkDashboard />
          </TabsContent>

          <TabsContent value="self-healing">
            <SelfHealingDashboard />
          </TabsContent>

          <TabsContent value="resilience">
            <ResilienceManagementDashboard />
          </TabsContent>

          <TabsContent value="pricing">
            <PricingCalculator />
          </TabsContent>

          <TabsContent value="documentation">
            <div className="flex items-center justify-center h-64">
              <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-xl border shadow-lg">
                <h3 className="text-lg font-semibold mb-2">Documentation Portal</h3>
                <p className="text-muted-foreground mb-4">Documentation viewer coming soon</p>
                <Button className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md hover:shadow-lg transition-all">
                  <FileText className="w-4 h-4 mr-2" />
                  View Documentation
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="dialog-test">
            <SimpleDialogTest />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}