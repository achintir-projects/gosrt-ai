"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Play, CheckCircle, Clock, FileText, Shield, Upload, Download } from "lucide-react"
import Link from "next/link"
import { BackToGOSRTButton } from "../../components/BackToGOSRTButton"

export default function FintechDemo() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)

  const steps = [
    {
      id: "ingest",
      title: "Data Ingestion",
      description: "Upload and process transaction data",
      icon: Upload,
      duration: "30 seconds"
    },
    {
      id: "policy",
      title: "Policy Analysis",
      description: "Apply AML regulations and compliance rules",
      icon: FileText,
      duration: "45 seconds"
    },
    {
      id: "evidence",
      title: "Evidence Generation",
      description: "Generate audit trail and compliance evidence",
      icon: Shield,
      duration: "60 seconds"
    },
    {
      id: "filing",
      title: "Regulatory Filing",
      description: "Submit compliance reports to regulators",
      icon: Download,
      duration: "15 seconds"
    }
  ]

  const startProcessing = () => {
    setIsProcessing(true)
    setProgress(0)
    setCurrentStep(0)
    
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsProcessing(false)
          return 100
        }
        
        // Move to next step at certain progress points
        if (prev === 25) setCurrentStep(1)
        if (prev === 50) setCurrentStep(2)
        if (prev === 75) setCurrentStep(3)
        
        return prev + 2
      })
    }, 100)
  }

  const resetDemo = () => {
    setCurrentStep(0)
    setProgress(0)
    setIsProcessing(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <BackToGOSRTButton />
              <Link href="/demo">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Demo
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">FinTech AML Compliance Demo</h1>
                <p className="text-gray-600">From months to minutes - experience the transformation</p>
              </div>
            </div>
            <Badge variant="secondary" className="px-4 py-2">
              Live Demo
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Demo Area */}
          <div className="lg:col-span-2">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>AML Compliance Workflow</span>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm text-gray-600">
                      {isProcessing ? "Processing..." : "Ready to start"}
                    </span>
                  </div>
                </CardTitle>
                <CardDescription>
                  Watch as GOSRT AI automates the entire AML compliance process in real-time
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Progress Bar */}
                {isProcessing && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Processing...</span>
                      <span>{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>
                )}

                {/* Workflow Steps */}
                <div className="space-y-4">
                  {steps.map((step, index) => (
                    <Card 
                      key={step.id}
                      className={`transition-all duration-500 ${
                        currentStep === index ? 'ring-2 ring-blue-500 bg-blue-50 shadow-lg transform scale-105' : 
                        index < currentStep ? 'bg-green-50 border-green-200' : 'opacity-75'
                      }`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                              index < currentStep ? 'bg-green-500' : 
                              currentStep === index ? 'bg-blue-500 animate-pulse' : 'bg-gray-300'
                            }`}>
                              {index < currentStep ? (
                                <CheckCircle className="w-5 h-5 text-white" />
                              ) : (
                                <step.icon className="w-5 h-5 text-white" />
                              )}
                            </div>
                            <div>
                              <h4 className={`font-semibold ${
                                currentStep === index ? 'text-blue-800' : 
                                index < currentStep ? 'text-green-800' : 'text-gray-700'
                              }`}>{step.title}</h4>
                              <p className="text-sm text-gray-600">{step.description}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className={`text-sm font-medium ${
                              currentStep === index ? 'text-blue-600' : 
                              index < currentStep ? 'text-green-600' : 'text-gray-500'
                            }`}>{step.duration}</div>
                            {index === currentStep && isProcessing && (
                              <div className="text-xs text-blue-600 animate-pulse">Processing...</div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Control Buttons */}
                <div className="flex justify-center space-x-4">
                  {!isProcessing ? (
                    <Button 
                      onClick={startProcessing}
                      size="lg"
                      className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                    >
                      <Play className="w-5 h-5 mr-2" />
                      Play AML Compliance Demo
                    </Button>
                  ) : (
                    <Button 
                      onClick={resetDemo}
                      variant="outline"
                      size="lg"
                      className="px-8 py-3"
                    >
                      Reset & Play Again
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* ROI Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">ROI Impact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">90%</div>
                  <div className="text-sm text-gray-600">Time Savings</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">60%</div>
                  <div className="text-sm text-gray-600">Cost Reduction</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">100%</div>
                  <div className="text-sm text-gray-600">Audit Coverage</div>
                </div>
              </CardContent>
            </Card>

            {/* Key Benefits */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Key Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                    <span className="text-sm">Automated evidence generation</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                    <span className="text-sm">Real-time compliance monitoring</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                    <span className="text-sm">Seamless regulatory integration</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                    <span className="text-sm">Comprehensive audit trail</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}