"use client"

import { useState } from "react"
import { NigeriaPitchPresentation } from "@/components/nigeria-pitch-presentation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Shield, 
  Globe, 
  Users, 
  TrendingUp, 
  Settings,
  ArrowLeft,
  Download,
  Share2,
  FileText,
  BarChart3,
  Cpu,
  CheckCircle
} from "lucide-react"

interface NigeriaPitchPageProps {
  isArchitect?: boolean
}

export default function NigeriaPitchPage({ isArchitect = true }: NigeriaPitchPageProps) {
  // Direct data instead of async loading - with explicit structure validation
  const pitchData = {
    title: "GOSRT AI: Regulatory Compliance Augmentation for Nigeria",
    subtitle: "Transforming Regulatory Technology Through Intelligent Enhancement",
    currentSystems: {
      RegTech: {
        name: "CBN Regulatory Reporting System",
        capabilities: ["Manual reporting", "Static compliance checks", "Periodic submissions"],
        limitations: ["High manual effort", "Real-time monitoring gaps", "Limited predictive analytics"]
      },
      Payments: {
        name: "NIBSS Electronic Payment Platform",
        capabilities: ["Transaction processing", "Basic fraud detection", "Settlement services"],
        limitations: ["Reactive fraud detection", "Limited AML integration", "Manual compliance checks"]
      },
      "Crypto/Blockchain": {
        name: "SEC Digital Assets Framework",
        capabilities: ["Basic registration", "Manual oversight", "Limited monitoring"],
        limitations: ["No real-time monitoring", "Limited DSL integration", "Manual compliance"]
      },
      "DigitalBanking": {
        name: "CBN Digital Banking Guidelines",
        capabilities: ["Licensing framework", "Basic compliance", "Operational guidelines"],
        limitations: ["Static compliance", "Limited automation", "Manual reporting"]
      },
      Lending: {
        name: "CBN Lending Regulations Framework",
        capabilities: ["Interest rate monitoring", "Basic compliance", "Licensing"],
        limitations: ["Manual oversight", "Limited real-time monitoring", "Static rules"]
      },
      Insurance: {
        name: "NAICOM Insurance Regulatory System",
        capabilities: ["Licensing", "Basic compliance", "Financial monitoring"],
        limitations: ["Manual reporting", "Limited real-time oversight", "Static compliance"]
      },
      WealthTech: {
        name: "SEC Capital Markets Regulation",
        capabilities: ["Basic registration", "Compliance monitoring", "Licensing"],
        limitations: ["Manual processes", "Limited automation", "Static compliance rules"]
      }
    },
    gosrtAugmentation: {
      RegTech: {
        enhancement: "Intelligent Regulatory Compliance Engine",
        capabilities: ["Real-time DSL rule execution", "Predictive compliance analytics", "Automated reporting"],
        benefits: ["70% reduction in manual compliance effort", "Real-time violation detection", "Predictive risk assessment"]
      },
      Payments: {
        enhancement: "Smart Payment Compliance Guardian",
        capabilities: ["Real-time AML screening", "Intelligent fraud detection", "Automated compliance reporting"],
        benefits: ["95% faster fraud detection", "Automated regulatory reporting", "Reduced false positives"]
      },
      "Crypto/Blockchain": {
        enhancement: "Digital Assets Compliance Orchestrator",
        capabilities: ["Real-time transaction monitoring", "DSL-based compliance rules", "Automated regulatory reporting"],
        benefits: ["Real-time compliance monitoring", "Automated DSL rule execution", "Enhanced regulatory oversight"]
      },
      "DigitalBanking": {
        enhancement: "Digital Banking Compliance Optimizer",
        capabilities: ["Real-time compliance monitoring", "Automated regulatory reporting", "Intelligent risk assessment"],
        benefits: ["80% reduction in compliance overhead", "Real-time violation prevention", "Automated reporting"]
      },
      Lending: {
        enhancement: "Intelligent Lending Compliance Monitor",
        capabilities: ["Real-time interest rate monitoring", "Automated compliance checks", "Predictive risk analytics"],
        benefits: ["Real-time compliance monitoring", "Automated violation detection", "Reduced regulatory risk"]
      },
      Insurance: {
        enhancement: "Insurance Compliance Intelligence Platform",
        capabilities: ["Real-time solvency monitoring", "Automated compliance reporting", "Predictive risk assessment"],
        benefits: ["Real-time financial monitoring", "Automated compliance reporting", "Predictive risk insights"]
      },
      WealthTech: {
        enhancement: "Wealth Management Compliance Guardian",
        capabilities: ["Real-time suitability monitoring", "Automated compliance checks", "Intelligent risk assessment"],
        benefits: ["Real-time compliance monitoring", "Automated reporting", "Enhanced investor protection"]
      }
    },
    keyDisruptions: [
      {
        title: "From Manual to Automated",
        description: "Transforming manual compliance processes into intelligent, automated systems",
        impact: "70-90% reduction in manual compliance effort"
      },
      {
        title: "From Reactive to Predictive",
        description: "Shifting from reactive violation detection to predictive risk assessment",
        impact: "Early warning system for potential compliance issues"
      },
      {
        title: "From Static to Dynamic",
        description: "Moving from static compliance rules to dynamic DSL-based execution",
        impact: "Real-time rule adaptation and execution"
      },
      {
        title: "From Siloed to Integrated",
        description: "Breaking down regulatory silos through integrated compliance platform",
        impact: "Unified view across all regulatory domains"
      }
    ],
    implementationStrategy: {
      phases: [
        {
          name: "Phase 1: Foundation",
          duration: "3 Months",
          focus: "Core DSL integration with existing systems",
          deliverables: ["DSL rule engine deployment", "Basic system integration", "Initial training"]
        },
        {
          name: "Phase 2: Enhancement",
          duration: "3 Months",
          focus: "Advanced AI capabilities deployment",
          deliverables: ["Predictive analytics", "Advanced automation", "Enhanced reporting"]
        },
        {
          name: "Phase 3: Optimization",
          duration: "2 Months",
          focus: "Performance optimization and scaling",
          deliverables: ["Performance tuning", "Scaling to all institutions", "Advanced features"]
        }
      ],
      stakeholders: [
        "Central Bank of Nigeria (CBN)",
        "Securities and Exchange Commission (SEC)",
        "National Insurance Commission (NAICOM)",
        "Nigeria Inter-Bank Settlement System (NIBSS)",
        "Commercial Banks",
        "Fintech Companies",
        "Insurance Companies",
        "Digital Asset Platforms"
      ]
    },
    expectedOutcomes: {
      regulatory: [
        "Enhanced regulatory oversight capabilities",
        "Real-time compliance monitoring across all sectors",
        "Standardized regulatory reporting framework"
      ],
      institutional: [
        "70-90% reduction in compliance operational costs",
        "Real-time violation prevention and detection",
        "Improved risk management capabilities"
      ],
      national: [
        "Positioned as leader in regulatory technology",
        "Enhanced financial system stability",
        "Attractive destination for fintech investment"
      ]
    }
  };

  // Ensure the data structure is valid
  if (!pitchData.implementationStrategy) {
    pitchData.implementationStrategy = { phases: [], stakeholders: [] };
  }
  if (!pitchData.implementationStrategy.stakeholders) {
    pitchData.implementationStrategy.stakeholders = [];
  }
  if (!pitchData.implementationStrategy.phases) {
    pitchData.implementationStrategy.phases = [];
  }
  if (!pitchData.keyDisruptions) {
    pitchData.keyDisruptions = [];
  }
  if (!pitchData.expectedOutcomes) {
    pitchData.expectedOutcomes = { regulatory: [], institutional: [], national: [] };
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => window.history.back()}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
              
              <div>
                <h1 className="text-2xl font-bold">Nigeria Regulatory Pitch</h1>
                <p className="text-sm text-muted-foreground">GOSRT AI Presentation for System Architects</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Badge variant={isArchitect ? "default" : "secondary"}>
                {isArchitect ? "Architect Access" : "Limited Access"}
              </Badge>
              
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </Button>
              
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <Share2 className="w-4 h-4" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="col-span-3 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  Nigeria Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Regulatory Domains</span>
                  <Badge variant="outline">7</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Current Systems</span>
                  <Badge variant="outline">7</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">GOSRT Enhancements</span>
                  <Badge variant="outline">7</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Implementation</span>
                  <Badge variant="outline">3 Phases</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Key Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">70-90%</div>
                  <div className="text-xs text-muted-foreground">Cost Reduction</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">Real-time</div>
                  <div className="text-xs text-muted-foreground">Monitoring</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">AI-Powered</div>
                  <div className="text-xs text-muted-foreground">Intelligence</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Stakeholders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {(() => {
                    // Extra safety wrapper
                    const stakeholders = pitchData?.implementationStrategy?.stakeholders;
                    if (!stakeholders || !Array.isArray(stakeholders) || stakeholders.length === 0) {
                      return (
                        <div className="text-xs text-muted-foreground text-center">
                          No stakeholders data available
                        </div>
                      );
                    }
                    
                    return stakeholders.slice(0, 5).map((stakeholder: string, idx: number) => (
                      <div key={idx} className="text-sm p-2 bg-muted rounded">
                        {stakeholder}
                      </div>
                    ));
                  })()}
                  
                  {(() => {
                    const stakeholders = pitchData?.implementationStrategy?.stakeholders;
                    if (!stakeholders || !Array.isArray(stakeholders) || stakeholders.length <= 5) {
                      return null;
                    }
                    
                    return (
                      <div className="text-xs text-muted-foreground text-center">
                        +{stakeholders.length - 5} more
                      </div>
                    );
                  })()}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Presentation Area */}
          <div className="col-span-9">
            <Tabs defaultValue="presentation" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="presentation" className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Presentation
                </TabsTrigger>
                <TabsTrigger value="summary" className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Summary
                </TabsTrigger>
                <TabsTrigger value="details" className="flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  Details
                </TabsTrigger>
              </TabsList>

              <TabsContent value="presentation">
                <NigeriaPitchPresentation pitchData={pitchData} isArchitect={isArchitect} />
              </TabsContent>

              <TabsContent value="summary">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Executive Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-6">
                        GOSRT AI presents a transformative approach to regulatory compliance in Nigeria, 
                        not by replacing existing systems, but by augmenting them with intelligent automation 
                        and real-time monitoring capabilities.
                      </p>
                      
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold mb-3">Current Systems</h4>
                          <div className="space-y-2">
                            {pitchData?.currentSystems && Object.entries(pitchData.currentSystems).map(([key, system]: [string, any]) => (
                              <div key={key} className="p-3 border rounded-lg">
                                <div className="font-medium text-sm">{system.name}</div>
                                <div className="text-xs text-muted-foreground">{key}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-3">GOSRT Enhancements</h4>
                          <div className="space-y-2">
                            {pitchData?.gosrtAugmentation && Object.entries(pitchData.gosrtAugmentation).map(([key, enhancement]: [string, any]) => (
                              <div key={key} className="p-3 border rounded-lg bg-blue-50">
                                <div className="font-medium text-sm">{enhancement.enhancement}</div>
                                <div className="text-xs text-muted-foreground">{key}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Key Disruptions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4">
                        {pitchData?.keyDisruptions && Array.isArray(pitchData.keyDisruptions) && pitchData.keyDisruptions.map((disruption: any, idx: number) => (
                          <div key={idx} className="p-4 border-l-4 border-l-primary bg-primary/5 rounded">
                            <h4 className="font-semibold text-sm">{disruption.title}</h4>
                            <p className="text-xs text-muted-foreground mt-1">{disruption.description}</p>
                            <div className="text-xs font-medium text-primary mt-2">{disruption.impact}</div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="details">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Implementation Timeline</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {pitchData?.implementationStrategy?.phases && Array.isArray(pitchData.implementationStrategy.phases) && pitchData.implementationStrategy.phases.map((phase: any, idx: number) => (
                          <div key={idx} className="p-4 border rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold">{phase.name}</h4>
                              <Badge variant="outline">{phase.duration}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">{phase.focus}</p>
                            <div>
                              <h5 className="font-medium text-sm mb-2">Deliverables:</h5>
                              <ul className="text-sm text-muted-foreground space-y-1">
                                {phase.deliverables.map((del: string, didx: number) => (
                                  <li key={didx} className="flex items-center gap-2">
                                    <CheckCircle className="w-3 h-3 text-green-500" />
                                    {del}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Expected Outcomes</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-3 gap-6">
                        <div>
                          <h4 className="font-semibold mb-3 text-blue-700">Regulatory Impact</h4>
                          <ul className="space-y-2">
                            {pitchData?.expectedOutcomes?.regulatory && Array.isArray(pitchData.expectedOutcomes.regulatory) && pitchData.expectedOutcomes.regulatory.map((outcome: string, idx: number) => (
                              <li key={idx} className="flex items-start gap-2 text-sm">
                                <Shield className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                {outcome}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-3 text-green-700">Institutional Benefits</h4>
                          <ul className="space-y-2">
                            {pitchData?.expectedOutcomes?.institutional && Array.isArray(pitchData.expectedOutcomes.institutional) && pitchData.expectedOutcomes.institutional.map((outcome: string, idx: number) => (
                              <li key={idx} className="flex items-start gap-2 text-sm">
                                <TrendingUp className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                {outcome}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-3 text-purple-700">National Impact</h4>
                          <ul className="space-y-2">
                            {pitchData?.expectedOutcomes?.national && Array.isArray(pitchData.expectedOutcomes.national) && pitchData.expectedOutcomes.national.map((outcome: string, idx: number) => (
                              <li key={idx} className="flex items-start gap-2 text-sm">
                                <Globe className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                                {outcome}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}