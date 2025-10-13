"use client"

import React, { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { 
  Play, 
  Pause, 
  ChevronLeft, 
  ChevronRight, 
  Maximize, 
  Minimize,
  Download,
  Settings,
  Users,
  TrendingUp,
  Shield,
  Zap,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Clock,
  BarChart3,
  Database,
  Cpu,
  Network
} from "lucide-react"

interface PitchSlide {
  id: string
  title: string
  content: React.ReactNode
  type: "title" | "comparison" | "disruption" | "strategy" | "outcome"
}

interface NigeriaPitchPresentationProps {
  pitchData: any
  isArchitect?: boolean
}

export function NigeriaPitchPresentation({ pitchData, isArchitect = false }: NigeriaPitchPresentationProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const slides: PitchSlide[] = [
    {
      id: "title",
      title: "GOSRT AI: Regulatory Compliance Augmentation",
      type: "title",
      content: (
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl font-bold text-primary">{pitchData?.title || "GOSRT AI: Regulatory Compliance Augmentation"}</h1>
            <h2 className="text-3xl text-muted-foreground">{pitchData?.subtitle || "Transforming Regulatory Technology Through Intelligent Enhancement"}</h2>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Nigeria Regulatory Transformation
            </Badge>
          </div>
          
          <div className="grid grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold">7 Domains</h3>
              <p className="text-sm text-muted-foreground">Complete Coverage</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Cpu className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold">AI-Powered</h3>
              <p className="text-sm text-muted-foreground">Intelligent Augmentation</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold">70-90%</h3>
              <p className="text-sm text-muted-foreground">Efficiency Improvement</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "regtech-comparison",
      title: "RegTech: Current vs GOSRT AI",
      type: "comparison",
      content: (
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Database className="w-6 h-6 text-orange-500" />
              <h3 className="text-xl font-semibold">Current: CBN Regulatory Reporting</h3>
            </div>
            
            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle className="text-orange-700">Capabilities</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {pitchData?.currentSystems?.RegTech?.capabilities && Array.isArray(pitchData.currentSystems.RegTech.capabilities) && pitchData.currentSystems.RegTech.capabilities.map((cap: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">{cap}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            
            <Card className="border-red-200">
              <CardHeader>
                <CardTitle className="text-red-700">Limitations</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {pitchData?.currentSystems?.RegTech?.limitations && Array.isArray(pitchData.currentSystems.RegTech.limitations) && pitchData.currentSystems.RegTech.limitations.map((lim: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-500" />
                      <span className="text-sm">{lim}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Zap className="w-6 h-6 text-blue-500" />
              <h3 className="text-xl font-semibold">GOSRT AI: Intelligent Compliance Engine</h3>
            </div>
            
            <Card className="border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-700">Enhancement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4">{pitchData?.gosrtAugmentation?.RegTech?.enhancement || "Intelligent Regulatory Compliance Engine"}</p>
                <ul className="space-y-2">
                  {pitchData?.gosrtAugmentation?.RegTech?.capabilities && Array.isArray(pitchData.gosrtAugmentation.RegTech.capabilities) && pitchData.gosrtAugmentation.RegTech.capabilities.map((cap: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-blue-500" />
                      <span className="text-sm">{cap}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-green-700">Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {pitchData.gosrtAugmentation.RegTech.benefits.map((ben: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-green-500" />
                      <span className="text-sm">{ben}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      )
    },
    {
      id: "payments-comparison",
      title: "Payments: Current vs GOSRT AI",
      type: "comparison",
      content: (
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Network className="w-6 h-6 text-orange-500" />
              <h3 className="text-xl font-semibold">Current: NIBSS Electronic Payment Platform</h3>
            </div>
            
            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle className="text-orange-700">Capabilities</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {pitchData.currentSystems.Payments.capabilities.map((cap: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">{cap}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            
            <Card className="border-red-200">
              <CardHeader>
                <CardTitle className="text-red-700">Limitations</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {pitchData.currentSystems.Payments.limitations.map((lim: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-500" />
                      <span className="text-sm">{lim}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-blue-500" />
              <h3 className="text-xl font-semibold">GOSRT AI: Smart Payment Compliance Guardian</h3>
            </div>
            
            <Card className="border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-700">Enhancement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4">{pitchData.gosrtAugmentation.Payments.enhancement}</p>
                <ul className="space-y-2">
                  {pitchData.gosrtAugmentation.Payments.capabilities.map((cap: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-blue-500" />
                      <span className="text-sm">{cap}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-green-700">Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {pitchData.gosrtAugmentation.Payments.benefits.map((ben: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-green-500" />
                      <span className="text-sm">{ben}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      )
    },
    {
      id: "key-disruptions",
      title: "Key Disruptions: Transforming Regulatory Compliance",
      type: "disruption",
      content: (
        <div className="grid grid-cols-2 gap-6">
          {pitchData?.keyDisruptions && Array.isArray(pitchData.keyDisruptions) && pitchData.keyDisruptions.map((disruption: any, idx: number) => (
            <Card key={idx} className="border-l-4 border-l-primary">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <ArrowRight className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{disruption.title}</CardTitle>
                    <CardDescription>{disruption.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium text-green-700">{disruption.impact}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )
    },
    {
      id: "implementation-strategy",
      title: "Implementation Strategy: Phased Approach",
      type: "strategy",
      content: (
        <div className="space-y-8">
          <div className="grid grid-cols-3 gap-6">
            {pitchData?.implementationStrategy?.phases && Array.isArray(pitchData.implementationStrategy.phases) && pitchData.implementationStrategy.phases.map((phase: any, idx: number) => (
              <Card key={idx} className="relative">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                      idx === 0 ? 'bg-blue-500' : idx === 1 ? 'bg-purple-500' : 'bg-green-500'
                    }`}>
                      {idx + 1}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{phase.name}</CardTitle>
                      <CardDescription>{phase.duration}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-sm mb-2">Focus:</h4>
                      <p className="text-sm text-muted-foreground">{phase.focus}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-sm mb-2">Deliverables:</h4>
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
                </CardContent>
              </Card>
            ))}
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>Key Stakeholders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {pitchData?.implementationStrategy?.stakeholders && Array.isArray(pitchData.implementationStrategy.stakeholders) && pitchData.implementationStrategy.stakeholders.map((stakeholder: string, idx: number) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <Users className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium">{stakeholder}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )
    },
    {
      id: "expected-outcomes",
      title: "Expected Outcomes: Transforming Nigeria's Regulatory Landscape",
      type: "outcome",
      content: (
        <div className="space-y-8">
          <div className="grid grid-cols-3 gap-6">
            <Card className="border-t-4 border-t-blue-500">
              <CardHeader>
                <CardTitle className="text-blue-700">Regulatory Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {pitchData?.expectedOutcomes?.regulatory && Array.isArray(pitchData.expectedOutcomes.regulatory) && pitchData.expectedOutcomes.regulatory.map((outcome: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Shield className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            
            <Card className="border-t-4 border-t-green-500">
              <CardHeader>
                <CardTitle className="text-green-700">Institutional Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {pitchData?.expectedOutcomes?.institutional && Array.isArray(pitchData.expectedOutcomes.institutional) && pitchData.expectedOutcomes.institutional.map((outcome: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-3">
                      <TrendingUp className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            
            <Card className="border-t-4 border-t-purple-500">
              <CardHeader>
                <CardTitle className="text-purple-700">National Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {pitchData?.expectedOutcomes?.national && Array.isArray(pitchData.expectedOutcomes.national) && pitchData.expectedOutcomes.national.map((outcome: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-3">
                      <BarChart3 className="w-5 h-5 text-purple-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
          
          <Card className="bg-gradient-to-r from-primary/10 to-primary/5">
            <CardHeader>
              <CardTitle className="text-center text-2xl">GOSRT AI: Not Replacing, Augmenting</CardTitle>
              <CardDescription className="text-center text-lg">
                Enhancing Nigeria's existing regulatory systems with intelligent automation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center">
                <div className="grid grid-cols-3 gap-8 max-w-2xl">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">70-90%</div>
                    <div className="text-sm text-muted-foreground">Reduction in Compliance Costs</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">Real-time</div>
                    <div className="text-sm text-muted-foreground">Compliance Monitoring</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">AI-Powered</div>
                    <div className="text-sm text-muted-foreground">Regulatory Intelligence</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0))
  }

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
  }

  // Auto-play functionality
  React.useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => {
          if (prev >= slides.length - 1) {
            setIsPlaying(false)
            return 0
          }
          return prev + 1
        })
      }, 5000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, slides.length])

  if (!isArchitect) {
    return (
      <Card className="w-full">
        <CardContent className="p-8 text-center">
          <Shield className="w-16 h-16 text-primary mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Architect Access Required</h3>
          <p className="text-muted-foreground">
            This pitch presentation is accessible only to system architects.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className={`w-full ${isFullscreen ? 'fixed inset-0 z-50 bg-white' : ''}`}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold">Nigeria Regulatory Pitch</h2>
            <Badge variant="outline">{currentSlide + 1} / {slides.length}</Badge>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={togglePlay}
              className="flex items-center gap-2"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isPlaying ? 'Pause' : 'Play'}
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={toggleFullscreen}
              className="flex items-center gap-2"
            >
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
              {isFullscreen ? 'Exit' : 'Fullscreen'}
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Slide Content */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-8 min-h-full">
              <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold mb-8">{slides[currentSlide].title}</h1>
                {slides[currentSlide].content}
              </div>
            </div>
          </ScrollArea>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between p-4 border-t bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
          <Button
            variant="outline"
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </Button>
          
          <div className="flex items-center gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  idx === currentSlide ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>
          
          <Button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="flex items-center gap-2"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}